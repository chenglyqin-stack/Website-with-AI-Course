// Shared pictures: icons, the sample cafe page, and the system map.
const ICONS = {
  phone: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18.5h2"/>',
  tablet: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M11 18h2"/>',
  computer: '<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',
  eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  share: '<path d="M4 12v8h16v-8M12 15V3M8 7l4-4 4 4"/>',
  person: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16 7l3 3"/>',
  shield: '<path d="M12 2l8 3v7c0 5-4 8-8 10-4-2-8-5-8-10V5z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
  copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
  upload: '<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>',
  search: '<circle cx="10.5" cy="10.5" r="7"/><path d="M16 16l5 5"/>',
  pin: '<path d="M12 22s7-7 7-12a7 7 0 0 0-14 0c0 5 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/>',
  home: '<path d="M3 11l9-8 9 8v10h-6v-6H9v6H3z"/>',
  server: '<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h.01M7 16.5h.01"/>',
  gear: '<circle cx="12" cy="12" r="3.2"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l2.8 2.8M16.2 16.2L19 19M19 5l-2.8 2.8M7.8 16.2L5 19"/>',
  database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
  check: '<path d="M4 12.5l5 5L20 6.5"/>',
  book: '<path d="M12 6c-2-1.6-5-2-9-2v14c4 0 7 .4 9 2 2-1.6 5-2 9-2V4c-4 0-7 .4-9 2zM12 6v14"/>',
  slides: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M12 16v4M8 20h8M10.5 7.5v5l4-2.5z"/>',
  hand: '<path d="M9 11V5a1.6 1.6 0 0 1 3.2 0v5l5 1.2c1.300.3 2 1.400 1.800 2.700L18.300 20H10.500L6 14.500c-.8-1 .5-2.300 1.500-1.600z"/>',
  full: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
  code: '<path d="M8 6l-6 6 6 6M16 6l6 6-6 6M13.500 4l-3 16"/>',
  disk: '<path d="M4 3h13l4 4v14H3V4a1 1 0 0 1 1-1zM7 3v6h9V3M7 21v-7h10v7"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  route: '<circle cx="5" cy="19" r="2.500"/><circle cx="19" cy="5" r="2.500"/><path d="M7.500 19H16a3.500 3.500 0 0 0 0-7H8a3.500 3.500 0 0 1 0-7h8.500"/>',
  page: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M5 9h14M9 13h6M9 17h6"/>',
  cart: '<circle cx="9" cy="20" r="1.500"/><circle cx="18" cy="20" r="1.500"/><path d="M2 3h3l2.500 12h11.500l2-8H6"/>',
  till: '<rect x="3" y="12" width="18" height="9" rx="1.500"/><path d="M6 12V7h8v5M8 3h10v4M17 7v5M10 16.500h4"/>',
  list: '<path d="M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
  pen: '<path d="M4 20l1-5L16 4l4 4L9 19zM13.500 6.500l4 4"/>',
  photo: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.800"/><path d="M4 18l5-4 3 2 4-5 4 5"/>',
  camera: '<path d="M3 8h4l2-3h6l2 3h4v12H3z"/><circle cx="12" cy="13.500" r="3.500"/>',
  money: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.800"/><path d="M5.500 12h.01M18.500 12h.01"/>',
  close: '<path d="M5 5l14 14M19 5L5 19"/>'
};

