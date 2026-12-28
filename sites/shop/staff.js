(async () => {
const $ = id => document.getElementById(id);
const money = cents => "$" + (cents / 100).toFixed(2);

// Builds an element. Text is always set as text, so nobody can inject code through a name or a note.
function h(tag, props = {}, ...children) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k.startsWith("on")) e[k] = v;
    else if (k === "class") e.className = v;
    else if (v === true) e.setAttribute(k, "");
    else if (v !== false && v != null) e.setAttribute(k, v);
  }
  e.append(...children.flat().filter(c => c != null && c !== false));
  return e;
}
const api = (where, body) => demoApi(where, body);
const photo = p => p.photo ? h("img", { class: "photo", src: "../tea/img/" + p.photo, alt: "", loading: "lazy" }) : h("span", { class: "photo none" }, p.name.slice(0, 2));
const two = (km, en) => [km, h("small", {}, en)];

// Runs an action once per tap, and shows the reason when it is refused.
async function once(button, say, work) {
  if (button.disabled) return;
  button.disabled = true; say("");
  try { await work(); } catch (e) { say(e.message); if (e.status === 401 && location.pathname === "/admin") location.reload(); }
  button.disabled = false;
}

let user, page = "orders", timer;
const say = t => { $("msg").textContent = t; clearTimeout(say.t); if (t) say.t = setTimeout(() => $("msg").textContent = "", 6000); };
const field = (km, en, name, props = {}) => h("label", {}, two(km, en), h("input", { name, ...props }));
const cents = v => Math.round(Number(v) * 100);

function form(fields, button, work) {
  const f = h("form", { onsubmit: e => { e.preventDefault(); once(f.querySelector("button.main"), say, () => work(Object.fromEntries(new FormData(f)), f)); } }, fields, h("button", { class: "main" }, button));
  return f;
}

async function start() {
  const me = await api("me");
  user = me.user;
  if (!user) return login(me.setup);
  document.title = user.shop;
  $("name").textContent = user.shop;
  $("who").replaceChildren(h("a", { href: "customer.html", target: "_blank" }, "មើលហាង · Shop"), h("button", { onclick: password }, user.name), h("button", { onclick: async () => { await api("reset", {}); location.reload(); } }, "ចាប់ផ្តើមឡើងវិញ · Start again"));
  open("orders");
}

function login(setup) {
  $("page").replaceChildren(h("section", { class: "panel narrow" }, h("h1", {}, setup ? two("បើកហាងជាលើកដំបូង", "Set up your shop") : two("ចូលគណនី", "Log in")),
    setup ? form([field("លេខកូដដំឡើង", "Setup code, shown where you started the system", "code", { required: true }), field("ឈ្មោះហាង", "Shop name", "shop", { required: true }),
      field("អាសយដ្ឋានហាង", "Shop address, such as sok-coffee", "slug", { required: true, pattern: "[a-z0-9-]{3,40}" }), field("ឈ្មោះអ្នក", "Your name", "name", { required: true }),
      field("ឈ្មោះចូលគណនី", "Username", "username", { required: true, autocomplete: "username" }), field("ពាក្យសម្ងាត់", "Password, 10 characters or more", "password", { type: "password", required: true, minlength: 10, autocomplete: "new-password" })],
      two("បើកហាង", "Open the shop"), async v => { await api("setup", v); start(); })
    : form([field("ឈ្មោះចូលគណនី", "Username", "username", { required: true, autocomplete: "username" }), field("ពាក្យសម្ងាត់", "Password", "password", { type: "password", required: true, autocomplete: "current-password" })],
      two("ចូល", "Log in"), async v => { await api("login", v); start(); })));
}

const PAGES = { orders: ["ការកុម្ម៉ង់", "Orders", orders], pos: ["លក់", "POS", pos], products: ["ផលិតផល", "Products", productsPage], staff: ["បុគ្គលិក", "Staff", staff, "owner"], report: ["របាយការណ៍", "Report", report, "owner"], settings: ["ការកំណត់", "Settings", settings, "owner"], shops: ["ហាងទាំងអស់", "Shops", shops, "host"] };

