// Everything the course says, apart from the word library (words.js).
// Text pairs are [Khmer, English]. In prompts, words in [square brackets] are blanks for the student.

const STEPS = [
  { id: "planning", name: "Planning", km: "រៀបផែនការ", does: ["សរសេរអ្វីដែលចង់បាន", "List what you want"] },
  { id: "designing", name: "Designing", km: "រចនា", does: ["គូរ 2 រូប និងជ្រើសរូបរាង", "Draw 2 diagrams, choose the look"] },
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
  { n: 3, step: "designing", title: ["ប្រព័ន្ធខាងក្នុង", "The core"], does: ["គូរ 2 រូបជាមួយ AI៖ Design Diagram, Database Diagram", "Draw 2 diagrams with AI: design, database"],
    slides: "slides/lesson-3.html", video: null, words: ["design-diagram", "frontend-backend", "hosting-server", "firewall-https", "login-roles", "secret-key", "github", "backup-version", "database-diagram", "database", "table", "field", "link"], prompts: ["core", "database"] },
  { n: 4, step: "designing", title: ["UI និង Responsive", "UI and responsive"], does: ["ឱ្យ AI រៀនពី UI 1 ដែលអ្នកចូលចិត្ត", "AI learns from 1 UI you like"],
    slides: "slides/lesson-4.html", video: null, words: ["ui", "header-menu", "hero", "button", "card", "form", "footer", "responsive", "3-screens", "colour", "font", "space", "2-languages"], prompts: ["ui", "responsive"] },
  { n: 5, step: "developing", title: ["AI បង្កើត", "AI builds"], does: ["ឱ្យ AI បង្កើតហាងហាត់ កំណែទី 1", "Let AI build version 1 of a practice shop"],
    slides: "slides/lesson-5.html", video: null, words: ["prompt", "design-diagram", "database-diagram", "backup-version", "github"], prompts: ["build", "change", "save"] },
  { n: 6, step: "testing", title: ["សាក កែ និង Backup", "Test, fix, back up"], does: ["កែទំព័រហាត់ដែលខូច។ Backup រួចសាកយកមកវិញ", "Fix the broken practice page. Back up, then restore"],
    slides: "slides/lesson-6.html", video: null, words: ["bug", "check-it", "responsive", "speed", "good-or-bad", "backup-version", "github"], prompts: ["fix", "screens", "backup"] },
  { n: 7, step: "launching", title: ["ដាក់អនឡាញ", "Go online"], does: ["ពិនិត្យលើ 3 អេក្រង់ ហើយមើលគ្រូដាក់អនឡាញ", "Check 3 screens, watch the teacher publish"],
    slides: "slides/lesson-7.html", video: null, words: ["publish", "domain", "cost", "seo-share-picture", "speed", "order-pay", "measure"], prompts: ["proof", "secret", "publish", "domain"] },
  { n: 8, step: "all", title: ["ធ្វើដោយខ្លួនឯង", "Build it yourself"], does: ["ធ្វើទាំង 5 ជំហាន សម្រាប់អាជីវកម្មរបស់អ្នក។ ចុងក្រោយ មើល AI រៀនពីគេហទំព័រល្បី", "Do all 5 steps for your own business. Last, see AI learn from famous websites"],
    slides: "slides/lesson-8.html", video: null, words: ["responsive", "check-it", "publish"], prompts: ["start", "core", "database", "ui", "build", "fix", "publish", "grow"],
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
  { id: "core", step: "designing", title: ["គូរ Design Diagram", "Draw the design diagram"],
    km: "អានផែនការរបស់ខ្ញុំ។ គូរ Design Diagram 1 ដែលបង្ហាញថា Frontend, Backend, Database, GitHub, Hosting, Security និង Backup ភ្ជាប់គ្នាយ៉ាងណា។ សម្គាល់ថា អ្វីត្រូវការឥឡូវ អ្វីមិនទាន់ត្រូវការ ហើយហេតុអ្វី។ ប្រើពាក្យងាយៗ។ កុំទាន់ធ្វើគេហទំព័រ។",
    en: "Read my plan. Draw 1 design diagram that shows how Frontend, Backend, Database, GitHub, Hosting, Security and Backup connect. Mark what I need now, what I do not need yet, and why. Use easy words. Do not build the website yet." },
  { id: "database", step: "designing", title: ["គូរ Database Diagram", "Draw the database diagram"],
    km: "អានផែនការរបស់ខ្ញុំ។ គូរ Database Diagram 1 សម្រាប់ហាងខ្ញុំ៖ ផលិតផល ស្តុក ការកុម្ម៉ង់ ភ្ញៀវ និងបុគ្គលិក។ បង្ហាញថា តារាងនីមួយៗកត់អ្វី ហើយភ្ជាប់គ្នាយ៉ាងណា។ ដាក់ឧទាហរណ៍ 1 ជួរ ក្នុងតារាងនីមួយៗ។ ប្រាប់ថា តារាងណាត្រូវការឥឡូវ។ កុំទាន់ធ្វើគេហទំព័រ។",
    en: "Read my plan. Draw 1 database diagram for my shop: products, stock, orders, customers and staff. Show what each table keeps and how they link. Add 1 example row to each table. Tell me which tables I need now. Do not build the website yet." },
  { id: "ui", step: "designing", title: ["ឱ្យ AI រៀនពី UI", "Let AI learn from a UI"],
    km: "នេះជា UI ដែលខ្ញុំចូលចិត្ត [រូបលើទូរស័ព្ទ និងកុំព្យូទ័រ]។ រៀនពីប្លង់ ពណ៌ ចន្លោះ និងអក្សរ។ កុំចម្លងរូប logo ឬអក្សររបស់គេ។ ប្រើផែនការរបស់ខ្ញុំ ធ្វើរូបសាក 2 នៃអេក្រង់ដំបូង ទាំងលើទូរស័ព្ទ និងកុំព្យូទ័រ ឱ្យខ្ញុំជ្រើស។ កុំទាន់ធ្វើទំព័រពេញ។",
    en: "This is a UI I like [phone and computer pictures]. Learn the layout, colours, spacing and text. Do not copy their photos, logo or words. Use my plan and make 2 previews of the first screen, on phone and computer, for me to choose. Do not build the full page yet." },
  { id: "responsive", step: "designing", title: ["ត្រូវនឹងគ្រប់អេក្រង់", "Fit every screen"],
    km: "ធ្វើឱ្យ Responsive៖ ទូរស័ព្ទ ថេប្លេត និងកុំព្យូទ័រ។",
    en: "Make it responsive: phone, tablet and computer." },
  { id: "build", step: "developing", title: ["ឱ្យ AI បង្កើត", "Let AI build"],
    km: "អានផែនការ Design Diagram, Database Diagram និង UI ដែលខ្ញុំភ្ជាប់។ ប្រាប់ខ្ញុំសិនថា អ្នកយល់អ្វីពីរូបទាំង 2។ បន្ទាប់មក ធ្វើតែកំណែទី 1 ឱ្យ Responsive។ ប្រើតែរូប និងតម្លៃរបស់ខ្ញុំ។ អ្វីដែលខ្វះ សរសេរថា [ត្រូវបំពេញ]។ ធ្វើម្តងមួយផ្នែក ហើយបង្ហាញខ្ញុំមុនធ្វើបន្ត។",
    en: "Read the plan, design diagram, database diagram and UI I attached. First tell me what you understand from the 2 diagrams. Then build only version 1, responsive. Use only my photos and prices. Write [to fill in] for anything missing. Build one part at a time and show me before you go on." },
  { id: "change", step: "developing", title: ["កែឱ្យល្អជាងមុន", "Improve"],
    km: "នៅត្រង់ [កន្លែងណា] ខ្ញុំចង់បាន [បែបណា]។ កុំប៉ះកន្លែងផ្សេង។",
    en: "At [where], I want [what]. Do not touch the rest." },
  { id: "save", step: "developing", title: ["រក្សាទុកមុនកែ", "Save before a change"],
    km: "រក្សាទុកកំណែនេះមុនកែ។ ដាក់ឈ្មោះ [ឈ្មោះកំណែ]។",
    en: "Save this version before you change it. Name it [version name]." },
  { id: "fix", step: "testing", title: ["ពេលមានបញ្ហា", "Fix"],
    km: "ខ្ញុំធ្វើ [អ្វី]។ ខ្ញុំរំពឹងថា [អ្វី]។ តែវាចេញ [អ្វី]។ សូមប្រាប់មូលហេតុសិន កុំទាន់កែ។ បន្ទាប់មក កែតែត្រង់នោះ ហើយប្រាប់ខ្ញុំពីរបៀបសាក។",
    en: "I did [what]. I expected [what]. But I got [what]. Tell me the cause first, do not fix yet. Then fix only that, and tell me how to test it." },
  { id: "screens", step: "testing", title: ["ពិនិត្យ 3 អេក្រង់", "Check 3 screens"],
    km: "ពិនិត្យគេហទំព័រនេះនៅ 390, 768 និង 1280 px ហើយប្រាប់អ្វីដែលខូច។",
    en: "Check this website at 390, 768 and 1280 px and tell me what breaks." },
  { id: "backup", step: "testing", title: ["Backup ហើយយកមកវិញ", "Back up and restore"],
    km: "បង្ហាញខ្ញុំម្តងមួយជំហាន ពីរបៀប Backup កូដទៅ GitHub ឯកជន និងទិន្នន័យទៅ Google Drive ឯកជនរបស់ខ្ញុំ។ បន្ទាប់មក ជួយខ្ញុំសាកយកមកវិញម្តង។",
    en: "Show me one step at a time how to back up the code to a private GitHub and the data to my private Google Drive. Then help me try restoring it once." },
  { id: "proof", step: "launching", title: ["ពិនិត្យ ហើយបង្ហាញភស្តុតាង", "Check, with proof"],
    km: "ពិនិត្យគេហទំព័រនេះ មុនដាក់អនឡាញ៖ ទូរស័ព្ទ ការកុម្ម៉ង់ តម្លៃ សោសម្ងាត់ និងល្បឿន។ សម្រាប់ចំណុចនីមួយៗ បង្ហាញភស្តុតាង។ អ្វីដែលអ្នកមិនបានសាក ប្រាប់ថា មិនទាន់សាក។ កុំកែអ្វីទាំងអស់។",
    en: "Check this website before it goes online: phone, orders, prices, secret keys and speed. Show proof for each point. If you did not test something, say “not tested”. Do not change anything." },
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
    { part: "hosting", q: ["កន្លែងជួល ដែលឱ្យគេហទំព័របើក 24 ម៉ោង", "The rented space that keeps the site open 24 hours"] },
    { part: "github", q: ["ចាំគ្រប់កំណែនៃកូដ", "Remembers every version of the code"] },
    { part: "backup", q: ["ច្បាប់ចម្លងទិន្នន័យ នៅកន្លែងផ្សេង", "A copy of the data, kept somewhere else"] }
  ],
  // row: the line that appears (see TABLES in visuals.js). table: the right answer.
  tables: { title: ["ដាក់ក្នុងតារាងត្រឹមត្រូវ", "Put it in the right table"], ask: [
    { row: "phone", table: "customers", q: ["លេខទូរស័ព្ទភ្ញៀវ ទុកក្នុងតារាងណា?", "The customer’s phone number: which table?"] },
    { row: "stock", table: "products", q: ["ស្តុកនៅសល់ប៉ុន្មាន?", "How much stock is left?"] },
    { row: "total", table: "orders", q: ["តម្លៃសរុបនៃការកុម្ម៉ង់", "The total of an order"] },
    { row: "status", table: "orders", q: ["ការកុម្ម៉ង់ថ្មី កំពុងធ្វើ ឬរួចរាល់?", "Is the order new, being made, or ready?"] },
    { row: "role", table: "staff", q: ["ជាម្ចាស់ ឬជាអ្នកលក់?", "Owner or seller?"] },
    { row: "quantity", table: "items", q: ["ការកុម្ម៉ង់នេះ យកឡាតេប៉ុន្មានកែវ?", "How many lattes are in this order?"] },
    { row: "order-customer", table: "customers", q: ["ភ្ជាប់ «ការកុម្ម៉ង់» ទៅតារាងណា ដើម្បីដឹងថាអ្នកណាកុម្ម៉ង់?", "Link Orders to which table, to know who ordered?"] },
    { row: "order-staff", table: "staff", q: ["ភ្ជាប់ «ការកុម្ម៉ង់» ទៅតារាងណា ដើម្បីដឹងថាអ្នកណាទទួល?", "Link Orders to which table, to know who took the order?"] },
    { row: "item-product", table: "products", q: ["ភ្ជាប់ «មុខក្នុងការកុម្ម៉ង់» ទៅតារាងណា ដើម្បីដឹងថាភេសជ្ជៈអ្វី?", "Link Order items to which table, to know which drink?"] },
    { row: "item-order", table: "orders", q: ["ចុងក្រោយ៖ ភ្ជាប់ «មុខក្នុងការកុម្ម៉ង់» ទៅតារាងណា ដើម្បីដឹងថាជារបស់ការកុម្ម៉ង់មួយណា?", "Last: link Order items to which table, to know which order they belong to?"] }
  ] }, then: ["core", "database"] },
  { n: 4, kind: "pick", title: ["មួយណាល្អជាង?", "Which one is better?"], ask: [
    { word: "good-or-bad", why: ["លើទូរស័ព្ទ ត្រូវអានបានដោយមិនពង្រីក", "On a phone you must be able to read without zooming"] },
    { word: "colour", why: ["ពណ៌សំខាន់មួយ ធ្វើឱ្យឃើញប៊ូតុងភ្លាម", "One main colour makes the button easy to see"] },
    { word: "font", why: ["អក្សរខ្មែរត្រូវការទំហំ និងចន្លោះបន្ទាត់", "Khmer text needs size and space between lines"] },
    { word: "space", why: ["ចន្លោះទទេជួយឱ្យឃើញអ្វីដែលសំខាន់", "Empty space shows what matters"] },
    { word: "photo", why: ["រូបថតភ្លឺ និងច្បាស់ ធ្វើឱ្យគេទុកចិត្ត", "A bright, sharp photo builds trust"] }
  ], then: ["ui"] },
  { n: 5, kind: "todo", title: ["បង្កើតហាងហាត់ កំណែទី 1", "Build version 1 of a practice shop"], ask: [
    { do: ["យកផែនការពីលំហាត់ទី 2 ដាក់ក្នុង AI", "Copy your plan from practice 2 into the AI"], link: "practice-2" },
    { do: ["ដាក់ Design Diagram, Database Diagram និង UI ដែលអ្នកជ្រើស", "Add your design diagram, database diagram and the UI you chose"] },
    { do: ["ឱ្យ AI អានសិន ហើយបង្កើតតែមួយផ្នែក", "Let AI read first, then build one part only"], prompt: "build" },
    { do: ["បើកលើទូរស័ព្ទ ហើយមើល", "Open it on your phone and look"] },
    { do: ["ល្អហើយ រក្សាទុកកំណែ មុនធ្វើផ្នែកបន្ទាប់", "Happy with it? Save this version before the next part"], prompt: "save" }
  ] },
  { n: 6, kind: "page", title: ["កែទំព័រដែលខូច", "Fix the broken page"], page: "practice/cafe-order.html", ask: [
    { do: ["ចុច + ពីរដង រួចចុច − ម្តង។ មើលតម្លៃសរុប", "Tap + twice, then − once. Look at the total"] },
    { do: ["ចម្លងកូដនៃទំព័រ ដាក់ក្នុង AI", "Copy the code of the page into the AI"], copyPage: true },
    { do: ["ប្រាប់ AI ថាអ្នកចុចអ្វី ហើយឃើញអ្វី", "Tell the AI what you pressed and what you saw"], prompt: "fix" },
    { do: ["សាកម្តងទៀត។ + ពីរដង និង − ម្តង ត្រូវបានតម្លៃ 1 កែវ", "Try again. + twice and − once must give the price of 1 cup"] },
    { do: ["សាក 6 យ៉ាង លើហាងហាត់របស់អ្នក", "Do the 6 tests on your own practice shop"], link: "check" },
    { do: ["Backup ម្តង ហើយសាកយកមកវិញ", "Back up once, then try restoring it"], prompt: "backup" }
  ] },
  { n: 7, kind: "todo", title: ["ពិនិត្យមុនដាក់អនឡាញ", "Check before you go online"], ask: [
    { do: ["បើកគេហទំព័ររបស់អ្នកលើទូរស័ព្ទ ថេប្លេត និងកុំព្យូទ័រ", "Open your website on a phone, a tablet and a computer"], prompt: "screens" },
    { do: ["គូសបញ្ជីពិនិត្យឱ្យគ្រប់", "Tick every line of the checklist"], link: "check" },
    { do: ["ឱ្យ AI ពិនិត្យ ហើយបង្ហាញភស្តុតាង", "Let AI check, and show proof"], prompt: "proof" },
    { do: ["មើលគ្រូដាក់អនឡាញ រួចសាកតំណលើទូរស័ព្ទរបស់អ្នក", "Watch the teacher publish, then try the link on your phone"] }
  ] },
  { n: 8, kind: "todo", title: ["គេហទំព័រសម្រាប់អាជីវកម្មរបស់អ្នក", "A website for your own business"], ask: [
    { step: "planning", do: ["ឆ្លើយ 8 សំណួរ សម្រាប់អាជីវកម្មពិត", "Answer the 8 questions for your real business"], link: "practice-2" },
    { step: "designing", do: ["គូរ Design Diagram និង Database Diagram", "Draw the design diagram and the database diagram"], link: "practice-3" },
    { step: "designing", do: ["បង្ហាញ UI ដែលអ្នកចូលចិត្តទៅ AI", "Show the AI a UI you like"], prompt: "ui" },
    { step: "developing", do: ["បង្កើតម្តងមួយផ្នែក", "Build one part at a time"], prompt: "build" },
    { step: "testing", do: ["សាក 6 យ៉ាង រួចឱ្យមនុស្សពិត 1 នាក់សាក", "Do the 6 tests, then let 1 real person try"], link: "check", prompt: "fix" },
    { step: "launching", do: ["ដាក់អនឡាញ រួចបើកតំណលើទូរស័ព្ទ", "Go online, then open the link on your phone"], prompt: "publish" }
  ] }
];