const icon = name => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]}</svg>`;
const pair = (km, en) => `<span class="k" lang="km">${km}</span><span class="en" lang="en">${en}</span>`;

// The sample cafe. "mark" names the part to point at; the rest of the page fades.
function cafe(mark) {
  const on = part => `data-part="${part}"` + (part === mark ? ' data-on' : "");
  const cards = [
    ["អេសប្រេសសូ", "Espresso", "1.50", "50% 40%"],
    ["ឡាតេ", "Latte", "2.25", "20% 60%"],
    ["កាពូជីណូ", "Cappuccino", "2.25", "80% 30%"],
    ["អាមេរិកាណូ", "Americano", "1.75", "60% 90%"]
  ];
  return `<div class="ms ${mark ? "fx" : ""}">
    <div class="mh" ${on("header")}><b>Kafe Sample</b><span class="mn"><i>ម៉ឺនុយ</i><i>រូបថត</i><i>ទីតាំង</i></span><span class="bg">☰</span></div>
    <div class="mr" ${on("hero")}><div><h4><span>កាហ្វេឆុងថ្មីៗ រាល់ព្រឹក</span></h4><p><span>កុម្ម៉ង់មុន មកដល់យកបានភ្លាម។</span></p><span class="mb" ${on("button")}>កុម្ម៉ង់ឥឡូវ</span></div><img src="img/coffee.jpg" alt=""></div>
    <div class="mg">${cards.map(([km, en, price, at], n) => `<div class="mc" data-part="card" ${mark === "card" && n === 0 ? "data-on" : ""}><img src="img/coffee.jpg" alt="" style="object-position:${at}"><b><span>${km}</span></b><small><span>${en}</span></small><strong><span>$${price}</span></strong></div>`).join("")}</div>
    <div class="mf" ${on("form")}><b>កុម្ម៉ង់មុន</b><label>ឈ្មោះ<span>Dara</span></label><label>លេខទូរស័ព្ទ<span>012 345 678</span></label><span class="mb">ផ្ញើការកុម្ម៉ង់</span></div>
    <div class="mo" ${on("footer")}><span>Kafe Sample</span><span>បើក 6:00 ដល់ 18:00</span><span>Telegram</span></div>
  </div>`;
}

// The system map: customer, domain, security, the hosting with its three parts, then the two saved copies.
// marks: the parts in orange. who: the person using it.
function systemMap(marks = [], who = ["ភ្ញៀវ", "Customer"]) {
  const node = (id, pic, name, sub) => `<div class="nd ${marks.includes(id) ? "on" : ""}">${icon(pic)}<b>${name}</b><small>${sub}</small></div>`;
  return `<div class="sys">
    <div class="top3"><div class="nd">${icon("phone")}<b>${who[0]}</b><small>${who[1]}</small></div><i>→</i>${node("domain", "home", "Domain", "ឈ្មោះគេហទំព័រ")}<i>→</i>${node("firewall", "shield", "Security", "Firewall + HTTPS")}</div>
    <i class="dn">↓</i>
    <div class="hst ${marks.includes("hosting") ? "on" : ""}">
      <div class="hl">${icon("server")}<b>Hosting + Server</b><small>បើក 24 ម៉ោង</small></div>
      <div class="top3">${node("frontend", "eye", "Frontend", "ភ្ញៀវមើលឃើញ")}<i>⇄</i>${node("backend", "gear", "Backend", "គិត និងពិនិត្យ")}<i>⇄</i>${node("database", "database", "Database", "រក្សាទុកទិន្នន័យ")}</div>
    </div>
    <div class="two"><i>↓</i><i>↓</i>${node("github", "code", "GitHub", "រក្សាទុកកូដ")}${node("backup", "disk", "Backup", "ចម្លងទិន្នន័យ")}</div>
  </div>`;
}

// The databases of the sample cafe. A row with "to" is a link to another table.
const PRODUCTS = { name: ["ផលិតផល និងស្តុក", "Products and stock"], rows: [{ text: ["ឈ្មោះ", "Name"] }, { text: ["តម្លៃ", "Price"] }, { text: ["ស្តុក", "Stock"] }] };
const STAFF = { name: ["បុគ្គលិក", "Staff"], rows: [{ text: ["ឈ្មោះ", "Name"] }, { text: ["តួនាទី", "Role"] }] };
const TABLES = {
  shop: [
    { name: ["ភ្ញៀវ", "Customers"], rows: [{ text: ["ឈ្មោះ", "Name"] }, { text: ["លេខទូរស័ព្ទ", "Phone"] }] },
    { name: ["ការកុម្ម៉ង់", "Orders"], rows: [{ text: ["ម៉ោង", "Time"] }, { text: ["តម្លៃសរុប", "Total"] }, { text: ["ស្ថានភាព", "Status"] }, { to: ["ភ្ញៀវ", "Customers"] }, { to: ["បុគ្គលិក", "Staff"] }] },
    STAFF,
    { name: ["ក្នុងការកុម្ម៉ង់", "Order items"], rows: [{ text: ["ចំនួន", "Quantity"] }, { text: ["តម្លៃថ្ងៃលក់", "Price that day"] }, { to: ["ការកុម្ម៉ង់", "Orders"] }, { to: ["ផលិតផល", "Products"] }] },
    PRODUCTS
  ],
  pos: [
    STAFF,
    { name: ["ការលក់", "Sales"], rows: [{ text: ["ម៉ោង", "Time"] }, { text: ["តម្លៃសរុប", "Total"] }, { to: ["បុគ្គលិក", "Staff"] }] },
    { name: ["ការបង់ប្រាក់", "Payments"], rows: [{ text: ["សាច់ប្រាក់ ឬ KHQR", "Cash or KHQR"] }, { text: ["ចំនួនលុយ", "Amount"] }, { to: ["ការលក់", "Sales"] }] },
    { name: ["ក្នុងការលក់", "Sale items"], rows: [{ text: ["ចំនួន", "Quantity"] }, { text: ["តម្លៃថ្ងៃលក់", "Price that day"] }, { to: ["ការលក់", "Sales"] }, { to: ["ផលិតផល", "Products"] }] },
    PRODUCTS
  ]
};
const databaseDiagram = kind => `<div class="db">${TABLES[kind].map(t => `<div class="tb"><b>${pair(...t.name)}</b>${t.rows.map(r =>
  `<span class="${r.to ? "to" : "fd"}">${r.to ? pair("→ " + r.to[0], r.to[1]) : pair(...r.text)}</span>`).join("")}</div>`).join("")}</div>`;

// Turns the {{...}} marks used in words.js into real HTML.
const picture = vis => vis
  .replace(/{{t:(.*?)\|(.*?)}}/g, (_, km, en) => pair(km, en))
  .replace(/{{i:(\w+)}}/g, (_, name) => icon(name))
  .replace(/{{cafe(?::(\w+))?}}/g, (_, part) => cafe(part))
  .replace(/{{db}}/g, () => databaseDiagram("shop"))
  .replace(/{{sys:([\w,]+)}}/g, (_, parts) => systemMap(parts.split(",")));