async function open(name) {
  page = name; clearInterval(timer); say("");
  $("nav").replaceChildren(...Object.entries(PAGES).filter(([, p]) => !p[3] || (p[3] === "owner" && user.role === "owner") || (p[3] === "host" && user.host))
    .map(([k, p]) => h("button", { onclick: () => open(k), "aria-current": k === page ? "page" : null }, two(p[0], p[1]))));
  try { await PAGES[name][2](); } catch (e) { say(e.message); if (e.status === 401) location.reload(); }
}
const act = (km, en, cls, where, body, after) => h("button", { class: cls, onclick: e => once(e.currentTarget, say, async () => { await api(where, body); await after(); }) }, two(km, en));

async function orders() {
  const draw = async () => {
    const list = await api("orders");
    if (page !== "orders") return;
    const col = (km, en, status, next) => {
      const here = list.filter(o => o.status === status).reverse();
      return h("section", { class: "col" }, h("h2", {}, two(`${km} (${here.length})`, en)), here.map(o => h("article", { class: "order" },
        h("div", { class: "line" }, h("b", { class: "no" }, "#" + o.no), h("b", {}, money(o.total))), h("p", {}, o.customer, " ", o.phone && h("a", { href: "tel:" + o.phone.replace(/ /g, "") }, o.phone)),
        h("ul", {}, o.items.map(i => h("li", {}, `${i.qty} × ${i.name}`))), o.note && h("p", { class: "note" }, o.note),
        o.paid ? h("p", { class: "paid" }, `បានបង់ · Paid (${o.paid === "cash" ? "cash" : "KHQR"})`) : h("div", { class: "row" }, act("សាច់ប្រាក់", "Paid cash", "", "order-paid/" + o.id, { paid: "cash" }, draw), act("KHQR", "Paid KHQR", "", "order-paid/" + o.id, { paid: "khqr" }, draw)),
        h("div", { class: "row" }, act(...next, "main", "order-status/" + o.id, { status: { new: "making", making: "ready", ready: "done" }[status] }, draw),
          h("button", { class: "quiet", onclick: () => confirmBox(`បោះបង់ #${o.no}?`, `Cancel order #${o.no}? The stock goes back.`, async () => { await api("order-status/" + o.id, { status: "cancelled" }); await draw(); }) }, two("បោះបង់", "Cancel"))))));
    };
    const stock = (await api("products")).filter(p => p.active);
    $("page").replaceChildren(h("div", { class: "stock" }, h("h2", {}, two("ស្តុក", "Stock left")), stock.map(p => h("div", {}, h("b", { class: p.stock <= p.low ? "low" : "" }, p.stock), h("span", {}, p.name)))), h("div", { class: "cols" }, col("ថ្មី", "New", "new", ["ចាប់ផ្តើម", "Start"]), col("កំពុងធ្វើ", "Making", "making", ["រួចរាល់", "Ready"]), col("រួចរាល់", "Ready", "ready", ["ប្រគល់", "Handed over"])));
  };
  await draw();
  demoChanged = () => { if (page === "orders" && !$("box").open) draw(); };
  timer = setInterval(() => { if (!$("box").open) draw().catch(() => {}); }, 8000);
}

async function pos() {
  let products = (await api("products")).filter(p => p.active);
  const cart = new Map();
  const search = h("input", { id: "find", type: "search", placeholder: "ស្វែងរក · Search", oninput: draw });
  const list = h("div", { class: "tiles" }), side = h("section", { class: "panel" });
  $("page").replaceChildren(h("div", { class: "pos" }, h("div", {}, search, list), side));
  function add(p, by) { const n = Math.max(0, Math.min(p.stock, (cart.get(p.id) || 0) + by)); if (n) cart.set(p.id, n); else cart.delete(p.id); draw(); }
  function draw() {
    const q = search.value.trim().toLowerCase();
    list.replaceChildren(...products.filter(p => p.name.toLowerCase().includes(q)).map(p => h("button", { class: "tile", disabled: p.stock <= (cart.get(p.id) || 0), onclick: () => add(p, 1) }, photo(p), h("b", {}, p.name), h("span", {}, money(p.price)), h("small", {}, `នៅសល់ ${p.stock - (cart.get(p.id) || 0)} left`))));
    const lines = products.filter(p => cart.has(p.id)), total = lines.reduce((s, p) => s + p.price * cart.get(p.id), 0);
    const pay = (km, en, paid) => h("button", { class: "main", disabled: !lines.length, onclick: e => once(e.currentTarget, say, async () => {
      const o = await api("pos", { paid, items: [...cart].map(([id, qty]) => ({ id, qty })) });
      cart.clear(); products = (await api("products")).filter(p => p.active); draw();
      side.prepend(h("p", { class: "ok", role: "status" }, `#${o.no} · ${money(o.total)} · បានលក់ · Sold`));
    }) }, two(km, en));
    side.replaceChildren(h("h2", {}, two("វិក្កយបត្រ", "This sale")), ...lines.map(p => h("div", { class: "line" }, h("span", {}, p.name), h("div", { class: "qty" }, h("button", { onclick: () => add(p, -1), "aria-label": "Less" }, "−"), h("output", {}, cart.get(p.id)), h("button", { onclick: () => add(p, 1), "aria-label": "More" }, "+")), h("b", {}, money(p.price * cart.get(p.id))))),
      h("div", { class: "line total" }, h("span", {}, "សរុប · Total"), h("b", {}, money(total))), h("div", { class: "row" }, pay("សាច់ប្រាក់", "Cash", "cash"), pay("KHQR", "KHQR", "khqr")));
  }
  draw();
}

