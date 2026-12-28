// Everything the course says, apart from the word library (words.js).
// Text pairs are [Khmer, English]. In prompts, words in [square brackets] are blanks for the student.

const STEPS = [
  { id: "planning", name: "Planning", km: "រៀបផែនការ", does: ["សរសេរអ្វីដែលចង់បាន", "List what you want"] },
  { id: "designing", name: "Designing", km: "រចនា", does: ["គូរប្រព័ន្ធ និងជ្រើសរូបរាង", "Draw the core, choose the look"] },
  { id: "developing", name: "Developing", km: "បង្កើត", does: ["AI អាន រួចបង្កើត", "AI reads, then builds"] },
  { id: "testing", name: "Testing", km: "សាកល្បង", does: ["សាក ហើយកែ", "Try it and fix it"] },
  { id: "launching", name: "Launching", km: "ដាក់ឱ្យប្រើ", does: ["ដាក់អនឡាញ", "Go online"] }
];

// slides: the file in slides/, or null while the lesson is not ready.
// demo: a page to look at, opened over the site.
// video: a link to the recorded lesson, or null.
const LESSONS = [
  { n: 1, step: "all", title: ["រូបភាពរួម", "The whole picture"], does: ["មើលគេហទំព័រពិត 1", "Look at 1 real website"],
    slides: "slides/lesson-1.html", video: null, words: ["domain", "hosting-server", "prompt"], prompts: ["start"] },
  { n: 2, step: "planning", title: ["សរសេរផែនការ", "Write the plan"], does: ["សរសេរបញ្ជីអ្វីដែលចង់បាន ហើយឱ្យ AI វិភាគគំរូ", "List what you want, let AI study 1 demo"],
    slides: "slides/lesson-2.html", video: null, words: ["prompt", "cost", "photo"], prompts: ["start", "demo", "cost"] },
  { n: 3, step: "designing", title: ["ប្រព័ន្ធខាងក្នុង", "The core"], does: ["គូរគំនូសប្រព័ន្ធ 1 ជាមួយ AI", "Draw 1 diagram with AI"],
    slides: "slides/lesson-3.html", video: null, words: ["frontend-backend", "database", "hosting-server", "firewall-https", "login-roles", "secret-key", "github", "backup-version"], prompts: ["core"] },
  { n: 4, step: "designing", title: ["UI និង Responsive", "UI and responsive"], does: ["ឱ្យ AI រៀនពី UI 1 ដែលអ្នកចូលចិត្ត", "AI learns from 1 UI you like"],
    slides: "slides/lesson-4.html", video: null, words: ["ui", "header-menu", "hero", "button", "card", "form", "footer", "responsive", "3-screens", "colour", "font", "space", "2-languages"], prompts: ["ui", "responsive"] },
  { n: 5, step: "developing", title: ["AI បង្កើត", "AI builds"], does: ["ឱ្យ AI បង្កើតហាងហាត់ កំណែទី 1", "Let AI build version 1 of a practice shop"],
    slides: "slides/lesson-5.html", video: null, words: ["prompt", "backup-version", "github"], prompts: ["build", "change", "save"] },
  { n: 6, step: "testing", title: ["សាក កែ និង Backup", "Test, fix, back up"], does: ["កែទំព័រហាត់ដែលខូច។ Backup រួចសាកយកមកវិញ", "Fix the broken practice page. Back up, then restore"],
    slides: "slides/lesson-6.html", video: null, words: ["bug", "check-it", "good-or-bad", "backup-version", "github"], prompts: ["fix", "screens", "backup"] },
  { n: 7, step: "launching", title: ["ដាក់អនឡាញ", "Go online"], does: ["ពិនិត្យលើ 3 អេក្រង់ ហើយមើលគ្រូដាក់អនឡាញ", "Check 3 screens, watch the teacher publish"],
    slides: "slides/lesson-7.html", video: null, words: ["publish", "domain", "cost", "seo-share-picture", "speed", "order-pay", "measure"], prompts: ["secret", "publish", "domain"] },
  { n: 8, step: "all", title: ["ធ្វើដោយខ្លួនឯង", "Build it yourself"], does: ["ធ្វើទាំង 5 ជំហាន សម្រាប់អាជីវកម្មរបស់អ្នក", "Do all 5 steps for your own business"],
    slides: "slides/lesson-8.html", video: null, words: ["responsive", "check-it", "publish"], prompts: ["start", "ui", "build", "fix", "publish", "grow"],
    demo: { page: "famous/index.html", title: ["AI រៀនពីគេហទំព័រល្បី", "AI learns from famous websites"] } }
];

