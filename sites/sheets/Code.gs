// The free shop backend: this script is the Backend, the Google Sheet it lives in is the Database.
// It saves each order in the sheet, counts the stock, and can send a message to a Telegram group.
// Set up: paste this into Extensions > Apps Script, press Save, reload the sheet, then use the "coHub" menu.
//
// Safe to share: there is no key in this file. The Telegram token goes in Project Settings > Script properties,
// name TELEGRAM_TOKEN. Keep the sheet itself on "Restricted", because it holds customers' names and phones.

const TABLES = {
  Products: ["ID", "ឈ្មោះ · Name", "English", "តម្លៃ · Price", "ស្តុក · Stock"],
  Orders: ["លេខ · No.", "ម៉ោង · Time", "ភ្ញៀវ · Customer", "ទូរស័ព្ទ · Phone", "ផ្ទៀងផ្ទាត់ · Verified", "ទំនិញ · Items", "សរុប · Total", "ស្ថានភាព · Status", "មកពី · From"],
  "Order items": ["លេខ · No.", "ផលិតផល · Product", "ចំនួន · Quantity", "តម្លៃ · Price"],
  Customers: ["ឈ្មោះ · Name", "ទូរស័ព្ទ · Phone", "ការកុម្ម៉ង់ចុងក្រោយ · Last order"],
  Staff: ["ឈ្មោះ · Name", "តួនាទី · Role"]
};
const PRODUCTS = [
  ["milk-tea", "តែទឹកដោះគោ", "Milk tea", 1.5, 20],
  ["fresh-milk-tea", "តែទឹកដោះគោស្រស់", "Fresh milk tea", 1.8, 20],
  ["cocoa-milk", "កាកាវទឹកដោះគោ", "Cocoa milk", 2, 20],
  ["black-tea", "តែខ្មៅ", "Black tea", 1, 20],
  ["croissant", "នំក្រូសង់", "Croissant", 1.6, 20]
];
const FIRST_ORDER = 25;
const MOST_ORDERS_AN_HOUR = 40;   // stops someone from filling the sheet

function onOpen() {
  SpreadsheetApp.getUi().createMenu("coHub")
    .addItem("1. Set up the tables", "setup")
    .addItem("2. Make a test order", "testOrder")
    .addItem("3. Save a backup in Drive", "backup")
    .addSeparator()
    .addItem("Telegram: connect the group", "connectTelegram")
    .addSeparator()
    .addItem("Start again (deletes all orders)", "startAgain")
    .addToUi();
}

function setup() {
  const book = SpreadsheetApp.getActive(), old = book.getSheetByName("Orders");
  // A sheet made before the phone check gets the new column, and keeps its orders.
  if (old && old.getRange(1, 5).getValues()[0][0] !== TABLES.Orders[4]) {
    old.insertColumnAfter(4);
    old.getRange(1, 5).setValue(TABLES.Orders[4]);
  }
  Object.entries(TABLES).forEach(([name, head]) => {
    if (book.getSheetByName(name)) return;
    const sheet = book.insertSheet(name);
    sheet.getRange(1, 1, 1, head.length).setValues([head]).setFontWeight("bold").setBackground("#1E7A74").setFontColor("#FFFFFF");
    sheet.setFrozenRows(1);
    if (name === "Products") sheet.getRange(2, 1, PRODUCTS.length, head.length).setValues(PRODUCTS);
    if (name === "Staff") sheet.getRange(2, 1, 1, 2).setValues([["Dara", "អ្នកលក់ · Seller"]]);
  });
  PropertiesService.getScriptProperties().setProperty("BOOK", book.getId());
  book.setActiveSheet(book.getSheetByName("Orders"));
  book.toast("The 5 tables are ready.");
}

const properties = () => PropertiesService.getScriptProperties();
const openBook = () => SpreadsheetApp.openById(properties().getProperty("BOOK"));
const rows = sheet => sheet.getLastRow() < 2 ? [] : sheet.getRange(2, 1, sheet.getLastRow() - 1, sheet.getLastColumn()).getValues();
// A cell that starts with = + - or @ would run as a formula, so it is kept as text.
const text = (value, longest) => { const t = String(value ?? "").replace(/\s+/g, " ").trim().slice(0, longest); return /^[=+\-@]/.test(t) ? "'" + t : t; };
const answer = data => ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);