async function productsPage() {
  const list = await api("products"), owner = user.role === "owner";
  $("page").replaceChildren(h("div", { class: "head" }, h("h1", {}, two("ផលិតផល", "Products")), owner && h("button", { class: "main", onclick: () => productBox() }, two("បន្ថែម", "Add product"))),
    h("div", { class: "rows" }, list.map(p => h(owner ? "button" : "div", { class: "prow" + (p.active ? "" : " off"), onclick: owner ? () => productBox(p) : null }, photo(p), h("span", {}, h("b", {}, p.name), h("small", {}, p.active ? p.detail : "លាក់ · Hidden from the shop")), h("b", {}, money(p.price)), h("span", { class: p.stock <= p.low ? "low" : "" }, `${p.stock}`, h("small", {}, p.stock <= p.low ? "Low stock" : "In stock"))))),
    list.length ? "" : h("p", { class: "muted" }, "មិនទាន់មានផលិតផល · No products yet"));
}

function productBox(p) {
  let picture = "";
  const file = h("input", { type: "file", id: "photo", accept: "image/jpeg,image/png,image/webp", onchange: async () => { try { picture = await shrink(file.files[0]); } catch { say("This file is not a photo"); } } });
  showBox(p ? two("កែផលិតផល", "Change product") : two("ផលិតផលថ្មី", "New product"), form([field("ឈ្មោះ", "Name", "name", { required: true, maxlength: 80, value: p?.name }), field("ពណ៌នា", "Details", "detail", { maxlength: 200, value: p?.detail }),
    h("div", { class: "row" }, field("តម្លៃ ($)", "Price", "price", { type: "number", step: "0.01", min: 0, required: true, value: p ? (p.price / 100).toFixed(2) : null }), field("ស្តុក", "Stock", "stock", { type: "number", min: 0, required: true, value: p ? p.stock : 0 }), field("ព្រមាន", "Warn at", "low", { type: "number", min: 0, required: true, value: p ? p.low : 5 })),
    h("label", {}, two("រូបថត", "Photo"), file), h("label", { class: "check" }, h("input", { type: "checkbox", name: "active", checked: p ? !!p.active : true }), h("span", {}, two("បង្ហាញក្នុងហាង", "Show in the shop")))],
    two("រក្សាទុក", "Save"), async v => { await api(p ? "product/" + p.id : "products", { name: v.name, detail: v.detail, price: cents(v.price), stock: Number(v.stock), low: Number(v.low), active: !!v.active, photo: picture }); $("box").close(); await open("products"); }));
}
// Makes a phone photo smaller before sending it.
async function shrink(file) {
  const b = await createImageBitmap(file), k = Math.min(1, 1000 / Math.max(b.width, b.height));
  const c = h("canvas", { width: Math.round(b.width * k), height: Math.round(b.height * k) });
  c.getContext("2d").drawImage(b, 0, 0, c.width, c.height);
  return c.toDataURL("image/jpeg", 0.85);
}