const PROMPTS = [
  { id: "start", step: "planning", title: ["ចាប់ផ្តើម", "Start"],
    km: "ខ្ញុំលក់ [អ្វី]។ [អ្នកណា] តែងតែជួបបញ្ហា [អ្វី]។ ខ្ញុំចង់ឱ្យគេអាច [ធ្វើអ្វី]។",
    en: "I sell [what]. [Who] often has this problem: [what]. I want them to be able to [do what]." },
  { id: "demo", step: "planning", title: ["ឱ្យ AI វិភាគគំរូ", "Let AI study a demo"],
    km: "ខ្ញុំចូលចិត្តគេហទំព័រនេះ៖ [តំណ]។ សូមវិភាគថា វាមានទំព័រអ្វីខ្លះ ភ្ញៀវធ្វើអ្វីបាន ហើយអ្វីដែលសមនឹងអាជីវកម្មរបស់ខ្ញុំ។ កុំទាន់បង្កើត។",
    en: "I like this website: [link]. Study which pages it has, what customers can do, and what fits my business. Do not build yet." },
  { id: "cost", step: "planning", title: ["សួរថ្លៃចំណាយ", "Ask the cost"],
    km: "ប្រាប់ថ្លៃចំណាយទាំងអស់ក្នុងមួយខែ និងមួយឆ្នាំ មុនធ្វើ។",
    en: "Tell me all the costs per month and per year before you build." },
  { id: "core", step: "designing", title: ["គូរប្រព័ន្ធ", "Draw the core"],
    km: "គូរគំនូសប្រព័ន្ធសម្រាប់គេហទំព័ររបស់ខ្ញុំ៖ Frontend, Backend, Database, Hosting និង Backup។ បើមិនត្រូវការមួយណា សូមប្រាប់មូលហេតុ។",
    en: "Draw the system for my website: Frontend, Backend, Database, Hosting and Backup. If I do not need one of them, tell me why." },
  { id: "ui", step: "designing", title: ["ឱ្យ AI រៀនពី UI", "Let AI learn from a UI"],
    km: "រៀនពី UI នេះ៖ [តំណ ឬរូបអេក្រង់]។ ខ្ញុំចូលចិត្ត [ពណ៌ ប្លង់ ឬរូបថត]។ ប្រើរចនាប័ទ្មស្រដៀងគ្នា ប៉ុន្តែកុំចម្លង logo រូប ឬអក្សររបស់គេ។",
    en: "Learn from this UI: [link or screenshot]. I like the [colours, layout or photos]. Use a similar style, but do not copy their logo, photos or text." },
  { id: "responsive", step: "designing", title: ["ត្រូវនឹងគ្រប់អេក្រង់", "Fit every screen"],
    km: "ធ្វើឱ្យ Responsive៖ ទូរស័ព្ទ ថេប្លេត និងកុំព្យូទ័រ។",
    en: "Make it responsive: phone, tablet and computer." },
  { id: "build", step: "developing", title: ["ឱ្យ AI បង្កើត", "Let AI build"],
    km: "អានផែនការ និងការរចនារបស់ខ្ញុំសិន។ ប្រាប់ខ្ញុំថាអ្នកនឹងធ្វើអ្វី។ ពេលខ្ញុំយល់ព្រម សូមបង្កើតតែ [ផ្នែកទី 1] សិន។",
    en: "First read my plan and my design. Tell me what you will do. When I agree, build only [part 1] first." },
  { id: "change", step: "developing", title: ["កែឱ្យល្អជាងមុន", "Improve"],
    km: "នៅត្រង់ [កន្លែងណា] ខ្ញុំចង់បាន [បែបណា]។ កុំប៉ះកន្លែងផ្សេង។",
    en: "At [where], I want [what]. Do not touch the rest." },
  { id: "save", step: "developing", title: ["រក្សាទុកមុនកែ", "Save before a change"],
    km: "រក្សាទុកកំណែនេះមុនកែ។ ដាក់ឈ្មោះ [ឈ្មោះកំណែ]។",
    en: "Save this version before you change it. Name it [version name]." },
  { id: "fix", step: "testing", title: ["ពេលមានបញ្ហា", "Fix"],
    km: "ខ្ញុំចុច [អ្វី] ហើយឃើញ [អ្វី]។ សូមប្រាប់មូលហេតុសិន ចាំកែ។",
    en: "I clicked [what] and saw [what]. Tell me the cause first, then fix it." },
  { id: "screens", step: "testing", title: ["ពិនិត្យ 3 អេក្រង់", "Check 3 screens"],
    km: "ពិនិត្យគេហទំព័រនេះនៅ 390, 768 និង 1280 px ហើយប្រាប់អ្វីដែលខូច។",
    en: "Check this website at 390, 768 and 1280 px and tell me what breaks." },
  { id: "backup", step: "testing", title: ["Backup ហើយយកមកវិញ", "Back up and restore"],
    km: "បង្ហាញខ្ញុំម្តងមួយជំហាន ពីរបៀប Backup កូដទៅ GitHub ឯកជន និងទិន្នន័យទៅ Google Drive ឯកជនរបស់ខ្ញុំ។ បន្ទាប់មក ជួយខ្ញុំសាកយកមកវិញម្តង។",
    en: "Show me one step at a time how to back up the code to a private GitHub and the data to my private Google Drive. Then help me try restoring it once." },
  { id: "secret", step: "launching", title: ["រកសោសម្ងាត់", "Look for secret keys"],
    km: "ពិនិត្យថា មានសោ ឬពាក្យសម្ងាត់ក្នុងទំព័រទេ? កុំបង្ហាញវាឱ្យខ្ញុំ។",
    en: "Check if there is a key or password in the page. Do not show it to me." },
  { id: "publish", step: "launching", title: ["រៀបចំដាក់អនឡាញ", "Get ready to publish"],
    km: "រៀបចំគេហទំព័រជាឯកសារ index.html តែមួយ សម្រាប់ដាក់អនឡាញ។",
    en: "Prepare the website as one index.html file, ready to publish." },
  { id: "domain", step: "launching", title: ["ភ្ជាប់ domain", "Connect a domain"],
    km: "ខ្ញុំទិញ domain រួចហើយ។ ប្រាប់ខ្ញុំម្តងមួយជំហាន ដើម្បីភ្ជាប់វា។",
    en: "I bought a domain. Tell me one step at a time how to connect it." },
  { id: "grow", step: "launching", title: ["ពង្រីក", "Grow"],
    km: "ឥឡូវមាន [ប៉ុន្មាននាក់] កំពុងប្រើ។ បន្ទាប់ទៀត ខ្ញុំចង់ [រឿងមួយ]។",
    en: "[How many] people use it now. Next I want [one thing]." }
];