// The website asks for the menu.
function doGet() {
  const products = rows(openBook().getSheetByName("Products"));
  return answer({ ok: true, products: products.map(([id, km, en, price, stock]) => ({ id, km, en, price, left: stock })) });
}

// The website sends an order.
function doPost(event) {
  try { return answer(saveOrder(JSON.parse(event.postData.contents))); }
  catch (error) { return answer({ ok: false, error: error.message }); }
}

function saveOrder(order) {
  // From Telegram the number must carry Telegram's signature. From the website it is only what the customer typed.
  const contact = order.from === "telegram" ? checkContact(order.proof) : null;
  const name = text(order.name, 40), phone = contact ? contact.phone : text(order.phone, 20).replace(/^'/, "");
  if (!name) throw new Error("Please write a name");
  if (phone && !/^[0-9 +]{6,20}$/.test(phone)) throw new Error("Please check the phone number");
  const wanted = Array.isArray(order.items) ? order.items.slice(0, 20) : [];
  const lock = LockService.getScriptLock();   // two orders at the same moment must not take the same stock
  lock.waitLock(15000);
  try {
    const cache = CacheService.getScriptCache(), sent = Number(cache.get("orders") || 0);
    if (sent >= MOST_ORDERS_AN_HOUR) throw new Error("Too many orders now. Please try again later");
    const book = openBook(), productSheet = book.getSheetByName("Products"), products = rows(productSheet);
    // The price and the stock come from the sheet, never from the page.
    const lines = chosenLines(products, wanted);
    if (!lines.length) throw new Error("Please choose at least 1 item");
    const total = Math.round(lines.reduce((sum, l) => sum + l.price * l.quantity, 0) * 100) / 100;
    const orders = book.getSheetByName("Orders");
    const number = Math.max(FIRST_ORDER - 1, ...rows(orders).map(r => Number(r[0]) || 0)) + 1;
    const from = order.from === "telegram" ? "Telegram" : "Website";
    orders.appendRow([number, new Date(), name, phone && "'" + phone, contact ? "Yes" : "No", lines.map(l => `${l.quantity} x ${l.name}`).join(", "), total, "ថ្មី · New", from]);
    lines.forEach(l => {
      book.getSheetByName("Order items").appendRow([number, l.name, l.quantity, l.price]);
      productSheet.getRange(l.row, 5).setValue(l.left - l.quantity);
    });
    const customers = book.getSheetByName("Customers"), known = rows(customers).findIndex(r => r[0] === name && String(r[1]) === phone);
    if (known < 0) customers.appendRow([name, phone && "'" + phone, number]);
    else customers.getRange(known + 2, 3).setValue(number);
    cache.put("orders", String(sent + 1), 3600);
    SpreadsheetApp.flush();
    const told = tellTelegram(`ការកុម្ម៉ង់ថ្មី · New order #${number}\n${name}${phone ? `\n${phone} ${contact ? "✓ ផ្ទៀងផ្ទាត់ · verified" : "(មិនទាន់ផ្ទៀងផ្ទាត់ · not verified)"}` : ""}\n${lines.map(l => `${l.quantity} x ${l.name}`).join("\n")}\nសរុប · Total $${total.toFixed(2)}`, name, phone);
    if (contact) tellCustomer(contact.id, `ហាងទទួលការកុម្ម៉ង់ #${number} ហើយ។ ហាងនឹងទាក់ទងតាមលេខ ${phone}\nYour order is in. The shop will contact you on this number.`);
    return { ok: true, number, total, told };
  } finally { lock.releaseLock(); }
}

function chosenLines(products, wanted) {
  const lines = new Map();
  wanted.forEach(({ id, quantity }) => {
    const at = products.findIndex(p => p[0] === id), n = Number(quantity);
    if (at < 0 || !Number.isInteger(n) || n < 1 || n > 20) throw new Error("Please check the items");
    const [, name, , price, left] = products[at], line = lines.get(id) || { name, price: Number(price), left: Number(left), row: at + 2, quantity: 0 };
    line.quantity += n;
    if (line.quantity > line.left) throw new Error(`Only ${line.left} left: ${name}`);
    lines.set(id, line);
  });
  return [...lines.values()];
}

// ---------- Telegram ----------
function telegram(method, data) {
  const token = properties().getProperty("TELEGRAM_TOKEN");
  if (!token) throw new Error("Add TELEGRAM_TOKEN in Project Settings > Script properties first");
  const reply = UrlFetchApp.fetch(`https://api.telegram.org/bot${token}/${method}`, { method: "post", contentType: "application/json", payload: JSON.stringify(data), muteHttpExceptions: true });
  const result = JSON.parse(reply.getContentText());
  if (!result.ok) throw new Error("Telegram: " + result.description);
  return result.result;
}
// The order is already saved here, so a Telegram problem must not lose it.
function tellTelegram(message, name, phone) {
  const chat = properties().getProperty("TELEGRAM_CHAT");
  if (!chat) return false;
  try { telegram("sendMessage", { chat_id: chat, text: message }); }
  catch (error) { console.error(error.message); return false; }
  // The contact card: the owner presses it to call or to write to the customer.
  if (phone) try { telegram("sendContact", { chat_id: chat, phone_number: phone, first_name: name }); } catch (error) { console.error(error.message); }
  return true;
}
function tellCustomer(id, message) {
  try { telegram("sendMessage", { chat_id: id, text: message }); }
  catch (error) { console.error(error.message); }
}
// The phone number comes from Telegram with a signature made from the bot token.
// A number that somebody typed or changed has no valid signature, so it is refused.
function checkContact(proof) {
  const token = properties().getProperty("TELEGRAM_TOKEN");
  if (!token) throw new Error("Add TELEGRAM_TOKEN in Project Settings > Script properties first");
  const pairs = String(proof || "").slice(0, 4000).split("&").map(p => p.split("=").map(v => decodeURIComponent(v.replace(/\+/g, " "))));
  const data = Object.fromEntries(pairs);
  const signed = pairs.filter(([key]) => key !== "hash").map(([key, value]) => `${key}=${value}`).sort().join("\n");
  const bytes = value => Utilities.newBlob(value).getBytes();
  const secret = Utilities.computeHmacSha256Signature(bytes(token), bytes("WebAppData"));
  const hash = Utilities.computeHmacSha256Signature(bytes(signed), secret).map(b => ("0" + (b & 255).toString(16)).slice(-2)).join("");
  if (!data.hash || data.hash !== hash) throw new Error("Please verify your phone again");
  if (Date.now() / 1000 - Number(data.auth_date) > 86400) throw new Error("Please open the shop again and verify your phone");
  const contact = JSON.parse(data.contact);
  return { id: contact.user_id, phone: "+" + String(contact.phone_number).replace(/\D/g, "") };
}
function connectTelegram() {
  const chats = telegram("getUpdates", {}).map(u => (u.message || u.my_chat_member || {}).chat).filter(c => c && /group/.test(c.type));
  if (!chats.length) throw new Error("Add the bot to your staff group, write /start in the group, then try again");
  const chat = chats[chats.length - 1];
  properties().setProperty("TELEGRAM_CHAT", String(chat.id));
  telegram("sendMessage", { chat_id: chat.id, text: "សួស្ដី! ការកុម្ម៉ង់ថ្មីនឹងមកទីនេះ។\nHello! New orders will come here." });
  SpreadsheetApp.getActive().toast("Connected to: " + chat.title);
}

// ---------- menu ----------
function testOrder() {
  const done = saveOrder({ name: "Sok", phone: "012 000 111", items: [{ id: "milk-tea", quantity: 2 }] });
  SpreadsheetApp.getActive().toast(`Order #${done.number}, $${done.total.toFixed(2)}`);
}
function backup() {
  const book = openBook(), day = Utilities.formatDate(new Date(), book.getSpreadsheetTimeZone(), "yyyy-MM-dd HH.mm");
  const name = `${book.getName()} backup ${day}`;
  DriveApp.getFileById(book.getId()).makeCopy(name);
  book.toast("Saved in your Drive: " + name);
}
function startAgain() {
  const ui = SpreadsheetApp.getUi();
  if (ui.alert("Delete all orders and customers, and put the stock back to 20?", ui.ButtonSet.YES_NO) !== ui.Button.YES) return;
  const book = openBook();
  ["Orders", "Order items", "Customers"].forEach(name => { const s = book.getSheetByName(name); if (s.getLastRow() > 1) s.getRange(2, 1, s.getLastRow() - 1, s.getLastColumn()).clearContent(); });
  const products = book.getSheetByName("Products");
  if (products.getLastRow() > 1) products.getRange(2, 5, products.getLastRow() - 1, 1).setValue(20);
}
