// Pages, moving between them, and the practice. All words live in content.js and words.js.
{
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const view = $("#view");
const both = ([km, en]) => pair(km, en);
const byId = (list, id) => list.find(x => x.id === id);
const escape = s => s.replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const calm = matchMedia("(prefers-reduced-motion: reduce)");

// Small things the browser remembers for this student: plan answers and ticks.
const memory = {
  get(key) { try { return JSON.parse(localStorage.getItem("wai-" + key)) ?? {}; } catch { return {}; } },
  set(key, value) { try { localStorage.setItem("wai-" + key, JSON.stringify(value)); } catch { /* works without it */ } }
};

const NAV = [
  { id: "lessons", icon: "slides", km: "មេរៀន", en: "Lessons" },
  { id: "practice", icon: "hand", km: "លំហាត់", en: "Practice" },
  { id: "words", icon: "book", km: "ពាក្យ", en: "Words" },
  { id: "prompts", icon: "chat", km: "និយាយទៅ AI", en: "Say to AI" },
  { id: "check", icon: "check", km: "ពិនិត្យ", en: "Check" }
];

/* ---------- Shared pieces ---------- */

const stepTag = id => {
  const s = byId(STEPS, id);
  return s ? `<span class="tag ${s.id}">${s.name}</span>` : `<span class="tag all">5 ជំហាន · All 5 steps</span>`;
};
// [to fill in] is for the AI to write, so it keeps its brackets.
const blanks = text => text.replace(/\[(?!ត្រូវបំពេញ|to fill in)(.+?)\]/g, "<mark>$1</mark>");
const sayLines = ([km, en]) => `<div class="line"><p lang="km">${blanks(km)}</p><button type="button" data-text="${escape(km)}">${icon("copy")}ចម្លង</button></div>
    <div class="line"><p lang="en">${blanks(en)}</p><button type="button" data-text="${escape(en)}">${icon("copy")}Copy</button></div>`;

function promptCard(id, level = "h3") {
  const p = byId(PROMPTS, id);
  return `<article class="prompt ${p.step}">
    <${level}>${both(p.title)}</${level}>
    <div class="line"><p lang="km">${blanks(p.km)}</p><button type="button" data-copy="${id}" data-lang="km">${icon("copy")}ចម្លង</button></div>
    <div class="line"><p lang="en">${blanks(p.en)}</p><button type="button" data-copy="${id}" data-lang="en">${icon("copy")}Copy</button></div>
  </article>`;
}

let toastTimer;
function toast(text) {
  const t = $("#toast");
  t.innerHTML = text;
  t.classList.add("on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("on"), 2200);
}

async function copy(text) {
  let done = true;
  try { await navigator.clipboard.writeText(text); } catch {
    const box = Object.assign(document.createElement("textarea"), { value: text, readOnly: true });
    box.style.cssText = "position:fixed;opacity:0";
    document.body.append(box);
    box.select();
    done = document.execCommand("copy");
    box.remove();
  }
  toast(done ? pair("ចម្លងហើយ។ ដាក់វាក្នុង AI", "Copied. Paste it into the AI") : pair("ចម្លងមិនបាន។ សូមជ្រើសអក្សរ ហើយចម្លងដោយដៃ", "Could not copy. Select the text and copy it by hand"));
}

// Device pictures are drawn at their real width, then scaled to the space they have.
function fit(root = view) {
  $$(".fr[data-w]", root).forEach(frame => {
    const inner = frame.firstElementChild, width = +frame.dataset.w;
    if (!frame.clientWidth) return;
    const scale = frame.clientWidth / width;
    inner.style.width = width + "px";
    inner.style.transform = `scale(${scale})`;
    if (!frame.closest(".phones, .stage")) frame.style.height = inner.offsetHeight * scale + (frame.offsetHeight - frame.clientHeight) + "px";
  });
  $$(".deck iframe", root).forEach(f => { f.style.transform = `scale(${f.parentElement.clientWidth / 1280})`; });
}

/* ---------- Home and lessons ---------- */

const planSheet = [
  ["លក់អ្វី", "What we sell", "កាហ្វេ", "Coffee"],
  ["ភ្ញៀវ", "Customer", "បុគ្គលិកការិយាល័យ", "Office staff"],
  ["បញ្ហា", "Problem", "រង់ចាំជួរយូរ", "A long line"],
  ["ភ្ញៀវធ្វើ", "One action", "កុម្ម៉ង់មុន", "Order first"]
];

function lessonRow(l) {
  return `<li><a href="#lesson-${l.n}">
    <b class="num">${l.n}</b>
    <span class="name">${both(l.title)}</span>
    <span class="does">${both(l.does)}</span>
    <span class="state ${l.slides ? "ready" : ""}">${l.slides ? icon("slides") + pair("មើលស្លាយ", "Open slides") : pair("ស្លាយមកដល់ឆាប់ៗ", "Slides coming soon")}</span>
  </a></li>`;
}

function homePage() {
  const groups = [];
  LESSONS.forEach(l => {
    const last = groups[groups.length - 1];
    last && last.step === l.step ? last.items.push(l) : groups.push({ step: l.step, items: [l] });
  });
  return `
  <section class="hero">
    <div class="intro">
      <h1>${pair("គេហទំព័រជាមួយ AI", "Website with AI Course")}</h1>
      <p>${pair("ចុចជំហាននីមួយៗ ដើម្បីមើលហាងកាហ្វេមួយ ក្លាយជាគេហទំព័រ។", "Tap each step to see a cafe become a website.")}</p>
    </div>
    <div class="stage vis" data-step="5">
      <div class="url">${icon("shield")}<span></span></div>
      <div class="screen">
        <div class="fr pc" data-w="1000"><div class="fi">${cafe()}</div></div>
        <div class="sheet">${planSheet.map(([km, en, a, b]) => `<div><small>${km} · ${en}</small>${pair(a, b)}</div>`).join("")}</div>
      </div>
      <div class="fr ph" data-w="390"><div class="fi">${cafe()}</div></div>
      <ul class="ticks"><li>${icon("check")}${pair("ទូរស័ព្ទ", "Phone")}</li><li>${icon("check")}${pair("កុម្ម៉ង់បាន", "Orders work")}</li></ul>
    </div>
    <div class="steps" role="group" aria-label="5 steps">
      ${STEPS.map((s, i) => `<button type="button" class="${s.id}" data-go="${i + 1}" aria-pressed="${i === 4}"><b>${s.name}</b>${both(s.does)}</button>`).join("")}
    </div>
  </section>
  <section class="page" id="lesson-list">
    <h2>${pair("8 មេរៀន", "8 lessons")}</h2>
    <div class="lessons">${groups.map(g => `<div class="group ${g.step}">${stepTag(g.step)}<ol>${g.items.map(lessonRow).join("")}</ol></div>`).join("")}</div>
  </section>`;
}

const URLS = ["ផែនការ · Plan", "គំនូស · Drawing", "ក្នុងកុំព្យូទ័ររបស់អ្នក · On your computer", "កំពុងសាក · Testing", "https://yourshop.com"];
let tour;
function showStep(n) {
  const stage = $(".stage");
  if (!stage) return clearInterval(tour);
  stage.dataset.step = n;
  $(".url span", stage).textContent = URLS[n - 1];
  $$(".steps button").forEach((b, i) => b.setAttribute("aria-pressed", i + 1 === n));
  const strip = $(".steps"), button = strip.children[n - 1]; // on a phone the steps scroll sideways
  strip.scrollLeft = button.offsetLeft - strip.offsetLeft - (strip.clientWidth - button.offsetWidth) / 2;
  fit();
}
function startHome() {
  clearInterval(tour);
  if (calm.matches) return showStep(5);
  let n = 1;
  showStep(n);
  tour = setInterval(() => { showStep(++n); if (n >= 5) clearInterval(tour); }, 1700);
}

function lessonPage(n) {
  const l = LESSONS[n - 1], next = LESSONS[n], before = LESSONS[n - 2];
  return `
  <section class="page lesson">
    <a class="back" href="#lessons">← ${pair("មេរៀនទាំងអស់", "All lessons")}</a>
    <div class="title">${stepTag(l.step)}<h1>${pair(`មេរៀនទី ${n}៖ ${l.title[0]}`, `Lesson ${n}: ${l.title[1]}`)}</h1></div>
    ${l.slides ? `<div class="deck"><iframe src="${l.slides}" title="Lesson ${n} slides" loading="lazy"></iframe></div>
      <p class="deck-bar"><button type="button" class="main" data-open="${l.slides}">${icon("full")}${pair("បើកស្លាយពេញអេក្រង់", "Open slides full screen")}</button><span class="hint">${pair("ចុចលើស្លាយ ដើម្បីទៅមុខ", "Click the slide to go on")}</span></p>`
    : `<div class="soon">${icon("slides")}${pair("ស្លាយមេរៀននេះ មកដល់ឆាប់ៗ", "The slides for this lesson are coming soon")}</div>`}
    ${l.video ? `<p><a class="main" href="${l.video}">${pair("មើលវីដេអូមេរៀន", "Watch the lesson video")}</a></p>` : ""}
    <h2>${pair("លំហាត់", "Practice")}</h2>
    <a class="door" href="#practice-${n}">${icon("hand")}<span>${both(PRACTICES[n - 1].title)}</span><i>→</i></a>
    ${l.demo ? `<h2>${pair("មើលឧទាហរណ៍", "See an example")}</h2>
    <button type="button" class="door" data-open="${l.demo.page}">${icon("eye")}<span>${both(l.demo.title)}</span><i>→</i></button>` : ""}
    <h2>${pair("ពាក្យក្នុងមេរៀន", "Words in this lesson")}</h2>
    <div class="chips">${l.words.map(id => { const w = byId(WORDS, id); return `<a href="#word-${id}"><b>${w.en}</b> ${w.km}</a>`; }).join("")}</div>
    <h2>${pair("និយាយទៅ AI", "Say to the AI")}</h2>
    <div class="prompts">${l.prompts.map(id => promptCard(id)).join("")}</div>
    <nav class="pager" aria-label="Lessons">
      ${before ? `<a href="#lesson-${n - 1}">← ${both(before.title)}</a>` : "<span></span>"}
      ${next ? `<a href="#lesson-${n + 1}">${both(next.title)} →</a>` : ""}
    </nav>
  </section>`;
}

/* ---------- Words ---------- */

function wordList(current) {
  return WORD_GROUPS.map(g => `<section><h2>${both([g.km, g.en])}</h2><ul>${WORDS.filter(w => w.group === g.id).map(w =>
    `<li><a href="#word-${w.id}" ${w.id === current ? 'aria-current="true"' : ""} data-find="${`${w.en} ${w.km} ${w.about.join(" ")}`.toLowerCase().replace(/"/g, "")}"><b>${w.en}</b><span lang="km">${w.km}</span></a></li>`).join("")}</ul></section>`).join("");
}

function wordsPage(id) {
  const at = Math.max(0, WORDS.findIndex(w => w.id === id)), w = WORDS[at];
  const before = WORDS[at - 1], next = WORDS[at + 1];
  return `
  <section class="page words ${id ? "one" : ""}">
    <div class="side">
      <h1>${pair("បណ្ណាល័យពាក្យ", "Word library")}</h1>
      <label class="search">${icon("search")}<input id="word-search" type="search" placeholder="ស្វែងរក · Search" aria-label="Search words" autocomplete="off"></label>
      <p id="none" hidden>${pair("រកមិនឃើញ។ សាកពាក្យខ្លីជាងនេះ", "Nothing found. Try a shorter word")}</p>
      <div class="list">${wordList(w.id)}</div>
    </div>
    <article class="word">
      <a class="back" href="#words">← ${pair("ពាក្យទាំងអស់", "All words")}</a>
      <h1>${w.en}<span lang="km">${w.km}</span></h1>
      <div class="vis">${picture(w.vis)}</div>
      <p class="about">${both(w.about)}</p>
      <div class="say"><small>និយាយទៅ AI · Say to the AI</small>
        ${sayLines(w.say)}
      </div>
      <nav class="pager" aria-label="Words">
        ${before ? `<a href="#word-${before.id}">← ${before.en}</a>` : "<span></span>"}
        ${next ? `<a href="#word-${next.id}">${next.en} →</a>` : ""}
      </nav>
    </article>
  </section>`;
}

function startWords() {
  const search = $("#word-search");
  search.oninput = () => {
    const q = search.value.trim().toLowerCase();
    $$(".list a").forEach(a => { a.parentElement.hidden = !a.dataset.find.includes(q); });
    $$(".list section").forEach(s => { s.hidden = !$("li:not([hidden])", s); });
    $("#none").hidden = !!$(".list li:not([hidden])");
  };
  const side = $(".side"), current = $("[aria-current]", side);
  if (current && getComputedStyle(side).overflowY === "auto" && current.offsetTop > side.clientHeight - 80) side.scrollTop = current.offsetTop - 200;
  startLive();
  const lang = $(".lang button");
  if (lang) lang.onclick = () => {
    const box = lang.parentElement, to = box.dataset.l === "e" ? "k" : "e";
    box.dataset.l = to;
    $$("[data-k]", box).forEach(x => { x.textContent = x.dataset[to]; });
  };
}

// The Responsive word: drag one website from computer to phone.
function startLive() {
  const live = $(".live");
  if (!live) return;
  const frame = $("[data-live]", live), range = $("input", live), out = $("output", live), space = frame.parentElement;
  const set = width => {
    frame.dataset.w = width;
    range.value = width;
    out.textContent = Math.round(width) + " px";
    frame.className = "fr " + (width < 560 ? "ph" : width < 900 ? "tab" : "pc");
    frame.style.flex = "none";
    frame.style.width = space.clientWidth * Math.max(width < 560 ? (innerWidth < 600 ? .7 : .36) : 0, width / 1200) + "px";
    fit(live);
    const near = width < 560 ? 390 : width < 900 ? 768 : 1200;
    $$(".ctl button", live).forEach(b => b.classList.toggle("cur", +b.dataset.to === near));
  };
  let frameId;
  range.oninput = () => { cancelAnimationFrame(frameId); set(+range.value); };
  $$(".ctl button", live).forEach(b => b.onclick = () => {
    cancelAnimationFrame(frameId);
    const from = +range.value, to = +b.dataset.to, start = performance.now();
    if (calm.matches) return set(to);
    const move = now => {
      const p = Math.min(1, (now - start) / 900);
      set(from + (to - from) * (1 - (1 - p) ** 3));
      if (p < 1) frameId = requestAnimationFrame(move);
    };
    frameId = requestAnimationFrame(move);
  });
  live.refit = () => set(+range.value);
  live.refit();
}

/* ---------- Practice ---------- */

function practiceList() {
  return `<section class="page"><h1>${pair("លំហាត់", "Practice")}</h1>
    <ol class="doors">${PRACTICES.map(p => `<li><a class="door" href="#practice-${p.n}"><b class="num">${p.n}</b><span>${both(p.title)}</span>${stepTag(LESSONS[p.n - 1].step)}<i>→</i></a></li>`).join("")}</ol></section>`;
}

function todoList(p) {
  return `<ol class="todo">${p.ask.map(a => `<li>${a.step ? stepTag(a.step) : ""}<p>${both(a.do)}</p>
    ${a.link ? `<a class="main" href="#${a.link}">${a.link === "check" ? pair("បើកបញ្ជីពិនិត្យ", "Open the checklist") : both(PRACTICES[+a.link.split("-")[1] - 1].title)}</a>` : ""}
    ${a.copyPage ? `<button type="button" class="main" id="copy-page">${icon("copy")}${pair("ចម្លងកូដ", "Copy the code")}</button>` : ""}
    ${a.prompt ? promptCard(a.prompt) : ""}</li>`).join("")}</ol>`;
}

const practiceBody = {
  tap: p => `<div class="game"><div class="ask" id="ask" aria-live="polite"></div>
    <div class="vis tap" id="board">${p.on === "cafe" ? `<div class="fr pc" data-w="1000"><div class="fi">${cafe()}</div></div>` : systemMap([], true)}</div></div>
    ${p.tables ? `<h2>${both(p.tables.title)}</h2>
    <div class="game"><div class="ask" id="table-ask" aria-live="polite"></div><div class="vis" id="table-board">${databaseDiagram(true)}</div></div>` : ""}`,
  plan: p => {
    const saved = memory.get("plan");
    return `<p class="lead">${pair("សរសេរខ្លីៗបាន។ ចម្លើយរក្សាទុកតែក្នុងឧបករណ៍នេះ។", "Short answers are fine. They are saved only on this device.")}</p>
    <form class="plan" id="plan">${p.ask.map((q, i) => `<label for="q${i + 1}"><b class="num">${i + 1}</b><span>${both(q)}</span><textarea id="q${i + 1}" rows="2">${escape(saved["q" + (i + 1)] ?? "")}</textarea></label>`).join("")}
      <div class="done"><button class="main" type="submit">${icon("copy")}${pair("ចម្លងផែនការទៅ AI", "Copy my plan for the AI")}</button><span id="left"></span></div></form>`;
  },
  pick: () => `<div class="ask" id="ask" aria-live="polite"></div><div class="picks vis" id="board"></div>`,
  page: p => `<div class="split"><div class="phone"><iframe src="${p.page}" title="Practice page with one mistake"></iframe></div>
    <div><p class="lead">${pair("ទំព័រនេះមានកំហុសមួយ។ រកវា ហើយឱ្យ AI កែ។", "This page has one mistake. Find it, then let AI fix it.")}</p>${todoList(p)}</div></div>`,
  todo: todoList
};

function practicePage(n) {
  const p = PRACTICES[n - 1];
  return `<section class="page practice kind-${p.kind}">
    <a class="back" href="#practice">← ${pair("លំហាត់ទាំងអស់", "All practice")}</a>
    <div class="title">${stepTag(LESSONS[n - 1].step)}<h1>${pair(`${n}. ${p.title[0]}`, p.title[1])}</h1></div>
    ${practiceBody[p.kind](p)}
    ${p.then ? `<h2>${pair("ឥឡូវ ធ្វើជាមួយ AI", "Now do it with AI")}</h2><div class="prompts">${p.then.map(id => promptCard(id)).join("")}</div>` : ""}
    <nav class="pager" aria-label="Practice"><a href="#lesson-${n}">← ${pair(`មេរៀនទី ${n}`, `Lesson ${n}`)}</a>${n < 8 ? `<a href="#practice-${n + 1}">${both(PRACTICES[n].title)} →</a>` : ""}</nav>
  </section>`;
}

const again = `<button type="button" class="main" id="again">${pair("ធ្វើម្តងទៀត", "Do it again")}</button>`;

function startTap(p) {
  const ask = $("#ask"), board = $("#board");
  let at = 0;
  const show = () => {
    ask.innerHTML = at < p.ask.length
      ? `<b class="num">${at + 1}/${p.ask.length}</b><p>${both(p.ask[at].q)}</p>`
      : `${icon("check")}<p>${pair("ត្រឹមត្រូវទាំងអស់!", "All correct!")}</p>${again}`;
    if (at >= p.ask.length) $("#again").onclick = () => { at = 0; $$(".found", board).forEach(x => x.classList.remove("found")); show(); };
  };
  board.onclick = e => {
    const part = e.target.closest("[data-part]");
    if (!part || at >= p.ask.length) return;
    if (part.dataset.part === p.ask[at].part) {
      $$(".found", board).forEach(x => x.classList.remove("found"));
      part.classList.add("found");
      at++;
      show();
    } else {
      const name = p.on === "cafe" ? { header: "Header", hero: "Hero", button: "Button", card: "Card", form: "Form", footer: "Footer" }[part.dataset.part] : $("b", part).textContent;
      toast(pair(`នេះជា ${name}។ សាកម្តងទៀត`, `That is ${name}. Try again`));
    }
  };
  show();
  if (p.tables) startTables(p.tables.ask);
}

// Sort the pieces into tables: the line appears in its table once the student taps the right one.
function startTables(list) {
  const ask = $("#table-ask"), board = $("#table-board");
  let at = 0;
  const show = () => {
    const now = list[at];
    ask.innerHTML = now ? `<b class="num">${at + 1}/${list.length}</b><p>${both(now.q)}</p>`
      : `${icon("check")}<p>${pair("ចប់ហើយ! នេះជា Database Diagram", "Done! This is a database diagram")}</p>${again}`;
    if (!now) $("button", ask).onclick = () => { at = 0; list.forEach(x => { $(`[data-row="${x.row}"]`, board).hidden = true; }); mark(); show(); };
  };
  const mark = row => $$(".new", board).concat(row ?? []).forEach(x => x.classList.toggle("new", x === row));
  board.onclick = e => {
    const table = e.target.closest("[data-table]"), now = list[at];
    if (!table || !now) return;
    if (table.dataset.table !== now.table) return toast(pair("មិនមែនតារាងនេះទេ។ សាកម្តងទៀត", "Not this table. Try again"));
    const row = $(`[data-row="${now.row}"]`, board);
    row.hidden = false;
    mark(row);
    at++;
    show();
  };
  show();
}

function startPick(p) {
  const ask = $("#ask"), board = $("#board");
  let at = 0;
  const show = () => {
    if (at >= p.ask.length) {
      ask.innerHTML = `${icon("check")}<p>${pair("ចប់ហើយ! ឥឡូវអ្នកដឹងថាត្រូវមើលអ្វី", "Done! Now you know what to look for")}</p>${again}`;
      board.replaceChildren();
      $("#again").onclick = () => { at = 0; show(); };
      return;
    }
    ask.innerHTML = `<b class="num">${at + 1}/${p.ask.length}</b><p>${pair("ចុចលើមួយណា ដែលល្អជាង", "Tap the one that is better")}</p>`;
    board.innerHTML = picture(byId(WORDS, p.ask[at].word).vis);
    const pair2 = $(".gb", board);
    if (at % 2 === 0) pair2.prepend($(".good", pair2)); // so the answer is not always on the right
    $$("figcaption", board).forEach(x => x.remove());
    $$("figure", board).forEach((f, i) => {
      f.tabIndex = 0;
      f.setAttribute("role", "button");
      f.setAttribute("aria-label", i ? "Right picture" : "Left picture");
      f.onclick = () => {
        if (board.dataset.busy) return;
        if (!f.classList.contains("good")) return toast(pair("មើលម្តងទៀត", "Look again"));
        f.classList.add("found");
        ask.innerHTML = `${icon("check")}<p>${both(p.ask[at].why)}</p><button type="button" class="main" id="next">${pair("បន្ទាប់", "Next")}</button>`;
        board.dataset.busy = "1";
        $("#next").focus({ preventScroll: true });
        $("#next").onclick = () => { delete board.dataset.busy; at++; show(); };
      };
      f.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); f.click(); } };
    });
    fit();
  };
  show();
}

