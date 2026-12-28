// The word library. One entry per word: name, meaning, what to say to the AI, and the picture.
// Text pairs are [Khmer, English]. In "vis", {{t:Khmer|English}} is a text pair, {{i:name}} an icon,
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
    about: ["អ្វីដែលអ្នកសរសេរប្រាប់ AI។ កាន់តែច្បាស់ លទ្ធផលកាន់តែត្រូវនឹងអ្វីដែលអ្នកចង់បាន។", "What you write to the AI. The clearer it is, the closer the result is to what you want."],
    say: ["ខ្ញុំលក់កាហ្វេ។ បុគ្គលិកការិយាល័យតែងតែរង់ចាំជួរយូរ។ ខ្ញុំចង់ឱ្យគេអាចកុម្ម៉ង់មុន។", "I sell coffee. Office staff often wait in a long line. I want them to be able to order first."],
    vis: `<div class="kw"><div class="bad">{{i:chat}}<b>✕ {{t:«ធ្វើគេហទំព័រឱ្យខ្ញុំ»|“Make me a website”}}</b></div><div class="good">{{i:chat}}<b>✓ {{t:«ខ្ញុំលក់អ្វី ឱ្យអ្នកណា ហើយគេត្រូវធ្វើអ្វី»|“What I sell, to whom, and what they should do”}}</b></div></div>`
  },
  {
    id: "bug", group: "ai", en: "Bug", km: "កំហុសក្នុងគេហទំព័រ",
    about: ["អ្វីមួយដំណើរការខុស។ ប្រាប់ AI ថាអ្នកចុចអ្វី ហើយឃើញអ្វី។ សួរមូលហេតុសិន ចាំកែ។", "Something works the wrong way. Tell the AI what you pressed and what you saw. Ask for the cause first, then the fix."],
    say: ["ខ្ញុំចុចប៊ូតុងកុម្ម៉ង់ ហើយមិនឃើញអ្វីទេ។ សូមប្រាប់មូលហេតុសិន ចាំកែ។", "I pressed the order button and nothing happened. Tell me the cause first, then fix it."],
    vis: `<table class="rt"><tr><th></th><th>{{t:ចំនួន|Number}}</th><th>{{t:សរុប|Total}}</th></tr><tr><td>{{t:អេសប្រេសសូ $1.50|Espresso $1.50}}</td><td class="y">2</td><td class="y">$3.00 ✓</td></tr><tr><td>{{t:អេសប្រេសសូ $1.50|Espresso $1.50}}</td><td class="n">2</td><td class="n">$1.50 ✕</td></tr></table>`
  },
  {
    id: "github", group: "ai", en: "GitHub", km: "កន្លែងរក្សាកូដ",
    about: ["រក្សាកូដ និងគ្រប់កំណែចាស់ៗ។ កំណត់ជាឯកជន (Private)។ កុំដាក់សោសម្ងាត់ ឬទិន្នន័យភ្ញៀវនៅទីនោះ។", "Keeps your code and every old version. Set it to private. Never put secret keys or customer data there."],
    say: ["រក្សាទុកកំណែនេះទៅ GitHub ឯកជនរបស់ខ្ញុំ។ ប្រាប់ខ្ញុំម្តងមួយជំហាន។", "Save this version to my private GitHub. Tell me one step at a time."],
    vis: `<div class="kw"><div class="good">{{i:copy}}<b>✓ {{t:កូដ និងការរចនា → GitHub ឯកជន|Code and design → private GitHub}}</b></div><div class="bad">{{i:database}}<b>✕ {{t:ការកុម្ម៉ង់ និងលេខភ្ញៀវ → Google Drive ឯកជន មិនមែន GitHub|Orders and customer phones → private Google Drive, not GitHub}}</b></div></div>`
  },
  {
    id: "header-menu", group: "parts", en: "Header + Menu", km: "ក្បាលទំព័រ និងម៉ឺនុយ",
    about: ["ដូចស្លាកហាង និងផ្លូវចូល។ ភ្ញៀវដឹងថានៅហាងណា ហើយទៅណាបាន។", "Like the shop sign and the way in. People know where they are and where to go."],
    say: ["ដាក់ឈ្មោះហាង និងម៉ឺនុយ 3 នៅខាងលើ។", "Put the shop name and 3 menu links at the top."],
    vis: `<div class="fr pc" data-w="1000"><div class="fi">{{cafe:header}}</div></div>`
  },
  {
    id: "hero", group: "parts", en: "Hero", km: "ផ្នែកធំខាងលើ",
    about: ["អ្វីដែលភ្ញៀវឃើញមុនគេ។ ក្នុង 5 វិនាទី គាត់ត្រូវដឹងថាអ្នកលក់អ្វី។", "The first thing people see. In 5 seconds they must know what you sell."],
    say: ["នៅ Hero ដាក់មួយប្រយោគខ្លី រូបថតពិត និងប៊ូតុងមួយ។", "In the hero, put one short sentence, a real photo and one button."],
    vis: `<div class="fr pc" data-w="1000"><div class="fi">{{cafe:hero}}</div></div>`
  },
  {
    id: "button", group: "parts", en: "Button (CTA)", km: "ប៊ូតុងសំខាន់",
    about: ["រឿងមួយដែលអ្នកចង់ឱ្យភ្ញៀវធ្វើ។ ប៊ូតុងប្រាប់ច្បាស់ថានឹងកើតអ្វី។", "The one thing you want people to do. The words say what will happen."],
    say: ["ប្តូរប៊ូតុងទៅជា «កុម្ម៉ង់ឥឡូវ» ឱ្យធំ ងាយចុចដោយមេដៃ។", "Change the button to “Order now”, big enough for a thumb."],
    vis: `<div class="fr pc" data-w="1000"><div class="fi">{{cafe:button}}</div></div>`
  },
  {
    id: "card", group: "parts", en: "Card", km: "កាតផលិតផល",
    about: ["ប្រអប់មួយសម្រាប់ផលិតផលមួយ៖ រូប ឈ្មោះ តម្លៃ។ គ្រប់កាតមានទម្រង់ដូចគ្នា។", "One box for one product: photo, name, price. Every card has the same shape."],
    say: ["ធ្វើផលិតផលជាកាត រូបខាងលើ ឈ្មោះ និងតម្លៃខាងក្រោម។", "Show products as cards: photo on top, name and price below."],
    vis: `<div class="fr pc" data-w="1000"><div class="fi">{{cafe:card}}</div></div>`
  },
  {
    id: "form", group: "parts", en: "Form", km: "ប្រអប់បំពេញ",
    about: ["ដូចក្រដាសកុម្ម៉ង់។ សួរតែអ្វីដែលត្រូវការ។ សួរកាន់តែតិច ភ្ញៀវកាន់តែបំពេញ។", "Like an order slip. Ask only for what you need. Fewer questions, more orders."],
    say: ["ក្នុង Form សួរតែឈ្មោះ និងលេខទូរស័ព្ទ។ បើទទេ ប្រាប់ឱ្យច្បាស់។", "In the form ask only for name and phone. If it is empty, say so clearly."],
    vis: `<div class="fr pc" data-w="1000"><div class="fi">{{cafe:form}}</div></div>`
  },
  {
    id: "footer", group: "parts", en: "Footer", km: "បាតទំព័រ",
    about: ["ម៉ោងបើក ទីតាំង និងទំនាក់ទំនង។ ភ្ញៀវមើលទីនេះ ពេលចង់ទៅហាង។", "Opening hours, place and contact. People look here when they want to visit."],
    say: ["ដាក់ម៉ោងបើក ផែនទី និង Telegram នៅ Footer។", "Put opening hours, map and Telegram in the footer."],
    vis: `<div class="fr pc" data-w="1000"><div class="fi">{{cafe:footer}}</div></div>`
  },
  {
    id: "responsive", group: "responsive", en: "Responsive", km: "បត់បែនតាមអេក្រង់",
    about: ["គេហទំព័រតែមួយ រៀបខ្លួនវាឡើងវិញ ឱ្យត្រូវនឹងអេក្រង់។ ដូចទឹក ដែលយករូបរាងតាមកែវ។", "One website rearranges itself to fit the screen. Like water taking the shape of the glass."],
    say: ["ធ្វើឱ្យ Responsive៖ ទូរស័ព្ទ ថេប្លេត និងកុំព្យូទ័រ។", "Make it responsive: phone, tablet and computer."],
    vis: `<div class="live"><div class="ctl"><button data-to="390">{{i:phone}}{{t:ទូរស័ព្ទ|Phone}}</button><button data-to="768">{{i:tablet}}{{t:ថេប្លេត|Tablet}}</button><button data-to="1200" class="cur">{{i:computer}}{{t:កុំព្យូទ័រ|Computer}}</button></div><input type="range" min="340" max="1200" value="1200" aria-label="Screen width"><output>1200 px</output><div class="lw"><div class="fr pc" data-w="1200" data-live><div class="fi">{{cafe}}</div></div></div></div>`
  },
  {
    id: "3-screens", group: "responsive", en: "3 screens", km: "អេក្រង់ 3 ទំហំ",
    about: ["មាតិកាដដែល ប្លង់ខុសគ្នា។ កុំព្យូទ័រដាក់ 4 កាតក្នុងមួយជួរ ថេប្លេត 2 ទូរស័ព្ទ 1។ ម៉ឺនុយក្លាយជា ☰ លើទូរស័ព្ទ។", "Same content, different layout. 4 cards in a row on a computer, 2 on a tablet, 1 on a phone. The menu becomes ☰ on a phone."],
    say: ["លើទូរស័ព្ទ ដាក់ 1 កាតក្នុងមួយជួរ ហើយប៊ូតុងពេញទទឹង។", "On a phone, one card per row and a full-width button."],
    vis: `<div class="three"><figure><div class="fr pc" data-w="1200"><div class="fi">{{cafe}}</div></div><figcaption>{{t:កុំព្យូទ័រ · 4 កាត|Computer · 4 cards}}</figcaption></figure><figure><div class="fr tab" data-w="768"><div class="fi">{{cafe}}</div></div><figcaption>{{t:ថេប្លេត · 2|Tablet · 2}}</figcaption></figure><figure><div class="fr ph" data-w="390"><div class="fi">{{cafe}}</div></div><figcaption>{{t:ទូរស័ព្ទ · 1|Phone · 1}}</figcaption></figure></div>`
  },
  {
    id: "good-or-bad", group: "responsive", en: "Good or bad?", km: "ល្អ ឬមិនល្អ?",
    about: ["ខាងឆ្វេង៖ ទំព័រកុំព្យូទ័រត្រូវបង្រួម អក្សរតូច ត្រូវពង្រីក។ ខាងស្តាំ៖ អានបាន ចុចបានភ្លាម។", "Left: the computer page is squeezed. Tiny text, people must zoom. Right: read and tap at once."],
    say: ["លើទូរស័ព្ទ អក្សរតូចពេក ហើយត្រូវអូសទៅចំហៀង។ សូមកែឱ្យ Responsive។", "On a phone the text is too small and I must scroll sideways. Please make it responsive."],
    vis: `<div class="gb phones"><figure class="bad"><div class="fr ph" data-w="1000"><div class="fi">{{cafe}}</div></div><figcaption>✕ {{t:មិន Responsive|Not responsive}}</figcaption></figure><figure class="good"><div class="fr ph" data-w="390"><div class="fi">{{cafe}}</div></div><figcaption>✓ Responsive</figcaption></figure></div>`
  },
  {
    id: "check-it", group: "responsive", en: "Check it", km: "របៀបពិនិត្យ",
    about: ["កុំជឿតែរូបក្នុងកុំព្យូទ័រ។ បើកលើទូរស័ព្ទពិត ព្រោះភ្ញៀវប្រើទូរស័ព្ទពិត។", "Do not trust the computer picture alone. Open it on a real phone, as customers do."],
    say: ["ពិនិត្យគេហទំព័រនេះនៅ 390, 768 និង 1280 px ហើយប្រាប់អ្វីដែលខូច។", "Check this website at 390, 768 and 1280 px and tell me what breaks."],
    vis: `<div class="ck"><div>{{i:phone}}<b>{{t:បើកលើទូរស័ព្ទ ហើយកុម្ម៉ង់ម្តង|Open it on a phone and order once}}</b><span class="bx"></span></div><div>{{i:tablet}}<b>{{t:បង្វិលអេក្រង់ផ្តេក|Turn the screen sideways}}</b><span class="bx"></span></div><div>{{i:computer}}<b>{{t:លើកុំព្យូទ័រ អូសបង្អួចឱ្យតូច|On a computer, make the window narrow}}</b><span class="bx"></span></div><div>{{i:eye}}<b>{{t:អានបានដោយមិនពង្រីក|You can read it without zooming}}</b><span class="bx"></span></div><div>{{i:share}}<b>{{t:មិនបាច់អូសទៅឆ្វេងស្តាំ|No sideways scrolling}}</b><span class="bx"></span></div><div>{{i:person}}<b>{{t:ចុចប៊ូតុងបានដោយមេដៃ|Buttons work with a thumb}}</b><span class="bx"></span></div></div>`
  },
  {
    id: "ui", group: "look", en: "UI", km: "រូបរាងដែលភ្ញៀវឃើញ និងចុច",
    about: ["UI គឺប្លង់ ពណ៌ អក្សរ និងប៊ូតុង។ ឃើញគេហទំព័រដែលចូលចិត្ត បង្ហាញវាទៅ AI ហើយ AI រៀនពីវា។", "The UI is the layout, colours, text and buttons. When you see a website you like, show it to the AI and it learns from it."],
    say: ["រៀនពី UI នេះ។ ប្រើរចនាប័ទ្មស្រដៀងគ្នា ប៉ុន្តែកុំចម្លង logo រូប ឬអក្សររបស់គេ។", "Learn from this UI. Use a similar style, but do not copy their logo, photos or text."],
    vis: `<div class="gb wide"><figure><div class="fr pc" data-w="1000"><div class="fi wire">{{cafe}}</div></div><figcaption>{{t:ប្លង់|Layout}}</figcaption></figure><figure><div class="fr pc" data-w="1000"><div class="fi">{{cafe}}</div></div><figcaption>{{t:ដាក់ពណ៌ រូប និងអក្សរ|With colour, photos and text}}</figcaption></figure></div>`
  },
  {
    id: "colour", group: "look", en: "Colour", km: "ពណ៌",
    about: ["ពណ៌សំខាន់ 1 ពណ៌ផ្ទៃ 1 ពណ៌អក្សរ 1។ ពណ៌ច្រើនពេក ធ្វើឱ្យភ្ញៀវមិនដឹងចុចត្រង់ណា។", "1 main colour, 1 background, 1 text colour. Too many colours and people do not know where to tap."],
    say: ["ប្រើពណ៌ពី logo របស់ខ្ញុំ។ ពណ៌សំខាន់សម្រាប់តែប៊ូតុង។", "Use the colour from my logo. Keep the main colour for buttons."],
    vis: `<div class="gb wide"><figure class="bad"><div class="dc c1 x"><img src="img/coffee.jpg" alt=""><div><h4>កាហ្វេឆុងថ្មីៗ</h4><p>បើករាល់ថ្ងៃ ពីម៉ោង 6:00 ព្រឹក។ កុម្ម៉ង់មុន មកដល់យកបានភ្លាម។</p><span>កុម្ម៉ង់ឥឡូវ</span></div></div><figcaption>✕ {{t:មិនល្អ|Not good}}</figcaption></figure><figure class="good"><div class="dc c1"><img src="img/coffee.jpg" alt=""><div><h4>កាហ្វេឆុងថ្មីៗ</h4><p>បើករាល់ថ្ងៃ ពីម៉ោង 6:00 ព្រឹក។ កុម្ម៉ង់មុន មកដល់យកបានភ្លាម។</p><span>កុម្ម៉ង់ឥឡូវ</span></div></div><figcaption>✓ {{t:ល្អ|Good}}</figcaption></figure></div>`
  },
  {
    id: "font", group: "look", en: "Font", km: "ពុម្ពអក្សរ",
    about: ["អក្សរត្រូវអានងាយ។ អក្សរខ្មែរត្រូវការចន្លោះបន្ទាត់ច្រើន កុំឱ្យស្រៈជាន់គ្នា។", "Text must be easy to read. Khmer needs more space between lines, so the vowels do not touch."],
    say: ["អក្សរខ្មែរធំជាងនេះ ហើយបន្ថែមចន្លោះបន្ទាត់។", "Make the Khmer text bigger, with more space between lines."],
    vis: `<div class="gb wide"><figure class="bad"><div class="dc c2 x"><img src="img/coffee.jpg" alt=""><div><h4>កាហ្វេឆុងថ្មីៗ</h4><p>បើករាល់ថ្ងៃ ពីម៉ោង 6:00 ព្រឹក។ កុម្ម៉ង់មុន មកដល់យកបានភ្លាម។</p><span>កុម្ម៉ង់ឥឡូវ</span></div></div><figcaption>✕ {{t:មិនល្អ|Not good}}</figcaption></figure><figure class="good"><div class="dc c2"><img src="img/coffee.jpg" alt=""><div><h4>កាហ្វេឆុងថ្មីៗ</h4><p>បើករាល់ថ្ងៃ ពីម៉ោង 6:00 ព្រឹក។ កុម្ម៉ង់មុន មកដល់យកបានភ្លាម។</p><span>កុម្ម៉ង់ឥឡូវ</span></div></div><figcaption>✓ {{t:ល្អ|Good}}</figcaption></figure></div>`
  },
  {
    id: "space", group: "look", en: "Space", km: "ចន្លោះទទេ",
    about: ["ចន្លោះទទេមិនមែនខាតទេ។ វាជួយឱ្យភ្ញៀវឃើញអ្វីដែលសំខាន់។", "Empty space is not waste. It helps people see what matters."],
    say: ["បន្ថែមចន្លោះជុំវិញអក្សរ និងប៊ូតុង។", "Add space around the text and the button."],
    vis: `<div class="gb wide"><figure class="bad"><div class="dc c3 x"><img src="img/coffee.jpg" alt=""><div><h4>កាហ្វេឆុងថ្មីៗ</h4><p>បើករាល់ថ្ងៃ ពីម៉ោង 6:00 ព្រឹក។ កុម្ម៉ង់មុន មកដល់យកបានភ្លាម។</p><span>កុម្ម៉ង់ឥឡូវ</span></div></div><figcaption>✕ {{t:មិនល្អ|Not good}}</figcaption></figure><figure class="good"><div class="dc c3"><img src="img/coffee.jpg" alt=""><div><h4>កាហ្វេឆុងថ្មីៗ</h4><p>បើករាល់ថ្ងៃ ពីម៉ោង 6:00 ព្រឹក។ កុម្ម៉ង់មុន មកដល់យកបានភ្លាម។</p><span>កុម្ម៉ង់ឥឡូវ</span></div></div><figcaption>✓ {{t:ល្អ|Good}}</figcaption></figure></div>`
  },
  {
    id: "photo", group: "look", en: "Photo", km: "រូបថត",
    about: ["រូបថតពិតធ្វើឱ្យគេទុកចិត្ត។ ថតនៅពន្លឺថ្ងៃ ជិត និងច្បាស់។ កុំយករូបហាងគេ។", "Real photos build trust. Daylight, close and sharp. Never take another shop’s photo."],
    say: ["ប្រើរូបថតរបស់ខ្ញុំ។ បង្រួមទំហំ ឱ្យបើកលឿន។", "Use my photos. Make the files smaller so the page opens fast."],
    vis: `<div class="gb wide"><figure class="bad"><div class="dc c4 x"><img src="img/coffee.jpg" alt=""><div><h4>កាហ្វេឆុងថ្មីៗ</h4><p>បើករាល់ថ្ងៃ ពីម៉ោង 6:00 ព្រឹក។ កុម្ម៉ង់មុន មកដល់យកបានភ្លាម។</p><span>កុម្ម៉ង់ឥឡូវ</span></div></div><figcaption>✕ {{t:មិនល្អ|Not good}}</figcaption></figure><figure class="good"><div class="dc c4"><img src="img/coffee.jpg" alt=""><div><h4>កាហ្វេឆុងថ្មីៗ</h4><p>បើករាល់ថ្ងៃ ពីម៉ោង 6:00 ព្រឹក។ កុម្ម៉ង់មុន មកដល់យកបានភ្លាម។</p><span>កុម្ម៉ង់ឥឡូវ</span></div></div><figcaption>✓ {{t:ល្អ|Good}}</figcaption></figure></div>`
  },
  {
    id: "2-languages", group: "look", en: "2 languages", km: "2 ភាសា",
    about: ["ភ្ញៀវខ្មែរអានខ្មែរ ភ្ញៀវបរទេសអានអង់គ្លេស។ ប៊ូតុងមួយប្តូរភាសាទាំងទំព័រ។", "Khmer customers read Khmer, visitors read English. One button changes the whole page."],
    say: ["បន្ថែមប៊ូតុងប្តូរភាសា ខ្មែរ និងអង់គ្លេស។", "Add a button to switch between Khmer and English."],
    vis: `<div class="lang"><button>ខ្មែរ | EN</button><h4 data-k="កាហ្វេឆុងថ្មីៗ រាល់ព្រឹក" data-e="Fresh coffee every morning">កាហ្វេឆុងថ្មីៗ រាល់ព្រឹក</h4><p data-k="កុម្ម៉ង់មុន មកដល់យកបានភ្លាម។" data-e="Order first. Pick up when you arrive.">កុម្ម៉ង់មុន មកដល់យកបានភ្លាម។</p><span data-k="កុម្ម៉ង់ឥឡូវ" data-e="Order now">កុម្ម៉ង់ឥឡូវ</span></div>`
  },
  {
    id: "design-diagram", group: "behind", en: "Design Diagram", km: "គំនូសប្រព័ន្ធ",
    about: ["រូបដែលបង្ហាញផ្នែកទាំងអស់នៃគេហទំព័រ ហើយភ្ជាប់គ្នាយ៉ាងណា។ គូរវាមុនបង្កើត។", "A picture of all the parts of your website and how they connect. Draw it before you build."],
    say: ["គូរ Design Diagram។ អ្វីត្រូវការឥឡូវ អ្វីមិនទាន់?", "Draw the design diagram. What is needed now, what is not yet?"],
    vis: `{{sys:domain,frontend,hosting,github}}<p class="src">{{t:ពណ៌ទឹកក្រូច៖ ត្រូវការឥឡូវ សម្រាប់ទំព័រសាមញ្ញ|Orange: needed now, for a simple page}}</p>`
  },
  {
    id: "domain", group: "behind", en: "Domain", km: "អាសយដ្ឋាន",
    about: ["ឈ្មោះដែលភ្ញៀវវាយ ដូចជា myshop.com។ អ្នកជួលវាប្រចាំឆ្នាំ។ ត្រូវចុះឈ្មោះក្នុងនាមអ្នក។", "The name people type, like myshop.com. You rent it every year. Register it in your own name."],
    say: ["ខ្ញុំទិញ domain រួចហើយ។ ប្រាប់ខ្ញុំម្តងមួយជំហាន ដើម្បីភ្ជាប់វា។", "I bought a domain. Tell me one step at a time how to connect it."],
    vis: `{{sys:domain}}`
  },
  {
    id: "hosting-server", group: "behind", en: "Hosting + Server", km: "កន្លែងជួល និងម៉ាស៊ីន",
    about: ["Hosting ដូចតូបដែលអ្នកជួល។ Server ជាម៉ាស៊ីនដែលបើកជានិច្ច ឱ្យគេហទំព័របើកបាន 24 ម៉ោង។", "Hosting is like the space you rent. The server is a machine that stays on, so the site opens 24 hours a day."],
    say: ["គេហទំព័រនេះត្រូវការ hosting បែបណា? តម្លៃប៉ុន្មានក្នុងមួយខែ?", "What kind of hosting does this website need? How much per month?"],
    vis: `{{sys:hosting}}`
  },
  {
    id: "frontend-backend", group: "behind", en: "Frontend + Backend", km: "បញ្ជរ និងផ្ទះបាយ",
    about: ["Frontend ជាអ្វីដែលភ្ញៀវឃើញ។ Backend គណនាតម្លៃ និងអនុវត្តច្បាប់ នៅកន្លែងដែលភ្ញៀវកែមិនបាន។", "The frontend is what customers see. The backend counts prices and applies the rules, where customers cannot change them."],
    say: ["តម្លៃសរុបគណនានៅឯណា? ភ្ញៀវកែវាបានទេ?", "Where is the total counted? Can a customer change it?"],
    vis: `{{sys:frontend,backend}}`
  },
  {
    id: "database", group: "behind", en: "Database", km: "សៀវភៅកត់ត្រា",
    about: ["ចងចាំផលិតផល ការកុម្ម៉ង់ និងស្តុក។ បិទម៉ាស៊ីនហើយបើកវិញ ទិន្នន័យនៅដដែល។", "Remembers products, orders and stock. Turn it off and on again, and the data is still there."],
    say: ["គេហទំព័រនេះចាំអ្វីខ្លះ? តើត្រូវការ database ឬទេ?", "What does this website remember? Does it need a database?"],
    vis: `{{sys:database}}`
  },
  {
    id: "database-diagram", group: "behind", en: "Database Diagram", km: "គំនូសតារាងទិន្នន័យ",
    about: ["រូបដែលបង្ហាញតារាងទាំងអស់របស់ហាង ហើយភ្ជាប់គ្នាយ៉ាងណា។ ជួរពណ៌ទឹកក្រូច គឺជាការភ្ជាប់។", "A picture of all the tables in your shop and how they link. The orange lines are the links."],
    say: ["គូរ Database Diagram សម្រាប់ហាងខ្ញុំ។ បង្ហាញថា តារាងនីមួយៗកត់អ្វី ហើយភ្ជាប់គ្នាយ៉ាងណា។", "Draw a database diagram for my shop. Show what each table keeps and how they link."],
    vis: `{{db}}`
  },
  {
    id: "table", group: "behind", en: "Table", km: "តារាង",
    about: ["តារាង 1 កត់រឿង 1 ប្រភេទ ដូចជាផលិតផល។ ជួរដេក 1 គឺផលិតផល 1។", "One table keeps one kind of thing, like products. One row is one product."],
    say: ["បង្ហាញតារាងផលិតផល ជាមួយឧទាហរណ៍ 3 ជួរ។", "Show me the products table with 3 example rows."],
    vis: `<table class="rt all"><tr><th>{{t:ភេសជ្ជៈ|Drink}}</th><th>{{t:តម្លៃ|Price}}</th><th>{{t:ស្តុក|Stock}}</th></tr><tr><td>{{t:ឡាតេ|Latte}}</td><td>$2.25</td><td>20</td></tr><tr><td>{{t:អេសប្រេសសូ|Espresso}}</td><td>$1.50</td><td>35</td></tr><tr><td>{{t:អាមេរិកាណូ|Americano}}</td><td>$1.75</td><td>12</td></tr></table>`
  },
  {
    id: "field", group: "behind", en: "Field", km: "ចំណុចកត់ត្រា",
    about: ["ចំណុចមួយដែលតារាងកត់ ដូចជាស្តុក ឬតម្លៃ។ វាជាជួរឈរ 1។", "One thing the table writes down, like stock or price. It is one column."],
    say: ["បន្ថែមចំណុច [ថ្ងៃផុតកំណត់] ក្នុងតារាងផលិតផល។", "Add the field [expiry date] to the products table."],
    vis: `<table class="rt all"><tr><th>{{t:ភេសជ្ជៈ|Drink}}</th><th>{{t:តម្លៃ|Price}}</th><th class="f">{{t:ស្តុក|Stock}}</th></tr><tr><td>{{t:ឡាតេ|Latte}}</td><td>$2.25</td><td class="f">20</td></tr><tr><td>{{t:អេសប្រេសសូ|Espresso}}</td><td>$1.50</td><td class="f">35</td></tr><tr><td>{{t:អាមេរិកាណូ|Americano}}</td><td>$1.75</td><td class="f">12</td></tr></table>`
  },
  {
    id: "link", group: "behind", en: "Link (relationship)", km: "ការភ្ជាប់",
    about: ["ការកុម្ម៉ង់ចង្អុលទៅភ្ញៀវ។ ដូច្នេះមិនបាច់សរសេរឈ្មោះ និងលេខម្តងទៀតទេ។", "The order points to the customer, so you never write the name and phone again."],
    say: ["ភ្ជាប់ការកុម្ម៉ង់ទៅភ្ញៀវ ដើម្បីឱ្យខ្ញុំឃើញថា ភ្ញៀវម្នាក់កុម្ម៉ង់អ្វីខ្លះ។", "Link orders to customers, so I can see everything one customer ordered."],
    vis: `<div class="lk"><div class="tb"><b>{{t:ការកុម្ម៉ង់|Order}}</b><span class="fd">#125 · $4.50</span><span class="to">{{t:→ Dara|Customer}}</span></div><i>→</i><div class="tb"><b>{{t:ភ្ញៀវ|Customer}}</b><span class="fd">Dara</span><span class="fd">012 345 678</span></div></div>`
  },
  {
    id: "login-roles", group: "behind", en: "Login + Roles", km: "ចូលគណនី និងសិទ្ធិ",
    about: ["សិនដឹងថាជានរណា បន្ទាប់មកកំណត់ថាធ្វើអ្វីបាន។ បុគ្គលិកម្នាក់ គណនីមួយ។", "First know who it is, then what they may do. One person, one account."],
    say: ["បុគ្គលិកទទួលការកុម្ម៉ង់បាន ប៉ុន្តែប្តូរតម្លៃមិនបាន។ សូមសាកឱ្យខ្ញុំមើល។", "Staff can accept orders but cannot change prices. Test it and show me."],
    vis: `<table class="rt"><tr><th></th><th>{{t:ភ្ញៀវ|Customer}}</th><th>{{t:បុគ្គលិក|Staff}}</th><th>{{t:ម្ចាស់ហាង|Owner}}</th></tr><tr><td>{{t:មើលផលិតផល|See products}}</td><td class="y">✓</td><td class="y">✓</td><td class="y">✓</td></tr><tr><td>{{t:ទទួលការកុម្ម៉ង់|Accept orders}}</td><td class="n">✕</td><td class="y">✓</td><td class="y">✓</td></tr><tr><td>{{t:ប្តូរតម្លៃ|Change prices}}</td><td class="n">✕</td><td class="n">✕</td><td class="y">✓</td></tr><tr><td>{{t:បន្ថែមបុគ្គលិក|Add staff}}</td><td class="n">✕</td><td class="n">✕</td><td class="y">✓</td></tr></table>`
  },
  {
    id: "secret-key", group: "behind", en: "Secret key", km: "សោសម្ងាត់",
    about: ["កូនសោសម្រាប់ប្រព័ន្ធភ្ជាប់គ្នា។ បើអ្នកដទៃឃើញ គេប្រើជំនួសអ្នកបាន។ បើលេចធ្លាយ ត្រូវប្តូរសោថ្មីភ្លាម។", "A key that lets systems talk to each other. If others see it, they can act as you. If it leaks, change it at once."],
    say: ["ពិនិត្យថា មានសោ ឬពាក្យសម្ងាត់ក្នុងទំព័រទេ? កុំបង្ហាញវាឱ្យខ្ញុំ។", "Check if there is a key or password in the page. Do not show it to me."],
    vis: `<div class="kw"><div class="bad">{{i:key}}<b>✕ {{t:ក្នុងទំព័រ ការសន្ទនា រូបថត|In the page, the chat or a photo}}</b></div><div class="good">{{i:shield}}<b>✓ {{t:ក្នុងកន្លែងដាក់សោរបស់ hosting|In the hosting’s secret settings}}</b></div></div>`
  },
  {
    id: "firewall-https", group: "behind", en: "Firewall + HTTPS", km: "អ្នកយាម និងផ្លូវចាក់សោ",
    about: ["Firewall រារាំងអ្នករំខាន។ HTTPS ចាក់សោផ្លូវ កុំឱ្យគេលួចអាន។ ត្រូវឃើញ https:// នៅមុខអាសយដ្ឋាន។", "A firewall stops troublemakers. HTTPS locks the road so nobody can read along. Look for https:// in the address."],
    say: ["ប្រើ /cohub-security ពិនិត្យគេហទំព័ររបស់ខ្ញុំ។", "Use /cohub-security to check my website."],
    vis: `{{sys:firewall}}`
  },
  {
    id: "backup-version", group: "behind", en: "Backup + Version", km: "ច្បាប់ចម្លង និងកំណែ",
    about: ["កំណែ៖ ត្រឡប់ទៅទំព័រមុនបាន។ Backup៖ យកទិន្នន័យមកវិញបាន។ ត្រូវការទាំងពីរ។", "A version brings the old page back. A backup brings the data back. You need both."],
    say: ["រក្សាទុកកំណែនេះមុនកែ។ ដាក់ឈ្មោះ «កុម្ម៉ង់បាន»។", "Save this version before you change it. Name it “orders work”."],
    vis: `<div class="vs"><div>v1<small>ម៉ឺនុយ · Menu</small></div><i>→</i><div class="ok">v2 ✓<small>កុម្ម៉ង់បាន · Orders work</small></div><i>→</i><div class="no">v3 ✕<small>ខូច · Broken</small></div><p>{{i:copy}}{{t:ត្រឡប់ទៅ v2|Go back to v2}}</p></div>`
  },
  {
    id: "publish", group: "online", en: "Publish", km: "ដាក់អនឡាញ",
    about: ["ឯកសារក្នុងម៉ាស៊ីនអ្នក ភ្ញៀវមើលមិនឃើញ។ ដាក់អនឡាញ គឺដាក់វាលើ hosting ហើយបានតំណមួយ។", "Customers cannot see a file on your computer. Publishing puts it on hosting and gives you a link."],
    say: ["រៀបចំគេហទំព័រជាឯកសារ index.html តែមួយ សម្រាប់ដាក់អនឡាញ។", "Prepare the website as one index.html file, ready to publish."],
    vis: `<div class="stp"><div><em>1</em>{{i:upload}}<b>{{t:ទាញយកឯកសារ index.html ពី Claude|Download index.html from Claude}}</b></div><div><em>2</em>{{i:share}}<b>{{t:អូសវាទៅ cloudflare.com/drop|Drag it to cloudflare.com/drop}}</b></div><div><em>3</em>{{i:person}}<b>{{t:ចុច Claim ក្នុង 60 នាទី ដើម្បីរក្សាទុក|Press Claim within 60 minutes to keep it}}</b></div><div><em>4</em>{{i:phone}}<b>{{t:បើកតំណលើទូរស័ព្ទ|Open the link on a phone}}</b></div></div>`
  },
  {
    id: "cost", group: "online", en: "Cost", km: "ថ្លៃចំណាយ",
    about: ["ដឹងតម្លៃមុនចាប់ផ្តើម។ សួរថា បន្ទាប់ពីឆ្នាំទី 1 តម្លៃប៉ុន្មាន។", "Know the price before you start. Ask what it costs after the first year."],
    say: ["ប្រាប់ថ្លៃចំណាយទាំងអស់ក្នុងមួយខែ និងមួយឆ្នាំ មុនធ្វើ។", "Tell me all the costs per month and per year before you build."],
    vis: `<table class="rt co"><tr><th></th><th>{{t:ទំព័រសាមញ្ញ|Simple page}}</th><th>{{t:ប្រព័ន្ធហាង|Shop system}}</th></tr><tr><td>{{t:Hosting|Hosting}}</td><td>$0</td><td>{{t:បង់រាល់ខែ|Paid monthly}}</td></tr><tr><td>{{t:Domain .com|.com domain}}</td><td>{{t:ប្រហែល $11–13 / ឆ្នាំទី 1|About $11–13, first year}}</td><td>{{t:ដូចគ្នា|The same}}</td></tr><tr><td>{{t:Database និង backup|Database and backup}}</td><td>{{t:មិនត្រូវការ|Not needed}}</td><td>{{t:ត្រូវការ|Needed}}</td></tr></table><p class="src">{{t:តម្លៃពិនិត្យថ្ងៃ 27 ធ្នូ 2026។ ពិនិត្យម្តងទៀតមុនទិញ។|Checked 27 December 2026. Check again before you buy.}}</p>`
  },
  {
    id: "seo-share-picture", group: "online", en: "SEO + Share picture", km: "ឱ្យគេរកឃើញ",
    about: ["Google អានចំណងជើង និងអក្សរក្នុងទំព័រ។ ពេលផ្ញើតំណ រូប និងចំណងជើងគួរបង្ហាញស្អាត។", "Google reads the title and the words on your page. When you share the link, a good picture and title should show."],
    say: ["ដាក់ចំណងជើង ការពិពណ៌នា និងរូបសម្រាប់ចែករំលែក។", "Add a title, a description and a picture for sharing."],
    vis: `<div class="find"><div class="gg">{{i:search}}<div><u>Kafe Sample · កាហ្វេនៅភ្នំពេញ</u><small>កាហ្វេឆុងថ្មីៗ។ កុម្ម៉ង់មុន មកដល់យកបានភ្លាម។</small></div></div><div class="tg"><img src="img/coffee.jpg" alt=""><b>Kafe Sample</b><small>កុម្ម៉ង់កាហ្វេមុន</small></div><div class="gg">{{i:pin}}<div><u>Google Maps</u><small>{{t:ដាក់តំណគេហទំព័រក្នុងទំព័រហាង|Add your website link to the shop’s page}}</small></div></div></div>`
  },
  {
    id: "speed", group: "online", en: "Speed / lag", km: "ល្បឿន និងការគាំង",
    about: ["ទំព័រយឺត ភ្ញៀវចេញ។ មូលហេតុញឹកញាប់គឺរូបថតធំពេក។ គោលដៅ៖ ឃើញមាតិកាធំក្នុង 2.5 វិនាទី។", "A slow page loses people. The usual cause is photos that are too big. Goal: the main content shows within 2.5 seconds."],
    say: ["បង្រួមរូបទាំងអស់ឱ្យតូចជាង 300 KB ដោយមិនបាត់ភាពច្បាស់។", "Make every photo smaller than 300 KB and keep it sharp."],
    vis: `<div class="spd"><div class="bad"><b>5 MB</b><div class="ld"><s style="width:100%"></s></div>{{t:រូបពីកាមេរ៉ាផ្ទាល់|Photo straight from the camera}}</div><div class="good"><b>0.2 MB</b><div class="ld"><s style="width:8%"></s></div>{{t:រូបបង្រួមសម្រាប់គេហទំព័រ|Photo made smaller for the web}}</div></div>`
  },
  {
    id: "order-pay", group: "online", en: "Order + Pay", km: "កុម្ម៉ង់ និងបង់ប្រាក់",
    about: ["កំណែទី 1 អាចបើក Telegram ហើយភ្ញៀវចុចផ្ញើ។ KHQR៖ មើលក្នុង App ធនាគារជានិច្ច មុនប្រគល់ទំនិញ។", "Version 1 can open Telegram and the customer presses send. KHQR: always check your bank app before you hand over the goods."],
    say: ["ពេលចុចកុម្ម៉ង់ បើក Telegram របស់ខ្ញុំ ជាមួយឈ្មោះ ទំនិញ និងតម្លៃសរុប។", "When they order, open my Telegram with the name, items and total."],
    vis: `<div class="stp"><div><em>1</em>{{i:phone}}<b>{{t:ភ្ញៀវជ្រើស|Customer chooses}}</b></div><div><em>2</em>{{i:chat}}<b>{{t:សារទៅ Telegram ហាង|Message to the shop’s Telegram}}</b></div><div><em>3</em>{{i:eye}}<b>{{t:មើលលុយក្នុង App ធនាគារ|Check the money in the bank app}}</b></div><div><em>4</em>{{i:home}}<b>{{t:ប្រគល់ទំនិញ|Hand over the order}}</b></div></div>`
  },
  {
    id: "measure", group: "online", en: "Measure", km: "វាស់លទ្ធផល",
    about: ["កុំទាយ។ រាប់ថាមានប៉ុន្មាននាក់បើក ប៉ុន្មាននាក់កុម្ម៉ង់ ហើយឈប់នៅត្រង់ណា។", "Do not guess. Count how many open it, how many order and where they stop."],
    say: ["បន្ថែមការរាប់អ្នកចូលមើល និងការចុចប៊ូតុងកុម្ម៉ង់។", "Add a count of visitors and of order button taps."],
    vis: `<div class="fun"><div style="width:100%"><b>100</b>{{t:បើកទំព័រ|Open the page}}</div><div style="width:72%"><b>40</b>{{t:មើលម៉ឺនុយ|Look at the menu}}</div><div style="width:48%"><b>10</b>{{t:កុម្ម៉ង់|Order}}</div></div><p class="src">{{t:លេខឧទាហរណ៍|Example numbers}}</p>`
  }
];