async function staff() {
  const list = await api("staff");
  $("page").replaceChildren(h("div", { class: "head" }, h("h1", {}, two("បុគ្គលិក", "Staff")), h("button", { class: "main", onclick: () => showBox(two("បុគ្គលិកថ្មី", "New staff"), form([field("ឈ្មោះ", "Name", "name", { required: true }), field("ឈ្មោះចូលគណនី", "Username", "username", { required: true, autocomplete: "off" }), field("ពាក្យសម្ងាត់", "Password, 10 characters or more", "password", { type: "password", required: true, minlength: 10, autocomplete: "new-password" }),
    h("label", {}, two("តួនាទី", "Role"), h("select", { name: "role" }, h("option", { value: "staff" }, "បុគ្គលិក · Staff"), h("option", { value: "owner" }, "ម្ចាស់ · Owner")))], two("បន្ថែម", "Add"), async v => { await api("staff", v); $("box").close(); await open("staff"); })) }, two("បន្ថែម", "Add staff"))),
    h("div", { class: "rows" }, list.map(s => h("div", { class: "prow" + (s.active ? "" : " off") }, h("span", {}, h("b", {}, s.name), h("small", {}, s.username)), h("span", {}, s.role === "owner" ? "ម្ចាស់ · Owner" : "បុគ្គលិក · Staff"), act(s.active ? "បិទ" : "បើក", s.active ? "Switch off" : "Switch on", "", "staff-active/" + s.id, { active: !s.active }, staff)))));
}

async function report() {
  const r = await api("report"), max = Math.max(1, ...r.days.map(d => d.total));
  $("page").replaceChildren(h("h1", {}, two("ថ្ងៃនេះ", "Today, " + r.day)), h("div", { class: "nums" }, h("div", {}, h("b", {}, money(r.sales.total)), two("ចំណូល", "Sales, paid")), h("div", {}, h("b", {}, r.sales.n), two("ការលក់", "Paid orders")), h("div", {}, h("b", {}, money(r.unpaid.total)), two("មិនទាន់បង់", `Not paid yet, ${r.unpaid.n} orders`))),
    h("div", { class: "cols" }, h("section", {}, h("h2", {}, two("៧ ថ្ងៃចុងក្រោយដែលមានការលក់", "Last 7 days with sales")), r.days.map(d => h("div", { class: "line" }, h("span", {}, d.day.slice(5)), h("progress", { max, value: d.total }), h("b", {}, money(d.total))))),
      h("section", {}, h("h2", {}, two("លក់ដាច់", "Best sellers today")), r.top.map(t => h("div", { class: "line" }, h("span", {}, t.name), h("b", {}, t.qty)))),
      h("section", {}, h("h2", {}, two("ត្រូវទិញបន្ថែម", "Buy soon")), r.low.length ? r.low.map(t => h("div", { class: "line" }, h("span", {}, t.name), h("b", { class: "low" }, t.stock))) : h("p", { class: "muted" }, "គ្រប់គ្រាន់ · Enough stock"))),
    h("h2", {}, two("ការផ្លាស់ប្តូរថ្មីៗ", "Latest changes")), h("div", { class: "rows small" }, r.log.map(l => h("div", { class: "line" }, h("span", {}, l.what), h("small", {}, l.who + " · " + new Date(l.at).toLocaleString("en-GB", { dateStyle: "short", timeStyle: "short" }))))));
}

async function settings() {
  const s = await api("settings");
  $("page").replaceChildren(h("section", { class: "panel narrow" }, h("h1", {}, two("ការកំណត់ហាង", "Shop settings")), h("p", {}, "អាសយដ្ឋាន · Address: ", h("a", { href: "customer.html", target: "_blank" }, "customer.html")),
    form([field("ឈ្មោះហាង", "Shop name", "name", { required: true, maxlength: 60, value: s.name }), field("អំពីហាង", "One sentence about the shop", "about", { maxlength: 200, value: s.about }), field("ទំនាក់ទំនង", "Place, phone or Telegram", "contact", { maxlength: 100, value: s.contact }), field("ពណ៌", "Colour", "color", { type: "color", value: s.color }),
      h("label", { class: "check" }, h("input", { type: "checkbox", name: "open", checked: !!s.open }), h("span", {}, two("ទទួលការកុម្ម៉ង់", "Taking orders now")))], two("រក្សាទុក", "Save"), async v => { await api("settings", { ...v, open: !!v.open }); say(""); await start(); })), h("section", { class: "panel narrow", id: "telegram" }));
  await telegramPanel();
}

