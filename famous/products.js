// Demo products. Shop names and prices are examples for the lesson. Photos: see CREDIT.
window.CATS=[{id:'all',km:'ទំនិញទាំងអស់',en:'All items'},{id:'seat',km:'សាឡុង និងកៅអី',en:'Sofas and chairs'},{id:'light',km:'ចង្កៀង',en:'Lamps'},{id:'decor',km:'តុបតែងផ្ទះ',en:'Home decor'},{id:'kitchen',km:'ផ្ទះបាយ',en:'Kitchen'},{id:'wear',km:'សម្លៀកបំពាក់ និងកាបូប',en:'Fashion and bags'}];
window.PROMO='sofa';
const I=(id,cat,shop,price,km,en,dk,de,opts)=>({id,cat,shop,price,km,en,dk,de,opts,img:'img/'+id+'.jpg'});
const pc=[['1 គ្រឿង','1 piece'],['ឈុត 2','Set of 2']];
window.PRODUCTS=[
I('sofa','seat','Bopha Home',690,'សាឡុងក្រណាត់កំញី ពណ៌ខៀវចាស់','Dark blue velvet sofa','ជើងពណ៌មាស ខ្នងដេរប៊ូតុង','Gold legs and a buttoned back'),
I('vase','decor','Dara Decor',24,'ថូផ្កាសេរ៉ាមិច ពណ៌ខៀវបៃតង','Teal ceramic vase','ពណ៌ហូរពីលើចុះក្រោម កម្ពស់ 18 សម','Glaze that runs down the side, 18 cm high'),
I('bag','wear','Nary Style',46,'កាបូបយួរ ពណ៌ខៀវទឹកប៊ិក','Navy handbag','មានខ្សែវែងសម្រាប់ស្ពាយ','With a long shoulder strap'),
I('copper','kitchen','Phteah Bay',38,'ថូទឹក និងដបស្ពាន់','Copper jug and bottle','ឈុត 2 មុខ សម្រាប់ដាក់លើតុ','A set of 2 for the table'),
I('lamp','light','Dara Decor',49,'ចង្កៀងតុរាងផ្សិត ពណ៌ក្រែម','Cream dome table lamp','ទាញខ្សែដើម្បីបើក និងបិទ កម្ពស់ 53 សម','Pull the chain to switch it on, 53 cm high'),
I('boot','wear','Nary Style',52,'ស្បែកជើងកវែង ពណ៌ត្នោតខ្ចី','Tan ankle boots','ងាយស្រួលពាក់ មិនបាច់ចងខ្សែ','Pull on, no laces',[['38','38'],['39','39'],['40','40'],['41','41']]),
I('stool','seat','Sala',129,'កៅអី Sala បង្វិលបាន','Sala swivel stool','សម្រាប់តុបាយខ្ពស់ កម្ពស់កន្លែងអង្គុយ 66 សម','For a high kitchen counter, seat height 66 cm',pc),
I('pillow','decor','Bopha Home',18,'ខ្នើយឆ្នូត ពណ៌លឿង','Yellow striped cushion','ទំហំ 43 x 43 សម','43 x 43 cm',pc),
I('pans','kitchen','Phteah Bay',58,'ឈុតឆ្នាំង និងខ្ទះដែក','Cast iron pots and pans','ឈុត 5 មុខ','A set of 5 pieces'),
I('chair','seat','Bopha Home',145,'កៅអីសាឡុងតូច ពណ៌ក្រែម','Cream accent chair','គ្មានដៃ សមសម្រាប់បន្ទប់តូច','No arms, good for a small room'),
I('loafer','wear','Nary Style',34,'ស្បែកជើងប៉ាក់រូបផ្កា','Embroidered slip-on shoes','ប៉ាក់ផ្កាចម្រុះពណ៌','Colourful sewn flowers',[['36','36'],['37','37'],['38','38'],['39','39']]),
I('pot','decor','Dara Decor',19,'ផើងផ្កា ពណ៌ខៀវស','Blue and white plant pot','កម្ពស់ 27 សម','27 cm high'),
I('table','decor','Bopha Home',89,'តុតូចជើងដែក','Side table with metal legs','ផ្ទៃតុពណ៌ឈើ ជើងដែកខ្មៅ','Wood-look top, black metal legs'),
I('glass','kitchen','Phteah Bay',16,'កែវទឹកថ្លា','Clear water glasses','ឈុត 6 កែវ','A set of 6'),
I('chester','seat','Bopha Home',720,'សាឡុងបុរាណ ពណ៌ត្នោត','Classic brown sofa','ដៃរាងមូល ទទឹង 236 សម','Rounded arms, 236 cm wide'),
I('beanie','wear','Nary Style',12,'មួករោមចៀម ពណ៌ក្រហម','Red wool beanie','ទំហំតែមួយ','One size'),
I('floorlamp','light','Dara Decor',75,'ចង្កៀងឈរ','Standing floor lamp','ដៃចង្កៀងបត់បាន កម្ពស់ 147 សម','The arm swings, 147 cm high'),
I('mirror','decor','Dara Decor',42,'កញ្ចក់មូលព្យួរជញ្ជាំង','Round wall mirror','អង្កត់ផ្ចិត 61 សម','61 cm across'),
I('barstool','seat','Bopha Home',98,'កៅអីខ្ពស់ ពណ៌ប្រផេះ','Grey high stool','ជើងឈើពណ៌ត្នោតចាស់','Dark brown wood legs',pc),
I('rug','decor','Bopha Home',110,'កម្រាលព្រំ ពណ៌ធម្មជាតិ','Natural woven rug','ទំហំ 175 x 114 សម','175 x 114 cm')];
window.CREDIT='Photos: <a href="https://amazon-berkeley-objects.s3.amazonaws.com/index.html">Amazon Berkeley Objects</a>, credit Amazon.com, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Resized for this demo. Shop names and prices are examples. Not connected with Taobao or Apple.';
