// Everything the course says, apart from the word library (words.js).
// Text pairs are [Khmer, English]. In prompts, words in [square brackets] are blanks for the student.
// [sell:what] fills itself from the shop form (SHOP). {...} only shows when the blank inside it is filled.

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
  { n: 1, step: "all", title: ["រូបភាពរួម", "The whole picture"], does: ["មើល Website ពិត 1", "Look at 1 real website"],
    slides: "slides/lesson-1.html", video: null, words: ["domain", "hosting-server", "prompt"] },
  { n: 2, step: "planning", title: ["សរសេរផែនការ", "Write the plan"], does: ["សរសេរបញ្ជីអ្វីដែលចង់បាន ហើយឱ្យ AI វិភាគគំរូ", "List what you want, let AI study 1 demo"],
    slides: "slides/lesson-2.html", video: null, words: ["prompt", "cost", "photo"] },
  { n: 3, step: "designing", title: ["ប្រព័ន្ធខាងក្នុង", "The core"], does: ["គូរ 2 រូបជាមួយ AI៖ Design Diagram, Database Diagram", "Draw 2 diagrams with AI: design, database"],
    slides: "slides/lesson-3.html", video: null, words: ["design-diagram", "frontend-backend", "hosting-server", "firewall-https", "login-roles", "secret-key", "github", "backup-version", "database-diagram", "database", "table", "field", "link"] },
  { n: 4, step: "designing", title: ["UI និង Responsive", "UI and responsive"], does: ["ឱ្យ AI រៀនពី UI 1 ដែលអ្នកចូលចិត្ត", "AI learns from 1 UI you like"],
    slides: "slides/lesson-4.html", video: null, words: ["ui", "header-menu", "hero", "button", "card", "form", "footer", "responsive", "3-screens", "colour", "font", "space", "2-languages"] },
  { n: 5, step: "developing", title: ["AI បង្កើត", "AI builds"], does: ["ឱ្យ AI បង្កើត Website កំណែទី 1", "Let AI build version 1 of the website"],
    slides: "slides/lesson-5.html", video: null, words: ["prompt", "design-diagram", "database-diagram", "backup-version", "github"] },
  { n: 6, step: "testing", title: ["សាក កែ និង Backup", "Test, fix, back up"], does: ["សាក 6 យ៉ាង កែកំហុស។ Backup រួចសាកយកមកវិញ", "Do 6 tests, fix mistakes. Back up, then restore"],
    slides: "slides/lesson-6.html", video: null, words: ["bug", "check-it", "responsive", "speed", "good-or-bad", "backup-version", "github"] },
  { n: 7, step: "launching", title: ["ដាក់អនឡាញ", "Go online"], does: ["ពិនិត្យលើ 3 អេក្រង់ ហើយមើលគ្រូដាក់អនឡាញ", "Check 3 screens, watch the teacher publish"],
    slides: "slides/lesson-7.html", video: null, words: ["publish", "domain", "cost", "seo-share-picture", "speed", "order-pay", "measure"] },
  { n: 8, step: "all", title: ["ធ្វើដោយខ្លួនឯង", "Build it yourself"], does: ["ធ្វើទាំង 5 ជំហាន សម្រាប់អាជីវកម្ម ឬគំនិតរបស់អ្នក។ ចុងក្រោយ មើល AI រៀនពី Website ល្បី", "Do all 5 steps for your own business or idea. Last, see AI learn from famous websites"],
    slides: "slides/lesson-8.html", video: null, words: ["responsive", "check-it", "publish"],
    demo: { page: "famous/index.html", title: ["AI រៀនពី Website ល្បី", "AI learns from famous websites"] } },
  { n: 9, step: "all", title: ["Telegram Bot និង Mini App", "Telegram bot and Mini App"], does: ["ធ្វើ Website ជា Mini App។ ភ្ញៀវផ្ទៀងផ្ទាត់លេខ ហើយកុម្ម៉ង់។ ម្ចាស់ហាងទទួល ហើយហៅទៅភ្ញៀវ", "Turn the website into a Mini App. The customer verifies the phone and orders. The owner gets it and calls"],
    slides: "slides/lesson-9.html", video: null, words: ["telegram-bot", "mini-app", "phone-verification", "frontend-backend", "database", "secret-key", "publish"] }
];

