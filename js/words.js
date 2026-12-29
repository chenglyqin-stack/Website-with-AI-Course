// The word library. One entry per word: name, meaning, what to say to the AI, and the picture.
// about: what it is, why it is needed, why it is important. Text pairs are [Khmer, English]. In "vis", {{t:Khmer|English}} is a text pair, {{i:name}} an icon,
// {{cafe:part}} the sample cafe page with one part marked, {{sys:part}} the system map, {{db}} the database diagram (see visuals.js).
const WORD_GROUPS = [
  { id: "ai", km: "ធ្វើការជាមួយ AI", en: "Working with AI" },
  { id: "parts", km: "ផ្នែកនៃទំព័រ", en: "Parts of a page" },
  { id: "responsive", km: "Responsive៖ សំខាន់ជាងគេ", en: "Responsive: the most important" },
  { id: "look", km: "រូបរាង", en: "The look" },
  { id: "behind", km: "អ្វីដែលនៅពីក្រោយ", en: "What works behind it" },
  { id: "online", km: "ដាក់អនឡាញ និងរកភ្ញៀវ", en: "Go online and find customers" }
];

const WORDS = [
  {
    id: "prompt", group: "ai", en: "Prompt", km: "ពាក្យបញ្ជាទៅ AI",
    about: [
      ["សារដែលអ្នកសរសេរប្រាប់ AI ឱ្យធ្វើការ។", "The message that tells the AI what to do."],
      ["AI ធ្វើតាមអ្វីដែលអ្នកសរសេរ។ វាមិនដឹងអ្វីដែលអ្នកមិនបានប្រាប់។", "The AI works from what you write. It does not know what you leave out."],
      ["Prompt ច្បាស់ បានលទ្ធផលត្រូវ ហើយកែតិច។", "A clear prompt gives the right result with fewer changes."]],
    say: ["ខ្ញុំលក់កាហ្វេ។ បុគ្គលិកការិយាល័យតែងតែរង់ចាំជួរយូរ។ ខ្ញុំចង់ឱ្យគេអាចកុម្ម៉ង់មុន។", "I sell coffee. Office staff often wait in a long line. I want them to be able to order first."],
    vis: `<div class="kw"><div class="bad">{{i:chat}}<b>✕ {{t:«ធ្វើ Website ឱ្យខ្ញុំ»|“Make me a website”}}</b></div><div class="good">{{i:chat}}<b>✓ {{t:«ខ្ញុំលក់អ្វី ឱ្យអ្នកណា ហើយគេត្រូវធ្វើអ្វី»|“What I sell, to whom, and what they should do”}}</b></div></div>`
  },
  {
    id: "bug", group: "ai", en: "Bug", km: "កំហុសក្នុង Website",
    about: [
      ["កំហុសដែលធ្វើឱ្យ Website ដំណើរការមិនត្រូវ។", "A mistake that makes the website work the wrong way."],
      ["ត្រូវរកវាមុនភ្ញៀវ។ ប្រាប់ AI ថាអ្នកចុចអ្វី ហើយឃើញអ្វី។", "Find it before customers do. Tell the AI what you pressed and what you saw."],
      ["Bug 1 អាចធ្វើឱ្យតម្លៃខុស ឬបាត់ការកុម្ម៉ង់។", "One bug can give a wrong price or lose an order."]],
    say: ["ខ្ញុំចុចប៊ូតុងកុម្ម៉ង់ ហើយមិនឃើញអ្វីទេ។ សូមប្រាប់មូលហេតុសិន ចាំកែ។", "I pressed the order button and nothing happened. Tell me the cause first, then fix it."],
    vis: `<table class="rt"><tr><th></th><th>{{t:ចំនួន|Number}}</th><th>{{t:សរុប|Total}}</th></tr><tr><td>{{t:អេសប្រេសសូ $1.50|Espresso $1.50}}</td><td class="y">2</td><td class="y">$3.00 ✓</td></tr><tr><td>{{t:អេសប្រេសសូ $1.50|Espresso $1.50}}</td><td class="n">2</td><td class="n">$1.50 ✕</td></tr></table>`
  },
  {
    id: "github", group: "ai", en: "GitHub", km: "កន្លែងរក្សាកូដ",
    about: [
      ["សេវារក្សាទុកកូដ និងគ្រប់កំណែ។", "A service that keeps your code and every version."],
      ["កែខុស អ្នកត្រឡប់ទៅកំណែមុនបាន។", "If a change goes wrong, you can go back."],
      ["កំណត់ជា Private។ កុំដាក់ API Key ឬទិន្នន័យភ្ញៀវ។", "Set it to Private. No API keys or customer data there."]],
    say: ["រក្សាទុកកំណែនេះទៅ GitHub ឯកជនរបស់ខ្ញុំ។ ប្រាប់ខ្ញុំម្តងមួយជំហាន។", "Save this version to my private GitHub. Tell me one step at a time."],
    vis: `<div class="kw"><div class="good">{{i:copy}}<b>✓ {{t:កូដ និងការរចនា → GitHub ឯកជន|Code and design → private GitHub}}</b></div><div class="bad">{{i:database}}<b>✕ {{t:ការកុម្ម៉ង់ និងលេខភ្ញៀវ → Google Drive ឯកជន មិនមែន GitHub|Orders and customer phones → private Google Drive, not GitHub}}</b></div></div>`
  },
  {
    id: "header-menu", group: "parts", en: "Header + Menu", km: "ក្បាលទំព័រ និងម៉ឺនុយ",
    about: [
      ["ផ្នែកខាងលើនៃទំព័រ៖ ឈ្មោះ logo និងតំណទៅផ្នែកផ្សេងៗ។", "The top of the page: name, logo and links to each part."],
      ["ភ្ញៀវដឹងភ្លាមថាជា Website របស់អ្នកណា ហើយចុចទៅកន្លែងដែលចង់បាន។", "People see whose website it is and go where they want."],
      ["រកមិនឃើញ ភ្ញៀវចាកចេញ។ ដាក់តំណតែ 3 ដល់ 5។", "If people cannot find it, they leave. Keep it to 3 to 5 links."]],
    say: ["ដាក់ឈ្មោះហាង និងម៉ឺនុយ 3 នៅខាងលើ។", "Put the shop name and 3 menu links at the top."],
    vis: `<div class="fr pc" data-w="1000"><div class="fi">{{cafe:header}}</div></div>`
  },
  {
    id: "hero", group: "parts", en: "Hero", km: "ផ្នែកធំខាងលើ",
    about: [
      ["ផ្នែកដំបូងដែលភ្ញៀវឃើញ៖ ប្រយោគ 1 រូប 1 និងប៊ូតុង 1។", "The first part people see: 1 sentence, 1 photo, 1 button."],
      ["វាប្រាប់ថាអ្នកផ្តល់អ្វី។", "It says what you offer."],
      ["ភ្ញៀវសម្រេចចិត្តក្នុងប៉ុន្មានវិនាទី ថានៅ ឬចេញ។", "People decide in seconds whether to stay."]],
    say: ["នៅ Hero ដាក់មួយប្រយោគខ្លី រូបថតពិត និងប៊ូតុងមួយ។", "In the hero, put one short sentence, a real photo and one button."],
    vis: `<div class="fr pc" data-w="1000"><div class="fi">{{cafe:hero}}</div></div>`
  },
  {
    id: "button", group: "parts", en: "Button (CTA)", km: "ប៊ូតុងសំខាន់",
    about: [
      ["ប៊ូតុងសម្រាប់សកម្មភាពសំខាន់ជាងគេ ដូចជា កុម្ម៉ង់។", "The button for the main action, such as order."],
      ["ភ្ញៀវដឹងថាត្រូវធ្វើអ្វីបន្ទាប់។", "People know what to do next."],
      ["ប៊ូតុងច្បាស់ បានការកុម្ម៉ង់ច្រើនជាង។ ដាក់តែ 1 ក្នុងមួយផ្នែក។", "A clear button brings more orders. One in each part."]],
    say: ["ប្តូរប៊ូតុងទៅជា «កុម្ម៉ង់ឥឡូវ» ឱ្យធំ ងាយចុចដោយមេដៃ។", "Change the button to “Order now”, big enough for a thumb."],
    vis: `<div class="fr pc" data-w="1000"><div class="fi">{{cafe:button}}</div></div>`
  },
  {
    id: "card", group: "parts", en: "Card", km: "កាតផលិតផល",
    about: [
      ["ប្រអប់ 1 សម្រាប់ផលិតផល 1៖ រូប ឈ្មោះ តម្លៃ។", "One box for one product: photo, name, price."],
      ["ភ្ញៀវប្រៀបធៀបផលិតផលបានលឿន។", "People can compare products quickly."],
      ["គ្រប់កាតទម្រង់ដូចគ្នា ធ្វើឱ្យទំព័រអានងាយ។", "The same shape for every card keeps the page easy to read."]],
    say: ["ធ្វើផលិតផលជាកាត រូបខាងលើ ឈ្មោះ និងតម្លៃខាងក្រោម។", "Show products as cards: photo on top, name and price below."],
    vis: `<div class="fr pc" data-w="1000"><div class="fi">{{cafe:card}}</div></div>`
  },
  {
    id: "form", group: "parts", en: "Form", km: "ប្រអប់បំពេញ",
    about: [
      ["ប្រអប់ដែលភ្ញៀវបំពេញព័ត៌មាន ដូចជាឈ្មោះ និងលេខទូរស័ព្ទ។", "Boxes where people type details, such as name and phone."],
      ["អ្នកត្រូវការព័ត៌មាននេះ ដើម្បីទទួលការកុម្ម៉ង់។", "You need these details to take an order."],
      ["សួរតែអ្វីដែលត្រូវការ។ សួរច្រើន ភ្ញៀវឈប់បំពេញ។", "Ask only for what you need. Long forms are left unfinished."]],
    say: ["ក្នុង Form សួរតែឈ្មោះ និងលេខទូរស័ព្ទ។ បើទទេ ប្រាប់ឱ្យច្បាស់។", "In the form ask only for name and phone. If it is empty, say so clearly."],
    vis: `<div class="fr pc" data-w="1000"><div class="fi">{{cafe:form}}</div></div>`
  },
  {
    id: "footer", group: "parts", en: "Footer", km: "បាតទំព័រ",
    about: [
      ["ផ្នែកខាងក្រោមបំផុត៖ ម៉ោងបើក ទីតាំង និងទំនាក់ទំនង។", "The bottom of the page: hours, place and contact."],
      ["ភ្ញៀវរកព័ត៌មាននេះ ពេលចង់ទៅ ឬទាក់ទង។", "People look here when they want to visit or call."],
      ["ព័ត៌មានពិតប្រាកដ ធ្វើឱ្យគេទុកចិត្ត។", "Correct details build trust."]],
    say: ["ដាក់ម៉ោងបើក ផែនទី និង Telegram នៅ Footer។", "Put opening hours, map and Telegram in the footer."],
    vis: `<div class="fr pc" data-w="1000"><div class="fi">{{cafe:footer}}</div></div>`
  },
  {
    id: "responsive", group: "responsive", en: "Responsive", km: "បត់បែនតាមអេក្រង់",
    about: [
      ["Website តែ 1 ដែលប្តូរប្លង់តាមទំហំអេក្រង់។", "One website that changes its layout to fit the screen."],
      ["ភ្ញៀវប្រើទូរស័ព្ទ ថេប្លេត និងកុំព្យូទ័រ។", "Customers use phones, tablets and computers."],
      ["មិន Responsive អក្សរតូច ចុចពិបាក ហើយភ្ញៀវចាកចេញ។", "Without it, text is tiny, buttons are hard to tap, and people leave."]],
    say: ["ធ្វើឱ្យ Responsive៖ ទូរស័ព្ទ ថេប្លេត និងកុំព្យូទ័រ។", "Make it responsive: phone, tablet and computer."],
    vis: `<div class="live"><div class="ctl"><button data-to="390">{{i:phone}}{{t:ទូរស័ព្ទ|Phone}}</button><button data-to="768">{{i:tablet}}{{t:ថេប្លេត|Tablet}}</button><button data-to="1200" class="cur">{{i:computer}}{{t:កុំព្យូទ័រ|Computer}}</button></div><input type="range" min="340" max="1200" value="1200" aria-label="Screen width"><output>1200 px</output><div class="lw"><div class="fr pc" data-w="1200" data-live><div class="fi">{{cafe}}</div></div></div></div>`
  },
  {
    id: "3-screens", group: "responsive", en: "3 screens", km: "អេក្រង់ 3 ទំហំ",
    about: [
      ["ប្លង់ 3៖ កុំព្យូទ័រ 4 កាតក្នុងមួយជួរ ថេប្លេត 2 ទូរស័ព្ទ 1។", "3 layouts: 4 cards in a row on a computer, 2 on a tablet, 1 on a phone."],
      ["អេក្រង់នីមួយៗមានទទឹងខុសគ្នា។", "Each screen has a different width."],
      ["ពិនិត្យទាំង 3 មុនដាក់អនឡាញ។ ចាប់ផ្តើមពីទូរស័ព្ទ។", "Check all 3 before you go online. Start with the phone."]],
    say: ["លើទូរស័ព្ទ ដាក់ 1 កាតក្នុងមួយជួរ ហើយប៊ូតុងពេញទទឹង។", "On a phone, one card per row and a full-width button."],
    vis: `<div class="three"><figure><div class="fr pc" data-w="1200"><div class="fi">{{cafe}}</div></div><figcaption>{{t:កុំព្យូទ័រ · 4 កាត|Computer · 4 cards}}</figcaption></figure><figure><div class="fr tab" data-w="768"><div class="fi">{{cafe}}</div></div><figcaption>{{t:ថេប្លេត · 2|Tablet · 2}}</figcaption></figure><figure><div class="fr ph" data-w="390"><div class="fi">{{cafe}}</div></div><figcaption>{{t:ទូរស័ព្ទ · 1|Phone · 1}}</figcaption></figure></div>`
  },
  {
    id: "good-or-bad", group: "responsive", en: "Good or bad?", km: "ល្អ ឬមិនល្អ?",
    about: [
      ["ខាងឆ្វេងមិន Responsive។ ខាងស្តាំ Responsive។", "Left is not responsive. Right is responsive."],
      ["មើលប្រៀបធៀប អ្នករកកំហុសបានដោយខ្លួនឯង។", "Comparing helps you find the problem yourself."],
      ["ត្រូវពង្រីកដើម្បីអាន មានន័យថាត្រូវកែ។", "If people must zoom to read, it needs fixing."]],
    say: ["លើទូរស័ព្ទ អក្សរតូចពេក ហើយត្រូវអូសទៅចំហៀង។ សូមកែឱ្យ Responsive។", "On a phone the text is too small and I must scroll sideways. Please make it responsive."],
    vis: `<div class="gb phones"><figure class="bad"><div class="fr ph" data-w="1000"><div class="fi">{{cafe}}</div></div><figcaption>✕ {{t:មិន Responsive|Not responsive}}</figcaption></figure><figure class="good"><div class="fr ph" data-w="390"><div class="fi">{{cafe}}</div></div><figcaption>✓ Responsive</figcaption></figure></div>`
  },
  {
    id: "check-it", group: "responsive", en: "Check it", km: "របៀបពិនិត្យ",
    about: [
      ["ការសាកលើទូរស័ព្ទពិត មុនឱ្យភ្ញៀវប្រើ។", "Trying it on a real phone before customers do."],
      ["រូបក្នុងកុំព្យូទ័រ មិនដូចទូរស័ព្ទពិតទាំងស្រុងទេ។", "A preview on a computer is not the same as a real phone."],
      ["អ្នកឃើញកំហុសមុនភ្ញៀវ។", "You see the mistake before your customers."]],
    say: ["ពិនិត្យ Website នេះនៅ 390, 768 និង 1280 px ហើយប្រាប់អ្វីដែលខូច។", "Check this website at 390, 768 and 1280 px and tell me what breaks."],
    vis: `<div class="ck"><div>{{i:phone}}<b>{{t:បើកលើទូរស័ព្ទ ហើយកុម្ម៉ង់ម្តង|Open it on a phone and order once}}</b><span class="bx"></span></div><div>{{i:tablet}}<b>{{t:បង្វិលអេក្រង់ផ្តេក|Turn the screen sideways}}</b><span class="bx"></span></div><div>{{i:computer}}<b>{{t:លើកុំព្យូទ័រ អូសបង្អួចឱ្យតូច|On a computer, make the window narrow}}</b><span class="bx"></span></div><div>{{i:eye}}<b>{{t:អានបានដោយមិនពង្រីក|You can read it without zooming}}</b><span class="bx"></span></div><div>{{i:share}}<b>{{t:មិនបាច់អូសទៅឆ្វេងស្តាំ|No sideways scrolling}}</b><span class="bx"></span></div><div>{{i:person}}<b>{{t:ចុចប៊ូតុងបានដោយមេដៃ|Buttons work with a thumb}}</b><span class="bx"></span></div></div>`
  },
  {
    id: "ui", group: "look", en: "UI", km: "រូបរាងដែលភ្ញៀវឃើញ និងចុច",
    about: [
      ["User Interface៖ ប្លង់ ពណ៌ អក្សរ និងប៊ូតុង ដែលភ្ញៀវឃើញ និងចុច។", "User Interface: the layout, colours, text and buttons people see and press."],
      ["UI ច្បាស់ ភ្ញៀវប្រើបានដោយមិនបាច់សួរ។", "With a clear UI people can use it without asking."],
      ["វាធ្វើឱ្យគេទុកចិត្ត។ បង្ហាញ UI ដែលអ្នកចូលចិត្ត ឱ្យ AI រៀន។", "It builds trust. Show the AI a UI you like and it learns from it."]],
    say: ["រៀនពី UI នេះ។ ប្រើរចនាប័ទ្មស្រដៀងគ្នា ប៉ុន្តែកុំចម្លង logo រូប ឬអក្សររបស់គេ។", "Learn from this UI. Use a similar style, but do not copy their logo, photos or text."],
    vis: `<div class="gb wide"><figure><div class="fr pc" data-w="1000"><div class="fi wire">{{cafe}}</div></div><figcaption>{{t:ប្លង់|Layout}}</figcaption></figure><figure><div class="fr pc" data-w="1000"><div class="fi">{{cafe}}</div></div><figcaption>{{t:ដាក់ពណ៌ រូប និងអក្សរ|With colour, photos and text}}</figcaption></figure></div>`
  },
  {
    id: "colour", group: "look", en: "Colour", km: "ពណ៌",
    about: [
      ["ពណ៌ 3៖ ពណ៌សំខាន់ 1 ពណ៌ផ្ទៃ 1 ពណ៌អក្សរ 1។", "3 colours: 1 main, 1 background, 1 for text."],
      ["ពណ៌សំខាន់បង្ហាញកន្លែងត្រូវចុច។", "The main colour shows where to press."],
      ["ពណ៌ច្រើនពេក ភ្ញៀវមិនដឹងមើលត្រង់ណា។", "With too many colours, people do not know where to look."]],
    say: ["ប្រើពណ៌ពី logo របស់ខ្ញុំ។ ពណ៌សំខាន់សម្រាប់តែប៊ូតុង។", "Use the colour from my logo. Keep the main colour for buttons."],
    vis: `<div class="gb wide"><figure class="bad"><div class="dc c1 x"><img src="img/coffee.jpg" alt=""><div><h4>កាហ្វេឆុងថ្មីៗ</h4><p>បើករាល់ថ្ងៃ ពីម៉ោង 6:00 ព្រឹក។ កុម្ម៉ង់មុន មកដល់យកបានភ្លាម។</p><span>កុម្ម៉ង់ឥឡូវ</span></div></div><figcaption>✕ {{t:មិនល្អ|Not good}}</figcaption></figure><figure class="good"><div class="dc c1"><img src="img/coffee.jpg" alt=""><div><h4>កាហ្វេឆុងថ្មីៗ</h4><p>បើករាល់ថ្ងៃ ពីម៉ោង 6:00 ព្រឹក។ កុម្ម៉ង់មុន មកដល់យកបានភ្លាម។</p><span>កុម្ម៉ង់ឥឡូវ</span></div></div><figcaption>✓ {{t:ល្អ|Good}}</figcaption></figure></div>`
  },
  {
    id: "font", group: "look", en: "Font", km: "ពុម្ពអក្សរ",
    about: [
      ["រចនាប័ទ្មអក្សរដែលប្រើក្នុង Website។", "The style of letters on the website."],
      ["អក្សរខ្មែរត្រូវការចន្លោះបន្ទាត់ច្រើន កុំឱ្យស្រៈជាន់គ្នា។", "Khmer needs more space between lines, so the vowels do not touch."],
      ["អានមិនងាយ ភ្ញៀវមិនអាន។ ប្រើតែ 1 ឬ 2 Font។", "If it is hard to read, people do not read it. Use 1 or 2 fonts."]],
    say: ["អក្សរខ្មែរធំជាងនេះ ហើយបន្ថែមចន្លោះបន្ទាត់។", "Make the Khmer text bigger, with more space between lines."],
    vis: `<div class="gb wide"><figure class="bad"><div class="dc c2 x"><img src="img/coffee.jpg" alt=""><div><h4>កាហ្វេឆុងថ្មីៗ</h4><p>បើករាល់ថ្ងៃ ពីម៉ោង 6:00 ព្រឹក។ កុម្ម៉ង់មុន មកដល់យកបានភ្លាម។</p><span>កុម្ម៉ង់ឥឡូវ</span></div></div><figcaption>✕ {{t:មិនល្អ|Not good}}</figcaption></figure><figure class="good"><div class="dc c2"><img src="img/coffee.jpg" alt=""><div><h4>កាហ្វេឆុងថ្មីៗ</h4><p>បើករាល់ថ្ងៃ ពីម៉ោង 6:00 ព្រឹក។ កុម្ម៉ង់មុន មកដល់យកបានភ្លាម។</p><span>កុម្ម៉ង់ឥឡូវ</span></div></div><figcaption>✓ {{t:ល្អ|Good}}</figcaption></figure></div>`
  },
  {
    id: "space", group: "look", en: "Space", km: "ចន្លោះទទេ",
    about: [
      ["ចន្លោះទទេនៅជុំវិញអក្សរ រូប និងប៊ូតុង។", "The empty area around text, photos and buttons."],
      ["វាបំបែកផ្នែកនីមួយៗ ឱ្យមើលឃើញច្បាស់។", "It keeps the parts apart, so each one is clear."],
      ["ទំព័រណែនពេក អានពិបាក។", "A crowded page is hard to read."]],
    say: ["បន្ថែមចន្លោះជុំវិញអក្សរ និងប៊ូតុង។", "Add space around the text and the button."],
    vis: `<div class="gb wide"><figure class="bad"><div class="dc c3 x"><img src="img/coffee.jpg" alt=""><div><h4>កាហ្វេឆុងថ្មីៗ</h4><p>បើករាល់ថ្ងៃ ពីម៉ោង 6:00 ព្រឹក។ កុម្ម៉ង់មុន មកដល់យកបានភ្លាម។</p><span>កុម្ម៉ង់ឥឡូវ</span></div></div><figcaption>✕ {{t:មិនល្អ|Not good}}</figcaption></figure><figure class="good"><div class="dc c3"><img src="img/coffee.jpg" alt=""><div><h4>កាហ្វេឆុងថ្មីៗ</h4><p>បើករាល់ថ្ងៃ ពីម៉ោង 6:00 ព្រឹក។ កុម្ម៉ង់មុន មកដល់យកបានភ្លាម។</p><span>កុម្ម៉ង់ឥឡូវ</span></div></div><figcaption>✓ {{t:ល្អ|Good}}</figcaption></figure></div>`
  },
  {
    id: "photo", group: "look", en: "Photo", km: "រូបថត",
    about: [
      ["រូបពិតនៃផលិតផល កន្លែង ឬក្រុមការងាររបស់អ្នក។", "Real pictures of your products, place or team."],
      ["ភ្ញៀវចង់ឃើញអ្វីដែលនឹងបាន។", "People want to see what they will get."],
      ["រូបពិតធ្វើឱ្យគេទុកចិត្ត។ កុំយករូបរបស់អ្នកដទៃ។", "Real photos build trust. Do not take other people’s photos."]],
    say: ["ប្រើរូបថតរបស់ខ្ញុំ។ បង្រួមទំហំ ឱ្យបើកលឿន។", "Use my photos. Make the files smaller so the page opens fast."],
    vis: `<div class="gb wide"><figure class="bad"><div class="dc c4 x"><img src="img/coffee.jpg" alt=""><div><h4>កាហ្វេឆុងថ្មីៗ</h4><p>បើករាល់ថ្ងៃ ពីម៉ោង 6:00 ព្រឹក។ កុម្ម៉ង់មុន មកដល់យកបានភ្លាម។</p><span>កុម្ម៉ង់ឥឡូវ</span></div></div><figcaption>✕ {{t:មិនល្អ|Not good}}</figcaption></figure><figure class="good"><div class="dc c4"><img src="img/coffee.jpg" alt=""><div><h4>កាហ្វេឆុងថ្មីៗ</h4><p>បើករាល់ថ្ងៃ ពីម៉ោង 6:00 ព្រឹក។ កុម្ម៉ង់មុន មកដល់យកបានភ្លាម។</p><span>កុម្ម៉ង់ឥឡូវ</span></div></div><figcaption>✓ {{t:ល្អ|Good}}</figcaption></figure></div>`
  },
  {
    id: "2-languages", group: "look", en: "2 languages", km: "2 ភាសា",
    about: [
      ["Website 1 មានភាសាខ្មែរ និងអង់គ្លេស។", "One website in Khmer and English."],
      ["ភ្ញៀវខ្មែរ និងភ្ញៀវបរទេស អានបានទាំងពីរ។", "Both Khmer and foreign customers can read it."],
      ["ពិនិត្យទាំង 2 ភាសា ព្រោះតម្លៃត្រូវដូចគ្នា។", "Check both, because the prices must match."]],
    say: ["បន្ថែមប៊ូតុងប្តូរភាសា ខ្មែរ និងអង់គ្លេស។", "Add a button to switch between Khmer and English."],
    vis: `<div class="lang"><button>ខ្មែរ | EN</button><h4 data-k="កាហ្វេឆុងថ្មីៗ រាល់ព្រឹក" data-e="Fresh coffee every morning">កាហ្វេឆុងថ្មីៗ រាល់ព្រឹក</h4><p data-k="កុម្ម៉ង់មុន មកដល់យកបានភ្លាម។" data-e="Order first. Pick up when you arrive.">កុម្ម៉ង់មុន មកដល់យកបានភ្លាម។</p><span data-k="កុម្ម៉ង់ឥឡូវ" data-e="Order now">កុម្ម៉ង់ឥឡូវ</span></div>`
  },
  {
    id: "design-diagram", group: "behind", en: "Design Diagram", km: "គំនូសប្រព័ន្ធ",
    about: [
      ["រូប 1 ដែលបង្ហាញផ្នែកទាំងអស់នៃ Website និងរបៀបភ្ជាប់គ្នា។", "One picture of every part of the website and how they connect."],
      ["AI និងក្រុមការងារ យល់ប្រព័ន្ធដូចគ្នា មុនបង្កើត។", "The AI and your team understand the same system before building."],
      ["កែរូបលឿនជាងកែ Website។", "Changing a picture is faster than changing a website."]],
    say: ["គូរ Design Diagram។ អ្វីត្រូវការឥឡូវ អ្វីមិនទាន់?", "Draw the design diagram. What is needed now, what is not yet?"],
    vis: `{{sys:domain,frontend,hosting,github}}<p class="src">{{t:ពណ៌ទឹកក្រូច៖ ត្រូវការឥឡូវ សម្រាប់ទំព័រសាមញ្ញ|Orange: needed now, for a simple page}}</p>`
  },
  {
    id: "domain", group: "behind", en: "Domain", km: "ឈ្មោះ Website",
    about: [
      ["ឈ្មោះ Website ដូចជា myshop.com។", "The website’s name, such as myshop.com."],
      ["ភ្ញៀវវាយឈ្មោះនេះ ដើម្បីបើក Website។", "People type it to open the website."],
      ["ចុះឈ្មោះក្នុងនាមអ្នក ហើយបង់មុនផុតកំណត់រាល់ឆ្នាំ។", "Register it in your own name and pay every year before it expires."]],
    say: ["ខ្ញុំទិញ domain រួចហើយ។ ប្រាប់ខ្ញុំម្តងមួយជំហាន ដើម្បីភ្ជាប់វា។", "I bought a domain. Tell me one step at a time how to connect it."],
    vis: `{{sys:domain}}`
  },
  {
    id: "hosting-server", group: "behind", en: "Hosting + Server", km: "សេវាដាក់ Website",
    about: [
      ["Hosting ជាសេវាដែលដាក់ Website លើ Server។ Server ជាកុំព្យូទ័រដែលបើក 24 ម៉ោង។", "Hosting is a service that keeps the website on a server. A server is a computer that runs 24 hours."],
      ["ភ្ញៀវបើក Website បាន ទោះកុំព្យូទ័ររបស់អ្នកបិទ។", "People can open the website even when your computer is off."],
      ["ជ្រើសឱ្យត្រូវនឹងតម្រូវការ ដើម្បីកុំបង់លើស។", "Choose what fits your need, so you do not overpay."]],
    say: ["Website នេះត្រូវការ hosting បែបណា? តម្លៃប៉ុន្មានក្នុងមួយខែ?", "What kind of hosting does this website need? How much per month?"],
    vis: `{{sys:hosting}}`
  },
  {
    id: "frontend-backend", group: "behind", en: "Frontend + Backend", km: "ផ្នែកមើលឃើញ និងផ្នែកគិតគណនា",
    about: [
      ["Frontend ជាអ្វីដែលភ្ញៀវមើលឃើញ និងចុច។ Backend គិតលុយ និងពិនិត្យស្តុក។", "The frontend is what people see and press. The backend counts the total and checks stock."],
      ["Backend ធ្វើការនៅកន្លែងដែលភ្ញៀវកែមិនបាន។", "The backend works where customers cannot change it."],
      ["តម្លៃសរុបត្រូវគិតនៅ Backend ដើម្បីកុំឱ្យគេកែតម្លៃ។", "The total must be counted in the backend, so nobody can change a price."]],
    say: ["តម្លៃសរុបគណនានៅឯណា? ភ្ញៀវកែវាបានទេ?", "Where is the total counted? Can a customer change it?"],
    vis: `{{sys:frontend,backend}}`
  },
  {
    id: "database", group: "behind", en: "Database", km: "កន្លែងរក្សាទុកទិន្នន័យ",
    about: [
      ["កន្លែងរក្សាទុកទិន្នន័យ៖ ផលិតផល ការកុម្ម៉ង់ ភ្ញៀវ ស្តុក។", "The place that stores the data: products, orders, customers, stock."],
      ["បិទទំព័រ ទិន្នន័យនៅដដែល។", "Close the page and the data stays."],
      ["អ្នកដឹងការលក់ និងស្តុកភ្លាមៗ។ Google Sheets អាចប្រើជា Database ឥតគិតថ្លៃ។", "You know sales and stock at once. Google Sheets can be a free database."]],
    say: ["Website នេះចាំអ្វីខ្លះ? តើត្រូវការ database ឬទេ?", "What does this website remember? Does it need a database?"],
    vis: `{{sys:database}}`
  },
  {
    id: "database-diagram", group: "behind", en: "Database Diagram", km: "គំនូសតារាងទិន្នន័យ",
    about: [
      ["រូប 1 ដែលបង្ហាញតារាងទាំងអស់ និងការភ្ជាប់គ្នា។ ជួរពណ៌ទឹកក្រូច គឺការភ្ជាប់។", "One picture of all the tables and their links. The orange rows are links."],
      ["AI ដឹងថាត្រូវរក្សាទុកទិន្នន័យអ្វី មុនបង្កើត។", "The AI knows what data to keep before it builds."],
      ["ខ្វះទិន្នន័យ 1 ពេលក្រោយកែពិបាក។", "If one thing is missing, it is hard to add later."]],
    say: ["គូរ Database Diagram សម្រាប់ហាងខ្ញុំ។ បង្ហាញថា តារាងនីមួយៗកត់អ្វី ហើយភ្ជាប់គ្នាយ៉ាងណា។", "Draw a database diagram for my shop. Show what each table keeps and how they link."],
    vis: `{{db}}`
  },
  {
    id: "table", group: "behind", en: "Table", km: "តារាង",
    about: [
      ["តារាង 1 រក្សាទុករឿង 1 ប្រភេទ ដូចជាផលិតផល។ ជួរដេក 1 គឺផលិតផល 1។", "One table keeps one kind of thing, such as products. One row is one product."],
      ["ទិន្នន័យមានរបៀប ហើយរកងាយ។", "The data stays in order and is easy to find."],
      ["កុំលាយភ្ញៀវ និងផលិតផលក្នុងតារាងតែមួយ។", "Do not mix customers and products in one table."]],
    say: ["បង្ហាញតារាងផលិតផល ជាមួយឧទាហរណ៍ 3 ជួរ។", "Show me the products table with 3 example rows."],
    vis: `<table class="rt all"><tr><th>{{t:ភេសជ្ជៈ|Drink}}</th><th>{{t:តម្លៃ|Price}}</th><th>{{t:ស្តុក|Stock}}</th></tr><tr><td>{{t:ឡាតេ|Latte}}</td><td>$2.25</td><td>20</td></tr><tr><td>{{t:អេសប្រេសសូ|Espresso}}</td><td>$1.50</td><td>35</td></tr><tr><td>{{t:អាមេរិកាណូ|Americano}}</td><td>$1.75</td><td>12</td></tr></table>`
  },
  {
    id: "field", group: "behind", en: "Field", km: "ចំណុចកត់ត្រា",
    about: [
      ["ជួរឈរ 1 ក្នុងតារាង ដូចជាតម្លៃ ឬស្តុក។", "One column in a table, such as price or stock."],
      ["វាកំណត់ថាតារាងរក្សាទុកអ្វីខ្លះ។", "It decides what the table keeps."],
      ["រក្សាទុកតែអ្វីដែលត្រូវការ ជាពិសេសព័ត៌មានភ្ញៀវ។", "Keep only what you need, above all for customer details."]],
    say: ["បន្ថែមចំណុច [ថ្ងៃផុតកំណត់] ក្នុងតារាងផលិតផល។", "Add the field [expiry date] to the products table."],
    vis: `<table class="rt all"><tr><th>{{t:ភេសជ្ជៈ|Drink}}</th><th>{{t:តម្លៃ|Price}}</th><th class="f">{{t:ស្តុក|Stock}}</th></tr><tr><td>{{t:ឡាតេ|Latte}}</td><td>$2.25</td><td class="f">20</td></tr><tr><td>{{t:អេសប្រេសសូ|Espresso}}</td><td>$1.50</td><td class="f">35</td></tr><tr><td>{{t:អាមេរិកាណូ|Americano}}</td><td>$1.75</td><td class="f">12</td></tr></table>`
  },
  {
    id: "link", group: "behind", en: "Link (relationship)", km: "ការភ្ជាប់",
    about: [
      ["ការភ្ជាប់ពីតារាង 1 ទៅតារាង 1 ទៀត ដូចជាការកុម្ម៉ង់ទៅភ្ញៀវ។", "A link from one table to another, such as from an order to a customer."],
      ["មិនបាច់សរសេរឈ្មោះ និងលេខម្តងទៀត។", "You do not write the name and phone again."],
      ["កែម្តង ត្រូវគ្រប់កន្លែង។", "Change it once and it is right everywhere."]],
    say: ["ភ្ជាប់ការកុម្ម៉ង់ទៅភ្ញៀវ ដើម្បីឱ្យខ្ញុំឃើញថា ភ្ញៀវម្នាក់កុម្ម៉ង់អ្វីខ្លះ។", "Link orders to customers, so I can see everything one customer ordered."],
    vis: `<div class="lk"><div class="tb"><b>{{t:ការកុម្ម៉ង់|Order}}</b><span class="fd">#125 · $4.50</span><span class="to">{{t:→ Dara|Customer}}</span></div><i>→</i><div class="tb"><b>{{t:ភ្ញៀវ|Customer}}</b><span class="fd">Dara</span><span class="fd">012 345 678</span></div></div>`
  },
  {
    id: "login-roles", group: "behind", en: "Login + Roles", km: "ចូលគណនី និងសិទ្ធិ",
    about: [
      ["Login បញ្ជាក់ថាជាអ្នកណា។ Roles កំណត់ថាអ្នកនោះធ្វើអ្វីបាន។", "Login proves who it is. Roles set what that person may do."],
      ["បុគ្គលិកទទួលការកុម្ម៉ង់បាន តែប្តូរតម្លៃមិនបាន។", "Staff can take orders but cannot change prices."],
      ["មនុស្ស 1 នាក់ គណនី 1 ដើម្បីដឹងថាអ្នកណាធ្វើអ្វី។", "One person, one account, so you know who did what."]],
    say: ["បុគ្គលិកទទួលការកុម្ម៉ង់បាន ប៉ុន្តែប្តូរតម្លៃមិនបាន។ សូមសាកឱ្យខ្ញុំមើល។", "Staff can accept orders but cannot change prices. Test it and show me."],
    vis: `<table class="rt"><tr><th></th><th>{{t:ភ្ញៀវ|Customer}}</th><th>{{t:បុគ្គលិក|Staff}}</th><th>{{t:ម្ចាស់ហាង|Owner}}</th></tr><tr><td>{{t:មើលផលិតផល|See products}}</td><td class="y">✓</td><td class="y">✓</td><td class="y">✓</td></tr><tr><td>{{t:ទទួលការកុម្ម៉ង់|Accept orders}}</td><td class="n">✕</td><td class="y">✓</td><td class="y">✓</td></tr><tr><td>{{t:ប្តូរតម្លៃ|Change prices}}</td><td class="n">✕</td><td class="n">✕</td><td class="y">✓</td></tr><tr><td>{{t:បន្ថែមបុគ្គលិក|Add staff}}</td><td class="n">✕</td><td class="n">✕</td><td class="y">✓</td></tr></table>`
  },
  {
    id: "secret-key", group: "behind", en: "API Key", km: "កូដសម្ងាត់",
    about: [
      ["កូដសម្ងាត់ដែលឱ្យប្រព័ន្ធ 1 ភ្ជាប់ទៅប្រព័ន្ធ 1 ទៀត។", "A secret code that lets one system connect to another."],
      ["សេវាដឹងថាសំណើមកពីប្រព័ន្ធរបស់អ្នក។", "The service knows the request comes from your system."],
      ["អ្នកដទៃឃើញ គេប្រើជំនួសអ្នកបាន។ លេចធ្លាយ ត្រូវប្តូរភ្លាម។", "Anyone who sees it can act as you. If it leaks, replace it at once."]],
    say: ["ពិនិត្យថា មាន API Key ឬពាក្យសម្ងាត់ក្នុងទំព័រទេ? កុំបង្ហាញវាឱ្យខ្ញុំ។", "Check if there is a key or password in the page. Do not show it to me."],
    vis: `<div class="kw"><div class="bad">{{i:key}}<b>✕ {{t:ក្នុងទំព័រ ការសន្ទនា រូបថត|In the page, the chat or a photo}}</b></div><div class="good">{{i:shield}}<b>✓ {{t:ក្នុងកន្លែងដាក់សោរបស់ hosting|In the hosting’s secret settings}}</b></div></div>`
  },
  {
    id: "firewall-https", group: "behind", en: "Firewall + HTTPS", km: "ការពារការចូល និងព័ត៌មាន",
    about: [
      ["Firewall រារាំងការចូលដែលមានគ្រោះថ្នាក់។ HTTPS ការពារព័ត៌មានពេលផ្ញើ។", "A firewall blocks harmful visits. HTTPS protects data while it is sent."],
      ["ភ្ញៀវផ្ញើឈ្មោះ និងលេខទូរស័ព្ទមកអ្នក។", "Customers send you their name and phone number."],
      ["អាសយដ្ឋានត្រូវចាប់ផ្តើមដោយ https://។", "The address must start with https://."]],
    say: ["ប្រើ /cohub-security ពិនិត្យ Website របស់ខ្ញុំ។", "Use /cohub-security to check my website."],
    vis: `{{sys:firewall}}`
  },
  {
    id: "backup-version", group: "behind", en: "Backup + Version", km: "ច្បាប់ចម្លង និងកំណែ",
    about: [
      ["Version ជាកំណែចាស់នៃទំព័រ។ Backup ជាច្បាប់ចម្លងនៃទិន្នន័យ។", "A version is an earlier copy of the page. A backup is a copy of the data."],
      ["កែខុស ឬទិន្នន័យបាត់ អ្នកយកមកវិញបាន។", "After a bad change or lost data, you can restore."],
      ["រក្សា Backup នៅកន្លែងផ្សេង ហើយសាកយកមកវិញម្តង។", "Keep the backup in another place and try restoring it once."]],
    say: ["រក្សាទុកកំណែនេះមុនកែ។ ដាក់ឈ្មោះ «កុម្ម៉ង់បាន»។", "Save this version before you change it. Name it “orders work”."],
    vis: `<div class="vs"><div>v1<small>ម៉ឺនុយ · Menu</small></div><i>→</i><div class="ok">v2 ✓<small>កុម្ម៉ង់បាន · Orders work</small></div><i>→</i><div class="no">v3 ✕<small>ខូច · Broken</small></div><p>{{i:copy}}{{t:ត្រឡប់ទៅ v2|Go back to v2}}</p></div>`
  },
  {
    id: "publish", group: "online", en: "Publish", km: "ដាក់អនឡាញ",
    about: [
      ["ដាក់ឯកសារ Website លើ Hosting ហើយបានតំណ 1។", "Putting the website files on hosting, which gives you a link."],
      ["ឯកសារក្នុងកុំព្យូទ័ររបស់អ្នក ភ្ញៀវមើលមិនឃើញ។", "Customers cannot see a file on your computer."],
      ["ពិនិត្យមុនដាក់ ព្រោះអ្នកណាក៏បើកបាន។", "Check first, because anyone can open it."]],
    say: ["រៀបចំ Website ជាឯកសារ index.html តែមួយ សម្រាប់ដាក់អនឡាញ។", "Prepare the website as one index.html file, ready to publish."],
    vis: `<div class="stp"><div><em>1</em>{{i:upload}}<b>{{t:ទាញយកឯកសារ index.html ពី Claude|Download index.html from Claude}}</b></div><div><em>2</em>{{i:share}}<b>{{t:អូសវាទៅ cloudflare.com/drop|Drag it to cloudflare.com/drop}}</b></div><div><em>3</em>{{i:person}}<b>{{t:ចុច Claim ក្នុង 60 នាទី ដើម្បីរក្សាទុក|Press Claim within 60 minutes to keep it}}</b></div><div><em>4</em>{{i:phone}}<b>{{t:បើកតំណលើទូរស័ព្ទ|Open the link on a phone}}</b></div></div>`
  },
  {
    id: "cost", group: "online", en: "Cost", km: "ថ្លៃចំណាយ",
    about: [
      ["ថ្លៃទាំងអស់ក្នុងមួយខែ និងមួយឆ្នាំ។", "Everything you pay per month and per year."],
      ["ឧបករណ៍ច្រើនឥតគិតថ្លៃ តែមានកំណត់។ Domain និង Claude Pro ត្រូវបង់។", "Many tools are free with limits. A domain and Claude Pro are paid."],
      ["សួរតម្លៃក្រោយឆ្នាំទី 1 មុនបង់។", "Ask for the price after the first year before you pay."]],
    say: ["ប្រាប់ថ្លៃចំណាយទាំងអស់ក្នុងមួយខែ និងមួយឆ្នាំ មុនធ្វើ។", "Tell me all the costs per month and per year before you build."],
    vis: `<table class="rt co"><tr><th></th><th>{{t:ទំព័រសាមញ្ញ|Simple page}}</th><th>{{t:ប្រព័ន្ធហាង|Shop system}}</th></tr><tr><td>{{t:Hosting|Hosting}}</td><td>$0</td><td>{{t:Google Apps Script $0 មានកំណត់ ឬបង់រាល់ខែ|Google Apps Script $0 with limits, or paid monthly}}</td></tr><tr><td>{{t:Domain .com|.com domain}}</td><td>{{t:ប្រហែល $11–13 / ឆ្នាំទី 1|About $11–13, first year}}</td><td>{{t:ដូចគ្នា|The same}}</td></tr><tr><td>{{t:Database និង backup|Database and backup}}</td><td>{{t:មិនត្រូវការ|Not needed}}</td><td>{{t:Google Sheets និង Drive $0|Google Sheets and Drive, $0}}</td></tr></table><p class="src">{{t:តម្លៃពិនិត្យថ្ងៃ 28 ធ្នូ 2026។ ពិនិត្យម្តងទៀតមុនទិញ។|Checked 28 December 2026. Check again before you buy.}}</p>`
  },
  {
    id: "seo-share-picture", group: "online", en: "SEO + Share picture", km: "ឱ្យគេរកឃើញ",
    about: [
      ["SEO ជួយឱ្យ Google យល់ទំព័រ។ Share picture ជារូបដែលបង្ហាញពេលផ្ញើតំណ។", "SEO helps Google understand the page. The share picture shows when you send the link."],
      ["ភ្ញៀវថ្មីរកឃើញអ្នក។", "New customers can find you."],
      ["ចំណងជើង និងរូបល្អ មានគេចុចច្រើនជាង។", "A good title and picture get more clicks."]],
    say: ["ដាក់ចំណងជើង ការពិពណ៌នា និងរូបសម្រាប់ចែករំលែក។", "Add a title, a description and a picture for sharing."],
    vis: `<div class="find"><div class="gg">{{i:search}}<div><u>Kafe Sample · កាហ្វេនៅភ្នំពេញ</u><small>កាហ្វេឆុងថ្មីៗ។ កុម្ម៉ង់មុន មកដល់យកបានភ្លាម។</small></div></div><div class="tg"><img src="img/coffee.jpg" alt=""><b>Kafe Sample</b><small>កុម្ម៉ង់កាហ្វេមុន</small></div><div class="gg">{{i:pin}}<div><u>Google Maps</u><small>{{t:ដាក់តំណ Website ក្នុងទំព័រហាង|Add your website link to the shop’s page}}</small></div></div></div>`
  },
  {
    id: "speed", group: "online", en: "Speed / lag", km: "ល្បឿន និងការគាំង",
    about: [
      ["រយៈពេលដែលទំព័រប្រើដើម្បីបង្ហាញ។", "How long the page takes to show."],
      ["គោលដៅ៖ ឃើញមាតិកាធំក្នុង 2.5 វិនាទី។", "Goal: the main content shows within 2.5 seconds."],
      ["យឺត ភ្ញៀវចាកចេញ។ មូលហេតុញឹកញាប់គឺរូបធំពេក។", "If it is slow, people leave. Photos that are too big are the usual cause."]],
    say: ["បង្រួមរូបទាំងអស់ឱ្យតូចជាង 300 KB ដោយមិនបាត់ភាពច្បាស់។", "Make every photo smaller than 300 KB and keep it sharp."],
    vis: `<div class="spd"><div class="bad"><b>5 MB</b><div class="ld"><s style="width:100%"></s></div>{{t:រូបពីកាមេរ៉ាផ្ទាល់|Photo straight from the camera}}</div><div class="good"><b>0.2 MB</b><div class="ld"><s style="width:8%"></s></div>{{t:រូបបង្រួមសម្រាប់ Website|Photo made smaller for the web}}</div></div>`
  },
  {
    id: "order-pay", group: "online", en: "Order + Pay", km: "កុម្ម៉ង់ និងបង់ប្រាក់",
    about: [
      ["របៀបដែលភ្ញៀវកុម្ម៉ង់ និងបង់ប្រាក់។", "How customers order and pay."],
      ["កំណែទី 1 អាចផ្ញើការកុម្ម៉ង់ទៅ Telegram។", "Version 1 can send the order to Telegram."],
      ["KHQR៖ មើលលុយក្នុង App ធនាគារ មុនប្រគល់ទំនិញ។", "KHQR: check the money in your bank app before you hand over the goods."]],
    say: ["ពេលចុចកុម្ម៉ង់ បើក Telegram របស់ខ្ញុំ ជាមួយឈ្មោះ ទំនិញ និងតម្លៃសរុប។", "When they order, open my Telegram with the name, items and total."],
    vis: `<div class="stp"><div><em>1</em>{{i:phone}}<b>{{t:ភ្ញៀវជ្រើស|Customer chooses}}</b></div><div><em>2</em>{{i:chat}}<b>{{t:សារទៅ Telegram ហាង|Message to the shop’s Telegram}}</b></div><div><em>3</em>{{i:eye}}<b>{{t:មើលលុយក្នុង App ធនាគារ|Check the money in the bank app}}</b></div><div><em>4</em>{{i:home}}<b>{{t:ប្រគល់ទំនិញ|Hand over the order}}</b></div></div>`
  },
  {
    id: "measure", group: "online", en: "Measure", km: "វាស់លទ្ធផល",
    about: [
      ["រាប់ចំនួនអ្នកបើក អ្នកកុម្ម៉ង់ និងកន្លែងដែលគេឈប់។", "Counting how many open it, how many order and where they stop."],
      ["អ្នកដឹងថាត្រូវកែត្រង់ណា។", "You know what to improve."],
      ["សម្រេចចិត្តតាមលេខ មិនមែនតាមការទាយ។", "You decide from numbers, not guesses."]],
    say: ["បន្ថែមការរាប់អ្នកចូលមើល និងការចុចប៊ូតុងកុម្ម៉ង់។", "Add a count of visitors and of order button taps."],
    vis: `<div class="fun"><div style="width:100%"><b>100</b>{{t:បើកទំព័រ|Open the page}}</div><div style="width:72%"><b>40</b>{{t:មើលម៉ឺនុយ|Look at the menu}}</div><div style="width:48%"><b>10</b>{{t:កុម្ម៉ង់|Order}}</div></div><p class="src">{{t:លេខឧទាហរណ៍|Example numbers}}</p>`
  },
  {
    id: "telegram-bot", group: "online", en: "Telegram Bot", km: "គណនីស្វ័យប្រវត្តិក្នុង Telegram",
    about: [
      ["គណនីស្វ័យប្រវត្តិក្នុង Telegram ដែលផ្ញើ និងទទួលសារ។", "An automatic account in Telegram that sends and receives messages."],
      ["វាជូនដំណឹងការកុម្ម៉ង់ថ្មី ហើយបើក Mini App។", "It announces new orders and opens the Mini App."],
      ["Bot Token ជាកូដសម្ងាត់។ កុំដាក់ក្នុងទំព័រ ឬ GitHub។", "The bot token is secret. Never put it in the page or on GitHub."]],
    say: ["ប្រាប់ខ្ញុំម្តងមួយជំហាន ពីរបៀបបង្កើត Telegram Bot ដោយ @BotFather។", "Tell me one step at a time how to make a Telegram bot with @BotFather."],
    vis: `<img class="shot" src="img/steps/lesson-9-wide.jpg" alt="">`
  },
  {
    id: "mini-app", group: "online", en: "Telegram Mini App", km: "Website ក្នុង Telegram",
    about: [
      ["Website ដែលបើកនៅខាងក្នុង Telegram។", "A website that opens inside Telegram."],
      ["ភ្ញៀវមើល និងកុម្ម៉ង់ ដោយមិនចេញពី Telegram។", "Customers look and order without leaving Telegram."],
      ["អ្នកប្រើ Website ដែលមានស្រាប់ ហើយភ្ជាប់វាទៅ Bot។", "You use the website you already have and connect it to a bot."]],
    say: ["យក Website ដែលខ្ញុំភ្ជាប់ ធ្វើជា Telegram Mini App។", "Turn the website I attached into a Telegram Mini App."],
    vis: `<img class="shot" src="img/steps/lesson-9-tall.jpg" alt="">`
  },
  {
    id: "phone-verification", group: "online", en: "Phone verification", km: "ផ្ទៀងផ្ទាត់លេខទូរស័ព្ទ",
    about: [
      ["Telegram បញ្ជាក់លេខរបស់ភ្ញៀវ។", "Telegram confirms the customer’s number."],
      ["ហាងហៅទៅភ្ញៀវបាន។", "The shop can call the customer."],
      ["កាត់បន្ថយលេខខុស និងការកុម្ម៉ង់ក្លែងក្លាយ។", "Fewer wrong numbers and fake orders."]],
    say: ["មុនកុម្ម៉ង់ ឱ្យភ្ញៀវផ្ទៀងផ្ទាត់លេខទូរស័ព្ទ ដោយ requestContact។", "Before ordering, the customer verifies the phone number with requestContact."],
    vis: `<img class="shot" src="img/steps/lesson-9-verify.jpg" alt="">`
  }
];