function startPlan(p) {
  const form = $("#plan"), left = $("#left");
  const answers = () => Object.fromEntries($$("textarea", form).map(t => [t.id, t.value]));
  const count = () => {
    const empty = Object.values(answers()).filter(v => !v.trim()).length;
    left.innerHTML = empty ? pair(`នៅសល់ ${empty} សំណួរ`, `${empty} left to answer`) : pair("គ្រប់ហើយ", "All answered");
  };
  form.oninput = () => { memory.set("plan", answers()); count(); };
  form.onsubmit = e => {
    e.preventDefault();
    const a = answers();
    if (!Object.values(a).some(v => v.trim())) { $("#q1").focus(); return toast(pair("សូមឆ្លើយយ៉ាងតិច 1 សំណួរ", "Please answer at least 1 question")); }
    const lines = p.ask.map(([km, en], i) => `${i + 1}. ${km} (${en})\n${a["q" + (i + 1)].trim() || "-"}`);
    copy(`នេះជាព័ត៌មានអំពីអាជីវកម្មរបស់ខ្ញុំ។ សូមធ្វើជាផែនការគេហទំព័រខ្លីមួយ ហើយសួរខ្ញុំ បើខ្វះអ្វី។ កុំទាន់បង្កើត។\nThis is about my business. Turn it into a short website plan and ask me if something is missing. Do not build yet.\n\n${lines.join("\n\n")}`);
  };
  count();
}

