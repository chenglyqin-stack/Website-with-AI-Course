// Pages, moving between them, and the process of making a website. All words live in content.js and words.js.
{
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const view = $("#view");
const both = ([km, en]) => pair(km, en);
const byId = (list, id) => list.find(x => x.id === id);
const escape = s => s.replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const calm = matchMedia("(prefers-reduced-motion: reduce)");

// Small things the browser remembers for this student: their shop, the kind of website and ticks.
const memory = {
  get(key) { try { return JSON.parse(localStorage.getItem("wai-" + key)) ?? {}; } catch { return {}; } },
  set(key, value) { try { localStorage.setItem("wai-" + key, JSON.stringify(value)); } catch { /* works without it */ } }
};

const NAV = [
  { id: "lessons", icon: "slides", km: "មេរៀន", en: "Lessons" },
  { id: "process", icon: "route", km: "ដំណើរការ", en: "Process" },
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

// Puts what the student wrote about their shop into a prompt. show: as HTML, with the filled words marked.
function fillPrompt(id, lang, show) {
  const shop = memory.get("shop"), text = byId(PROMPTS, id)[lang];
  const filled = text.replace(/{(.*?)}/g, (_, part) => shop[part.match(/\[(\w+):/)[1]]?.trim() ? part : "")
    .replace(/\[(\w+):(.*?)]/g, (_, field, hint) => {
      const own = shop[field]?.trim();
      return own ? (show ? `<mark class="own">${escape(own)}</mark>` : own) : `[${hint}]`;
    });
  return show ? blanks(filled) : filled;
}

function promptCard(id, level = "h3") {
  const p = byId(PROMPTS, id);
  return `<article class="prompt ${p.step}">
    <${level}>${both(p.title)}</${level}>
    <div class="line"><p lang="km" data-prompt="${id}">${fillPrompt(id, "km", true)}</p><button type="button" data-copy="${id}" data-lang="km">${icon("copy")}ចម្លង</button></div>
    <div class="line"><p lang="en" data-prompt="${id}">${fillPrompt(id, "en", true)}</p><button type="button" data-copy="${id}" data-lang="en">${icon("copy")}Copy</button></div>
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
      <h1>${pair("Website ជាមួយ AI", "Website with AI Course")}</h1>
      <p>${pair("សម្រាប់ម្ចាស់អាជីវកម្ម CEO ក្រុមគ្រប់គ្រង និងអ្នកចង់បង្កើតបច្ចេកវិទ្យាដោយ AI តែគ្មានមូលដ្ឋាន IT។", "For business owners, CEOs, management teams, and people who want to build technology with AI but have no IT background.")}</p>
      <p>${pair("ចុចជំហាននីមួយៗ ដើម្បីមើលហាងកាហ្វេមួយ ក្លាយជា Website។", "Tap each step to see a cafe become a website.")}</p>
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
    <h2>${pair(`${LESSONS.length} មេរៀន`, `${LESSONS.length} lessons`)}</h2>
    <div class="lessons">${groups.map(g => `<div class="group ${g.step}">${stepTag(g.step)}<ol>${g.items.map(lessonRow).join("")}</ol></div>`).join("")}</div>
    <h2>${pair("ដំណើរការធ្វើ Website 3 ប្រភេទ", "How 3 kinds of website are made")}</h2>${kindDoors()}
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
    ${lessonProcess(n)}
    ${l.demo ? `<h2>${pair("មើលឧទាហរណ៍", "See an example")}</h2>
    <button type="button" class="door" data-open="${l.demo.page}">${icon("eye")}<span>${both(l.demo.title)}</span><i>→</i></button>` : ""}
    <h2>${pair("ពាក្យក្នុងមេរៀន", "Words in this lesson")}</h2>
    <div class="chips">${l.words.map(id => { const w = byId(WORDS, id); return `<a href="#word-${id}"><b>${w.en}</b> ${w.km}</a>`; }).join("")}</div>
    <nav class="pager" aria-label="Lessons">
      ${before ? `<a href="#lesson-${n - 1}">← ${both(before.title)}</a>` : "<span></span>"}
      ${next ? `<a href="#lesson-${n + 1}">${both(next.title)} →</a>` : ""}
    </nav>
  </section>`;
}

/* ---------- Words ---------- */

const WHY = [["ជាអ្វី?", "What it is"], ["ហេតុអ្វីត្រូវការ?", "Why we need it"], ["ហេតុអ្វីសំខាន់?", "Why it is important"]];

function wordList(current) {
  return WORD_GROUPS.map(g => `<section><h2>${both([g.km, g.en])}</h2><ul>${WORDS.filter(w => w.group === g.id).map(w =>
    `<li><a href="#word-${w.id}" ${w.id === current ? 'aria-current="true"' : ""} data-find="${`${w.en} ${w.km} ${w.about.flat().join(" ")}`.toLowerCase().replace(/"/g, "")}"><b>${w.en}</b><span lang="km">${w.km}</span></a></li>`).join("")}</ul></section>`).join("");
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
      <dl class="about">${WHY.map((q, i) => `<div><dt>${both(q)}</dt><dd>${both(w.about[i])}</dd></div>`).join("")}</dl>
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

/* ---------- The process of making a website ---------- */

const kindNow = () => byId(KINDS, memory.get("kind").id) ?? KINDS[0];
const forKind = (list, kind) => list.filter(x => !x.only || x.only.includes(kind.id));
const iconList = list => `<ul class="needs">${list.map(x => `<li>${icon(x.icon)}<span>${both(x.text)}</span></li>`).join("")}</ul>`;
const chain = list => `<ol class="chain">${list.map(x => `<li>${x}</li>`).join("")}</ol>`;

// What a step can show, by the name in its "show".
const doorTo = (page, name) => `<a class="door" href="${page}" target="_blank" rel="noopener">${icon("eye")}<span>${both(name)}</span><i>→</i></a>`;

const SHOW = {
  list: (s, kind) => iconList(forKind(s.list, kind)),
  flow: (s, kind) => chain(kind.flow.map(([pic, km, en]) => icon(pic) + pair(km, en))),
  parts: (s, kind) => chain(s.parts[kind.id].map(both)),
  map: (s, kind) => `<div class="vis">${systemMap(kind.uses, kind.who)}</div>`,
  tables: (s, kind) => `<div class="vis">${databaseDiagram(kind.id)}</div>`,
  functions: (s, kind) => `<div class="when"><div><h4>${pair("ឥឡូវ", "Now")}</h4><ul>${kind.now.map(x => `<li>${icon("check")}<span>${both(x)}</span></li>`).join("")}</ul></div>
    <div class="later"><h4>${pair("ពេលក្រោយ", "Later")}</h4><ul>${kind.later.map(x => `<li><span>${both(x)}</span></li>`).join("")}</ul></div></div>`,
  shop: () => {
    const shop = memory.get("shop");
    return `<form class="shop">${SHOP.map(q => `<label><span>${both(q.ask)}</span><input name="${q.id}" value="${escape(shop[q.id] ?? "")}" placeholder="${q.hint}" autocomplete="off"></label>`).join("")}
      <p>${pair("ចម្លើយចូលក្នុងប្រយោគខាងក្រោម ហើយនៅតែក្នុងឧបករណ៍នេះ", "Your answers go into the sentence below and stay on this device")}</p></form>`;
  },
  page: s => doorTo(s.page, s.name),
  example: () => `<div class="try"><button type="button" class="door" data-open="practice/cafe-order.html">${icon("eye")}<span>${pair("មើលទំព័រដែលខូច៖ ចុច + ពីរដង រួច − ម្តង", "See a broken page: press + twice, then − once")}</span><i>→</i></button>
    <button type="button" class="plain" data-page="practice/cafe-order.html">${icon("copy")}${pair("ចម្លងកូដរបស់វាទៅ AI", "Copy its code for the AI")}</button></div>`
};

function stepList(part, kind) {
  return `<ol class="todo">${forKind(part.steps, kind).map(s => {
    const prompt = typeof s.prompt === "object" ? s.prompt[kind.id] : s.prompt;
    return `<li><p>${both(s.do)}</p>${s.show ? SHOW[s.show](s, kind) : ""}
      ${s.link === "check" ? `<a class="main" href="#check">${pair("បើកបញ្ជីសាក 6 យ៉ាង", "Open the 6 tests")}</a>` : ""}${prompt ? promptCard(prompt, "h4") : ""}</li>`;
  }).join("")}</ol>${partEnd(part, kind)}`;
}

const stepPhoto = (name, size) => name ? `<img class="${size}" src="img/steps/${name}.jpg" alt="" loading="lazy">` : "";

// After the steps of a part: what it looks like when it is done, and the mistake most people make here.
function partEnd(part, kind) {
  const after = part.after?.[kind.id];
  const [wrong, right] = part.mistake[kind.id] ?? part.mistake;
  return `${after ? `<figure class="after"><figcaption><b>${pair("ពេលរួច វាមើលទៅដូចនេះ", "When it is done, it looks like this")}</b>${both(after.text)}</figcaption>
      <div>${stepPhoto(after.wide, "wide")}${stepPhoto(after.tall, "tall")}</div>${kind.id === "landing" && part.id === "build" ? `<button type="button" class="door" data-open="examples/landing.html">${icon("eye")}<span>${pair("បើកទំព័រនេះសាក", "Open this page and try it")}</span><i>→</i></button>` : ""}</figure>` : ""}
    <div class="mistake"><p><b>${pair("កំហុសញឹកញាប់", "Common mistake")}</b>${both(wrong)}</p><p><b>${pair("វិធីជៀសវាង", "How to avoid it")}</b>${both(right)}</p></div>`;
}

const kindTabs = kind => `<div class="kinds" role="group" aria-label="Kind of website">${KINDS.map(k =>
  `<button type="button" data-kind="${k.id}" aria-pressed="${k === kind}">${icon(k.icon)}<span><b>${k.name}</b><small lang="km">${k.km}</small></span></button>`).join("")}</div>`;

const kindDoors = () => `<ul class="kind-doors">${KINDS.map(k => `<li><a href="#process-${k.id}">${icon(k.icon)}<b>${k.name}</b><span class="k">${k.km}</span>
  <p>${both(k.about)}</p><span class="facts"><span>${both(k.level)}</span><span>${icon("clock")}<span>${both(k.time)}</span></span><span>${icon("money")}<span>${k.cost[0] === k.cost[1] ? k.cost[0] : both(k.cost)}</span></span></span></a></li>`).join("")}</ul>`;

// The part of the process that a lesson explains, under its slides. Lesson 8 does all of it, lesson 9 puts it in Telegram.
function lessonProcess(n) {
  const title = `<h2>${pair("ដំណើរការធ្វើ Website", "How the website is made")}</h2>`;
  const part = PROCESS.find(x => x.lesson === n);
  if (n === 9) return `${title}<h3 class="part-title">${both(TELEGRAM.title)}</h3>${stepList(TELEGRAM, TELEGRAM)}`;
  if (!part) return title + kindDoors();
  const kind = kindNow();
  return `${title}<ol class="road">${PROCESS.map(x => `<li class="${x === part ? "now" : ""}" ${x === part ? 'aria-current="step"' : ""}><a href="#lesson-${x.lesson}">${icon(x.icon)}${both(x.title)}</a></li>`).join("")}</ol>
    ${kindTabs(kind)}<h3 class="part-title">${both(part.title)}</h3>${stepList(part, kind)}
    <a class="door" href="#process-${kind.id}">${icon("route")}<span>${pair(`មើលដំណើរការទាំងអស់៖ ${kind.name}`, `See the whole process: ${kind.name}`)}</span><i>→</i></a>`;
}

const processList = () => `<section class="page"><h1>${pair("ដំណើរការធ្វើ Website", "How a website is made")}</h1>
  <p class="lead">${pair("ជ្រើស 1 ប្រភេទ ដើម្បីមើលគ្រប់ជំហាន។", "Choose one kind to see every step.")}</p>${kindDoors()}
  <a class="door more" href="#lesson-9">${icon("chat")}<span>${both(TELEGRAM.title)}</span><i>→</i></a></section>`;

const kindFacts = kind => `<div class="sums">
    <div>${icon("clock")}<h3>${pair("រយៈពេល", "Time")}</h3><strong>${both(kind.time)}</strong>${kind.estimate ? `<span class="guess">${pair("ប៉ាន់ស្មាន", "Estimate")}</span>` : ""}<p>${both(kind.timeNote)}</p></div>
    <div>${icon("money")}<h3>${pair("ថ្លៃចំណាយ", "Money")}</h3><strong>${kind.cost[0] === kind.cost[1] ? kind.cost[0] : both(kind.cost)}</strong><p>${both(kind.costNote)}</p></div>
    <div>${icon("person")}<h3>${pair("អ្នកណាគួររៀន", "Who should learn it")}</h3><strong>${both(kind.level)}</strong><p>${both(kind.first)}</p></div>
  </div>
  <details class="sources"><summary>${pair("តម្លៃ និងរយៈពេលមកពីណា?", "Where do these numbers come from?")}</summary><p>${both(SOURCES.ai)}</p><ul>${SOURCES.links.map(([name, url, what]) => `<li><a href="${url}" target="_blank" rel="noopener">${name}</a>${both(what)}</li>`).join("")}</ul><p>${both(SOURCES.checked)}</p></details>`;

function processPage(kind) {
  return `<section class="page process"><a class="back" href="#process">← ${pair("ទាំង 3 ប្រភេទ", "All 3 kinds")}</a>
    <div class="title"><h1>${kind.name}<span class="en" lang="km">${kind.km}</span></h1><p class="lead">${both(kind.about)}</p></div>
    ${kindTabs(kind)}
    ${kindFacts(kind)}
    ${PROCESS.map(part => `<section class="part"><header>${icon(part.icon)}<div>${part.step === "all" ? "" : stepTag(part.step)}<h2>${both(part.title)}</h2>
      <a href="#lesson-${part.lesson}">${pair(`ស្លាយមេរៀនទី ${part.lesson}`, `Lesson ${part.lesson} slides`)}</a></div></header><div>${stepList(part, kind)}</div></section>`).join("")}
  </section>`;
}

view.addEventListener("input", e => {
  const form = e.target.closest(".shop");
  if (!form) return;
  memory.set("shop", Object.fromEntries(new FormData(form)));
  $$("[data-prompt]").forEach(p => { p.innerHTML = fillPrompt(p.dataset.prompt, p.lang, true); });
});
view.addEventListener("submit", e => e.preventDefault());

function chooseKind(id) {
  memory.set("kind", { id });
  if (location.hash.startsWith("#process")) { location.hash = "process-" + id; return; }
  const at = $(".kinds").getBoundingClientRect().top; // keep the buttons under the finger
  route();
  scrollTo(0, scrollY + $(".kinds").getBoundingClientRect().top - at);
  $(`[data-kind="${id}"]`).focus({ preventScroll: true });
}

async function copyPage(page) {
  try {
    const answer = await fetch(page);
    if (!answer.ok) throw new Error(answer.status);
    copy(await answer.text());
  } catch { toast(pair("ចម្លងមិនបាន។ សូមសាកម្តងទៀត", "Could not copy the page. Please try again")); }
}

/* ---------- Prompts and checklist ---------- */

const promptsPage = () => `<section class="page"><h1>${pair("និយាយទៅ AI", "Say to the AI")}</h1>
  <p class="lead">${pair("ចម្លង ដាក់ក្នុង ChatGPT ឬ Claude រួចប្តូរ <mark>ពាក្យពណ៌</mark> ជារបស់អ្នក។", "Copy into ChatGPT or Claude, then change the <mark>marked words</mark> to yours.")}</p>
  ${STEPS.map(s => `<h2 class="step-title">${stepTag(s.id)}${s.km}</h2><div class="prompts">${PROMPTS.filter(p => p.step === s.id && !p.kind).map(p => promptCard(p.id)).join("")}</div>`).join("")}</section>`;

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
  else if (page === "process" && byId(KINDS, id)) { memory.set("kind", { id }); view.innerHTML = processPage(byId(KINDS, id)); }
  else if (page === "process") view.innerHTML = processList();
  else if (page === "practice") return location.replace(lesson ? "#lesson-" + n : "#process"); // links from before
  else if (page === "word" && byId(WORDS, id)) { view.innerHTML = wordsPage(id); startWords(); tab = "words"; }
  else if (page === "words" || page === "word") { view.innerHTML = wordsPage(); startWords(); tab = "words"; }
  else if (page === "prompts") view.innerHTML = promptsPage();
  else if (page === "check") { view.innerHTML = checkPage(); startCheck(); }
  else { view.innerHTML = homePage(); startHome(); tab = page === "lessons" ? page : ""; }
  $$("#nav a").forEach(a => a.toggleAttribute("aria-current", a.hash === "#" + tab));
  fit();
  if (page === "lessons") $("#lesson-list").scrollIntoView(); else scrollTo(0, 0);
  const road = $(".road"), now = $(".road .now");
  if (now) road.scrollLeft = now.offsetLeft - (road.clientWidth - now.offsetWidth) / 2;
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
  if (b.dataset.copy) copy(fillPrompt(b.dataset.copy, b.dataset.lang));
  if (b.dataset.text) copy(b.dataset.text);
  if (b.dataset.page) copyPage(b.dataset.page);
  if (b.dataset.kind) chooseKind(b.dataset.kind);
  if (b.dataset.open) { showFrame.src = b.dataset.open; show.showModal(); showFrame.focus(); }
});
addEventListener("hashchange", route);
addEventListener("resize", () => { $(".live") ? $(".live").refit() : fit(); });
document.fonts.ready.then(() => fit());
view.addEventListener("load", () => fit(), true);
route();
}