// kind: tap (find the part), plan (8 questions), pick (good or not good), page (the broken page), todo (steps to do).
const PRACTICES = [
  { n: 1, kind: "tap", on: "cafe", title: ["រកផ្នែកនៃទំព័រ", "Find the parts of a page"], ask: [
    { part: "header", q: ["ចុចលើ Header", "Tap the header"] },
    { part: "hero", q: ["ចុចលើ Hero ផ្នែកធំខាងលើ", "Tap the hero, the big part at the top"] },
    { part: "button", q: ["ចុចលើប៊ូតុងសំខាន់", "Tap the main button"] },
    { part: "card", q: ["ចុចលើកាតផលិតផលមួយ", "Tap one product card"] },
    { part: "form", q: ["ចុចលើ Form ប្រអប់បំពេញ", "Tap the form"] },
    { part: "footer", q: ["ចុចលើ Footer", "Tap the footer"] }
  ] },
  { n: 2, kind: "plan", title: ["ឆ្លើយ 8 សំណួរ ធ្វើជាផែនការ", "Answer 8 questions, get your plan"], ask: [
    ["អ្នកលក់អ្វី? និយាយក្នុងមួយប្រយោគ", "What do you sell, in one sentence?"],
    ["ភ្ញៀវរបស់អ្នកជានរណា?", "Who is your customer?"],
    ["ពួកគេជួបបញ្ហាអ្វី?", "What problem do they have?"],
    ["ផលិតផល 2 ឬ 3 មុខ និងតម្លៃ", "2 or 3 products, with prices"],
    ["ភ្ញៀវគួរធ្វើរឿងមួយណា?", "What one action should they take?"],
    ["ពួកគេទាក់ទងអ្នកតាមណា?", "How do they contact you?"],
    ["ហេតុអ្វីគេទុកចិត្តអ្នក? (តែការពិត)", "Why should they trust you? Real proof only"],
    ["អ្នកចូលចិត្តគេហទំព័រមួយណា? ព្រោះអ្វី?", "Which website do you like, and why?"]
  ] },
  { n: 3, kind: "tap", on: "map", title: ["អ្នកណាធ្វើការងារនេះ?", "Who does this job?"], ask: [
    { part: "domain", q: ["ឈ្មោះដែលភ្ញៀវវាយ ដូចជា myshop.com", "The name people type, like myshop.com"] },
    { part: "frontend", q: ["អ្វីដែលភ្ញៀវមើលឃើញ និងចុច", "What customers see and tap"] },
    { part: "database", q: ["ចងចាំការកុម្ម៉ង់ និងស្តុក", "Remembers the orders and the stock"] },
    { part: "backend", q: ["គណនាតម្លៃសរុប នៅកន្លែងដែលភ្ញៀវកែមិនបាន", "Counts the total where customers cannot change it"] },
    { part: "firewall", q: ["រារាំងអ្នករំខាន មុនចូលដល់ហាង", "Stops troublemakers before they reach the shop"] },
    { part: "hosting", q: ["កន្លែងជួល ដែលឱ្យគេហទំព័របើក 24 ម៉ោង", "The rented space that keeps the site open 24 hours"] }
  ], then: ["core"] },
  { n: 4, kind: "pick", title: ["មួយណាល្អជាង?", "Which one is better?"], ask: [
    { word: "good-or-bad", why: ["លើទូរស័ព្ទ ត្រូវអានបានដោយមិនពង្រីក", "On a phone you must be able to read without zooming"] },
    { word: "colour", why: ["ពណ៌សំខាន់មួយ ធ្វើឱ្យឃើញប៊ូតុងភ្លាម", "One main colour makes the button easy to see"] },
    { word: "font", why: ["អក្សរខ្មែរត្រូវការទំហំ និងចន្លោះបន្ទាត់", "Khmer text needs size and space between lines"] },
    { word: "space", why: ["ចន្លោះទទេជួយឱ្យឃើញអ្វីដែលសំខាន់", "Empty space shows what matters"] },
    { word: "photo", why: ["រូបថតភ្លឺ និងច្បាស់ ធ្វើឱ្យគេទុកចិត្ត", "A bright, sharp photo builds trust"] }
  ], then: ["ui"] },
  { n: 5, kind: "todo", title: ["បង្កើតហាងហាត់ កំណែទី 1", "Build version 1 of a practice shop"], ask: [
    { do: ["យកផែនការពីលំហាត់ទី 2 ដាក់ក្នុង AI", "Copy your plan from practice 2 into the AI"], link: "practice-2" },
    { do: ["ដាក់គំនូសប្រព័ន្ធ និង UI ដែលអ្នកចូលចិត្ត", "Add your system drawing and the UI you like"] },
    { do: ["ឱ្យ AI អានសិន ហើយបង្កើតតែមួយផ្នែក", "Let AI read first, then build one part only"], prompt: "build" },
    { do: ["បើកលើទូរស័ព្ទ ហើយមើល", "Open it on your phone and look"] },
    { do: ["ល្អហើយ រក្សាទុកកំណែ មុនធ្វើផ្នែកបន្ទាប់", "Happy with it? Save this version before the next part"], prompt: "save" }
  ] },
  { n: 6, kind: "page", title: ["កែទំព័រដែលខូច", "Fix the broken page"], page: "practice/cafe-order.html", ask: [
    { do: ["ចុច + ពីរដង រួចចុច − ម្តង។ មើលតម្លៃសរុប", "Tap + twice, then − once. Look at the total"] },
    { do: ["ចម្លងកូដនៃទំព័រ ដាក់ក្នុង AI", "Copy the code of the page into the AI"], copyPage: true },
    { do: ["ប្រាប់ AI ថាអ្នកចុចអ្វី ហើយឃើញអ្វី", "Tell the AI what you pressed and what you saw"], prompt: "fix" },
    { do: ["សាកម្តងទៀត។ + ពីរដង និង − ម្តង ត្រូវបានតម្លៃ 1 កែវ", "Try again. + twice and − once must give the price of 1 cup"] },
    { do: ["Backup ម្តង ហើយសាកយកមកវិញ", "Back up once, then try restoring it"], prompt: "backup" }
  ] },
  { n: 7, kind: "todo", title: ["ពិនិត្យមុនដាក់អនឡាញ", "Check before you go online"], ask: [
    { do: ["បើកគេហទំព័ររបស់អ្នកលើទូរស័ព្ទ ថេប្លេត និងកុំព្យូទ័រ", "Open your website on a phone, a tablet and a computer"], prompt: "screens" },
    { do: ["គូសបញ្ជីពិនិត្យឱ្យគ្រប់", "Tick every line of the checklist"], link: "check" },
    { do: ["ឱ្យ AI រកសោសម្ងាត់", "Let AI look for secret keys"], prompt: "secret" },
    { do: ["មើលគ្រូដាក់អនឡាញ រួចសាកតំណលើទូរស័ព្ទរបស់អ្នក", "Watch the teacher publish, then try the link on your phone"] }
  ] },
  { n: 8, kind: "todo", title: ["គេហទំព័រសម្រាប់អាជីវកម្មរបស់អ្នក", "A website for your own business"], ask: [
    { step: "planning", do: ["ឆ្លើយ 8 សំណួរ សម្រាប់អាជីវកម្មពិត", "Answer the 8 questions for your real business"], link: "practice-2" },
    { step: "designing", do: ["បង្ហាញ UI ដែលអ្នកចូលចិត្តទៅ AI", "Show the AI a UI you like"], prompt: "ui" },
    { step: "developing", do: ["បង្កើតម្តងមួយផ្នែក", "Build one part at a time"], prompt: "build" },
    { step: "testing", do: ["ឱ្យមនុស្ស 1 នាក់សាក ហើយកត់កន្លែងដែលគេជាប់", "Let 1 person try it and note where they get stuck"], prompt: "fix" },
    { step: "launching", do: ["គូសបញ្ជីពិនិត្យ រួចដាក់អនឡាញ", "Finish the checklist, then go online"], link: "check" }
  ] }
];