function startPage(p) {
  $("#copy-page").onclick = async () => {
    try {
      const answer = await fetch(p.page);
      if (!answer.ok) throw new Error(answer.status);
      copy(await answer.text());
    } catch { toast(pair("ចម្លងមិនបាន។ សូមសាកម្តងទៀត", "Could not copy the page. Please try again")); }
  };
}

/* ---------- Prompts and checklist ---------- */

const promptsPage = () => `<section class="page"><h1>${pair("និយាយទៅ AI", "Say to the AI")}</h1>
  <p class="lead">${pair("ចម្លង ដាក់ក្នុង ChatGPT ឬ Claude រួចប្តូរ <mark>ពាក្យពណ៌</mark> ជារបស់អ្នក។", "Copy into ChatGPT or Claude, then change the <mark>marked words</mark> to yours.")}</p>
  ${STEPS.map(s => `<h2 class="step-title">${stepTag(s.id)}${s.km}</h2><div class="prompts">${PROMPTS.filter(p => p.step === s.id).map(p => promptCard(p.id)).join("")}</div>`).join("")}</section>`;

function checkPage() {
  const ticks = memory.get("check");
  return `<section class="page"><h1>${pair("សាក 6 យ៉ាង មុនដាក់អនឡាញ", "6 tests before you go online")}</h1>
    <p class="lead">${pair("កែរួច ត្រូវសាកម្តងទៀត។", "Test again after every fix.")}</p>
    <div class="score"><div><i></i></div><p aria-live="polite"></p><button type="button" id="clear">${pair("ចាប់ផ្តើមថ្មី", "Start again")}</button></div>
    <form class="checks">${CHECKS.map(g => `<fieldset><legend>${g.test ? `<b class="num">${g.test}</b>` : ""}<span>${both(g.title)}</span></legend>${g.items.map(i => `<label><input type="checkbox" id="t-${i.id}" ${g.after ? "data-after" : ""} ${ticks[i.id] ? "checked" : ""}><span>${both(i.text)}</span></label>`).join("")}${g.say ? `<div class="say"><small>មិនជាប់? និយាយទៅ AI · Failed? Say to the AI</small>${sayLines(g.say)}</div>` : ""}</fieldset>`).join("")}</form></section>`;
}
function startCheck() {
  const boxes = $$(".checks input"), before = boxes.filter(b => !("after" in b.dataset));
  const update = () => {
    const done = before.filter(b => b.checked).length;
    $(".score i").style.width = done / before.length * 100 + "%";
    $(".score p").innerHTML = done === before.length ? pair("រួចរាល់ អាចដាក់អនឡាញបាន", "Ready to go online") : pair(`${done} ក្នុង ${before.length}`, `${done} of ${before.length} done`);
    memory.set("check", Object.fromEntries(boxes.filter(b => b.checked).map(b => [b.id.slice(2), true])));
  };
  $(".checks").onchange = update;
  $("#clear").onclick = () => { boxes.forEach(b => { b.checked = false; }); update(); };
  update();
}