// The six tests, then one real person. say: what to tell the AI when a test fails.
// after: these can only be seen once the site is online, so they do not count towards "ready".
const CHECKS = [
  { test: 1, title: ["ដំណើរការ", "Function"], items: [
    { id: "press", text: ["ចុចគ្រប់ប៊ូតុង", "Press every button"] },
    { id: "order", text: ["កុម្ម៉ង់ 1 ដល់ចប់ ហើយមើលថាវាមកដល់ហាង", "Order once to the end and see it reach the shop"] }
  ], say: ["ខ្ញុំចុច [នេះ] វាមិនដើរ។ ប្រាប់មូលហេតុសិន", "I press [this], it does not work. Tell me the cause first"] },
  { test: 2, title: ["Responsive៖ គ្រប់អេក្រង់", "Responsive: every screen"], items: [
    { id: "phone", text: ["បើកលើទូរស័ព្ទពិត", "Open it on a real phone"] },
    { id: "turn", text: ["បង្វិលទូរស័ព្ទឱ្យផ្តេក", "Turn the phone on its side"] },
    { id: "tablet", text: ["បើកលើថេប្លេត និងកុំព្យូទ័រ", "Open it on a tablet and a computer"] },
    { id: "zoom", text: ["អានបានដោយមិនពង្រីក", "You can read it without zooming"] },
    { id: "sideways", text: ["មិនបាច់អូសទៅឆ្វេងស្តាំ", "No scrolling left and right"] },
    { id: "thumb", text: ["ចុចប៊ូតុងបានដោយមេដៃ", "Buttons work with a thumb"] }
  ], say: ["លើ [ទូរស័ព្ទ] [នេះ] ហួសអេក្រង់។ ធ្វើឱ្យ Responsive", "On [phone], [this] runs off the screen. Make it responsive"] },
  { test: 3, title: ["លឿន មិនគាំង", "Speed, no lag"], items: [
    { id: "open", text: ["បើកទំព័រ រាប់ 1 ដល់ 3។ វាចេញរួច", "Open it and count to 3. It is there"] },
    { id: "scroll", text: ["អូសលឿនៗ។ វាមិនគាំង", "Scroll fast. It does not stick"] }
  ], say: ["បើកយឺត។ បង្រួមរូបថត តែឱ្យនៅច្បាស់", "It opens slowly. Make the photos smaller but still clear"] },
  { test: 4, title: ["ព័ត៌មានត្រូវ", "Content"], items: [
    { id: "facts", text: ["អានឮៗ ប្រៀបធៀបជាមួយបញ្ជីតម្លៃ", "Read it aloud and compare with your price list"] },
    { id: "contact", text: ["ចុចលេខទូរស័ព្ទ Telegram និងផែនទី", "Tap the phone number, Telegram and the map"] },
    { id: "photos", text: ["រូបថតជារបស់អ្នក", "The photos are yours"] }
  ], say: ["តម្លៃ [តែ] គឺ [$1.50]។ កែគ្រប់កន្លែង", "The price of [tea] is [$1.50]. Fix it everywhere"] },
  { test: 5, title: ["សុវត្ថិភាព", "Security"], items: [
    { id: "secret", text: ["ឱ្យ AI រកសោ និងពាក្យសម្ងាត់។ រកមិនឃើញ", "Let AI look for keys and passwords. It finds none"] },
    { id: "staff", text: ["មានប្រព័ន្ធហាង? ចូលជាបុគ្គលិក។ មិនឃើញផ្នែករបស់ម្ចាស់", "Have a shop system? Sign in as staff. You cannot see the owner’s part"] },
    { id: "ask-less", text: ["សុំតែព័ត៌មានភ្ញៀវដែលចាំបាច់", "Ask customers only for what you need"] }
  ], say: ["រកសោ ពាក្យសម្ងាត់ និងទិន្នន័យភ្ញៀវ ក្នុងទំព័រនេះ", "Look for keys, passwords and customer data in this page"] },
  { test: 6, title: ["ពេលធ្វើខុស", "Errors"], items: [
    { id: "empty", text: ["ទុកឈ្មោះទទេ។ វាប្រាប់ថាខ្វះអ្វី", "Leave the name empty. It says what is missing"] },
    { id: "wrong", text: ["វាយលេខទូរស័ព្ទខុស។ វាមិនទទួល", "Type a wrong phone number. It does not accept it"] },
    { id: "offline", text: ["បិទអ៊ីនធឺណិត។ វាមិនកុហកថាផ្ញើរួច", "Turn off the internet. It does not say “sent”"] }
  ], say: ["បើ [គ្មានឈ្មោះ] កុំផ្ញើ។ ប្រាប់ភ្ញៀវថាខ្វះអ្វី", "If [the name is empty], do not send. Tell the customer what is missing"] },
  { title: ["ចុងក្រោយ៖ មនុស្សពិត", "Last: a real person"], items: [
    { id: "person", text: ["មនុស្ស 1 នាក់សាកកុម្ម៉ង់។ អ្នកនៅស្ងៀម មើលកន្លែងដែលគេជាប់", "1 person tries to order. You stay quiet and watch where they get stuck"] }
  ] },
  { title: ["រក្សាទុក", "Saved copies"], items: [
    { id: "version", text: ["បានរក្សាទុកកំណែដែលដំណើរការ", "A working version is saved"] },
    { id: "backup", text: ["បាន Backup នៅកន្លែងទី 2 ហើយសាកយកមកវិញ", "A backup is in a second place, and you tried restoring it"] }
  ] },
  { after: true, title: ["ក្រោយដាក់អនឡាញ", "After you go online"], items: [
    { id: "https", text: ["អាសយដ្ឋានចាប់ផ្តើមដោយ https://", "The address starts with https://"] },
    { id: "share", text: ["ផ្ញើតំណ ឃើញរូប និងចំណងជើងស្អាត", "The shared link shows a good picture and title"] },
    { id: "owner", text: ["Domain និង hosting ក្នុងឈ្មោះអ្នក", "Domain and hosting are in your name"] }
  ] }
];