const PROMPTS = [
  { id: "start", step: "planning", title: ["ចាប់ផ្តើម", "Start"],
    km: "ខ្ញុំមាន [អាជីវកម្ម ក្រុម ឬគំនិត] អំពី [sell:អ្វី] នៅ [place:កន្លែង]។ {ឈ្មោះ [name:]។ }ភ្ញៀវ ឬអ្នកប្រើ មានបញ្ហា [problem:បញ្ហា]។ ខ្ញុំចង់ឱ្យពួកគេ [action:ធ្វើអ្វី] លើ Website។ សូមសួរខ្ញុំម្តងមួយសំណួរ រួចសរសេរផែនការ 1 ទំព័រ។ កុំទាន់ធ្វើ Website។",
    en: "I have [a business, a team or an idea] about [sell:what] in [place:place]. {Its name is [name:]. }My customers or users have this problem: [problem:problem]. I want them to [action:do what] on the website. Ask me one question at a time, then write a 1-page plan. Do not build the website yet." },
  { id: "start-landing", step: "planning", kind: true, title: ["ចាប់ផ្តើម Landing page", "Start a landing page"],
    km: "ខ្ញុំចង់ធ្វើ Landing page 1 ទំព័រ។ ខ្ញុំមាន [អាជីវកម្ម ក្រុម ឬគំនិត] អំពី [sell:អ្វី] នៅ [place:កន្លែង]។ {ឈ្មោះ [name:]។ }ភ្ញៀវ ឬអ្នកប្រើ មានបញ្ហា [problem:បញ្ហា]។ ខ្ញុំចង់ឱ្យពួកគេ [action:ធ្វើអ្វី] លើ Website។ ត្រូវមាន៖ រូបថត ផលិតផល តម្លៃ ប៊ូតុង Telegram ទីតាំង និងម៉ោងបើក។ សូមសួរខ្ញុំម្តងមួយសំណួរ រួចសរសេរផែនការ 1 ទំព័រ។ កុំទាន់ធ្វើ Website។",
    en: "I want a one-page landing page. I have [a business, a team or an idea] about [sell:what] in [place:place]. {Its name is [name:]. }My customers or users have this problem: [problem:problem]. I want them to [action:do what] on the website. It needs: photos, products, prices, a Telegram button, the map and opening hours. Ask me one question at a time, then write a 1-page plan. Do not build the website yet." },
  { id: "start-shop", step: "planning", kind: true, title: ["ចាប់ផ្តើមហាងអនឡាញ", "Start an online shop"],
    km: "ខ្ញុំចង់ធ្វើហាងអនឡាញ ដែលមាន Frontend, Backend និង Database។ {ហាងខ្ញុំឈ្មោះ [name:]។ }ខ្ញុំលក់ [sell:អ្វី] នៅ [place:កន្លែង]។ ភ្ញៀវរបស់ខ្ញុំមានបញ្ហា [problem:បញ្ហា]។ ខ្ញុំចង់ឱ្យពួកគេ [action:ធ្វើអ្វី] លើ Website។ ត្រូវមាន៖ ផលិតផល កន្ត្រក ការកុម្ម៉ង់ ស្ថានភាព ស្តុក និងគណនីម្ចាស់ បុគ្គលិក។ សូមសួរខ្ញុំម្តងមួយសំណួរ រួចសរសេរផែនការ 1 ទំព័រ។ កុំទាន់ធ្វើ Website។",
    en: "I want an online shop with a frontend, backend and database. {My shop is called [name:]. }I sell [sell:what] in [place:place]. My customers have this problem: [problem:problem]. I want them to [action:do what] on the website. It needs: products, a cart, orders, order status, stock, and owner and staff accounts. Ask me one question at a time, then write a 1-page plan. Do not build the website yet." },
  { id: "start-pos", step: "planning", kind: true, title: ["ចាប់ផ្តើម POS", "Start a POS"],
    km: "ខ្ញុំចង់ធ្វើ POS សម្រាប់លក់នៅបញ្ជរ។ {ហាងខ្ញុំឈ្មោះ [name:]។ }ខ្ញុំលក់ [sell:អ្វី] នៅ [place:កន្លែង]។ បញ្ហាឥឡូវ៖ [problem:បញ្ហា]។ ខ្ញុំចង់ឱ្យប្រព័ន្ធជួយ [action:ធ្វើអ្វី]។ ត្រូវមាន៖ ចុចលក់ តម្លៃសរុប លុយអាប់ សាច់ប្រាក់ ឬ KHQR វិក្កយបត្រ ស្តុក ចំណូលប្រចាំថ្ងៃ និងគណនីម្ចាស់ បុគ្គលិក។ សូមសួរខ្ញុំម្តងមួយសំណួរ រួចសរសេរផែនការ 1 ទំព័រ។ កុំទាន់ធ្វើប្រព័ន្ធ។",
    en: "I want a POS for selling at the counter. {My shop is called [name:]. }I sell [sell:what] in [place:place]. The problem now: [problem:problem]. I want the system to help with: [action:what]. It needs: tap to sell, total, change, cash or KHQR, receipts, stock, daily sales, and owner and staff accounts. Ask me one question at a time, then write a 1-page plan. Do not build the system yet." },
  { id: "demo", step: "planning", title: ["ឱ្យ AI វិភាគគំរូ", "Let AI study a demo"],
    km: "នេះជា Website ដែលខ្ញុំចូលចិត្ត៖ [តំណ ឬរូប]។ ប្រាប់ខ្ញុំ៖ 1) មានផ្នែកអ្វីខ្លះ 2) អ្វី 3 យ៉ាងដែលហាងខ្ញុំគួររៀន 3) អ្វីដែលខ្ញុំមិនត្រូវការ។ រួចកែផែនការរបស់ខ្ញុំ។ កុំចម្លងរូប អក្សរ ឬ logo។",
    en: "This is a website I like: [link or picture]. Tell me: 1) its parts 2) 3 things my shop should learn 3) what I do not need. Then update my plan. Do not copy pictures, text or logo." },
  { id: "cost", step: "planning", title: ["សួរថ្លៃចំណាយ", "Ask the cost"],
    km: "ប្រាប់ថ្លៃចំណាយទាំងអស់ក្នុងមួយខែ និងមួយឆ្នាំ មុនធ្វើ។",
    en: "Tell me all the costs per month and per year before you build." },
  { id: "core", step: "designing", title: ["គូរ Design Diagram", "Draw the design diagram"],
    km: "អានផែនការរបស់ខ្ញុំ។ គូរ Design Diagram 1 ដែលបង្ហាញថា Frontend, Backend, Database, GitHub, Hosting, Security និង Backup ភ្ជាប់គ្នាយ៉ាងណា។ សម្គាល់ថា អ្វីត្រូវការឥឡូវ អ្វីមិនទាន់ត្រូវការ ហើយហេតុអ្វី។ ខ្ញុំមិនមែនជាអ្នក IT ទេ។ សូមប្រើពាក្យងាយៗ។ កុំទាន់ធ្វើ Website។",
    en: "Read my plan. Draw 1 design diagram that shows how Frontend, Backend, Database, GitHub, Hosting, Security and Backup connect. Mark what I need now, what I do not need yet, and why. I am not an IT person. Use easy words. Do not build the website yet." },
  { id: "database", step: "designing", title: ["គូរ Database Diagram", "Draw the database diagram"],
    km: "អានផែនការរបស់ខ្ញុំ។ គូរ Database Diagram 1 សម្រាប់ហាងខ្ញុំ៖ ផលិតផល ស្តុក ការកុម្ម៉ង់ ភ្ញៀវ និងបុគ្គលិក។ បង្ហាញថា តារាងនីមួយៗរក្សាទុកអ្វី ហើយភ្ជាប់គ្នាយ៉ាងណា។ ដាក់ឧទាហរណ៍ 1 ជួរ ក្នុងតារាងនីមួយៗ។ ប្រាប់ថា តារាងណាត្រូវការឥឡូវ។ កុំទាន់ធ្វើ Website។",
    en: "Read my plan. Draw 1 database diagram for my shop: products, stock, orders, customers and staff. Show what each table keeps and how they link. Add 1 example row to each table. Tell me which tables I need now. Do not build the website yet." },
  { id: "database-pos", step: "designing", kind: true, title: ["គូរ Database Diagram សម្រាប់ POS", "Draw the database diagram for a POS"],
    km: "អានផែនការរបស់ខ្ញុំ។ គូរ Database Diagram 1 សម្រាប់ POS៖ ផលិតផល ស្តុក ការលក់ ការបង់ប្រាក់ និងបុគ្គលិក។ បង្ហាញថា តារាងនីមួយៗកត់អ្វី ហើយភ្ជាប់គ្នាយ៉ាងណា។ ដាក់ឧទាហរណ៍ 1 ជួរ ក្នុងតារាងនីមួយៗ។ កុំទាន់ធ្វើប្រព័ន្ធ។",
    en: "Read my plan. Draw 1 database diagram for a POS: products, stock, sales, payments and staff. Show what each table keeps and how they link. Add 1 example row to each table. Do not build the system yet." },
  { id: "ui", step: "designing", title: ["ឱ្យ AI រៀនពី UI", "Let AI learn from a UI"],
    km: "នេះជា UI ដែលខ្ញុំចូលចិត្ត [រូបលើទូរស័ព្ទ និងកុំព្យូទ័រ]។ រៀនពីប្លង់ ពណ៌ ចន្លោះ និងអក្សរ។ កុំចម្លងរូប logo ឬអក្សររបស់គេ។ ប្រើផែនការរបស់ខ្ញុំ ធ្វើរូបសាក 2 នៃអេក្រង់ដំបូង ទាំងលើទូរស័ព្ទ និងកុំព្យូទ័រ ឱ្យខ្ញុំជ្រើស។ កុំទាន់ធ្វើទំព័រពេញ។",
    en: "This is a UI I like [phone and computer pictures]. Learn the layout, colours, spacing and text. Do not copy their photos, logo or words. Use my plan and make 2 previews of the first screen, on phone and computer, for me to choose. Do not build the full page yet." },
  { id: "famous", step: "designing", title: ["រៀនពី Website ល្បី", "Learn from a famous website"],
    km: "តើអ្នករៀនពី Website នេះ ហើយជួយខ្ញុំធ្វើមួយបានទេ? នេះជារូបថតអេក្រង់ [Website ល្បី]។ ប្រាប់ខ្ញុំ 5 ចំណុច ដែលធ្វើឱ្យវាល្អ៖ ប្លង់ ពណ៌ និងរបៀបប្រើ។ បន្ទាប់មក ធ្វើទំព័រសម្រាប់ [ហាងរបស់ខ្ញុំ] ដោយប្រើ 5 ចំណុចនោះ។ ប្រើឈ្មោះ រូប អក្សរ និងតម្លៃរបស់ខ្ញុំ។ កុំប្រើ logo របស់គេ។ ឱ្យ Responsive។",
    en: "Can you learn from this website and make one for me? These are screenshots of [famous website]. Tell me 5 things that make it good: layout, colours and how it works. Then build a page for [my shop] using those 5 things. Use my name, photos, words and prices. Do not use their logo. Make it responsive." },
  { id: "ui-pos", step: "designing", kind: true, title: ["ឱ្យ AI រៀនពី UI សម្រាប់ POS", "Let AI learn from a UI, for a POS"],
    km: "នេះជាអេក្រង់ POS ដែលខ្ញុំចូលចិត្ត [រូបអេក្រង់]។ រៀនពីប្លង់ ពណ៌ និងទំហំប៊ូតុង។ កុំចម្លង logo ឬរូបរបស់គេ។ ប្រើផែនការរបស់ខ្ញុំ ធ្វើរូបសាក 2 នៃអេក្រង់លក់ លើថេប្លេត និងទូរស័ព្ទ ឱ្យខ្ញុំជ្រើស។ ប៊ូតុងធំ ចុចលឿន។ កុំទាន់ធ្វើពេញ។",
    en: "This is a POS screen I like [screenshot]. Learn the layout, colours and button size. Do not copy their logo or photos. Use my plan and make 2 previews of the selling screen, on tablet and phone, for me to choose. Big buttons, fast to tap. Do not build it all yet." },
  { id: "responsive", step: "designing", title: ["ត្រូវនឹងគ្រប់អេក្រង់", "Fit every screen"],
    km: "ធ្វើឱ្យ Responsive៖ ទូរស័ព្ទ ថេប្លេត និងកុំព្យូទ័រ។",
    en: "Make it responsive: phone, tablet and computer." },
  { id: "looks-wrong", step: "designing", title: ["ពេលមើលទៅមិនត្រូវ", "When it looks wrong"],
    km: "លើ [ទូរស័ព្ទ] ត្រង់ [កន្លែង] មើលទៅមិនត្រូវ។ សូមធ្វើឱ្យ Responsive។ កុំប៉ះកន្លែងផ្សេង។",
    en: "On [phone], [this place] looks wrong. Make it responsive. Do not touch anything else." },
  { id: "build", step: "developing", title: ["ឱ្យ AI បង្កើត", "Let AI build"],
    km: "អានផែនការ Design Diagram, Database Diagram និង UI ដែលខ្ញុំភ្ជាប់។ ប្រាប់ខ្ញុំសិនថា អ្នកយល់អ្វីពីរូបទាំង 2។ បន្ទាប់មក ធ្វើតែកំណែទី 1 ឱ្យ Responsive។ ប្រើតែរូប និងតម្លៃរបស់ខ្ញុំ។ អ្វីដែលខ្វះ សរសេរថា [ត្រូវបំពេញ]។ ធ្វើម្តងមួយផ្នែក ហើយបង្ហាញខ្ញុំមុនធ្វើបន្ត។",
    en: "Read the plan, design diagram, database diagram and UI I attached. First tell me what you understand from the 2 diagrams. Then build only version 1, responsive. Use only my photos and prices. Write [to fill in] for anything missing. Build one part at a time and show me before you go on." },
  { id: "build-landing", step: "developing", kind: true, title: ["ឱ្យ AI បង្កើត Landing page", "Let AI build the landing page"],
    km: "អានផែនការ Design Diagram និង UI ដែលខ្ញុំភ្ជាប់។ ប្រាប់ខ្ញុំសិនថា អ្នកយល់អ្វី។ បន្ទាប់មក ធ្វើតែកំណែទី 1 ឱ្យ Responsive។ ប្រើតែរូប និងតម្លៃរបស់ខ្ញុំ។ អ្វីដែលខ្វះ សរសេរថា [ត្រូវបំពេញ]។ ធ្វើម្តងមួយផ្នែក ហើយបង្ហាញខ្ញុំមុនធ្វើបន្ត។",
    en: "Read the plan, design diagram and UI I attached. First tell me what you understand. Then build only version 1, responsive. Use only my photos and prices. Write [to fill in] for anything missing. Build one part at a time and show me before you go on." },
  { id: "change", step: "developing", title: ["កែឱ្យល្អជាងមុន", "Improve"],
    km: "នៅ [កន្លែង] ខ្ញុំចង់ [អ្វី] ដើម្បី [ហេតុផល]។ កុំប៉ះកន្លែងផ្សេង។",
    en: "At [place], I want [what], so that [reason]. Do not touch anything else." },
  { id: "save", step: "developing", title: ["រក្សាទុកមុនកែ", "Save before a change"],
    km: "រក្សាទុកកំណែនេះមុនកែ។ ដាក់ឈ្មោះ [ឈ្មោះកំណែ]។",
    en: "Save this version before you change it. Name it [version name]." },
  { id: "fix", step: "testing", title: ["ពេលមានបញ្ហា", "Fix"],
    km: "ខ្ញុំធ្វើ [អ្វី]។ ខ្ញុំរំពឹងថា [អ្វី]។ តែវាចេញ [អ្វី]។ សូមប្រាប់មូលហេតុសិន កុំទាន់កែ។ បន្ទាប់មក កែតែត្រង់នោះ ហើយប្រាប់ខ្ញុំពីរបៀបសាក។",
    en: "I did [what]. I expected [what]. But I got [what]. Tell me the cause first, do not fix yet. Then fix only that, and tell me how to test it." },
  { id: "screens", step: "testing", title: ["ពិនិត្យ 3 អេក្រង់", "Check 3 screens"],
    km: "ពិនិត្យ Website នេះនៅ 390, 768 និង 1280 px ហើយប្រាប់អ្វីដែលខូច។",
    en: "Check this website at 390, 768 and 1280 px and tell me what breaks." },
  { id: "backup", step: "testing", title: ["Backup ហើយយកមកវិញ", "Back up and restore"],
    km: "បង្ហាញខ្ញុំម្តងមួយជំហាន ពីរបៀប Backup កូដទៅ GitHub ឯកជន និងទិន្នន័យទៅ Google Drive ឯកជនរបស់ខ្ញុំ។ បន្ទាប់មក ជួយខ្ញុំសាកយកមកវិញម្តង។",
    en: "Show me one step at a time how to back up the code to a private GitHub and the data to my private Google Drive. Then help me try restoring it once." },
  { id: "proof", step: "launching", title: ["ពិនិត្យ ហើយបង្ហាញភស្តុតាង", "Check, with proof"],
    km: "ពិនិត្យ Website នេះ មុនដាក់អនឡាញ៖ ទូរស័ព្ទ ការកុម្ម៉ង់ តម្លៃ សោសម្ងាត់ និងល្បឿន។ សម្រាប់ចំណុចនីមួយៗ បង្ហាញភស្តុតាង។ អ្វីដែលអ្នកមិនបានសាក ប្រាប់ថា មិនទាន់សាក។ កុំកែអ្វីទាំងអស់។",
    en: "Check this website before it goes online: phone, orders, prices, secret keys and speed. Show proof for each point. If you did not test something, say “not tested”. Do not change anything." },
  { id: "secret", step: "launching", title: ["រក API Key", "Look for API keys"],
    km: "ពិនិត្យថា មាន API Key ឬពាក្យសម្ងាត់ក្នុងទំព័រទេ? កុំបង្ហាញវាឱ្យខ្ញុំ។",
    en: "Check if there is a key or password in the page. Do not show it to me." },
  { id: "publish", step: "launching", title: ["រៀបចំដាក់អនឡាញ", "Get ready to publish"],
    km: "រៀបចំ Website ជាឯកសារ index.html តែមួយ សម្រាប់ដាក់អនឡាញ។",
    en: "Prepare the website as one index.html file, ready to publish." },
  { id: "host", step: "launching", title: ["ជ្រើស hosting សម្រាប់ប្រព័ន្ធ", "Choose hosting for a system"],
    km: "ប្រព័ន្ធរបស់ខ្ញុំមាន Frontend, Backend និង Database។ ប្រៀបធៀប hosting 2 កន្លែង៖ ថ្លៃក្នុងមួយខែ ភាពងាយ សុវត្ថិភាព និង Backup។ ណែនាំ 1 ហើយប្រាប់ហេតុផល។ បន្ទាប់មក នាំខ្ញុំម្តងមួយជំហាន។ កុំឱ្យខ្ញុំដាក់ពាក្យសម្ងាត់ក្នុងការសន្ទនា។",
    en: "My system has a frontend, backend and database. Compare 2 hosting choices: cost per month, how easy, security and backup. Recommend 1 and say why. Then lead me one step at a time. Never ask me to put a password in the chat." },
  { id: "domain", step: "launching", title: ["ភ្ជាប់ domain", "Connect a domain"],
    km: "ខ្ញុំទិញ domain រួចហើយ។ ប្រាប់ខ្ញុំម្តងមួយជំហាន ដើម្បីភ្ជាប់វា។",
    en: "I bought a domain. Tell me one step at a time how to connect it." },
  { id: "tg-plan", step: "planning", title: ["Mini App៖ ផែនការ", "Mini App: the plan"],
    km: "ខ្ញុំមាន Website [អាជីវកម្ម]។ ខ្ញុំចង់ឱ្យភ្ញៀវ [ធ្វើអ្វី] ក្នុង Telegram Mini App។ ភ្ញៀវត្រូវផ្ទៀងផ្ទាត់លេខទូរស័ព្ទសិន។ សរសេរផែនការខ្លី៖ ប៊ូតុងក្នុង Bot អេក្រង់ក្នុង Mini App និងសារដែលហាងទទួល។ ប្រាប់ថា កំណែទី 1 ត្រូវការ Backend ឬអត់ ហើយហេតុអ្វី។ កុំទាន់ធ្វើ។",
    en: "I have a website for [my business]. I want customers to [do what] in a Telegram Mini App. They verify their phone number first. Write a short plan: the button in the bot, the screens in the Mini App, and the message the shop gets. Tell me if version 1 needs a backend, and why. Do not build it yet." },
  { id: "tg-app", step: "developing", title: ["Website ទៅជា Mini App", "Website to Mini App"],
    km: "យក Website ដែលខ្ញុំភ្ជាប់ ធ្វើជា Telegram Mini App។ ប្រើ telegram-web-app.js ផ្លូវការ។ មុនកុម្ម៉ង់ ឱ្យភ្ញៀវផ្ទៀងផ្ទាត់លេខទូរស័ព្ទ ដោយ requestContact។ ដាក់ប៊ូតុងកុម្ម៉ង់នៅខាងក្រោម។ ពេលចុច បើកឆាត [@ឈ្មោះ Telegram របស់ហាង] ជាមួយសារកុម្ម៉ង់ និងលេខទូរស័ព្ទ។ ត្រូវបើកបានក្នុង Browser ធម្មតាដែរ។ ឱ្យ Responsive។ កុំដាក់ Bot Token ក្នុងទំព័រ។",
    en: "Turn the website I attached into a Telegram Mini App. Use the official telegram-web-app.js. Before ordering, the customer verifies the phone number with requestContact. Put the order button at the bottom. When pressed, open the chat [@shop Telegram name] with the order message and the phone number. It must also work in a normal browser. Make it responsive. Do not put a bot token in the page." },
  { id: "tg-backend", step: "developing", title: ["Google Sheets ជា Database", "Google Sheets as the database"],
    km: "អាន Database Diagram ដែលខ្ញុំភ្ជាប់។ សរសេរ Google Apps Script ដែលបង្កើតតារាងក្នុង Google Sheets ហើយរក្សាទុកការកុម្ម៉ង់ពី Mini App។ យកតម្លៃពី Sheet កុំជឿតម្លៃពីទំព័រ។ ពិនិត្យលេខទូរស័ព្ទពី requestContact ជាមួយ Bot Token។ ផ្ញើការកុម្ម៉ង់ និងលេខភ្ញៀវ ទៅក្រុមបុគ្គលិក។ កុំឱ្យអ្នកក្រៅអានការកុម្ម៉ង់បាន។ ដាក់ Bot Token ក្នុង Script properties។ ប្រាប់ខ្ញុំពីរបៀបដំឡើងម្តងមួយជំហាន។",
    en: "Read my database diagram. Write a Google Apps Script that makes the tables in Google Sheets and saves orders from the Mini App. Take prices from the sheet, not from the page. Check the phone number from requestContact with the bot token. Send the order and the customer’s phone to the staff group. Do not let outsiders read the orders. Keep the bot token in Script properties. Tell me how to set it up, one step at a time." },
  { id: "grow", step: "launching", title: ["ពង្រីក", "Grow"],
    km: "ឥឡូវមាន [ប៉ុន្មាននាក់] កំពុងប្រើ។ បន្ទាប់ទៀត ខ្ញុំចង់ [រឿងមួយ]។",
    en: "[How many] people use it now. Next I want [one thing]." }
];