/* ---------- Moving between pages ---------- */

function route() {
  clearInterval(tour);
  const [page, ...rest] = location.hash.slice(1).split("-");
  const id = rest.join("-"), n = +id;
  const lesson = n >= 1 && n <= LESSONS.length;
  let tab = page;
  if (page === "lesson" && lesson) { view.innerHTML = lessonPage(n); tab = "lessons"; }
  else if (page === "practice" && lesson) {
    const p = PRACTICES[n - 1];
    view.innerHTML = practicePage(n);
    ({ tap: startTap, pick: startPick, plan: startPlan, page: startPage })[p.kind]?.(p);
  }
  else if (page === "practice") view.innerHTML = practiceList();
  else if (page === "word" && byId(WORDS, id)) { view.innerHTML = wordsPage(id); startWords(); tab = "words"; }
  else if (page === "words" || page === "word") { view.innerHTML = wordsPage(); startWords(); tab = "words"; }
  else if (page === "prompts") view.innerHTML = promptsPage();
  else if (page === "check") { view.innerHTML = checkPage(); startCheck(); }
  else { view.innerHTML = homePage(); startHome(); tab = page === "lessons" ? page : ""; }
  $$("#nav a").forEach(a => a.toggleAttribute("aria-current", a.hash === "#" + tab));
  fit();
  if (page === "lessons") $("#lesson-list").scrollIntoView(); else scrollTo(0, 0);
}

$("#nav").innerHTML = NAV.map(x => `<a href="#${x.id}">${icon(x.icon)}<span><b lang="km">${x.km}</b><small lang="en">${x.en}</small></span></a>`).join("");

const show = $("#show"), showFrame = $("#show-frame");
$("#show-close").innerHTML = icon("close") + "<span>បិទ · Close</span>";
$("#show-close").onclick = () => show.close();
show.onclose = () => { showFrame.src = "about:blank"; };

view.addEventListener("click", e => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.go) { clearInterval(tour); showStep(+b.dataset.go); }
  if (b.dataset.copy) copy(byId(PROMPTS, b.dataset.copy)[b.dataset.lang]);
  if (b.dataset.text) copy(b.dataset.text);
  if (b.dataset.open) { showFrame.src = b.dataset.open; show.showModal(); showFrame.focus(); }
});
addEventListener("hashchange", route);
addEventListener("resize", () => { $(".live") ? $(".live").refit() : fit(); });
document.fonts.ready.then(() => fit());
view.addEventListener("load", () => fit(), true);
route();
}
