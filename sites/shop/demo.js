// A sample of the coHub shop system that runs in the browser, for the class only.
// It keeps its made-up records in this browser. A real shop needs the real system with its own server and database.
let demoChanged = () => {};
const demoApi = (() => {
  const KEY = "cohub-sala-tea-1";
  const day = (back = 0) => { const d = new Date(); d.setDate(d.getDate() - back); return d.toLocaleDateString("en-CA"); };
  const fresh = () => {
    const P = (id, name, detail, price, stock, photo) => ({ id, name, detail, price, stock, low: 5, active: 1, photo });
    const products = [P(1, "តែទឹកដោះគោ", "Milk tea", 150, 20, "coffee.jpg"), P(2, "តែទឹកដោះគោស្រស់", "Fresh milk tea", 180, 16, "milktea.jpg"),
      P(3, "កាកាវទឹកដោះគោ", "Cocoa milk", 200, 12, "cocoa.jpg"), P(4, "តែខ្មៅ", "Black tea", 100, 30, "blacktea.jpg"), P(5, "នំក្រូសង់", "Croissant", 160, 4, "croissant.jpg")];
    const O = (no, back, customer, phone, status, paid, ids) => ({ id: no, no, day: day(back), customer, phone, note: "", status, paid, staff: status === "new" ? "" : "Dara",
      items: ids.map(([id, qty]) => ({ product_id: id, name: products[id - 1].name, price: products[id - 1].price, qty })), total: ids.reduce((s, [id, q]) => s + products[id - 1].price * q, 0) });
    return { next: 25, products, shop: { slug: "sala-tea", name: "តែសាលា · Sala Tea", about: "កុម្ម៉ង់មុន យកបានភ្លាម · Order first, pick up with no waiting", contact: "ផ្លូវគំរូ លេខ 10 ភ្នំពេញ · 10 Sample Street", color: "#5B2F1E", open: true },
      orders: [O(15, 3, "", "", "done", "cash", [[1, 6], [5, 2]]), O(17, 2, "", "", "done", "khqr", [[1, 9], [3, 2]]), O(20, 1, "", "", "done", "cash", [[2, 7], [4, 3]]), O(22, 0, "Bopha", "010 000 222", "done", "khqr", [[1, 3], [5, 1]]), O(23, 0, "Vanna", "011 000 333", "making", "khqr", [[3, 2]]), O(24, 0, "Sreymom", "015 000 444", "ready", "", [[2, 1], [4, 1]])],
      staff: [{ id: 1, name: "Dara", username: "dara", role: "owner", active: 1 }, { id: 2, name: "Sokha", username: "sokha", role: "staff", active: 1 }], log: [] };
  };
  let memory;
  const read = () => { try { const v = localStorage.getItem(KEY); if (v) return JSON.parse(v); } catch {} return memory || (memory = fresh()); };
  const write = s => { memory = s; try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {} };
  addEventListener("storage", e => { if (e.key === KEY || e.key === null) demoChanged(); });
  const no = (m, status = 409) => { throw Object.assign(new Error(m), { status }); };
  const user = s => ({ name: "Dara", role: "owner", shop: s.shop.name, slug: s.shop.slug, host: false });
  const note = (s, what) => s.log.unshift({ who: "Dara", what, at: Date.now() });
  function make(s, body, extra) {
    const items = body.items.map(({ id, qty }) => {
      const p = s.products.find(x => x.id === id && x.active);
      if (!p || !(qty > 0)) no("Please choose the products again");
      if (p.stock < qty) no("Only " + p.stock + " left: " + p.name);
      return { product_id: id, name: p.name, price: p.price, qty };
    });
    if (!items.length) no("Please choose at least 1 item");
    items.forEach(i => s.products.find(p => p.id === i.product_id).stock -= i.qty);
    const n = s.next++, o = { id: n, no: n, day: day(), note: "", customer: "", phone: "", items, total: items.reduce((a, i) => a + i.price * i.qty, 0), ...extra };
    s.orders.push(o);
    return { no: n, total: o.total };
  }
  const change = (s, p, b) => { Object.assign(p, { name: b.name, detail: b.detail, price: b.price, stock: b.stock, low: b.low, active: b.active ? 1 : 0 }); if (b.photo) p.photo = b.photo; };
  return async (where, body) => {
    const s = read(), [what, id] = where.split("/"), order = s.orders.find(o => o.id === Number(id));
    const save = v => { write(s); return v || {}; };
    switch (what) {
      case "me": return { user: user(s) };
      case "shop": return { shop: s.shop, products: s.products.filter(p => p.active) };
      case "order": {
        if (!s.shop.open) no("ហាងបិទ · The shop is closed now");
        if (!/^\+?[0-9 ]{8,20}$/.test(body.phone)) no("សូមពិនិត្យលេខទូរស័ព្ទ · Please check the phone number");
        return save(make(s, body, { customer: body.name, phone: body.phone, note: body.note, status: "new", paid: "", staff: "" }));
      }
      case "products": if (!body) return s.products;
        { const p = { id: Math.max(...s.products.map(x => x.id)) + 1 }; change(s, p, body); s.products.push(p); note(s, "New product: " + p.name); return save(); }
      case "product": { const p = s.products.find(x => x.id === Number(id)); change(s, p, body); note(s, "Changed product: " + p.name); return save(); }
      case "orders": return s.orders.filter(o => ["new", "making", "ready"].includes(o.status) || o.day === day()).sort((a, b) => b.id - a.id);
      case "pos": return save(make(s, body, { status: "done", paid: body.paid, staff: "Dara" }));
      case "order-status":
        if (body.status === "done" && !order.paid) no("Mark the order as paid first");
        if (body.status === "cancelled") order.items.forEach(i => s.products.find(p => p.id === i.product_id).stock += i.qty);
        note(s, `Order ${order.no}: ${order.status} to ${body.status}`); order.status = body.status; order.staff = "Dara"; return save();
      case "order-paid": order.paid = body.paid; note(s, `Order ${order.no} paid by ${body.paid}`); return save();
      case "staff": if (!body) return s.staff; s.staff.push({ id: s.staff.length + 1, name: body.name, username: body.username, role: body.role, active: 1 }); return save();
      case "staff-active": s.staff.find(x => x.id === Number(id)).active = body.active ? 1 : 0; return save();
      case "settings": if (!body) return s.shop; Object.assign(s.shop, { name: body.name, about: body.about, contact: body.contact, color: body.color, open: body.open }); return save();
      case "telegram": return { ready: false };
      case "my-password": no("This sample has no passwords");
      case "reset": write(fresh()); return {};
      case "report": {
        const good = s.orders.filter(o => o.status !== "cancelled"), t = day(), sum = l => ({ total: l.reduce((a, o) => a + o.total, 0), n: l.length }), days = {}, top = {};
        good.filter(o => o.paid).forEach(o => days[o.day] = (days[o.day] || 0) + o.total);
        good.filter(o => o.day === t).forEach(o => o.items.forEach(i => top[i.name] = (top[i.name] || 0) + i.qty));
        return { day: t, sales: sum(good.filter(o => o.day === t && o.paid)), unpaid: sum(good.filter(o => !o.paid)), days: Object.keys(days).sort().slice(-7).map(d => ({ day: d, total: days[d] })),
          top: Object.entries(top).map(([name, qty]) => ({ name, qty })).sort((a, b) => b.qty - a.qty).slice(0, 5), low: s.products.filter(p => p.active && p.stock <= p.low), log: s.log.slice(0, 20) };
      }
    }
    no("Not in this sample", 404);
  };
})();