// The three kinds of website a student can follow. uses: the parts of the system map it needs.
// now / later: its functions. flow: what happens when someone uses it.
const KINDS = [
  { id: "landing", icon: "page", name: "Landing page", km: "ទំព័រណែនាំ 1 ទំព័រ", about: ["បង្ហាញអ្វីដែលអ្នកលក់ ឬធ្វើ។ គេចុច Telegram មកអ្នក", "Shows what you sell or do. People tap to reach you on Telegram"],
    level: ["រៀនមុនគេ", "Learn this first"], first: ["ចាប់ផ្តើមពីនេះ មានអាជីវកម្ម ឬទើបមានគំនិតក៏បាន។ មិនបាច់ចេះ IT", "Start here, with a business or only an idea. No IT background needed"],
    time: ["1 ទៅ 4 ម៉ោង", "1 to 4 hours"], timeNote: ["កំណែដំបូង ពេលរូបថត និងតម្លៃរួចរាល់។ ជួលគេធ្វើ៖ 1 ទៅ 3 សប្តាហ៍", "First version, when photos and prices are ready. An agency: 1 to 3 weeks"],
    cost: ["$0", "$0"], costNote: ["Hosting ឥតគិតថ្លៃ។ ចង់បាន .com៖ ប្រហែល $11 ទៅ $13 ក្នុង 1 ឆ្នាំ", "Free hosting. Your own .com: about $11 to $13 a year"],
    who: ["ភ្ញៀវ", "Customer"], uses: ["domain", "hosting", "frontend", "github", "backup"],
    now: [["រូបថត និងឈ្មោះហាង", "Photo and shop name"], ["ផលិតផល និងតម្លៃ", "Products and prices"], ["ប៊ូតុង Telegram និងទូរស័ព្ទ", "Telegram and phone buttons"], ["ទីតាំង និងម៉ោងបើក", "Map and opening hours"]],
    later: [["ការកុម្ម៉ង់ក្នុង Website", "Orders inside the website"], ["គណនីភ្ញៀវ", "Customer accounts"]],
    flow: [["phone", "ភ្ញៀវបើកតំណ", "Customer opens the link"], ["eye", "មើលរូប និងតម្លៃ", "Sees photos and prices"], ["chat", "ចុច Telegram", "Taps Telegram"], ["check", "អ្នកឆ្លើយ និងលក់", "You reply and sell"]] },
  { id: "shop", icon: "cart", name: "Online shop", km: "ហាងអនឡាញ មាន Frontend និង Backend", about: ["ភ្ញៀវកុម្ម៉ង់ក្នុង Website។ ប្រព័ន្ធចាំការកុម្ម៉ង់ និងស្តុក", "Customers order on the website. The system remembers orders and stock"],
    level: ["រៀនទី 2", "Learn this second"], first: ["អ្នកដែលធ្វើ landing page រួច ហើយចង់ទទួលការកុម្ម៉ង់ក្នុង Website", "People who made a landing page and now want to take orders on the website"],
    time: ["ប្រហែល 1 ទៅ 3 សប្តាហ៍", "About 1 to 3 weeks"], estimate: true, timeNote: ["នេះជាការប៉ាន់ស្មានរបស់យើង រួមទាំងការសាក។ ជួលគេធ្វើហាងតូច៖ 4 ទៅ 10 សប្តាហ៍", "Our estimate, with testing. An agency, for a small shop: 4 to 10 weeks"],
    cost: ["ចាប់ពី $0", "From $0"], costNote: ["Google Sheets និង Apps Script ឥតគិតថ្លៃ តែមានកំណត់ក្នុងមួយថ្ងៃ។ ការកុម្ម៉ង់ច្រើន៖ hosting ចាប់ពីប្រហែល $7 ក្នុង 1 ខែ។ .com បង់ដោយឡែក", "Google Sheets and Apps Script are free, with daily limits. Many orders: hosting from about $7 a month. The .com is extra"],
    who: ["ភ្ញៀវ", "Customer"], uses: ["domain", "firewall", "hosting", "frontend", "backend", "database", "github", "backup"],
    now: [["ផលិតផល ដាក់ក្នុងកន្ត្រក", "Products and a cart"], ["កុម្ម៉ង់ និងគិតតម្លៃសរុប", "Order, with the total"], ["ស្ថានភាព៖ ថ្មី កំពុងធ្វើ រួច", "Status: new, making, ready"], ["ស្តុកចុះដោយខ្លួនឯង", "Stock goes down by itself"], ["គណនីម្ចាស់ និងបុគ្គលិក", "Owner and staff accounts"]],
    later: [["កាតសមាជិក", "Member card"], ["ហាងច្រើនក្នុង Website 1", "Many shops in one website"]],
    flow: [["cart", "ភ្ញៀវកុម្ម៉ង់", "Customer orders"], ["gear", "Backend គិតលុយ និងពិនិត្យស្តុក", "Backend counts the total, checks stock"], ["database", "Database កត់ទុក", "Database saves it"], ["person", "បុគ្គលិកឃើញ ហើយរៀបចំ", "Staff see it and prepare"]] },
  { id: "pos", icon: "till", name: "POS system", km: "ប្រព័ន្ធគិតលុយក្នុងហាង", about: ["បុគ្គលិកចុចលក់នៅបញ្ជរ។ ម្ចាស់មើលចំណូល និងស្តុក", "Staff sell at the counter. The owner sees sales and stock"],
    level: ["រៀនចុងក្រោយ", "Learn this last"], first: ["អ្នកដែលធ្វើ Website 1 រួច ហើយចង់ធ្វើប្រព័ន្ធលក់នៅបញ្ជរ", "People who made 1 website and now want a system for selling at a counter"],
    time: ["ប្រហែល 3 ទៅ 6 សប្តាហ៍", "About 3 to 6 weeks"], estimate: true, timeNote: ["នេះជាការប៉ាន់ស្មានរបស់យើង រួមទាំងការសាក 1 សប្តាហ៍។ ជួលគេធ្វើប្រព័ន្ធផ្ទាល់ខ្លួន៖ 3 ទៅ 6 ខែ ឬយូរជាងនេះ", "Our estimate, with 1 week of testing. A custom system from an agency: 3 to 6 months or more"],
    cost: ["ចាប់ពី $0", "From $0"], costNote: ["សាកដោយ Google Sheets សិន។ បញ្ជរមមាញឹក៖ hosting ចាប់ពីប្រហែល $7 ក្នុង 1 ខែ។ ថេប្លេត និងម៉ាស៊ីនបោះពុម្ពវិក្កយបត្រ សួរតម្លៃនៅហាងក្បែរអ្នក", "Try it with Google Sheets first. A busy counter: hosting from about $7 a month. For a tablet and receipt printer, ask a shop near you"],
    who: ["បុគ្គលិក", "Staff"], uses: ["domain", "firewall", "hosting", "frontend", "backend", "database", "github", "backup"],
    now: [["ចុចផលិតផល ដើម្បីលក់", "Tap a product to sell it"], ["តម្លៃសរុប និងលុយអាប់", "Total and change"], ["សាច់ប្រាក់ ឬ KHQR", "Cash or KHQR"], ["វិក្កយបត្រ", "Receipt"], ["ស្តុក និងចំណូលប្រចាំថ្ងៃ", "Stock and daily sales"], ["គណនីម្ចាស់ និងបុគ្គលិក", "Owner and staff accounts"]],
    later: [["ហាងច្រើនសាខា", "More than one branch"], ["ពិន្ទុសមាជិក", "Member points"]],
    flow: [["person", "បុគ្គលិកចុចផលិតផល", "Staff tap the products"], ["gear", "Backend គិតសរុប និងលុយអាប់", "Backend counts total and change"], ["money", "ភ្ញៀវបង់ប្រាក់", "Customer pays"], ["database", "Database កត់ការលក់ និងស្តុក", "Database saves the sale and stock"], ["eye", "ម្ចាស់មើលចំណូល", "Owner sees the sales"]] }
];