const CHECKS = [
  { title: ["3 អេក្រង់", "3 screens"], items: [
    { id: "phone", text: ["បើកលើទូរស័ព្ទ ហើយកុម្ម៉ង់ម្តង", "Open it on a phone and order once"] },
    { id: "tablet", text: ["មើលស្អាតលើថេប្លេត និងកុំព្យូទ័រ", "Looks right on a tablet and a computer"] },
    { id: "zoom", text: ["អានបានដោយមិនពង្រីក", "You can read it without zooming"] },
    { id: "sideways", text: ["មិនបាច់អូសទៅឆ្វេងស្តាំ", "No sideways scrolling"] },
    { id: "thumb", text: ["ចុចប៊ូតុងបានដោយមេដៃ", "Buttons work with a thumb"] }
  ] },
  { title: ["ព័ត៌មាន", "Information"], items: [
    { id: "facts", text: ["ឈ្មោះ តម្លៃ និងលេខទំនាក់ទំនងត្រឹមត្រូវ", "Names, prices and contact details are right"] },
    { id: "photos", text: ["រូបថតជារបស់អ្នក", "The photos are yours"] },
    { id: "share", text: ["ផ្ញើតំណ ឃើញរូប និងចំណងជើងស្អាត", "The shared link shows a good picture and title"] }
  ] },
  { title: ["សុវត្ថិភាព", "Safety"], items: [
    { id: "secret", text: ["គ្មានពាក្យសម្ងាត់ក្នុងទំព័រ ឬការសន្ទនា", "No password in the page or the chat"] },
    { id: "ask-less", text: ["សុំតែព័ត៌មានភ្ញៀវដែលចាំបាច់", "Ask customers only for what you need"] },
    { id: "https", text: ["អាសយដ្ឋានចាប់ផ្តើមដោយ https://", "The address starts with https://"] }
  ] },
  { title: ["រក្សាទុក", "Saved copies"], items: [
    { id: "version", text: ["បានរក្សាទុកកំណែដែលដំណើរការ", "A working version is saved"] },
    { id: "backup", text: ["បាន Backup នៅកន្លែងទី 2 ហើយសាកយកមកវិញ", "A backup is in a second place, and you tried restoring it"] },
    { id: "owner", text: ["Domain និង hosting ក្នុងឈ្មោះអ្នក", "Domain and hosting are in your name"] }
  ] }
];
