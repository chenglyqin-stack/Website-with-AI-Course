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

const slug = "sala-tea";
if (!slug) location.replace("/admin");
let shop, products;
const cart = new Map();

async function load() {
  ({ shop, products } = await api("shop/" + slug));
  document.title = shop.name;
  document.documentElement.style.setProperty("--main", shop.color);
  $("name").textContent = shop.name;
  const lead = products.find(p => p.photo);
  $("hero").replaceChildren(h("div", {}, h("h1", {}, shop.name), h("p", {}, shop.about), !shop.open && h("p", { class: "closed" }, "ហាងបិទ · Closed now")), lead ? h("img", { src: "../tea/img/" + lead.photo, alt: lead.name }) : "");
  $("foot").textContent = shop.contact;
  draw();
}

function change(p, by) {
  const n = Math.max(0, Math.min(p.stock, (cart.get(p.id) || 0) + by));
  if (n) cart.set(p.id, n); else cart.delete(p.id);
  draw();
}

function draw() {
  $("products").replaceChildren(...products.map(p => {
    const n = cart.get(p.id) || 0;
    return h("article", { class: "item" }, photo(p), h("div", {}, h("b", {}, p.name), h("small", {}, p.detail)), h("strong", {}, money(p.price)),
      p.stock ? h("div", { class: "qty" }, n > 0 && h("button", { onclick: () => change(p, -1), "aria-label": "Less " + p.name }, "−"), n > 0 && h("output", {}, n),
        h("button", { class: "add", onclick: () => change(p, 1), disabled: !shop.open || n >= p.stock, "aria-label": "Add " + p.name }, n ? "+" : "ដាក់ចូល · Add")) : h("small", { class: "out" }, "អស់ · Sold out"));
  }));
  const lines = products.filter(p => cart.has(p.id));
  const total = lines.reduce((s, p) => s + p.price * cart.get(p.id), 0);
  $("count").textContent = lines.length ? `${[...cart.values()].reduce((a, b) => a + b)} · ${money(total)}` : "";
  // Keep the form while the cart changes, so typed words are not lost.
  if (!$("form")) $("cart").replaceChildren(h("h2", {}, two("ការកុម្ម៉ង់របស់អ្នក", "Your order")), h("div", { id: "lines" }), form());
  $("lines").replaceChildren(...lines.map(p => h("div", { class: "line" }, h("span", {}, `${cart.get(p.id)} × ${p.name}`), h("b", {}, money(p.price * cart.get(p.id))))),
    lines.length ? h("div", { class: "line total" }, h("span", {}, "សរុប · Total"), h("b", {}, money(total))) : h("p", { class: "muted" }, "ជ្រើសផលិតផលខាងលើ · Choose something above"));
  $("form").hidden = !lines.length;
}

function form() {
  const say = t => $("msg").textContent = t;
  return h("form", { id: "form", onsubmit: e => {
    e.preventDefault();
    once($("send"), say, async () => {
      const f = Object.fromEntries(new FormData($("form")));
      const o = await api("order/" + slug, { ...f, items: [...cart].map(([id, qty]) => ({ id, qty })) });
      cart.clear();
      $("cart").replaceChildren(h("div", { class: "thanks" }, h("h2", {}, two("ហាងបានទទួលការកុម្ម៉ង់", "The shop has your order")), h("p", { class: "number" }, "#" + o.no), h("p", {}, `${money(o.total)} · បង់ប្រាក់ពេលមកយក · Pay when you pick up`),
        h("button", { onclick: () => { $("cart").replaceChildren(); load(); } }, two("កុម្ម៉ង់ម្តងទៀត", "Order again"))));
      $("cart").scrollIntoView({ block: "center" });
    });
  } },
    h("label", {}, two("ឈ្មោះ", "Name"), h("input", { name: "name", required: true, maxlength: 60, autocomplete: "name" })),
    h("label", {}, two("លេខទូរស័ព្ទ", "Phone"), h("input", { name: "phone", type: "tel", required: true, maxlength: 20, autocomplete: "tel" })),
    h("label", {}, two("កំណត់ចំណាំ", "Note, if any"), h("input", { name: "note", maxlength: 300 })),
    h("button", { class: "main", id: "send" }, two("ផ្ញើការកុម្ម៉ង់", "Send the order")), h("p", { id: "msg", class: "error", role: "alert" }));
}
demoChanged = () => { if (!cart.size && !$("cart").querySelector(".thanks")) load(); };
load().catch(e => $("hero").replaceChildren(h("p", {}, e.message)));
})();