// Where the time and money above come from. Check them again before each new class.
const SOURCES = { checked: ["ពិនិត្យនៅថ្ងៃទី 28 ខែធ្នូ ឆ្នាំ 2026", "Checked on 28 December 2026"],
  ai: ["Claude៖ មានកំណែឥតគិតថ្លៃ ឬ Pro $20 ក្នុង 1 ខែ", "Claude: free version, or Pro at $20 a month"],
  links: [["we.inc", "https://we.inc/blog/how-long-does-it-take-to-build-a-website", ["រយៈពេលធ្វើ Website", "Time to build"]], ["Render", "https://render.com/pricing", ["Hosting ដែលដំណើរការ Backend", "Hosting that runs a backend"]],
    ["Cloudflare", "https://developers.cloudflare.com/workers/platform/pricing/", ["Hosting សម្រាប់ទំព័រធម្មតា", "Hosting for a simple page"]], ["Google", "https://developers.google.com/apps-script/guides/services/quotas", ["កំណត់ប្រចាំថ្ងៃរបស់ Apps Script", "Apps Script daily limits"]], ["Claude", "https://claude.com/pricing", ["តម្លៃ AI", "AI price"]]] };

// What the student can write about their own shop. It stays on their device and fills [id:...] in the prompts.
const SHOP = [
  { id: "name", ask: ["ឈ្មោះហាង ឬគម្រោង", "Shop or project name"], hint: "Kafe Sample" },
  { id: "sell", ask: ["លក់ ឬធ្វើអ្វី?", "What do you sell or do?"], hint: "កាហ្វេ · coffee" },
  { id: "place", ask: ["នៅឯណា?", "Where?"], hint: "ភ្នំពេញ · Phnom Penh" },
  { id: "problem", ask: ["មានបញ្ហាអ្វី?", "What is the problem?"], hint: "រង់ចាំយូរ · a long wait" },
  { id: "action", ask: ["ចង់ឱ្យ Website ជួយធ្វើអ្វី?", "What should the website help people do?"], hint: "កុម្ម៉ង់មុន · order first" }
];