// New online orders can also go to the shop's own Telegram group.
async function telegramPanel() {
  const t = await api("telegram"), title = h("h2", {}, two("ការកុម្ម៉ង់ថ្មីតាម Telegram", "New orders in Telegram"));
  if (!$("telegram")) return;
  if (!t.ready) return $("telegram").replaceChildren(title, h("p", { class: "muted" }, two("បិទ", "Off. The person who runs the system adds a bot first.")));
  if (t.chat) return $("telegram").replaceChildren(title, h("p", { class: "ok" }, two("បើក៖ " + t.chat, "On. Everyone in this chat sees the customer’s name and phone.")), act("បិទ", "Switch off", "", "telegram-off", {}, telegramPanel));
  $("telegram").replaceChildren(title, h("button", { class: "main", onclick: e => once(e.currentTarget, say, async () => {
    const l = await api("telegram-link", {});
    $("telegram").replaceChildren(title, h("p", {}, two("1. ជ្រើសក្រុមរបស់ហាង", "Choose the shop’s group. Everyone in it will see the customer’s name and phone.")),
      h("div", { class: "row" }, h("a", { href: l.group, target: "_blank", rel: "noopener" }, two("ក្រុម", "A group")), h("a", { href: l.me, target: "_blank", rel: "noopener" }, two("តែខ្ញុំ", "Only me"))),
      h("p", {}, two("2. ត្រឡប់មកវិញ រួចចុច", "Come back here and press")), act("ពិនិត្យ", "Check", "main", "telegram-check", {}, telegramPanel));
  }) }, two("ភ្ជាប់", "Connect")));
}

async function shops() {
  const list = await api("shops");
  $("page").replaceChildren(h("div", { class: "head" }, h("h1", {}, two("ហាងទាំងអស់", "All shops")), h("button", { class: "main", onclick: () => showBox(two("ហាងថ្មី", "New shop"), form([field("ឈ្មោះហាង", "Shop name", "name", { required: true }), field("អាសយដ្ឋានហាង", "Address, such as sok-coffee", "slug", { required: true }), field("ម្ចាស់ហាង", "Owner’s name", "owner", { required: true }), field("ឈ្មោះចូលគណនី", "Owner’s username", "username", { required: true, autocomplete: "off" }), field("ពាក្យសម្ងាត់ដំបូង", "First password, the owner changes it", "password", { type: "password", required: true, minlength: 10, autocomplete: "new-password" })],
    two("បើកហាង", "Open the shop"), async v => { await api("shops", v); $("box").close(); await open("shops"); })) }, two("បន្ថែម", "Add shop"))),
    h("div", { class: "rows" }, list.map(s => h("a", { class: "prow", href: "customer.html", target: "_blank" }, h("span", {}, h("b", {}, s.name), h("small", {}, "/s/" + s.slug)), h("span", {}, s.open ? "បើក · Open" : "បិទ · Closed")))));
}

function password() {
  showBox(two("ប្តូរពាក្យសម្ងាត់", "Change my password"), form([field("ពាក្យសម្ងាត់ចាស់", "Old password", "old", { type: "password", required: true, autocomplete: "current-password" }), field("ពាក្យសម្ងាត់ថ្មី", "New password, 10 characters or more", "new", { type: "password", required: true, minlength: 10, autocomplete: "new-password" })], two("ប្តូរ", "Change"), async v => { await api("my-password", v); $("box").close(); }));
}
function showBox(title, content) {
  $("box").replaceChildren(h("div", { class: "head" }, h("h2", {}, title), h("button", { onclick: () => $("box").close(), "aria-label": "Close" }, "បិទ")), content);
  $("box").append($("msg")); $("box").onclose = () => { document.body.append($("msg")); };
  $("box").showModal();
}
function confirmBox(km, en, work) {
  showBox(two(km, en), h("div", { class: "row" }, h("button", { class: "main", onclick: e => once(e.currentTarget, say, async () => { await work(); $("box").close(); }) }, two("បាទ/ចាស", "Yes")), h("button", { onclick: () => $("box").close() }, two("ទេ", "No"))));
}
start().catch(e => say(e.message));
})();