// How a website is made, part by part. lesson: the slides that explain it.
// In a step, only: the kinds it is for (all if missing). prompt: one id, or one for each kind.
// after: what it looks like when the part is done, real pages only, in img/steps/. mistake: [what goes wrong, how to avoid it].
// show: list, map, flow, tables, functions, shop, example or parts (see app.js).
const PROCESS = [
  { id: "need", step: "all", lesson: 1, icon: "list", title: ["អ្វីដែលអ្នកត្រូវការ", "What you need"],
    mistake: [["ចាប់ផ្តើមមុនមានរូបថត និងតម្លៃ។ AI នឹងដាក់អ្វីដែលវាស្មាន", "Starting before you have photos and prices. The AI fills in guesses"], ["ដាក់រូប និងតម្លៃក្នុងថត 1 មុន", "Put photos and prices in 1 folder first"]],
    steps: [
    { do: ["រៀបចំរបស់ទាំងនេះសិន", "Get these ready first"], show: "list", list: [
      { icon: "chat", text: ["គណនី Claude ឬ ChatGPT", "A Claude or ChatGPT account"] },
      { icon: "computer", text: ["កុំព្យូទ័រ 1 និងទូរស័ព្ទ 1", "1 computer and 1 phone"], only: ["landing", "shop"] },
      { icon: "tablet", text: ["ថេប្លេត ឬកុំព្យូទ័រ នៅបញ្ជរ", "A tablet or computer at the counter"], only: ["pos"] },
      { icon: "camera", text: ["រូបថតពិត 5 សន្លឹក", "5 real photos"] },
      { icon: "money", text: ["ផលិតផល 5 និងតម្លៃ", "5 products with prices"], only: ["landing"] },
      { icon: "money", text: ["ផលិតផល តម្លៃ និងចំនួនស្តុក", "Products, prices and stock count"], only: ["shop", "pos"] },
      { icon: "pin", text: ["ទីតាំង ម៉ោងបើក និងលេខទូរស័ព្ទ", "Place, opening hours and phone number"], only: ["landing", "shop"] },
      { icon: "person", text: ["ឈ្មោះបុគ្គលិក និងអ្វីដែលម្នាក់ៗធ្វើបាន", "Staff names, and what each one may do"], only: ["shop", "pos"] },
      { icon: "check", text: ["របៀបទទួលប្រាក់៖ សាច់ប្រាក់ KHQR", "How you take money: cash, KHQR"], only: ["shop", "pos"] },
      { icon: "server", text: ["គណនី Google សម្រាប់ Database ឥតគិតថ្លៃ", "A Google account, for a free database"], only: ["shop", "pos"] }
    ] }
  ] },
  { id: "plan", step: "planning", lesson: 2, icon: "pen", title: ["សរសេរផែនការ", "Write the plan"],
    mistake: [["ចង់បានគ្រប់យ៉ាងក្នុងពេលតែមួយ", "Wanting everything at once"], ["ជ្រើសតែអ្វីដែលត្រូវការឥឡូវ។ ឯទៀតទុកពេលក្រោយ", "Choose only what you need now. The rest can wait"]],
    steps: [
    { do: ["សរសេរអំពីហាង ឬគំនិតរបស់អ្នក (មិនបំពេញក៏បាន)", "Write about your shop or idea (you can leave it empty)"], show: "shop" },
    { do: ["ជ្រើសមុខងារ៖ ឥឡូវ ឬពេលក្រោយ", "Choose the functions: now or later"], show: "functions" },
    { do: ["ផ្ញើទៅ AI។ វាសួរ អ្នកឆ្លើយ", "Send this to the AI. It asks, you answer"], prompt: { landing: "start-landing", shop: "start-shop", pos: "start-pos" } },
    { do: ["សួរថ្លៃចំណាយ មុនធ្វើ", "Ask the cost before you build"], prompt: "cost", only: ["shop", "pos"] },
    { do: ["អានផែនការ ហើយកែអ្វីដែលខុស", "Read the plan and correct what is wrong"] }
  ] },
  { id: "core", step: "designing", lesson: 3, icon: "server", title: ["Design Diagram និង Database Diagram", "Design diagram and database diagram"],
    mistake: { landing: [["បង់ថ្លៃ Database ដែលមិនត្រូវការ", "Paying for a database you do not need"], ["ប្រើ Telegram សិន", "Use Telegram first"]],
      shop: [["ឱ្យ AI បង្កើតភ្លាម ដោយគ្មាន diagram", "Letting AI build at once, with no diagram"], ["គូរ diagram 2 មុន ហើយពិនិត្យថា ការកុម្ម៉ង់ 1 ត្រូវកត់អ្វីខ្លះ", "Draw the 2 diagrams first. Check what 1 order must save"]],
      pos: [["ការលក់មិនកត់ថា អ្នកណាលក់ និងនៅម៉ោងណា", "A sale does not say who sold it and when"], ["ដាក់បុគ្គលិក និងម៉ោង ក្នុងតារាងការលក់", "Put staff and time in the sales table"]] },
    steps: [
    { do: ["មើលថា ផ្នែកទាំងអស់ភ្ជាប់គ្នាយ៉ាងណា", "See how it all connects"], show: "flow" },
    { do: ["គូរ Design Diagram។ ពណ៌ទឹកក្រូច គឺត្រូវការ", "Draw the design diagram. Orange means needed"], show: "map", prompt: "core" },
    { do: ["គូរ Database Diagram។ ជួរពណ៌ទឹកក្រូច គឺការភ្ជាប់", "Draw the database diagram. Orange lines are links"], show: "tables", prompt: { shop: "database", pos: "database-pos" }, only: ["shop", "pos"] },
    { do: ["Database៖ មិនទាន់ត្រូវការ។ ភ្ញៀវផ្ញើសារមក Telegram ដោយផ្ទាល់", "Database: not needed yet. Customers write to you on Telegram"], only: ["landing"] }
  ] },
  { id: "ui", step: "designing", lesson: 4, icon: "photo", title: ["UI និង Responsive", "UI and responsive"],
    after: { landing: { wide: "landing-ui-pc", tall: "landing-ui-ph", text: ["UI ដែលបានជ្រើស លើកុំព្យូទ័រ និងទូរស័ព្ទ", "The chosen UI on a computer and a phone"] },
      shop: { wide: "shop-ui-pc", tall: "shop-ui-ph", text: ["ទំព័រហាង លើកុំព្យូទ័រ និងទូរស័ព្ទ", "The shop page on a computer and a phone"] },
      pos: { wide: "pos-ui-pc", tall: "pos-ui-ph", text: ["អេក្រង់លក់ លើថេប្លេត និងទូរស័ព្ទ", "The selling screen on a tablet and a phone"] } },
    mistake: { landing: [["ស្អាតលើកុំព្យូទ័រ តែអានពិបាកលើទូរស័ព្ទ", "Nice on a computer, hard to read on a phone"], ["មើលលើទូរស័ព្ទមុន", "Look at it on a phone first"]],
      shop: [["ស្អាតលើកុំព្យូទ័រ តែអានពិបាកលើទូរស័ព្ទ", "Nice on a computer, hard to read on a phone"], ["មើលលើទូរស័ព្ទមុន", "Look at it on a phone first"]],
      pos: [["ប៊ូតុងតូច។ បុគ្គលិកចុចខុសពេលមមាញឹក", "Small buttons. Staff tap the wrong one when it is busy"], ["ប៊ូតុងធំ មានរូប និងតម្លៃ", "Big buttons with a photo and price"]] },
    steps: [
    { do: ["រក UI 1 ដែលអ្នកចូលចិត្ត។ ថតអេក្រង់លើទូរស័ព្ទ និងកុំព្យូទ័រ", "Find 1 UI you like. Take a screenshot on a phone and a computer"], only: ["landing", "shop"] },
    { do: ["រក POS 1 ដែលមើលងាយ។ ថតអេក្រង់", "Find 1 POS that is easy to read. Take a screenshot"], only: ["pos"] },
    { do: ["ឱ្យ AI រៀនពីវា រួចជ្រើស 1 ក្នុងចំណោម 2", "Let AI learn from it, then choose 1 of 2"], prompt: { landing: "ui", shop: "ui", pos: "ui-pos" } },
    { do: ["ធ្វើឱ្យត្រូវនឹងគ្រប់អេក្រង់", "Make it fit every screen"], prompt: "responsive" }
  ] },
  { id: "build", step: "developing", lesson: 5, icon: "gear", title: ["ឱ្យ AI បង្កើត", "Let AI build"],
    after: { landing: { wide: "landing-build-pc", tall: "landing-build-ph", text: ["ម៉ឺនុយ តម្លៃ ទីតាំង និងប៊ូតុង Telegram រួចរាល់", "Menu, prices, place and Telegram button are ready"] },
      shop: { wide: "shop-build-pc", tall: "shop-build-ph", text: ["កន្ត្រកដំណើរការ ហើយគិតតម្លៃសរុប", "The cart works and counts the total"] },
      pos: { wide: "pos-build-pc", text: ["ចុចផលិតផល។ តម្លៃសរុបចេញ", "Tap the products. The total appears"] } },
    mistake: [["កែ 5 កន្លែងក្នុង 1 សារ រួចរកកំហុសមិនឃើញ", "Changing 5 places in 1 message, then you cannot find the mistake"], ["កែម្តង 1 កន្លែង។ ល្អហើយ រក្សាទុក", "Change 1 place at a time. When it is good, save"]],
    steps: [
    { do: ["ឱ្យ AI អានឯកសារទាំងអស់សិន", "Let AI read everything first"], prompt: { landing: "build-landing", shop: "build", pos: "build" } },
    { do: ["ធ្វើម្តងមួយផ្នែក។ មើល រួចចាំបន្ត", "One part at a time. Look, then go on"], show: "parts", parts: {
      landing: [["Header + Hero", "Top of the page"], ["ផលិតផល និងតម្លៃ", "Products and prices"], ["ប៊ូតុង Telegram", "Telegram button"], ["Footer", "Hours and place"]],
      shop: [["ទំព័រផលិតផល", "Product page"], ["កន្ត្រក និងការកុម្ម៉ង់", "Cart and order"], ["Database និងស្តុក", "Database and stock"], ["ទំព័របុគ្គលិក", "Staff page"], ["គណនី និងសិទ្ធិ", "Accounts and roles"]],
      pos: [["អេក្រង់លក់", "Selling screen"], ["បង់ប្រាក់ និងលុយអាប់", "Payment and change"], ["Database និងស្តុក", "Database and stock"], ["វិក្កយបត្រ", "Receipt"], ["ចំណូលប្រចាំថ្ងៃ", "Daily sales"], ["គណនី និងសិទ្ធិ", "Accounts and roles"]] } },
    { do: ["ចង់កែ? ប្រាប់តែ 1 កន្លែង", "Want a change? Say only 1 place"], prompt: "change" },
    { do: ["ល្អហើយ? រក្សាទុក មុនធ្វើបន្ត", "Happy? Save it before you go on"], prompt: "save" }
  ] },
  { id: "test", step: "testing", lesson: 6, icon: "check", title: ["សាក កែ និង Backup", "Test, fix, back up"],
    after: { landing: { tall: "landing-test-ph", text: ["ចុចប៊ូតុង។ សារត្រៀមរួចសម្រាប់ Telegram", "Tap the button. The Telegram message is ready"] },
      shop: { wide: "shop-test-pc", tall: "shop-sent-ph", text: ["ភ្ញៀវបានលេខ #1។ បុគ្គលិកឃើញការកុម្ម៉ង់ដដែល", "The customer gets #1. Staff see the same order"] },
      pos: { wide: "pos-test-pc", text: ["ចំណូលថ្ងៃនេះ ត្រូវនឹងអ្វីដែលបានលក់", "Today’s sales match what was sold"] } },
    mistake: [["ជឿថា AI និយាយថារួច", "Believing the AI when it says “done”"], ["ចុចដោយដៃខ្លួនឯង ពីដើមដល់ចប់", "Press everything yourself, from start to end"]],
    steps: [
    { do: ["សាកដូចជាភ្ញៀវពិត", "Test it like a real customer"], show: "list", link: "check", only: ["landing"], list: [
      { icon: "phone", text: ["បើកលើទូរស័ព្ទ ហើយបង្វិលផ្តេក", "Open it on a phone, then turn it"] }, { icon: "chat", text: ["ចុច Telegram និងលេខទូរស័ព្ទ", "Tap Telegram and the phone number"] }, { icon: "money", text: ["ប្រៀបធៀបតម្លៃ ជាមួយបញ្ជីរបស់អ្នក", "Compare prices with your list"] }] },
    { do: ["សាកដូចជាភ្ញៀវ រួចដូចជាបុគ្គលិក", "Test as a customer, then as staff"], show: "list", link: "check", only: ["shop"], list: [
      { icon: "cart", text: ["កុម្ម៉ង់ 1 ដល់ចប់។ តម្លៃសរុបត្រូវទេ?", "Order once to the end. Is the total right?"] }, { icon: "database", text: ["ស្តុកចុះ 1 ទេ?", "Did the stock go down by 1?"] }, { icon: "key", text: ["ចូលជាបុគ្គលិក។ ត្រូវកែតម្លៃមិនបាន", "Sign in as staff. You must not be able to change prices"] }] },
    { do: ["សាកលក់មួយថ្ងៃ ដោយមិនប្រើលុយពិត", "Pretend to sell for a day, without real money"], show: "list", link: "check", only: ["pos"], list: [
      { icon: "till", text: ["លក់ 3 មុខ។ សរុប និងលុយអាប់ត្រូវទេ?", "Sell 3 things. Are total and change right?"] }, { icon: "money", text: ["ចំណូលក្នុងប្រព័ន្ធ ស្មើលុយក្នុងថតទេ?", "Do the sales equal the money in the drawer?"] }, { icon: "key", text: ["ចូលជាបុគ្គលិក។ ត្រូវកែតម្លៃមិនបាន", "Sign in as staff. You must not be able to change prices"] }, { icon: "share", text: ["បិទអ៊ីនធឺណិត។ ការលក់បាត់ទេ?", "Turn off the internet. Is a sale lost?"] }] },
    { do: ["ឃើញកំហុស? ប្រាប់ AI ថាអ្នកធ្វើអ្វី ហើយឃើញអ្វី", "Found a mistake? Tell the AI what you did and what you saw"], prompt: "fix", show: "example" },
    { do: ["Backup រួចសាកយកមកវិញម្តង", "Back up, then try restoring it once"], prompt: "backup" }
  ] },
  { id: "launch", step: "launching", lesson: 7, icon: "upload", title: ["ដាក់អនឡាញ", "Go online"],
    mistake: { landing: [["ភ្លេចចុច Claim។ ទំព័របាត់", "Forgetting to press Claim. The page is gone"], ["ចុច Claim ក្នុង 60 នាទី", "Press Claim within 60 minutes"]],
      shop: [["ដាក់លើ hosting ដែលមិនរក្សាទិន្នន័យ។ ការកុម្ម៉ង់បាត់", "Hosting that does not keep data. Orders are lost"], ["សួរថា ទិន្នន័យនៅទេ ក្រោយបើកឡើងវិញ? រួចសាក", "Ask: is the data still there after a restart? Then try it"]],
      pos: [["បោះបង់បញ្ជីក្រដាសនៅថ្ងៃដំបូង", "Throwing away the paper list on day 1"], ["ប្រើទាំង 2 រយៈពេល 1 សប្តាហ៍", "Use both for 1 week"]] },
    steps: [
    { do: ["ឱ្យ AI ពិនិត្យ ហើយបង្ហាញភស្តុតាង", "Let AI check, and show proof"], prompt: "proof" },
    { do: ["យកឯកសារ index.html", "Get the index.html file"], prompt: "publish", only: ["landing"] },
    { do: ["អូសវាទៅ cloudflare.com/drop ហើយចុច Claim ក្នុង 60 នាទី", "Drag it to cloudflare.com/drop and press Claim within 60 minutes"], only: ["landing"] },
    { do: ["ឥតគិតថ្លៃ៖ Google Sheets ជា Database, Apps Script ជា Backend", "Free: Google Sheets as the database, Apps Script as the backend"], show: "page", page: "sites/sheets/", name: ["របៀបដំឡើង Google Sheets", "How to set up Google Sheets"], only: ["shop", "pos"] },
    { do: ["ការកុម្ម៉ង់ច្រើន? ជ្រើស hosting ដែលដំណើរការ Backend និង Database", "Many orders? Choose hosting that runs the backend and the database"], prompt: "host", only: ["shop", "pos"] },
    { do: ["ភ្ជាប់ឈ្មោះ domain របស់អ្នក", "Connect your own domain name"], prompt: "domain", only: ["landing", "shop"] },
    { do: ["បើកតំណលើទូរស័ព្ទ រួចផ្ញើឱ្យភ្ញៀវ 3 នាក់", "Open the link on your phone, then send it to 3 customers"], only: ["landing"] },
    { do: ["បើកតំណលើទូរស័ព្ទ រួចកុម្ម៉ង់ពិត 1", "Open the link on your phone and place 1 real order"], only: ["shop"] },
    { do: ["ប្រើជាមួយបញ្ជីក្រដាស 1 សប្តាហ៍ រួចប្រៀបធៀប", "Use it next to your paper list for 1 week, then compare"], only: ["pos"] }
  ] }
];

// Lesson 9: the website inside Telegram. It has the same shape as a part of PROCESS.
const TELEGRAM = { id: "telegram", title: ["ពី Website ទៅ Telegram Mini App", "From website to Telegram Mini App"],
  flow: [["chat", "បើក Bot", "The customer presses “Open shop”"], ["phone", "ផ្ទៀងផ្ទាត់លេខទូរស័ព្ទ", "Telegram confirms the number"], ["cart", "កុម្ម៉ង់ក្នុង Mini App", "Frontend: choose and order"], ["gear", "Apps Script", "Backend: checks and counts"], ["database", "Google Sheets", "Database: saves order and phone"], ["person", "ម្ចាស់ហាងទទួល ហើយហៅ", "The owner gets it, calls or messages"]],
  after: { telegram: { wide: "lesson-9-wide", tall: "lesson-9-tall", text: ["គំរូ៖ ទូរស័ព្ទភ្ញៀវ និងទូរស័ព្ទម្ចាស់ហាង", "A sample: the customer’s phone and the shop owner’s phone"] } },
  mistake: [["ដាក់ Bot Token ក្នុងទំព័រ ឬ GitHub", "Putting the bot token in the page or on GitHub"], ["ដាក់វាតែក្នុង Script properties។ លេចធ្លាយ? ប្តូរថ្មីនៅ @BotFather", "Keep it only in Script properties. Leaked? Make a new one in @BotFather"]],
  steps: [
    { do: ["មើលថា ផ្នែកទាំងអស់ភ្ជាប់គ្នាយ៉ាងណា", "See how it all connects"], show: "flow" },
    { do: ["Planning៖ សរសេរផែនការខ្លី", "Planning: write a short plan"], prompt: "tg-plan" },
    { do: ["Developing៖ ធ្វើ Website ជា Mini App។ ផ្ទៀងផ្ទាត់លេខ មុនកុម្ម៉ង់", "Developing: turn the website into a Mini App. Verify the phone before the order"], show: "page", page: "sites/telegram/", name: ["សាកគំរូ៖ ភ្ញៀវ និងម្ចាស់ហាង", "Try the sample: customer and owner"], prompt: "tg-app" },
    { do: ["Developing៖ រក្សាទុកការកុម្ម៉ង់ និងលេខទូរស័ព្ទ ហើយផ្ញើទៅក្រុមបុគ្គលិក", "Developing: save the order and phone, then send them to the staff group"], show: "page", page: "sites/sheets/", name: ["របៀបដំឡើង Google Sheets", "How to set up Google Sheets"], prompt: "tg-backend" },
    { do: ["Testing៖ សាកមុនដាក់អនឡាញ", "Testing: try it before you go online"], show: "list", list: [
      { icon: "money", text: ["ចុច + −។ តម្លៃសរុបត្រូវ", "Press + −. The total is right"] }, { icon: "person", text: ["គ្មានលេខ ឬឈ្មោះ មិនឱ្យផ្ញើ", "No phone or name, no order"] }, { icon: "phone", text: ["Responsive លើទូរស័ព្ទតូច", "Fits a small phone"] }, { icon: "chat", text: ["សារកុម្ម៉ង់ត្រឹមត្រូវ", "The order message is right"] }, { icon: "key", text: ["គ្មាន Bot Token ក្នុងទំព័រ", "No bot token in the page"] }] },
    { do: ["Launching 1៖ អូសឯកសារទៅ cloudflare.com/drop ចុច Claim ហើយចម្លងតំណ https", "Launching 1: drag the files to cloudflare.com/drop, press Claim, copy the https link"] },
    { do: ["Launching 2៖ បើក @BotFather ផ្ញើ /newbot ដាក់ឈ្មោះ ហើយលាក់ Bot Token", "Launching 2: open @BotFather, send /newbot, name it, hide the bot token"] },
    { do: ["Launching 3៖ /mybots → Bot Settings → Menu Button ដាក់តំណ https", "Launching 3: /mybots, Bot Settings, Menu Button, send the https link"] },
    { do: ["បើក Bot ក្នុង Telegram ផ្ទៀងផ្ទាត់លេខ ហើយកុម្ម៉ង់ 1", "Open the bot in Telegram, verify the phone and order once"] },
    { do: ["ម្ចាស់ហាង៖ មើលជួរថ្មីក្នុង Sheet ហើយចុចលេខក្នុងក្រុម ដើម្បីហៅ ឬផ្ញើសារ", "The owner: see the new row in the sheet, press the contact in the group to call or message"] }
  ] };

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
    { id: "secret", text: ["ឱ្យ AI រក API Key និងពាក្យសម្ងាត់។ រកមិនឃើញ", "Let AI look for keys and passwords. It finds none"] },
    { id: "staff", text: ["មានប្រព័ន្ធហាង? ចូលជាបុគ្គលិក។ មិនឃើញផ្នែករបស់ម្ចាស់", "Have a shop system? Sign in as staff. You cannot see the owner’s part"] },
    { id: "ask-less", text: ["សុំតែព័ត៌មានភ្ញៀវដែលចាំបាច់", "Ask customers only for what you need"] }
  ], say: ["រក API Key ពាក្យសម្ងាត់ និងទិន្នន័យភ្ញៀវ ក្នុងទំព័រនេះ", "Look for keys, passwords and customer data in this page"] },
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
