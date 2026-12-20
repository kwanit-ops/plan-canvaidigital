/**
 * Canva Digital AI — Course Metadata & Slide Definitions (Slides 1-42)
 */
(() => {
  'use strict';

  const COURSE_META = {
    title: 'Canva Digital AI',
    instructor: 'លោក ថង វ៉ាន់ធៀវ',
    institution: 'វិទ្យាស្ថានពហុបច្ចេកទេសភូមិភាគតេជោសែនសៀមរាប',
    moduleName: 'មេរៀនទី ១–៨៖ ការចាប់ផ្ដើម គណនី Editor ការ Share/Download Template Poster/Presentation Animation Dream Lab និង Canva AI (Cora)',
    taskLabel: 'Task 1–8 • ស្លាយ ១–៤២'
  };

  const SLIDES = [
    {
      type: 'cover',
      number: 1,
      title: COURSE_META.title,
      subtitle:
        'សិក្សាពីមូលដ្ឋានគ្រឹះ Canva ការរចនាឯកសារ Poster និង Presentation រហូតដល់ការបង្កើតរូបភាព វីដេអូ និងស្លាយដោយ AI (Dream Lab & Cora AI) ជាជំហានងាយយល់ ១០០%។'
    },
    {
      type: 'toc',
      number: 2,
      topic: 'ផែនការសិក្សា • ៨ មេរៀន',
      title: 'មាតិកាមេរៀនទាំង ៨ ផ្នែក',
      subtitle: 'Canva Digital AI — ចុចលើមេរៀនណាមួយដើម្បីលោតទៅកាន់ស្លាយនោះភ្លាមៗ (សរុប ៤២ ស្លាយ)',
      modules: [
        { step: 'ស្លាយ ៣–៧', images: '1.png – 5.png', label: 'ចូលគេហទំព័រ & ភ្ជាប់ Google', slideIndex: 2 },
        { step: 'ស្លាយ ៨–១២', images: '6.png – 9.png, 7.1.png', label: 'AI Privacy, Home & Profile', slideIndex: 7 },
        { step: 'ស្លាយ ១៣–១៧', images: '10.png – 14.png', label: 'ប្ដូររូប Profile & Custom Size A4', slideIndex: 12 },
        { step: 'ស្លាយ ១៨–២២', images: '15.png – 19.png', label: 'Editor, អក្សរខ្មែរ, Elements, Doc & Uploads', slideIndex: 17 },
        { step: 'ស្លាយ ២៣–២៧', images: '20.png – 24.png', label: 'បញ្ចូលរូបភាព, Share & Download', slideIndex: 22 },
        { step: 'ស្លាយ ២៨–៣២', images: '25.png – 29.png', label: 'Template Poster, កែអក្សរ & Presentation', slideIndex: 27 },
        { step: 'ស្លាយ ៣៣–៣៧', images: '30.png – 34.png', label: 'Presentation, Animation & Canva AI (Cora)', slideIndex: 32 },
        { step: 'ស្លាយ ៣៨–៤២', images: '35.png – 39.png', label: 'Dream Lab AI & បង្កើតស្លាយដោយ Cora AI', slideIndex: 37 }
      ]
    },
    {
      type: 'lesson',
      number: 3,
      topic: 'ជំហានទី ១ • ចូលគេហទំព័រ',
      title: 'ការចូលទៅកាន់គេហទំព័រ Canva',
      subtitle: 'Canva Homepage — ទំព័រដើមសម្រាប់ចាប់ផ្ដើមចុះឈ្មោះ ឬចូលគណនី',
      image: 'image/1.png',
      imageAlt: 'ទំព័រដើមគេហទំព័រ Canva បង្ហាញប៊ូតុង Sign up, Log in និង Start designing',
      intro:
        'បើកកម្មវិធី Browser (ដូចជា Google Chrome) ហើយចូលទៅកាន់គេហទំព័រផ្លូវការរបស់ Canva ដើម្បីចាប់ផ្ដើមបង្កើតស្នាដៃរចនា។',
      steps: [
        'នៅជ្រុងខាងស្ដាំផ្នែកខាងលើនៃទំព័រដើម លោកអ្នកនឹងឃើញប៊ូតុង <span class="ui-badge ui-badge--violet">Sign up</span> (សម្រាប់បង្កើតគណនីថ្មី) និង <span class="ui-badge">Log in</span> (សម្រាប់អ្នកមានគណនីរួចហើយ)។',
        'នៅផ្នែកកណ្ដាលក្រោមចំណងជើង <strong>"What will you Canva today?"</strong> អាចចុចប៊ូតុង <span class="ui-badge">Start designing</span> ដើម្បីចូលទៅកាន់ផ្ទាំងចុះឈ្មោះឬចូលប្រើប្រាស់ភ្លាមៗ។',
        'របារម៉ឺនុយខាងលើមានជម្រើសព័ត៌មានបន្ថែមដូចជា <span class="ui-badge">Design</span> <span class="ui-badge">Product</span> <span class="ui-badge">Plans</span> <span class="ui-badge">Business</span> <span class="ui-badge">Education</span> និង <span class="ui-badge">Help</span>។'
      ],
      tip: 'ការប្រើប្រាស់ Canva ទូទៅគឺឥតគិតថ្លៃ ហើយលោកអ្នកអាចចុច <strong>Sign up</strong> ឬ <strong>Start designing</strong> ដើម្បីចាប់ផ្ដើមបានភ្លាម។'
    },
    {
      type: 'lesson',
      number: 4,
      topic: 'ជំហានទី ២ • ជម្រើសចូលគណនី',
      title: 'ការជ្រើសរើសវិធីសាស្ត្រចូលប្រើប្រាស់',
      subtitle: 'Log in or sign up in seconds — ជ្រើសរើសវិធីភ្ជាប់គណនីរហ័ស',
      image: 'image/2.png',
      imageAlt: 'ផ្ទាំង Log in or sign up in seconds បង្ហាញជម្រើស Continue with Google, Facebook និង Email',
      intro:
        'បន្ទាប់ពីចុច Sign up, Log in ឬ Start designing ផ្ទាំងជម្រើស <strong>"Log in or sign up in seconds"</strong> នឹងលេចឡើងលើអេក្រង់។',
      steps: [
        'ចុចប៊ូតុង <span class="ui-badge">Continue with Google</span> ដើម្បីភ្ជាប់ជាមួយគណនី Gmail ដែលងាយស្រួល និងរហ័សបំផុត។',
        'ឬអាចជ្រើសរើស <span class="ui-badge">Continue with Facebook</span>, <span class="ui-badge">Continue with email</span> ឬចុច <span class="ui-badge">Continue another way</span> តាមតម្រូវការ។',
        'នៅផ្នែកខាងក្រោមបង្ហាញការយល់ព្រមលើ <span class="ui-badge">Terms of Use</span> និង <span class="ui-badge">Privacy Policy</span> ព្រមទាំងជម្រើស <span class="ui-badge">Signing up for a business</span> សម្រាប់ក្រុមហ៊ុន។'
      ],
      tip: 'សូមណែនាំសិស្សានុសិស្សឱ្យប្រើ <strong>Continue with Google</strong> ព្រោះមិនចាំបាច់ចងចាំលេខសម្ងាត់ថ្មី និងងាយស្រួលបញ្ជាក់សុវត្ថិភាព។'
    },
    {
      type: 'lesson',
      number: 5,
      topic: 'ជំហានទី ៣ • គណនី Google',
      title: 'ការជ្រើសរើសគណនី Google',
      subtitle: 'Choose an account to continue to Canva — ជ្រើស Gmail របស់អ្នក',
      image: 'image/3.png',
      imageAlt: 'ផ្ទាំង Pop-up Sign in with Google ដើម្បីជ្រើសរើសគណនី Google ឬ Use another account',
      intro:
        'នៅពេលចុច Continue with Google ផ្ទាំង Pop-up ថ្មីរបស់ Google (<strong>Sign in with Google</strong>) នឹងបើកឡើងដើម្បីឱ្យអ្នកជ្រើសរើសគណនី។',
      steps: [
        'នៅក្រោមចំណងជើង <strong>"Choose an account to continue to Canva"</strong> សូមចុចលើគណនី Gmail ដែលបានចូលរួចស្រាប់ក្នុង Browser (ឧ. គណនីដែលបង្ហាញឈ្មោះ និងអាសយដ្ឋាន Gmail)។',
        'ប្រសិនបើចង់ប្រើគណនី Gmail ផ្សេងទៀត សូមចុចលើជម្រើស <span class="ui-badge">Use another account</span> រួចវាយបញ្ចូលអ៊ីមែល និងពាក្យសម្ងាត់។',
        'ករណីមើលមិនឃើញផ្ទាំង Pop-up នៅលើផ្ទាំង Canva ខាងក្រោយមានតំណភ្ជាប់ <span class="ui-badge">Bring to the front</span> សម្រាប់ហៅផ្ទាំងនោះមកខាងមុខ។'
      ],
      tip: 'មុនពេលចុចជ្រើសគណនី សូមពិនិត្យអាសយដ្ឋានអ៊ីមែលឱ្យបានច្បាស់លាស់ ជាពិសេសពេលប្រើកុំព្យូទ័ររួមនៅក្នុងបន្ទប់រៀន។'
    },
    {
      type: 'lesson',
      number: 6,
      topic: 'ជំហានទី ៤ • អនុញ្ញាតសិទ្ធិ',
      title: 'ការអនុញ្ញាតសិទ្ធិភ្ជាប់គណនី Google ទៅ Canva',
      subtitle: 'Sign in to Canva — ផ្ទៀងផ្ទាត់ព័ត៌មាន និងបញ្ជាក់ការភ្ជាប់',
      image: 'image/4.png',
      imageAlt: 'ផ្ទាំង Sign in to Canva បង្ហាញសិទ្ធិ Name and profile picture, Email address និងប៊ូតុង Cancel / Continue',
      intro:
        'Google នឹងបង្ហាញផ្ទាំង <strong>"Sign in to Canva"</strong> ដើម្បីសួរបញ្ជាក់មុនពេលអនុញ្ញាតឱ្យ Canva ទទួលយកព័ត៌មានមូលដ្ឋានពីគណនីរបស់អ្នក។',
      steps: [
        'ពិនិត្យមើលព័ត៌មានដែល Google នឹងចែករំលែកទៅ Canva រួមមាន <strong>ឈ្មោះ និងរូបភាពប្រវត្តិរូប</strong> (<span class="ui-badge">Name and profile picture</span>) និង <strong>អាសយដ្ឋានអ៊ីមែល</strong> (<span class="ui-badge">Email address</span>)។',
        'លោកអ្នកអាចពិនិត្យ <span class="ui-badge">Privacy Policy</span> និង <span class="ui-badge">Terms of Service</span> ប្រសិនបើត្រូវការព័ត៌មានលម្អិតអំពីការការពារទិន្នន័យ។',
        'ចុចប៊ូតុង <span class="ui-badge ui-badge--violet">Continue</span> នៅខាងស្ដាំខាងក្រោមដើម្បីបញ្ជាក់ និងបន្តចូលប្រើ Canva (ឬចុច <span class="ui-badge">Cancel</span> ដើម្បីបោះបង់)។'
      ],
      tip: 'ការចុច <strong>Continue</strong> អនុញ្ញាតត្រឹមតែព័ត៌មានមូលដ្ឋាន (ឈ្មោះ រូបភាព និងអ៊ីមែល) ប៉ុណ្ណោះ មិនប៉ះពាល់ដល់ពាក្យសម្ងាត់ Google របស់អ្នកឡើយ។'
    },
    {
      type: 'lesson',
      number: 7,
      topic: 'ជំហានទី ៥ • គោលបំណងប្រើប្រាស់',
      title: 'ការជ្រើសរើសគោលបំណងប្រើប្រាស់ Canva',
      subtitle: 'What will you be using Canva for? — រៀបចំបទពិសោធន៍ឱ្យសមស្រប',
      image: 'image/5.png',
      imageAlt: 'ផ្ទាំង Let’s create a Canva designed for you បង្ហាញជម្រើស Personal projects, Work and business, Education និង Nonprofit',
      intro:
        'ក្រោយភ្ជាប់គណនីជោគជ័យ Canva នឹងសួរ <strong>"What will you be using Canva for?"</strong> ដើម្បីរៀបចំគំរូ Template និងឧបករណ៍ឱ្យត្រូវនឹងតម្រូវការរបស់អ្នក។',
      steps: [
        '<span class="ui-badge">Personal projects</span>៖ សម្រាប់គម្រោងផ្ទាល់ខ្លួន និងការរចនាទូទៅ (<em>Tools and templates to create what you love</em>)។',
        '<span class="ui-badge">Work and business</span>៖ សម្រាប់ការងារក្រុមហ៊ុន អាជីវកម្ម និងការិយាល័យ (<em>Where productivity meets creativity</em>)។',
        '<span class="ui-badge ui-badge--violet">Education</span>៖ សម្រាប់សិស្ស និស្សិត និងគ្រូបង្រៀន ដែលអាចទទួលបានមុខងារពិសេសឥតគិតថ្លៃ (<em>Students and teachers can get premium features for free</em>)។',
        '<span class="ui-badge">Nonprofit</span>៖ សម្រាប់អង្គការមិនស្វែងរកប្រាក់ចំណេញ (<em>800k+ nonprofits get premium features for free</em>)។'
      ],
      tip: 'សម្រាប់សិស្សានុសិស្ស ឬលោកគ្រូ អ្នកគ្រូ អាចជ្រើសរើស <strong>Education</strong> ឬ <strong>Personal projects</strong> ដើម្បីចាប់ផ្ដើមប្រើប្រាស់ភ្លាមៗ។'
    },
    {
      type: 'lesson',
      number: 8,
      topic: 'ជំហានទី ៦ • ឯកជនភាព AI',
      title: 'ការកំណត់ឯកជនភាព AI',
      subtitle: 'Before you start, let’s talk AI. — គ្រប់គ្រងការប្រើប្រាស់ទិន្នន័យជាមួយ AI',
      image: 'image/6.png',
      imageAlt: 'ផ្ទាំង Before you start, let’s talk AI បង្ហាញប៊ូតុង Back, កុងតាក់ Improve our AI tools for everyone with your content និងប៊ូតុង Got it, next',
      intro:
        'មុនពេលចូលទៅកាន់ផ្ទាំងការងារ Canva នឹងបង្ហាញផ្ទាំង <strong>"Before you start, let’s talk AI."</strong> ដើម្បីជូនដំណឹងអំពីការបញ្ចូលបច្ចេកវិទ្យា AI និងសិទ្ធិគ្រប់គ្រងទិន្នន័យរបស់អ្នក។',
      steps: [
        'ប្រសិនបើចង់កែប្រែគោលបំណងប្រើប្រាស់ឡើងវិញ សូមចុច <span class="ui-badge">&lt; Back</span> នៅជ្រុងខាងឆ្វេងផ្នែកខាងលើនៃផ្ទាំងនេះ។',
        'ពិនិត្យកុងតាក់បិទ/បើក <span class="ui-badge">Improve our AI tools for everyone with your content</span> ដែលអនុញ្ញាតឱ្យ Canva រៀនសូត្រពីខ្លឹមសារដើម្បីអភិវឌ្ឍ AI ឬលោកអ្នកអាចបិទវានៅពេលនេះ ឬពេលក្រោយក្នុង <span class="ui-badge">Settings</span>។',
        'បន្ទាប់ពីកំណត់រួចរាល់ សូមចុចប៊ូតុងពណ៌ស្វាយ <span class="ui-badge ui-badge--violet">Got it, next</span> នៅខាងក្រោមដើម្បីបន្តចូលទៅក្នុងកម្មវិធី Canva។'
      ],
      tip: 'លោកអ្នកអាចផ្លាស់ប្ដូរការកំណត់ឯកជនភាព AI នេះបានគ្រប់ពេលវេលានៅក្នុងម៉ឺនុយ <strong>Settings</strong> នៃគណនីរបស់អ្នក។'
    },
    {
      type: 'lesson',
      number: 9,
      topic: 'ជំហានទី ៧ • ផ្ទាំង Templates',
      title: 'ការស្វែងយល់ពីផ្ទាំង Templates',
      subtitle: 'What will you Canva today? — ស្វែងរកគំរូរចនារាប់លានតាមប្រភេទ',
      image: 'image/7.png',
      imageAlt: 'ផ្ទាំង Templates របស់ Canva បង្ហាញរបារខាងឆ្វេង Search millions of templates, Explore templates និង Discover Canva',
      intro:
        'ពេលចូលដល់ទំព័រការងារដំបូង ផ្ទាំង <span class="ui-badge ui-badge--violet">Templates</span> នឹងបង្ហាញមុខងារស្វែងរក និងគំរូរចនាស្រាប់ៗជាច្រើនប្រភេទ។',
      steps: [
        'របារខាងឆ្វេងផ្ទុកម៉ឺនុយសំខាន់ៗដូចជា <span class="ui-badge ui-badge--violet">Create</span> <span class="ui-badge">Cora</span> <span class="ui-badge">Home</span> <span class="ui-badge">Projects</span> <span class="ui-badge">Templates</span> <span class="ui-badge">Brand</span> <span class="ui-badge">Dream Lab</span> និង <span class="ui-badge">More</span> ព្រមទាំងប៊ូតុង <span class="ui-badge">Try it free for 30 days</span> នៅខាងស្ដាំលើ។',
        'នៅក្រោមចំណងជើង <strong>"What will you Canva today?"</strong> អាចវាយពាក្យស្វែងរកក្នុងប្រអប់ <span class="ui-badge">Search millions of templates</span> ឬច្រោះតាមប្រភេទ <span class="ui-badge">Business</span> <span class="ui-badge">Social media</span> និង <span class="ui-badge">Video</span>។',
        'ផ្នែក <span class="ui-badge">Explore templates</span> បង្ហាញប្រភេទពេញនិយមដូចជា <span class="ui-badge">Presentation</span> <span class="ui-badge">Document</span> <span class="ui-badge">Flyer</span> <span class="ui-badge">Poster</span> <span class="ui-badge">Facebook Post</span> <span class="ui-badge">Resume</span> <span class="ui-badge">Logo</span> ជាដើម ហើយផ្នែក <span class="ui-badge">Discover Canva</span> ខាងក្រោមបង្ហាញគំរូរចនាជាក់ស្ដែង។'
      ],
      tip: 'ការជ្រើសរើស Template ដែលមានស្រាប់ជួយសន្សំសំចៃពេលវេលា និងធ្វើឱ្យស្នាដៃរចនារបស់អ្នកមើលទៅស្អាតមានវិជ្ជាជីវៈភ្លាមៗ។'
    },
    {
      type: 'lesson',
      number: 10,
      topic: 'ជំហានទី ៨ • ផ្ទាំង Home',
      title: 'ការប្រើប្រាស់ផ្ទាំង Home និងផ្លូវកាត់រហ័ស',
      subtitle: 'Home & Quick Shortcuts — ចូលប្រើឧបករណ៍រចនា និងគំរូណែនាំរហ័ស',
      image: 'image/7.1.png',
      imageAlt: 'ផ្ទាំង Home របស់ Canva បង្ហាញរបារ Search anything ផ្លូវកាត់រហ័ស Templates for you និង Browse template categories',
      intro:
        'នៅពេលចុចប្ដូរមកផ្ទាំង <span class="ui-badge ui-badge--violet">Home</span> (ពីរបារខាងឆ្វេង ឬប៊ូតុងកណ្ដាលខាងលើ) លោកអ្នកអាចស្វែងរកអ្វីៗគ្រប់យ៉ាង និងបើកឧបករណ៍រចនាបានរហ័ស។',
      steps: [
        'ប្រើប្រអប់ <span class="ui-badge">Search anything</span> ដើម្បីស្វែងរកទាំងគម្រោងផ្ទាល់ខ្លួន គំរូ Template និងធនធានផ្សេងៗក្នុងគណនីតែមួយ។',
        'ជួររូបតំណាងផ្លូវកាត់ខាងក្រោមជួយបង្កើតការងារភ្លាមៗ រួមមាន <span class="ui-badge">Presentation</span> <span class="ui-badge">Document</span> <span class="ui-badge">Doc</span> <span class="ui-badge">Photo editor</span> <span class="ui-badge">Magic Layers</span> <span class="ui-badge">Custom size</span> និង <span class="ui-badge">Upload</span> ជាដើម។',
        'ផ្នែក <span class="ui-badge">Templates for you</span> (អាចចុច <span class="ui-badge">See all</span> ដើម្បីមើលទាំងអស់) បង្ហាញគំរូណែនាំសម្រាប់អ្នក ហើយខាងក្រោមទៀតមាន <span class="ui-badge">Browse template categories</span>។'
      ],
      tip: 'ប្រើផ្លូវកាត់ <strong>Custom size</strong> ពេលត្រូវការកំណត់ទំហំក្រដាសជាក់លាក់ (ដូចជា A4 ឬ Banner) ឬប្រើ <strong>Upload</strong> ដើម្បីបញ្ចូលរូបភាពពីកុំព្យូទ័រ។'
    },
    {
      type: 'lesson',
      number: 11,
      topic: 'ជំហានទី ៩ • ម៉ឺនុយគណនី',
      title: 'ការបើកម៉ឺនុយគណនី និងការកំណត់',
      subtitle: 'Account Menu — គ្រប់គ្រងគណនី ក្រុមការងារ និងការកំណត់កម្មវិធី',
      image: 'image/8.png',
      imageAlt: 'ម៉ឺនុយគណនីដែលបើកពីអក្សរ K នៅជ្រុងក្រោមឆ្វេង បង្ហាញ Accounts, Create team, Your account, Settings និង Log out',
      intro:
        'ដើម្បីចូលទៅកាន់ការកំណត់គណនី ឬប្ដូរទម្រង់ផ្សេងៗ សូមចុចលើរូបតំណាងគណនីអក្សរ <span class="ui-badge ui-badge--violet">K</span> នៅជ្រុងខាងក្រោមផ្នែកខាងឆ្វេង។',
      steps: [
        'ផ្នែកខាងលើនៃម៉ឺនុយបង្ហាញ <span class="ui-badge">Accounts</span> (ឈ្មោះ និងអ៊ីមែលរបស់អ្នក) និងប៊ូតុង <span class="ui-badge">Create team</span> សម្រាប់បង្កើតក្រុមការងារសហការគ្នា។',
        'ជួរម៉ឺនុយកណ្ដាលរួមមាន <span class="ui-badge ui-badge--violet">Your account</span> <span class="ui-badge">Settings</span> <span class="ui-badge">Theme</span> (ប្ដូរផ្ទៃភ្លឺ/ងងឹត) <span class="ui-badge">Help and feedback</span> <span class="ui-badge">Advanced tools</span> និង <span class="ui-badge">Plans and pricing</span>។',
        'នៅផ្នែកខាងក្រោមមានជម្រើស <span class="ui-badge">Open in desktop app</span> (បើកក្នុងកម្មវិធីកុំព្យូទ័រ) និង <span class="ui-badge">Log out</span> សម្រាប់ចាកចេញពីគណនី។'
      ],
      tip: 'ចុចលើ <strong>Your account</strong> ឬ <strong>Settings</strong> ដើម្បីចូលទៅកែសម្រួលឈ្មោះ រូបភាព Profile ភាសា និងសុវត្ថិភាពគណនី។'
    },
    {
      type: 'lesson',
      number: 12,
      topic: 'ជំហានទី ១០ • កែសម្រួល Profile',
      title: 'ការកែសម្រួលព័ត៌មាន Profile',
      subtitle: 'Your profile — ពិនិត្យព័ត៌មានគណនី និងបន្ថែមរូបភាពប្រវត្តិរូប',
      image: 'image/9.png',
      imageAlt: 'ទំព័រ Your profile បង្ហាញម៉ឺនុយខាងឆ្វេង Upload your profile photo, Name, Email address, Language និង Connected social accounts',
      intro:
        'ក្រោយចូលដល់ទំព័រ <span class="ui-badge ui-badge--violet">Your profile</span> លោកអ្នកអាចគ្រប់គ្រងព័ត៌មានផ្ទាល់ខ្លួន និងរូបភាពតំណាងគណនីបានយ៉ាងងាយស្រួល។',
      steps: [
        'របារម៉ឺនុយខាងឆ្វេងអនុញ្ញាតឱ្យប្ដូរទៅផ្នែកផ្សេងៗដូចជា <span class="ui-badge">Account and security</span> <span class="ui-badge">Privacy controls</span> និង <span class="ui-badge">AI personalization</span> ជាដើម។',
        'នៅក្រោម <span class="ui-badge">Upload your profile photo</span> សូមចុចប៊ូតុង <span class="ui-badge ui-badge--violet">Upload photo</span> ដើម្បីជ្រើសរើសរូបភាពពីកុំព្យូទ័រ ហើយអាចចុច <span class="ui-badge">Edit</span> ត្រង់ <span class="ui-badge">Name</span> ឬ <span class="ui-badge">Email address</span> ដើម្បីកែប្រែ។',
        'លោកអ្នកអាចកែប្រែ <span class="ui-badge">What will you be using Canva for?</span> (បច្ចុប្បន្ន <span class="ui-badge">Personal</span>) ប្ដូរភាសាក្នុង <span class="ui-badge">Language</span> (<span class="ui-badge">English (US)</span>) និងពិនិត្យ <span class="ui-badge">Connected social accounts</span> នៅខាងក្រោម។'
      ],
      tip: 'ការដាក់រូបភាព Profile ផ្ទាល់ខ្លួនតាមរយៈ <strong>Upload photo</strong> ជួយឱ្យសមាជិកក្រុមងាយស្រួលសម្គាល់អ្នកនៅពេល Share ឯកសារធ្វើការរួមគ្នា។'
    },
    {
      type: 'lesson',
      number: 13,
      topic: 'ជំហានទី ១១ • ជ្រើសរើសរូបភាព',
      title: 'ការជ្រើសរើសឯកសាររូបភាពពីកុំព្យូទ័រ',
      subtitle: 'File Explorer — ស្វែងរក និងបញ្ចូលរូបភាពធ្វើជា Profile Photo',
      image: 'image/10.png',
      imageAlt: 'ផ្ទាំង Windows File Explorer នៅក្នុងថត Pictures > image កំពុងជ្រើសរើសឯកសារ kwan.png និងប៊ូតុង Open / Cancel',
      intro:
        'ក្រោយចុចប៊ូតុង Upload photo ផ្ទាំង Windows File Explorer នឹងបើកឡើងដើម្បីឱ្យលោកអ្នកជ្រើសរើសឯកសាររូបភាពពីក្នុងកុំព្យូទ័រ។',
      steps: [
        'បើកចូលទៅកាន់ទីតាំងថតឯកសារដែលផ្ទុករូបភាពរបស់អ្នក តាមរបារផ្លូវ <span class="ui-badge">Pictures &gt; image</span> (ឬជ្រើសរើសពីរបារខាងឆ្វេង)។',
        'ចុចជ្រើសរើសរូបភាពដែលចង់ប្រើ (ឧទាហរណ៍ <span class="ui-badge ui-badge--violet">kwan.png</span>) ហើយឈ្មោះឯកសារនឹងបង្ហាញក្នុងប្រអប់ <span class="ui-badge">File name:</span> ជាមួយប្រភេទ <span class="ui-badge">Custom Files</span>។',
        'ចុចប៊ូតុង <span class="ui-badge ui-badge--violet">Open</span> នៅជ្រុងខាងស្ដាំផ្នែកខាងក្រោមដើម្បីផ្ទុករូបភាពចូល Canva (ឬចុច <span class="ui-badge">Cancel</span> ដើម្បីបោះបង់)។'
      ],
      tip: 'គួរជ្រើសរើសរូបភាពដែលមានគុណភាពច្បាស់ ទម្រង់ <span class="ui-badge">PNG</span> ឬ <span class="ui-badge">JPG</span> និងមើលឃើញផ្ទៃមុខច្បាស់ល្អសម្រាប់រូបភាព Profile។'
    },
    {
      type: 'lesson',
      number: 14,
      topic: 'ជំហានទី ១២ • លទ្ធផល Profile ថ្មី',
      title: 'ការបង្ហាញលទ្ធផលរូបភាព Profile ថ្មី',
      subtitle: 'Your profile — រូបភាពតំណាងគណនីត្រូវបានផ្ទុកឡើងដោយជោគជ័យ',
      image: 'image/11.png',
      imageAlt: 'ទំព័រ Your profile បង្ហាញរូបភាព Profile ថ្មីត្រង់ Upload your profile photo, Name, Email address, Personal, English (US) និងប៊ូតុង + Create',
      intro:
        'បន្ទាប់ពីចុច Open រួច រូបភាពតំណាងថ្មីរបស់អ្នកនឹងបង្ហាញឡើងភ្លាមៗនៅត្រង់ផ្នែក <span class="ui-badge ui-badge--violet">Upload your profile photo</span> ក្នុងទំព័រ <span class="ui-badge">Your profile</span>។',
      steps: [
        'ពិនិត្យមើលរូបភាពថ្មីដែលបង្ហាញជារាងរង្វង់ ហើយបើចង់ផ្លាស់ប្ដូររូបភាពផ្សេងទៀត អាចចុចប៊ូតុង <span class="ui-badge">Upload photo</span> ម្ដងទៀតបាន។',
        'ត្រួតពិនិត្យព័ត៌មានគណនីផ្សេងទៀតរួមមាន <span class="ui-badge">Name</span> និង <span class="ui-badge">Email address</span> (មានប៊ូតុង <span class="ui-badge">Edit</span>), <span class="ui-badge">What will you be using Canva for?</span> (<span class="ui-badge">Personal</span>), <span class="ui-badge">Language</span> (<span class="ui-badge">English (US)</span>) និង <span class="ui-badge">Connected social accounts</span>។',
        'នៅពេលរៀបចំ Profile រួចរាល់ សូមចុចប៊ូតុងពណ៌ស្វាយ <span class="ui-badge ui-badge--violet">+ Create</span> នៅរបារខាងឆ្វេងផ្នែកខាងលើដើម្បីចាប់ផ្ដើមបង្កើតការរចនាថ្មី។'
      ],
      tip: 'ការត្រួតពិនិត្យភាសា (<span class="ui-badge">Language</span>) និងព័ត៌មានគណនីឱ្យបានត្រឹមត្រូវ ជួយឱ្យការប្រើប្រាស់មុខងារផ្សេងៗក្នុង Canva កាន់តែងាយស្រួល។'
    },
    {
      type: 'lesson',
      number: 15,
      topic: 'ជំហានទី ១៣ • បើកផ្ទាំងបង្កើតរចនា',
      title: 'ការបើកផ្ទាំង Create a design',
      subtitle: 'Create a design — ជ្រើសរើសប្រភេទឯកសារ ឬទំហំដែលចង់រចនា',
      image: 'image/12.png',
      imageAlt: 'ផ្ទាំង Create a design បង្ហាញប្រអប់ស្វែងរក What would you like to create? ម៉ឺនុយប្រភេទខាងឆ្វេង និងជម្រើស Popular on Canva',
      intro:
        'នៅពេលចុចប៊ូតុង <strong>+ Create</strong> ផ្ទាំង <span class="ui-badge ui-badge--violet">Create a design</span> នឹងលេចឡើងដើម្បីឱ្យអ្នកជ្រើសរើសទម្រង់ការងារជាច្រើនប្រភេទ។',
      steps: [
        'អាចវាយពាក្យស្វែងរកទម្រង់ដែលត្រូវការក្នុងប្រអប់ <span class="ui-badge">What would you like to create?</span> នៅផ្នែកខាងលើ។',
        'របារម៉ឺនុយខាងឆ្វេងបែងចែកប្រភេទដូចជា <span class="ui-badge ui-badge--violet">For you</span> <span class="ui-badge">Presentations</span> <span class="ui-badge">Social media</span> <span class="ui-badge">Photo editor</span> <span class="ui-badge">Videos</span> <span class="ui-badge">Print</span> <span class="ui-badge">Docs</span> ព្រមទាំង <span class="ui-badge ui-badge--violet">Custom size</span> និង <span class="ui-badge">Upload</span> នៅខាងក្រោម។',
        'ផ្នែក <span class="ui-badge">Popular on Canva</span> បង្ហាញទំហំពេញនិយមស្រាប់ដូចជា <span class="ui-badge">Presentation (16:9)</span> <span class="ui-badge">Instagram Post (4:5)</span> <span class="ui-badge">Document (A4, Portrait)</span> <span class="ui-badge">Flyer (A4, Portrait)</span> ជាដើម។'
      ],
      tip: 'ប្រសិនបើអ្នកចង់កំណត់ទំហំក្រដាសដោយខ្លួនឯងតាមខ្នាតជាក់លាក់ (ដូចជា cm, mm ឬ px) សូមចុចលើ <span class="ui-badge">Custom size</span> នៅផ្នែកខាងក្រោមនៃរបារខាងឆ្វេង។'
    },
    {
      type: 'lesson',
      number: 16,
      topic: 'ជំហានទី ១៤ • កំណត់ Custom size',
      title: 'ការកំណត់ទំហំផ្ទាល់ខ្លួន Custom size',
      subtitle: 'Custom size — ស្វែងយល់ពីប្រអប់បញ្ចូលទំហំ ខ្នាត និង Popular layouts',
      image: 'image/13.png',
      imageAlt: 'ផ្ទាំង Custom size បង្ហាញប្រអប់ Width, Height, Units (px), ប៊ូតុង Create new design និង Popular layouts',
      intro:
        'នៅពេលចុចជ្រើស <span class="ui-badge ui-badge--violet">Custom size</span> ផ្ទាំងសម្រាប់កំណត់ទទឹង កម្ពស់ និងខ្នាតរង្វាស់នឹងបង្ហាញឡើង។',
      steps: [
        'នៅផ្នែកខាងលើមានប្រអប់បញ្ចូលទទឹង <span class="ui-badge">Width</span> ប្រអប់កម្ពស់ <span class="ui-badge">Height</span> និងបញ្ជីជ្រើសរើសខ្នាត <span class="ui-badge">Units</span> ដែលលំនាំដើមគឺ <span class="ui-badge">px</span> (ភីកសែល)។',
        'នៅពេលមិនទាន់បញ្ចូលតម្លៃលេខ ប៊ូតុង <span class="ui-badge">Create new design</span> នៅខាងស្ដាំនឹងមានពណ៌ប្រផេះ (មិនទាន់អាចចុចបានទេ)។',
        'ខាងក្រោមផ្នែក <span class="ui-badge">Popular layouts</span> មានជម្រើសទំហំស្តង់ដារស្រាប់សម្រាប់ចុចប្រើរហ័ស រួមមាន <span class="ui-badge">Document (US Letter, Portrait)</span> <span class="ui-badge">Document (A4, Landscape)</span> <span class="ui-badge">Document (A3, Portrait)</span> <span class="ui-badge">Document (A3, Landscape)</span> និង <span class="ui-badge">Document (A4, Portrait)</span>។'
      ],
      tip: 'ការជ្រើសខ្នាត <span class="ui-badge">Units</span> ឱ្យត្រូវតាមប្រភេទការងារ (ដូចជា <span class="ui-badge">cm</span> ឬ <span class="ui-badge">mm</span> សម្រាប់បោះពុម្ព និង <span class="ui-badge">px</span> សម្រាប់រូបភាពលើអេក្រង់) ជួយឱ្យទំហំរចនាត្រឹមត្រូវ ១០០%។'
    },
    {
      type: 'lesson',
      number: 17,
      topic: 'ជំហានទី ១៥ • បង្កើតទំហំ A4',
      title: 'ការបញ្ចូលទំហំ A4 និងចាប់ផ្ដើមបង្កើតការរចនា',
      subtitle: 'Custom size (21 × 29.7 cm) — បញ្ចូលខ្នាត A4 និងចុច Create new design',
      image: 'image/14.png',
      imageAlt: 'ផ្ទាំង Custom size បញ្ចូល Width 21, Height 29.7, Units cm ប៊ូតុង Create new design ពណ៌ស្វាយ និង Matching formats',
      intro:
        'ឧទាហរណ៍នេះបង្ហាញពីការកំណត់ក្រដាសទំហំ <strong>A4 បញ្ឈរ</strong> (<span class="ui-badge">21 × 29.7 cm</span>) ដោយដៃដើម្បីចាប់ផ្ដើមបង្កើតឯកសារ។',
      steps: [
        'ដំបូងសូមប្ដូរខ្នាត <span class="ui-badge">Units</span> ពី <span class="ui-badge">px</span> ទៅជា <span class="ui-badge">cm</span> (សង់ទីម៉ែត្រ) ជាមុនសិន។',
        'បញ្ចូលលេខ <span class="ui-badge">21</span> ក្នុងប្រអប់ <span class="ui-badge">Width</span> និងលេខ <span class="ui-badge">29.7</span> ក្នុងប្រអប់ <span class="ui-badge">Height</span>។',
        'ផ្នែក <span class="ui-badge">Matching formats</span> នឹងបង្ហាញទម្រង់ដែលត្រូវនឹងទំហំនេះដូចជា <span class="ui-badge">Flyer (A4, Portrait)</span> <span class="ui-badge">Document (A4, Portrait)</span> <span class="ui-badge">Booklet (A4, Portrait)</span> និង <span class="ui-badge">Resume (A4, Portrait)</span> រួចចុចប៊ូតុងពណ៌ស្វាយ <span class="ui-badge ui-badge--violet">Create new design</span> ដើម្បីបើកផ្ទាំងរចនា។'
      ],
      tip: 'គួរផ្លាស់ប្ដូរ <span class="ui-badge">Units</span> ទៅ <span class="ui-badge">cm</span> ឬ <span class="ui-badge">mm</span> មុនពេលវាយលេខទំហំ ដើម្បីជៀសវាងការបំប្លែងខ្នាតខុសពីទំហំ A4 ពិតប្រាកដ។'
    },
    {
      type: 'lesson',
      number: 18,
      topic: 'ជំហានទី ១៦ • ផ្ទាំង Canva Editor',
      title: 'ស្គាល់ផ្ទាំងការងារ Canva Editor និងរបារឧបករណ៍',
      subtitle: 'Canva Editor (21cm × 29.7cm) — ស្វែងយល់ពីផ្នែកសំខាន់ៗនៃផ្ទាំងរចនា',
      image: 'image/15.png',
      imageAlt: 'ផ្ទាំងការងារ Canva Editor ទំហំ 21cm × 29.7cm បង្ហាញរបារខាងលើ របារឧបករណ៍ខាងឆ្វេង ផ្ទាំង Templates និងក្រដាសការងារកណ្ដាល',
      intro:
        'បន្ទាប់ពីចុច Create new design ផ្ទាំងការងារ <strong>Canva Editor</strong> នឹងបើកឡើងជាមួយទំព័រក្រដាសទំហំ <span class="ui-badge">21cm × 29.7cm</span> និងរបារឧបករណ៍ជុំវិញ។',
      steps: [
        '<strong>របារខាងលើ៖</strong> រួមមាន <span class="ui-badge">File</span> <span class="ui-badge">Resize</span> <span class="ui-badge">Editing</span> ឈ្មោះឯកសារ (<span class="ui-badge">Untitled design - 21cm × 29.7cm</span>) និងប៊ូតុង <span class="ui-badge ui-badge--violet">Share</span> នៅខាងស្ដាំ។',
        '<strong>របារខាងឆ្វេង៖</strong> ផ្ទុកឧបករណ៍សំខាន់ៗដូចជា <span class="ui-badge">Cora</span> <span class="ui-badge ui-badge--violet">Templates</span> <span class="ui-badge">Elements</span> <span class="ui-badge">Text</span> <span class="ui-badge">Brand</span> <span class="ui-badge">Uploads</span> <span class="ui-badge">Tools</span> <span class="ui-badge">Projects</span> និង <span class="ui-badge">Apps</span>។',
        '<strong>ផ្ទាំងកណ្ដាល និងរបារខាងក្រោម៖</strong> ខាងឆ្វេងមានប្រអប់ <span class="ui-badge">Search templates</span> កណ្ដាលមានក្រដាសការងារ និងប៊ូតុង <span class="ui-badge">+ Add page</span> ហើយខាងក្រោមមាន <span class="ui-badge">Notes</span> <span class="ui-badge">Timer</span> កម្រិតពង្រីក <span class="ui-badge">61%</span> និង <span class="ui-badge">Pages 1 / 1</span>។'
      ],
      tip: 'លោកអ្នកអាចចុចបន្ថែមទំព័រថ្មីបានភ្លាមៗតាមរយៈប៊ូតុង <span class="ui-badge">+ Add page</span> ខាងក្រោមក្រដាស ឬប្ដូរឈ្មោះឯកសារត្រង់របារខាងលើ។'
    },
    {
      type: 'lesson',
      number: 19,
      topic: 'ជំហានទី ១៧ • ការសរសេរអក្សរ',
      title: 'ការប្រើប្រាស់ Text និងការសរសេរអក្សរខ្មែរលើ Canva',
      subtitle: 'Text Panel & Formatting Toolbar — បញ្ចូលអក្សរ និងកំណត់ទម្រង់អក្សរខ្មែរ',
      image: 'image/16.png',
      imageAlt: 'ផ្ទាំង Text បង្ហាញប៊ូតុង Add text, Magic Write, Default text styles, អក្សរខ្មែរ សាកល្បងការសរសេរអក្សរ និងរបារកែអក្សរខាងលើ',
      intro:
        'នៅពេលចុចលើឧបករណ៍ <span class="ui-badge ui-badge--violet">Text</span> នៅរបារខាងឆ្វេង លោកអ្នកអាចបន្ថែមប្រអប់អក្សរ និងវាយអក្សរខ្មែរលើទំព័រការងារបានយ៉ាងងាយស្រួល។',
      steps: [
        'ក្នុងផ្ទាំង Text ខាងឆ្វេងមានប្រអប់ <span class="ui-badge">Search fonts</span> ប៊ូតុងពណ៌ស្វាយ <span class="ui-badge ui-badge--violet">Add text</span> ប៊ូតុង <span class="ui-badge">Magic Write</span> និងជួរ <span class="ui-badge">Default text styles</span> (<span class="ui-badge">Add a heading</span>, <span class="ui-badge">Add a subheading</span>, <span class="ui-badge">Add a little bit of body text</span>)។',
        'សាកល្បងវាយអក្សរខ្មែរលើទំព័រការងារ ដូចជាឃ្លា <strong>"សាកល្បងការសរសេរអក្សរ"</strong> ដែលបង្ហាញនៅលើទំព័រ។',
        'ប្រើរបារឧបករណ៍អក្សរខាងលើដើម្បីកំណត់កម្រិត <span class="ui-badge">H1</span> ពុម្ពអក្សរ <span class="ui-badge">Canva Sans</span> ទំហំ <span class="ui-badge">36</span> ពណ៌អក្សរ/Highlight ទម្រង់ <span class="ui-badge">B</span> <span class="ui-badge">I</span> <span class="ui-badge">U</span> <span class="ui-badge">S</span> ការតម្រឹម (Align) និងគម្លាតអក្សរ (Spacing)។'
      ],
      tip: 'ដើម្បីឱ្យអក្សរខ្មែរមើលទៅស្អាត និងច្បាស់ល្អ លោកអ្នកអាចស្វែងរកពុម្ពអក្សរខ្មែរ (ដូចជា Kantumruy Pro ឬ Noto Sans Khmer) ក្នុងប្រអប់ <span class="ui-badge">Search fonts</span>។'
    },
    {
      type: 'lesson',
      number: 20,
      topic: 'ជំហានទី ១៨ • ធាតុក្រាហ្វិក Elements',
      title: 'ការប្រើប្រាស់ Elements និងការកែសម្រួលរូបរាង',
      subtitle: 'Elements Panel — ស្វែងរក បញ្ចូល និងតុបតែង Shapes ឬធាតុក្រាហ្វិក',
      image: 'image/17.png',
      imageAlt: 'ផ្ទាំង Elements បង្ហាញ Search elements, Recently used, Browse categories និងរូបរាងការ៉េលើទំព័រជាមួយរបារកែសម្រួល',
      intro:
        'ផ្ទាំង <span class="ui-badge ui-badge--violet">Elements</span> ផ្ទុកធាតុក្រាហ្វិកជាច្រើនប្រភេទសម្រាប់បញ្ចូលមកតុបតែងក្នុងស្នាដៃរចនារបស់អ្នក។',
      steps: [
        'ប្រើប្រអប់ <span class="ui-badge">Search elements</span> មើលផ្នែក <span class="ui-badge">Recently used</span> ឬជ្រើសតាម <span class="ui-badge">Browse categories</span> រួមមាន <span class="ui-badge">Shapes</span> <span class="ui-badge">Graphics</span> <span class="ui-badge">Animations</span> <span class="ui-badge">Photos</span> <span class="ui-badge">Videos</span> <span class="ui-badge">Audio</span> <span class="ui-badge">Charts</span> <span class="ui-badge">Forms</span> <span class="ui-badge">Sheets</span> <span class="ui-badge">Tables</span> <span class="ui-badge">Frames</span> <span class="ui-badge">Grids</span> <span class="ui-badge">Mockups</span> និង <span class="ui-badge">3D</span>។',
        'ចុចឬទាញរូបរាងពី <span class="ui-badge">Shapes</span> មកដាក់លើទំព័រការងារ រួចទាញជ្រុងដើម្បីពង្រីកបង្រួមទំហំ ឬបង្វិលតាមតម្រូវការ។',
        'ពេលជ្រើសរូបរាង របារខាងលើអនុញ្ញាតឱ្យកែ <span class="ui-badge">Edit</span> ពណ៌ ស៊ុម (Border) មុំកោង (Corner rounding) ភាពថ្លា (Transparency) <span class="ui-badge">Effects</span> <span class="ui-badge">Animate</span> និង <span class="ui-badge">Position</span> ព្រមទាំងមានរបាររហ័ស <span class="ui-badge">Comment</span> <span class="ui-badge">Lock</span> <span class="ui-badge">Duplicate</span> និង <span class="ui-badge">Delete</span> នៅពីលើរូបរាង។'
      ],
      tip: 'ការប្រើមុខងារ <span class="ui-badge">Lock</span> ជួយការពារកុំឱ្យរូបរាងឬផ្ទៃខាងក្រោយរំកិលខុសទីតាំងនៅពេលអ្នកកំពុងកែធាតុផ្សេងៗ។'
    },
    {
      type: 'lesson',
      number: 21,
      topic: 'ជំហានទី ១៩ • គំរូ Doc Templates',
      title: 'ការជ្រើសរើស និងប្រើប្រាស់គំរូ Doc Templates',
      subtitle: 'Doc Templates — រចនាឯកសារ CV ឬរបាយការណ៍បានរហ័សពីគំរូស្រាប់',
      image: 'image/18.png',
      imageAlt: 'ផ្ទាំង Search Doc templates បង្ហាញ Docs with scrollables, More templates for you និងគំរូប្រវត្តិរូបរបស់ Neil Tran លើទំព័រ',
      intro:
        'នៅក្នុងផ្ទាំង <span class="ui-badge ui-badge--violet">Templates</span> នៃ Canva Doc លោកអ្នកអាចជ្រើសរើសគំរូឯកសារស្រាប់ៗមកកែសម្រួលព័ត៌មានបានយ៉ាងរហ័ស។',
      steps: [
        'ស្វែងរកគំរូក្នុងប្រអប់ <span class="ui-badge">Search Doc templates</span> ឬជ្រើសមើលផ្នែក <span class="ui-badge">Docs with scrollables</span> និង <span class="ui-badge">More templates for you</span> (ឧ. Business Proposal, Report ឬ <span class="ui-badge">Biodata</span>)។',
        'នៅពេលចុចជ្រើសគំរូ CV ឬ Biodata ណាមួយ ទំព័រការងារនឹងបង្ហាញប្លង់ឯកសារស្រាប់ (ដូចគំរូឈ្មោះ <strong>Neil Tran</strong> និងផ្នែក <strong>Education &amp; Experience</strong> ដែលបង្ហាញលើទំព័រ) ដើម្បីឱ្យអ្នកជំនួសអក្សរ និងរូបភាពរបស់ខ្លួន។',
        'នៅរបារខាងក្រោមផ្នែកខាងឆ្វេងមានប៊ូតុង <span class="ui-badge">Outline</span> (រួមជាមួយ <span class="ui-badge">Notes</span> និង <span class="ui-badge">Timer</span>) សម្រាប់មើលរចនាសម្ព័ន្ធចំណងជើងនៃឯកសារ។'
      ],
      tip: 'គំរូ Doc Templates ជួយឱ្យអ្នកបង្កើត CV លិខិតរដ្ឋបាល ឬរបាយការណ៍ការងារបានស្អាតមានរបៀបរៀបរយ ដោយគ្រាន់តែចុចកែអក្សរ និងប្ដូររូបភាព។'
    },
    {
      type: 'lesson',
      number: 22,
      topic: 'ជំហានទី ២០ • ការ Uploads ឯកសារ',
      title: 'ការប្រើប្រាស់ផ្ទាំង Uploads ដើម្បីនាំចូលរូបភាព និងឯកសារ',
      subtitle: 'Uploads Panel — បញ្ចូលរូបភាព វីដេអូ ឬភ្ជាប់ Cloud Storage ចូល Canva',
      image: 'image/19.png',
      imageAlt: 'ផ្ទាំង Uploads បង្ហាញ Search keywords, tags, color, ប៊ូតុង Upload files, Record yourself និងប្រអប់ទាញទម្លាក់ភ្ជាប់ Google Drive, Google Photos, Dropbox, Shopify',
      intro:
        'ដើម្បីប្រើប្រាស់រូបភាព ឡូហ្គោ ឬឯកសារផ្ទាល់ខ្លួនពីកុំព្យូទ័រ សូមចូលទៅកាន់ផ្ទាំង <span class="ui-badge ui-badge--violet">Uploads</span> នៅរបារខាងឆ្វេង។',
      steps: [
        'ចុចប៊ូតុងពណ៌ស្វាយ <span class="ui-badge ui-badge--violet">Upload files</span> ដើម្បីជ្រើសរើសរូបភាព វីដេអូ ឬឯកសារពីកុំព្យូទ័រ (ឬប្រើ <span class="ui-badge">Record yourself</span> សម្រាប់ថតវីដេអូខ្លួនឯង)។',
        'ប្រើប្រអប់ <span class="ui-badge">Search keywords, tags, color</span> ខាងលើដើម្បីស្វែងរកឯកសារដែលបាន Upload រួចយ៉ាងរហ័ស។',
        'លោកអ្នកក៏អាចទាញទម្លាក់ឯកសារចូលប្រអប់ <span class="ui-badge">Drop content here or connect an app...</span> ឬភ្ជាប់ផ្ទាល់ជាមួយ <span class="ui-badge">Google Drive</span> <span class="ui-badge">Google Photos</span> <span class="ui-badge">Dropbox</span> និង <span class="ui-badge">Shopify</span> ខណៈទំព័រកណ្ដាលបង្ហាញ <span class="ui-badge">Start typing or hit / for Magic Write</span>។'
      ],
      tip: 'ក្រោយពី Upload រូបភាពរួចរាល់ ឯកសារទាំងនោះនឹងរក្សាទុកក្នុងគណនី Canva របស់អ្នក ដើម្បីអាចយកមកប្រើឡើងវិញក្នុងគម្រោងផ្សេងៗទៀតបាន។'
    },
    {
      type: 'lesson',
      number: 23,
      topic: 'ជំហានទី ២១ • ជ្រើសរើសរូបភាព Upload',
      title: 'ការជ្រើសរើសរូបភាពពីកុំព្យូទ័រដើម្បី Upload ចូល Canva',
      subtitle: 'File Explorer — ស្វែងរក មើលរូបភាពជាមុន (Preview) និងចុច Open ដើម្បីនាំចូល',
      image: 'image/20.png',
      imageAlt: 'ផ្ទាំង File Explorer នៅក្នុងថត Pictures > image បង្ហាញការជ្រើសរើសរូបភាព kwan.png រួមជាមួយ Preview ខាងស្ដាំ និងប៊ូតុង Open / Cancel',
      intro:
        'ក្រោយពីចុចប៊ូតុង <span class="ui-badge ui-badge--violet">Upload files</span> ផ្ទាំង File Explorer នឹងបើកឡើងដើម្បីឱ្យលោកអ្នកជ្រើសរើសឯកសាររូបភាពពីក្នុងកុំព្យូទ័រ។',
      steps: [
        'ចូលទៅកាន់ទីតាំងថតឯកសារដែលផ្ទុករូបភាពរបស់អ្នកតាមរបារផ្លូវ <span class="ui-badge">Pictures &gt; image</span> (ឬជ្រើសពីរបារខាងឆ្វេង)។',
        'ចុចជ្រើសរើសរូបភាព <span class="ui-badge ui-badge--violet">kwan.png</span> ដែលនឹងបង្ហាញរូបភាពជាមុននៅផ្នែក <strong>Preview</strong> ខាងស្ដាំ និងបង្ហាញឈ្មោះឯកសារក្នុងប្រអប់ <span class="ui-badge">File name:</span> ជាមួយប្រភេទ <span class="ui-badge">All Files (*.*)</span>។',
        'ចុចប៊ូតុង <span class="ui-badge ui-badge--violet">Open</span> នៅជ្រុងខាងស្ដាំផ្នែកខាងក្រោមដើម្បីផ្ទុករូបភាពចូល Canva (ឬចុច <span class="ui-badge">Cancel</span> ដើម្បីបោះបង់)។'
      ],
      tip: 'ការបើកផ្ទាំង <strong>Preview</strong> ខាងស្ដាំនៅក្នុង File Explorer ជួយឱ្យអ្នកពិនិត្យមើលរូបភាពត្រឹមត្រូវជាមុន មុនពេលចុច <span class="ui-badge">Open</span> បញ្ចូលទៅក្នុង Canva។'
    },
    {
      type: 'lesson',
      number: 24,
      topic: 'ជំហានទី ២២ • បញ្ចូល និងកែរូបភាព',
      title: 'ការបញ្ចូលរូបភាពលើទំព័រ និងឧបករណ៍កែរូបភាព',
      subtitle: 'Uploads & Image Toolbar — បន្ថែមរូបភាពលើក្រដាស និងកែសម្រួលរូបភាព',
      image: 'image/21.png',
      imageAlt: 'ផ្ទាំង Canva Editor បង្ហាញរូបភាព kwan.png ក្នុង Uploads -> Images និងលើទំព័រការងារ ជាមួយរបារ Edit, Replace, BG Remover, Eraser, Crop, Flip និងរបាររហ័សខាងក្រោម',
      intro:
        'នៅពេល Upload រួចរាល់ រូបភាពនឹងបង្ហាញក្នុងផ្ទាំង <span class="ui-badge ui-badge--violet">Uploads</span> ក្រោមផ្នែក <span class="ui-badge">Images</span> ដែលអ្នកអាចចុច ឬទាញដាក់លើទំព័រការងារបានភ្លាមៗ។',
      steps: [
        'ចុចលើរូបភាពក្នុង <span class="ui-badge">Uploads &gt; Images</span> ដើម្បីបញ្ចូលលើទំព័រ រួចទាញចំណុចជ្រុងដើម្បីពង្រីកឬបង្រួមទំហំឱ្យសមស្រប។',
        'នៅពេលជ្រើសរូបភាព របារខាងលើបង្ហាញឧបករណ៍កែរូបភាពរួមមាន <span class="ui-badge">Edit</span> <span class="ui-badge">Replace</span> <span class="ui-badge ui-badge--violet">BG Remover</span> (Pro) <span class="ui-badge">Eraser</span> ការកំណត់ស៊ុម/មុំកោង <span class="ui-badge">Crop</span> <span class="ui-badge">Flip</span> និងការតម្រឹម (Alignment)។',
        'នៅផ្នែកខាងក្រោមរូបភាពមានរបាររហ័សសម្រាប់ <span class="ui-badge">Comment</span> <span class="ui-badge">Duplicate</span> និង <span class="ui-badge">Delete</span> ព្រមទាំងមានប៊ូតុង <span class="ui-badge">+</span> នៅរបារទំព័រខាងក្រោមសម្រាប់បន្ថែមទំព័រថ្មី។'
      ],
      tip: 'មុខងារ <span class="ui-badge">Replace</span> អនុញ្ញាតឱ្យអ្នកផ្លាស់ប្ដូររូបភាពថ្មីជំនួសរូបភាពចាស់ក្នុងទំហំនិងទីតាំងដដែលដោយមិនបាច់រៀបចំសាជាថ្មី។'
    },
    {
      type: 'lesson',
      number: 25,
      topic: 'ជំហានទី ២៣ • ម៉ឺនុយ Share design',
      title: 'ការបើកម៉ឺនុយ Share design និងជម្រើសចែករំលែក',
      subtitle: 'Share design — កំណត់សិទ្ធិចូលប្រើ ចម្លងតំណភ្ជាប់ និងជម្រើសនាំចេញរហ័ស',
      image: 'image/22.png',
      imageAlt: 'ម៉ឺនុយ Share design បង្ហាញ People with access, Add people, Access level Only you can access, Copy link, Personalize your link និងជម្រើសរហ័សទាំង ៨',
      intro:
        'នៅពេលរចនាឯកសាររួចរាល់ សូមចុចប៊ូតុង <span class="ui-badge ui-badge--violet">Share</span> នៅជ្រុងខាងស្ដាំផ្នែកខាងលើ ដើម្បីបើកម៉ឺនុយ <span class="ui-badge">Share design</span> សម្រាប់ចែករំលែក ឬទាញយកឯកសារ។',
      steps: [
        'ផ្នែក <span class="ui-badge">People with access</span> មានប្រអប់ <span class="ui-badge">Add people</span> សម្រាប់វាយបញ្ចូលអ៊ីមែលសមាជិក និងផ្នែក <span class="ui-badge">Access level</span> (លំនាំដើមបង្ហាញ <span class="ui-badge">Only you can access</span>)។',
        'អាចចុចប៊ូតុងពណ៌ស្វាយ <span class="ui-badge ui-badge--violet">Copy link</span> ដើម្បីចម្លងតំណភ្ជាប់ផ្ញើទៅអ្នកដទៃ ឬប្រើ <span class="ui-badge">Personalize your link</span> (Pro)។',
        'នៅផ្នែកខាងក្រោមមានជម្រើសរហ័សចំនួន ៨ រួមមាន <span class="ui-badge ui-badge--violet">Download</span> <span class="ui-badge">Public view link</span> <span class="ui-badge">Template link</span> <span class="ui-badge">Present</span> <span class="ui-badge">Move</span> <span class="ui-badge">Embed</span> <span class="ui-badge">Website</span> និង <span class="ui-badge">See all</span>។'
      ],
      tip: 'មុនពេលចុច <span class="ui-badge">Copy link</span> ផ្ញើទៅមិត្តភក្តិ ឬគ្រូបង្រៀន សូមពិនិត្យ <span class="ui-badge">Access level</span> ឱ្យត្រឹមត្រូវជាមុន ដើម្បីឱ្យអ្នកទទួលអាចបើកមើលតំណភ្ជាប់បាន។'
    },
    {
      type: 'lesson',
      number: 26,
      topic: 'ជំហានទី ២៤ • អញ្ជើញ និងកំណត់សិទ្ធិ',
      title: 'ការអញ្ជើញសមាជិកតាម Email និងកំណត់សិទ្ធិប្រើប្រាស់',
      subtitle: 'Add people & Permissions — ផ្ដល់សិទ្ធិ Can edit, Can comment ឬ Can view',
      image: 'image/23.png',
      imageAlt: 'ផ្ទាំង Share design បង្ហាញការបញ្ចូលអ៊ីមែល thorngvanthiev@gmail.com ការជ្រើសរើសសិទ្ធិ Can edit, Can comment, Can view ប្រអប់ Add message និងប៊ូតុង Share',
      intro:
        'នៅពេលចុចលើប្រអប់ <span class="ui-badge">Add people</span> ក្នុងផ្ទាំង <span class="ui-badge">&larr; Share design</span> លោកអ្នកអាចវាយបញ្ចូលអ៊ីមែលអ្នកទទួល និងកំណត់កម្រិតសិទ្ធិប្រើប្រាស់បានជាក់លាក់។',
      steps: [
        'វាយអាសយដ្ឋានអ៊ីមែលសមាជិក (ឧទាហរណ៍ <span class="ui-badge">thorngvanthiev@gmail.com</span>) រួចជ្រើសសិទ្ធិពីបញ្ជីខាងស្ដាំ៖ <span class="ui-badge ui-badge--violet">Can edit</span> (កែសម្រួលបាន) <span class="ui-badge">Can comment</span> (បញ្ចេញមតិបាន) ឬ <span class="ui-badge">Can view</span> (មើលបានតែប៉ុណ្ណោះ)។',
        'លោកអ្នកអាចវាយសារណែនាំបន្ថែមក្នុងប្រអប់ <span class="ui-badge">Add message (optional)</span> មុនពេលផ្ញើការអញ្ជើញ។',
        'ចុចប៊ូតុង <span class="ui-badge ui-badge--violet">Share</span> ដើម្បីផ្ញើការអញ្ជើញ (ឬ <span class="ui-badge">Share and add to team</span>) ព្រមទាំងមានកុងតាក់ <span class="ui-badge">Notify me when accessed</span> នៅខាងក្រោម។'
      ],
      tip: 'គួរផ្ដល់សិទ្ធិ <span class="ui-badge">Can view</span> ឬ <span class="ui-badge">Can comment</span> ពេលផ្ញើឱ្យអ្នកដទៃពិនិត្យ និងផ្ដល់ <span class="ui-badge">Can edit</span> ចំពោះតែសមាជិកដែលត្រូវការកែសម្រួលរួមគ្នា។'
    },
    {
      type: 'lesson',
      number: 27,
      topic: 'ជំហានទី ២៥ • ការទាញយក Download',
      title: 'ការទាញយកឯកសារ Download ជាប្រភេទ PDF ឬ DOCX',
      subtitle: 'Download — ជ្រើសរើសប្រភេទឯកសារ ការកំណត់កម្រិតខ្ពស់ និងទាញយក',
      image: 'image/24.png',
      imageAlt: 'ផ្ទាំង Download បង្ហាញ File type PDF Suggested (Best for documents and printing), DOCX (Microsoft Word document), Advanced Settings, Found 1 tip និងប៊ូតុង Download',
      intro:
        'ក្រោយចុចលើជម្រើស <span class="ui-badge ui-badge--violet">Download</span> ពីម៉ឺនុយ Share design ផ្ទាំង <span class="ui-badge">&lt; Download</span> នឹងបើកឡើងដើម្បីឱ្យអ្នកជ្រើសទម្រង់ឯកសារមុនពេលរក្សាទុកលើកុំព្យូទ័រ។',
      steps: [
        'ចុចលើប្រអប់ <span class="ui-badge">File type</span> ដើម្បីជ្រើសរើសប្រភេទឯកសារ រួមមាន <span class="ui-badge ui-badge--violet">PDF</span> <span class="ui-badge">Suggested</span> (<em>Best for documents and printing</em>) ឬ <span class="ui-badge">DOCX</span> (<em>Microsoft Word document</em>)។',
        'អាចបើកមើល <span class="ui-badge">Advanced Settings</span> (<em>Password protect and more</em>) និងពិនិត្យសារណែនាំ <span class="ui-badge">Found 1 tip to improve download quality</span> ដោយចុច <span class="ui-badge">Review</span> ប្រសិនបើចាំបាច់។',
        'ចុចប៊ូតុងពណ៌ស្វាយ <span class="ui-badge ui-badge--violet">Download</span> នៅខាងក្រោមដើម្បីទាញយកឯកសាររក្សាទុកក្នុងកុំព្យូទ័ររបស់អ្នក។'
      ],
      tip: 'ជ្រើសរើស <span class="ui-badge">PDF</span> ប្រសិនបើអ្នកចង់បោះពុម្ព ឬផ្ញើឯកសារដោយរក្សាទម្រង់ដើមមិនឱ្យរត់អក្សរ ហើយជ្រើស <span class="ui-badge">DOCX</span> ប្រសិនបើត្រូវការយកទៅកែបន្តក្នុង Microsoft Word។'
    },
    {
      type: 'lesson',
      number: 28,
      topic: 'ជំហានទី ២៦ • ស្វែងរក Template Poster',
      title: 'ការស្វែងរក Template Poster ក្នុងផ្ទាំង Templates',
      subtitle: 'Templates Search — វាយពាក្យគន្លឹះ "poster" និងជ្រើសពាក្យណែនាំស្វ័យប្រវត្តិ',
      image: 'image/25.png',
      imageAlt: 'ផ្ទាំង Templates បង្ហាញការវាយពាក្យ poster ក្នុងរបារស្វែងរកជាមួយប៊ូតុងសម្អាត × និងបញ្ជីពាក្យណែនាំដូចជា infographic poster, advertisement poster, movie poster',
      intro:
        'នៅក្នុងផ្ទាំង <span class="ui-badge ui-badge--violet">Templates</span> ក្រោមចំណងជើង <strong>"What will you Canva today?"</strong> លោកអ្នកអាចស្វែងរកគំរូ Poster ស្អាតៗបានយ៉ាងរហ័សតាមរបារស្វែងរក។',
      steps: [
        'ចុចលើប្រអប់ស្វែងរក រួចវាយពាក្យគន្លឹះ <span class="ui-badge ui-badge--violet">poster</span> (អាចចុចសញ្ញា <span class="ui-badge">×</span> នៅខាងស្ដាំដើម្បីលុបពាក្យស្វែងរកចេញវិញ)។',
        'បញ្ជីពាក្យណែនាំ (Autocomplete) នឹងបង្ហាញជម្រើសដូចជា <span class="ui-badge">Search for poster</span> <span class="ui-badge">infographic poster</span> <span class="ui-badge">advertisement poster</span> <span class="ui-badge">wanted poster</span> <span class="ui-badge">movie poster</span> <span class="ui-badge">poster landscape</span> និង <span class="ui-badge">food poster</span>។',
        'ចុចជ្រើសរើសពាក្យណែនាំណាមួយ ឬចុចគ្រាប់ចុច <span class="ui-badge">Enter</span> ដើម្បីបង្ហាញលទ្ធផល Template Poster ទាំងអស់។'
      ],
      tip: 'ការជ្រើសពាក្យណែនាំជាក់លាក់ដូចជា <span class="ui-badge">advertisement poster</span> ឬ <span class="ui-badge">food poster</span> ជួយឱ្យអ្នករកឃើញគំរូត្រូវតាមប្រធានបទបានលឿនជាងមុន។'
    },
    {
      type: 'lesson',
      number: 29,
      topic: 'ជំហានទី ២៧ • Filter និងទំព័រទទេ Poster',
      title: 'ការប្រើ Filter ស្វែងរក Poster និងការបង្កើតពីទំព័រទទេ',
      subtitle: 'Category, Style, Language & Start from blank — ត្រងលទ្ធផល ឬចាប់ផ្ដើមទទេ A2',
      image: 'image/26.png',
      imageAlt: 'ទំព័រលទ្ធផលស្វែងរក poster បង្ហាញ Filter Category, Style, Language ផ្នែក Start from blank (Poster A2 Landscape / Portrait) និង More templates for you',
      intro:
        'ក្រោយពេលស្វែងរកពាក្យ <span class="ui-badge">poster</span> Canva នឹងបង្ហាញឧបករណ៍ត្រងលទ្ធផល ជម្រើសបង្កើតពីទំព័រទទេ និងគំរូ Poster ជាច្រើនប្រភេទ។',
      steps: [
        'ប្រើម៉ឺនុយត្រងនៅក្រោមរបារស្វែងរករួមមាន <span class="ui-badge">Category</span> <span class="ui-badge">Style</span> និង <span class="ui-badge">Language</span> ដើម្បីបង្រួមលទ្ធផលឱ្យត្រូវតាមតម្រូវការ។',
        'នៅផ្នែក <span class="ui-badge">Start from blank</span> អាចជ្រើសបង្កើតទំព័រទទេទំហំស្តង់ដារ <span class="ui-badge ui-badge--violet">Poster (A2, Landscape)</span> (ផ្ដេក) ឬ <span class="ui-badge ui-badge--violet">Poster (A2, Portrait)</span> (បញ្ឈរ)។',
        'នៅផ្នែក <span class="ui-badge">More templates for you</span> អាចអូសជ្រើសរើសគំរូដែលពេញចិត្ត (ចំណាំ៖ គំរូដែលមានរូបមកុដពណ៌មាសនៅជ្រុងក្រោមស្ដាំគឺសម្រាប់គណនី <span class="ui-badge">Canva Pro</span>)។'
      ],
      tip: 'សូមសង្កេតមើលសញ្ញាមកុដពណ៌មាសជាមុន ប្រសិនបើអ្នកប្រើគណនីឥតគិតថ្លៃ គួរជ្រើសរើស Template ដែលគ្មានសញ្ញាមកុដ ដើម្បីអាច Download ដោយមិនគិតថ្លៃ។'
    },
    {
      type: 'lesson',
      number: 30,
      topic: 'ជំហានទី ២៨ • ព័ត៌មានលម្អិត Poster Template',
      title: 'ការមើលព័ត៌មានលម្អិត Poster Template និងបើកកែសម្រួល',
      subtitle: 'Template Preview — ពិនិត្យទំហំ អ្នករចនា និងចុច Customize this template',
      image: 'image/27.png',
      imageAlt: 'ផ្ទាំងព័ត៌មានលម្អិត Poster Template ឈ្មោះ Green Minimalist Modern Matcha Iced Tea Cafe Promotion Poster ទំហំ A2 Portrait និងប៊ូតុង Customize this template',
      intro:
        'នៅពេលចុចលើគំរូ Poster ណាមួយ ផ្ទាំងព័ត៌មានលម្អិតនឹងបើកឡើងដើម្បីឱ្យលោកអ្នកពិនិត្យមើលទំហំ អ្នករចនា និងគំរូស្រដៀងគ្នាមុនពេលបើកកែសម្រួល។',
      steps: [
        'ពិនិត្យចំណងជើងគំរូ (<span class="ui-badge">Green Minimalist Modern Matcha Iced Tea Cafe Promotion Poster</span>) និងទំហំស្តង់ដារ <span class="ui-badge">Poster (A2, Portrait) &bull; 42 &times; 59.4 cm</span>។',
        'នៅក្រោមទំហំបង្ហាញឈ្មោះអ្នករចនា <span class="ui-badge">View more by Designs For Makers</span> និងប៊ូតុង <span class="ui-badge">Follow</span> ព្រមទាំងប៊ូតុងសញ្ញាផ្កាយ (រក្សាទុកជាសំណព្វ) និង <span class="ui-badge">&bull;&bull;&bull;</span> សម្រាប់ជម្រើសបន្ថែម។',
        'ចុចប៊ូតុងពណ៌ស្វាយ <span class="ui-badge ui-badge--violet">Customize this template</span> ដើម្បីបើកគំរូនេះចូលទៅកាន់ផ្ទាំង Editor (ឬអូសមើលគំរូផ្សេងទៀតនៅផ្នែក <span class="ui-badge">More like this</span> ខាងក្រោម)។'
      ],
      tip: 'មុនពេលចុច <span class="ui-badge">Customize this template</span> អ្នកអាចពិនិត្យផ្នែក <span class="ui-badge">More like this</span> ដើម្បីប្រៀបធៀបរចនាប័ទ្មគំរូស្រដៀងគ្នាជាច្រើនទៀត។'
    },
    {
      type: 'lesson',
      number: 31,
      topic: 'ជំហានទី ២៩ • កែអក្សរលើ Poster Template',
      title: 'ការកែសម្រួលអក្សរ និងធាតុផ្សេងៗលើ Poster Template',
      subtitle: 'Editor Text Toolbar & Text Panel — កែពុម្ពអក្សរ ទំហំ ពណ៌ Effects និងបន្ថែមទំព័រ',
      image: 'image/28.png',
      imageAlt: 'ផ្ទាំង Editor កែ Poster Matcha ដោយជ្រើសអក្សរ ICED MATCHA LATTÉ បង្ហាញរបារកែអក្សរ New Icon, 165, A, B/I/U/S, Effects, Animate, Position និងផ្ទាំង Text ខាងឆ្វេង',
      intro:
        'ក្រោយបើកគំរូចូលក្នុង Editor លោកអ្នកអាចចុចផ្ទាល់លើអក្សរ ឬធាតុណាមួយលើ Poster ដើម្បីកែខ្លឹមសារ ពុម្ពអក្សរ ពណ៌ និងចលនាតាមតម្រូវការ។',
      steps: [
        'ចុចលើប្រអប់អក្សរ (ឧទាហរណ៍ <span class="ui-badge">ICED MATCHA LATTÉ</span>) រួចកែតាមរបារឧបករណ៍ខាងលើ៖ ពុម្ពអក្សរ <span class="ui-badge">New Icon</span> ទំហំ <span class="ui-badge">165</span> ពណ៌អក្សរ <span class="ui-badge">A</span> រចនាប័ទ្ម <span class="ui-badge">B</span> / <span class="ui-badge">I</span> / <span class="ui-badge">U</span> / <span class="ui-badge">S</span> ការតម្រឹម, <span class="ui-badge">Effects</span> <span class="ui-badge">Animate</span> និង <span class="ui-badge">Position</span>។',
        'ប្រើផ្ទាំង <span class="ui-badge ui-badge--violet">Text</span> ខាងឆ្វេងដើម្បីចុច <span class="ui-badge ui-badge--violet">Add a text box</span> ប្រើ <span class="ui-badge">Magic Write</span> ឬជ្រើស <span class="ui-badge">Default text styles</span> និងប្រើរបារអណ្ដែតលើអក្សរសម្រាប់ <strong>Comment</strong>, <strong>Lock</strong>, <strong>Duplicate</strong> និង <strong>Delete</strong>។',
        'នៅខាងក្រោមទំព័រមានប៊ូតុង <span class="ui-badge">+ Add page</span> សម្រាប់បន្ថែមទំព័រថ្មី ព្រមទាំងមាន <span class="ui-badge">Notes</span> នៅជ្រុងក្រោមឆ្វេង និងរបារ Zoom (<span class="ui-badge">30%</span>) នៅជ្រុងក្រោមស្ដាំ។'
      ],
      tip: 'ការប្រើ <span class="ui-badge">Duplicate</span> លើប្រអប់អក្សរដែលមានស្រាប់ជួយរក្សាទំហំ ពុម្ពអក្សរ និង Effects ដូចដើមបានយ៉ាងរហ័ស ដោយគ្រាន់តែវាយប្ដូរអក្សរថ្មីប៉ុណ្ណោះ។'
    },
    {
      type: 'lesson',
      number: 32,
      topic: 'ជំហានទី ៣០ • ស្វែងរក Presentation (16:9)',
      title: 'ការស្វែងរក និងជ្រើសរើស Template Presentation (16:9)',
      subtitle: 'Presentation Templates — ត្រងប្រភេទ Presentation និងបង្កើតស្លាយ 16:9',
      image: 'image/29.png',
      imageAlt: 'ផ្ទាំង Templates បង្ហាញ Filter Presentation កំពុងដំណើរការជាមួយ Style និង Language កាត + Create a blank Presentation (16:9) និងគំរូ BUSINESS PROPOSAL ឬ PITCH DECK',
      intro:
        'សម្រាប់ការរចនាស្លាយបទបង្ហាញ លោកអ្នកអាចចូលទៅកាន់ផ្ទាំង <span class="ui-badge ui-badge--violet">Templates</span> រួចប្រើ Filter ប្រភេទ <span class="ui-badge">Presentation</span> ដើម្បីមើលគំរូស្លាយទំហំ 16:9 ទាំងអស់។',
      steps: [
        'ក្នុងផ្ទាំង <span class="ui-badge">Templates</span> ប្រអប់ <span class="ui-badge">Search millions of templates</span> និងរបារ Filter ខាងក្រោមបង្ហាញតម្រង <span class="ui-badge ui-badge--violet">Presentation</span> កំពុងដំណើរការ រួមជាមួយ <span class="ui-badge">Style</span> និង <span class="ui-badge">Language</span> (ឬចុច <span class="ui-badge">×</span> ដើម្បីលុប Filter)។',
        'ប្រសិនបើចង់រចនាដោយខ្លួនឯងពីដំបូង សូមចុចកាត <span class="ui-badge">+ Create a blank Presentation (16:9)</span> នៅជួរដំបូងខាងឆ្វេង។',
        'ឬជ្រើសរើសគំរូ Presentation ដែលរចនាស្រាប់ដូចជា <span class="ui-badge">BUSINESS PROPOSAL</span> <span class="ui-badge">PITCH DECK</span> <span class="ui-badge">Nature</span> <span class="ui-badge">Startup.</span> និង <span class="ui-badge">PROJECT PROPOSAL</span>។'
      ],
      tip: 'ការជ្រើសរើស Template <span class="ui-badge">Presentation (16:9)</span> សមស្របបំផុតសម្រាប់បញ្ចាំងលើ Projector និងអេក្រង់កុំព្យូទ័រទំនើបដោយមិនមានស៊ុមខ្មៅសងខាង។'
    },
    {
      type: 'lesson',
      number: 33,
      topic: 'ជំហានទី ៣១ • ពិនិត្យទំព័រ Presentation',
      title: 'ការមើលទំព័រទាំងអស់ក្នុង Template Presentation មុនពេលកែសម្រួល',
      subtitle: 'Template Preview — ពិនិត្យស្លាយគំរូ និងចុច Customize this template',
      image: 'image/30.png',
      imageAlt: 'ផ្ទាំងព័ត៌មានលម្អិត Presentation Template ឈ្មោះ White Red and Black Simple Professional Minimalist Pitch Deck Company Presentation ទំហំ 1920 x 1080 px និងជួរស្លាយគំរូខាងក្រោម',
      intro:
        'នៅពេលចុចលើគំរូ Presentation ផ្ទាំងព័ត៌មានលម្អិតនឹងបង្ហាញផ្ទៃស្លាយធំ ជួរទំព័រស្លាយតូចៗ និងព័ត៌មានលម្អិតមុនពេលបើកចូលទៅកែសម្រួល។',
      steps: [
        'ពិនិត្យចំណងជើង <span class="ui-badge">White Red and Black Simple Professional Minimalist Pitch Deck Company Presentation</span> ទំហំស្តង់ដារ <span class="ui-badge">Presentation (16:9) &bull; 1920 &times; 1080 px</span> និងអ្នករចនា <span class="ui-badge">View more by Taty Studio</span> ព្រមទាំងប៊ូតុង <span class="ui-badge">Follow</span>។',
        'មើលទំព័រទាំងអស់ក្នុង Template តាមជួររូបតូចខាងក្រោមដូចជា <span class="ui-badge">Pitch Deck</span> <span class="ui-badge">Table of Contents</span> <span class="ui-badge">About Us</span> <span class="ui-badge">The Problem</span> និង <span class="ui-badge">Our Solution</span> ហើយចុចសញ្ញាព្រួញ <span class="ui-badge">&gt;</span> ដើម្បីរំកិលមើលទំព័របន្ត។',
        'ចុចប៊ូតុងពណ៌ស្វាយ <span class="ui-badge ui-badge--violet">Customize this template</span> ដើម្បីបើកកែសម្រួល (ឬប្រើប៊ូតុងសញ្ញាផ្កាយ / <span class="ui-badge">&bull;&bull;&bull;</span> និងផ្នែក <span class="ui-badge">More like this</span> ខាងក្រោម)។'
      ],
      tip: 'ការពិនិត្យមើលជួរទំព័រស្លាយជាមុនជួយឱ្យអ្នកដឹងថា Template នោះមានប្លង់ស្លាយគ្រប់គ្រាន់ (ដូចជា About Us, Problem, Solution) សម្រាប់បទបង្ហាញរបស់អ្នកឬទេ។'
    },
    {
      type: 'lesson',
      number: 34,
      topic: 'ជំហានទី ៣២ • ផ្ទាំងកែ Presentation',
      title: 'ការស្គាល់ផ្ទាំងកែសម្រួល Presentation និងរបារស្លាយទាំង ១២',
      subtitle: 'Presentation Editor — ស្វែងយល់ពីផ្ទាំង Text របារស្លាយ 1 / 12 និងប៊ូតុង Present',
      image: 'image/31.png',
      imageAlt: 'ផ្ទាំងកែសម្រួល Presentation បង្ហាញផ្ទាំង Text ខាងឆ្វេង របារស្លាយ 1 / 12 ខាងក្រោម Notes Timer Zoom 64% និងប៊ូតុង Present នៅខាងស្ដាំលើ',
      intro:
        'ក្រោយចុច Customize this template គំរូស្លាយទាំងអស់នឹងបើកឡើងក្នុងផ្ទាំង Presentation Editor ដោយមានរបារគ្រប់គ្រងទំព័រស្លាយ និងឧបករណ៍បទបង្ហាញពេញលេញ។',
      steps: [
        'របារស្លាយខាងក្រោមបង្ហាញទំព័រទាំង ១២ (<span class="ui-badge ui-badge--violet">1 / 12</span>) ដែលអាចចុចប្ដូរពីស្លាយទី ១ (<span class="ui-badge">Pitch Deck</span>) ដល់ស្លាយទី ១២ បានយ៉ាងងាយស្រួល។',
        'ផ្ទាំង <span class="ui-badge ui-badge--violet">Text</span> ខាងឆ្វេងមាន <span class="ui-badge ui-badge--violet">Add a text box</span> <span class="ui-badge">Magic Write</span> <span class="ui-badge">Default text styles</span> និង <span class="ui-badge">Dynamic text</span> (<span class="ui-badge">Page numbers</span>) សម្រាប់បន្ថែមអក្សរ និងលេខទំព័រ។',
        'របារខាងក្រោមមាន <span class="ui-badge">Notes</span> និង <span class="ui-badge">Timer</span> នៅខាងឆ្វេង របារ Zoom (<span class="ui-badge">64%</span>) និង <span class="ui-badge">Pages 1 / 12</span> នៅខាងស្ដាំ ហើយខាងស្ដាំលើមានប៊ូតុង <span class="ui-badge ui-badge--violet">Present</span> សម្រាប់បញ្ចាំងស្លាយ។'
      ],
      tip: 'លោកអ្នកអាចប្រើ <span class="ui-badge">Notes</span> ដើម្បីកត់ត្រាពាក្យនិយាយសម្រាប់ស្លាយនីមួយៗ និងប្រើ <span class="ui-badge">Timer</span> ដើម្បីកំណត់ម៉ោងពេលធ្វើបទបង្ហាញ។'
    },
    {
      type: 'lesson',
      number: 35,
      topic: 'ជំហានទី ៣៣ • បើកមុខងារ Animate',
      title: 'ការជ្រើសរើសទំព័រស្លាយ និងការបើកមុខងារ Animate',
      subtitle: 'Page Selection & Toolbar — ចុចលើផ្ទៃស្លាយដើម្បីបង្ហាញរបារ Animate',
      image: 'image/32.png',
      imageAlt: 'ផ្ទាំងកែសម្រួល Presentation បង្ហាញស៊ុមពណ៌ស្វាយជុំវិញទំព័រស្លាយ និងរបារអណ្ដែតខាងលើមាន Edit, Replace, 5.0s, Animate និង Position',
      intro:
        'ដើម្បីដាក់ចលនាឱ្យទំព័រស្លាយនីមួយៗ លោកអ្នកត្រូវចុចជ្រើសរើសលើផ្ទៃទំព័រស្លាយជាមុនសិន ទើបរបារឧបករណ៍ទំព័រលេចឡើង។',
      steps: [
        'ចុចលើផ្ទៃទំព័រស្លាយ (Canvas) នៅកណ្ដាល រហូតដល់ឃើញស៊ុមពណ៌ស្វាយព័ទ្ធជុំវិញទំព័រ។',
        'ពិនិត្យមើលរបារឧបករណ៍អណ្ដែតខាងលើទំព័រ ដែលរួមមាន <span class="ui-badge">Edit</span> <span class="ui-badge">Replace</span> រយៈពេល <span class="ui-badge">5.0s</span> រង្វង់ប្ដូរពណ៌ផ្ទៃទំព័រ <span class="ui-badge ui-badge--violet">Animate</span> <span class="ui-badge">Position</span> រូបចម្លងរចនាប័ទ្ម (Copy style) និង Comment។',
        'ចុចលើប៊ូតុង <span class="ui-badge ui-badge--violet">Animate</span> ដើម្បីបើកផ្ទាំងជ្រើសរើសចលនាដាក់ឱ្យទំព័រស្លាយ ឬស្លាយទាំងមូល។'
      ],
      tip: 'ប្រសិនបើមិនឃើញប៊ូតុង <span class="ui-badge">Animate</span> សម្រាប់ទំព័រ សូមចុចត្រង់ផ្ទៃទំនេរនៃទំព័រស្លាយ (កុំចុចលើប្រអប់អក្សរ) ដើម្បីជ្រើសរើស Page ទាំងមូល។'
    },
    {
      type: 'lesson',
      number: 36,
      topic: 'ជំហានទី ៣៤ • Page & Magic Animate',
      title: 'ការដាក់ចលនាស្លាយដោយប្រើ Page Animations និង Magic Animate',
      subtitle: 'Page Animations — ជ្រើសរើសចលនា Featured, General ឬ Magic Animate',
      image: 'image/33.png',
      imageAlt: 'ផ្ទាំង Page Animations ខាងឆ្វេងបង្ហាញ Magic Animate (New), Featured (Simple, Sleek, Fun, Party, Corporate, Chill) និង General (Rise, Pan, Fade, Pop, Wipe, Breathe)',
      intro:
        'បន្ទាប់ពីចុច Animate ផ្ទាំង <span class="ui-badge ui-badge--violet">Page Animations</span> នឹងបើកនៅខាងឆ្វេងដើម្បីឱ្យអ្នកជ្រើសរើសចលនាបង្ហាញស្លាយបានច្រើនបែប។',
      steps: [
        'នៅក្រោម <span class="ui-badge">Animate entire design</span> មានមុខងារ <span class="ui-badge ui-badge--violet">Magic Animate</span> (<span class="ui-badge">New</span> + សញ្ញាមកុដ Pro) សម្រាប់ដាក់ចលនាគ្រប់ទំព័រដោយស្វ័យប្រវត្តិក្នុងរចនាប័ទ្មតែមួយ។',
        'ផ្នែក <span class="ui-badge">Featured</span> ផ្ដល់ជម្រើសចលនាពេញនិយមដូចជា <span class="ui-badge">Simple</span> <span class="ui-badge">Sleek</span> <span class="ui-badge">Fun</span> <span class="ui-badge">Party</span> <span class="ui-badge">Corporate</span> និង <span class="ui-badge">Chill</span>។',
        'ផ្នែក <span class="ui-badge">General</span> មានចលនាមូលដ្ឋានឥតគិតថ្លៃដូចជា <span class="ui-badge">Rise</span> <span class="ui-badge">Pan</span> <span class="ui-badge">Fade</span> <span class="ui-badge">Pop</span> <span class="ui-badge">Wipe</span> និង <span class="ui-badge">Breathe</span> សម្រាប់អនុវត្តលើទំព័រនីមួយៗ។'
      ],
      tip: 'សម្រាប់បទបង្ហាញផ្លូវការ គួរជ្រើសចលនាបែបសាមញ្ញដូចជា <span class="ui-badge">Simple</span> <span class="ui-badge">Fade</span> ឬ <span class="ui-badge">Rise</span> ដើម្បីឱ្យទស្សនិកជនងាយស្រួលតាមដានខ្លឹមសារ។'
    },
    {
      type: 'lesson',
      number: 37,
      topic: 'ជំហានទី ៣៥ • ចូលប្រើ Canva AI (Cora)',
      title: 'ការចូលប្រើប្រាស់ Canva AI (Cora) ដើម្បីបង្កើតគំនិតរចនា',
      subtitle: 'Cora / Canva AI, upgraded — ជ្រើសប្រភេទការងារ និងបញ្ចូល Prompt តាមតម្រូវការ',
      image: 'image/34.png',
      imageAlt: 'ផ្ទាំង Canva AI (Cora) បង្ហាញសារស្វាគមន៍ Hope you’ve had a nice day Kwan!, Canva AI, upgraded, ប៊ូតុងប្រភេទ Presentations ដល់ Flyers និងប្រអប់ Describe your idea or choose above',
      intro:
        'នៅរបារម៉ឺនុយខាងឆ្វេង លោកអ្នកអាចចុចលើ <span class="ui-badge ui-badge--violet">Cora</span> ដើម្បីបើកជំនួយការ <strong>Canva AI</strong> ដែលជួយបង្កើតស្នាដៃរចនាពីសំណេរ Prompt។',
      steps: [
        'ផ្ទាំងស្វាគមន៍បង្ហាញសារ <span class="ui-badge">Hope you’ve had a nice day Kwan!</span> និង <span class="ui-badge">Canva AI, upgraded.</span> រួមជាមួយប៊ូតុងប្រភេទរចនាខាងក្រោមដូចជា <span class="ui-badge ui-badge--violet">Presentations</span> <span class="ui-badge">Social media</span> <span class="ui-badge">Videos</span> <span class="ui-badge">Code</span> <span class="ui-badge">Docs</span> <span class="ui-badge">Whiteboards</span> <span class="ui-badge">Logos</span> <span class="ui-badge">Posters</span> និង <span class="ui-badge">Flyers</span>។',
        'ចុចក្នុងប្រអប់ <span class="ui-badge">Describe your idea or choose above</span> ដើម្បីសរសេរគំនិត (Prompt) ឬចុច <span class="ui-badge">+</span> ដើម្បីភ្ជាប់ឯកសារ/រូបភាពបន្ថែម។',
        'អាចជ្រើសកម្រិតនៅត្រង់ <span class="ui-badge">Standard &#9662;</span> ប្រើរូបមីក្រូហ្វូនសម្រាប់និយាយបញ្ចូលសំឡេង រួចចុចប៊ូតុងព្រួញ <span class="ui-badge ui-badge--violet">&rarr;</span> ដើម្បីឱ្យ AI ចាប់ផ្ដើមបង្កើតស្នាដៃ។'
      ],
      tip: 'ការសរសេរ Prompt ឱ្យបានច្បាស់លាស់ (បញ្ជាក់ប្រធានបទ គោលបំណង និងរចនាប័ទ្ម) ជួយឱ្យ <span class="ui-badge">Cora</span> បង្កើត Presentation ឬ Poster បានត្រឹមត្រូវតាមការចង់បាន។'
    },
    {
      type: 'lesson',
      number: 38,
      topic: 'ជំហានទី ៣៦ • Dream Lab AI',
      title: 'ការប្រើប្រាស់ Dream Lab ដើម្បីបង្កើតរូបភាព វីដេអូ និងសំឡេងដោយ AI',
      subtitle: 'Dream Lab — ជ្រើសរើស AI Model ឬ Recipe ដើម្បីបង្កើតមាតិកាឌីជីថលថ្មី',
      image: 'image/35.png',
      imageAlt: 'ផ្ទាំង Dream Lab បង្ហាញម៉ឺនុយ Studio, Recipes, Library ចំណងជើង Imagine anything. Then bring it to life., ប្រអប់ Describe an image..., ប៊ូតុង Image/Video/Audio, បញ្ជី AI Models និង Start from a recipe',
      intro:
        'នៅរបារម៉ឺនុយខាងឆ្វេង ការចុចលើ <span class="ui-badge ui-badge--violet">Dream Lab</span> នឹងនាំអ្នកទៅកាន់ផ្ទាំងបង្កើតរូបភាព វីដេអូ និងសំឡេងដោយ AI ក្រោមចំណងជើង <strong>"Imagine anything. Then bring it to life."</strong>។',
      steps: [
        'របារខាងលើរួមមានផ្ទាំង <span class="ui-badge">Dream Lab</span> <span class="ui-badge">Studio</span> <span class="ui-badge">Recipes</span> និង <span class="ui-badge">Library</span> ហើយនៅក្នុងប្រអប់ <span class="ui-badge">Describe an image...</span> លោកអ្នកអាចជ្រើសប្រភេទ <span class="ui-badge ui-badge--violet">Image</span> <span class="ui-badge">Video</span> ឬ <span class="ui-badge">Audio</span> រួមទាំងប៊ូតុង <span class="ui-badge">+</span> សម្រាប់ភ្ជាប់រូបយោង។',
        'ចុចបញ្ជីជ្រើសរើស AI Model (លំនាំដើម <span class="ui-badge ui-badge--violet">Canva Craft 1</span>) ដើម្បីរើសម៉ូដែលសមស្របដូចជា <span class="ui-badge">Muse Image</span> <span class="ui-badge">GPT Image 2.6 Sunburst</span> <span class="ui-badge">GPT Image 2.6 Flare</span> <span class="ui-badge">Nano Banana 2.1</span> <span class="ui-badge">Nano Banana Pro</span> និង <span class="ui-badge">Seedream 5</span> រួចចុច <span class="ui-badge">&rarr;</span> ដើម្បីបង្កើត។',
        'ប្រសិនបើចង់បានគំរូរហ័ស សូមប្រើផ្នែក <span class="ui-badge">Start from a recipe</span> ខាងក្រោម (ដូចជា <em>Before-and-after</em>, <em>3D Reference View</em>, <em>Brand film ad</em>, <em>Brand Mockup</em>) ដែលកំណត់ Model រចនាប័ទ្ម និង Prompt ឱ្យស្រាប់ដោយចុចតែម្ដង។'
      ],
      tip: 'ម៉ូដែលដែលមានរូបមកុដពណ៌មាស (ដូចជា <span class="ui-badge">Nano Banana 2.1</span> និង <span class="ui-badge">Nano Banana Pro</span>) តម្រូវឱ្យប្រើគណនី Canva Pro ចំណែក <span class="ui-badge">Canva Craft 1</span> និង <span class="ui-badge">Muse Image</span> អាចប្រើបានភ្លាមៗ។'
    },
    {
      type: 'lesson',
      number: 39,
      topic: 'ជំហានទី ៣៧ • សរសេរ Prompt ក្នុង Cora',
      title: 'ការសរសេរ Prompt ក្នុង Cora AI ដើម្បីបង្កើត Presentation',
      subtitle: 'Cora Presentations — បញ្ចូលប្រធានបទបទបង្ហាញលើផ្ទៃគំរូ Presentations',
      image: 'image/36.png',
      imageAlt: 'ផ្ទាំង Cora AI ក្នុងរបៀប Presentations បង្ហាញផ្ទៃខាងក្រោយរូបគំរូស្លាយជាច្រើន និងប្រអប់ Prompt សរសេរ A presentation about HOW TO LEARNING ENGLISH FAST ជាមួយប៊ូតុង +, Standard, Mic និងព្រួញពណ៌ស្វាយ',
      intro:
        'នៅពេលជ្រើសប្រភេទ <span class="ui-badge ui-badge--violet">Presentations</span> ក្នុង <span class="ui-badge">Cora</span> ផ្ទៃខាងក្រោយនឹងបង្ហាញរចនាប័ទ្មគំរូស្លាយចម្រុះ រួមជាមួយប្រអប់បញ្ចូល Prompt នៅផ្នែកខាងក្រោម។',
      steps: [
        'វាយបញ្ចូលសំណើរចនារបស់អ្នកក្នុងប្រអប់ Prompt ដូចក្នុងឧទាហរណ៍៖ <span class="ui-badge">A presentation about HOW TO LEARNING ENGLISH FAST</span>។',
        'លោកអ្នកអាចចុចប៊ូតុង <span class="ui-badge">+</span> នៅខាងឆ្វេងដើម្បីបន្ថែមឯកសារឬរូបភាព ជ្រើសកម្រិតនៅត្រង់ <span class="ui-badge">Standard &#9662;</span> ឬប្រើរូបមីក្រូហ្វូនដើម្បីនិយាយបញ្ចូលសំឡេង។',
        'ពិនិត្យខ្លឹមសារ Prompt រួចរាល់ហើយ សូមចុចប៊ូតុងព្រួញពណ៌ស្វាយ <span class="ui-badge ui-badge--violet">&rarr;</span> នៅខាងស្ដាំដើម្បីឱ្យ Cora AI ចាប់ផ្ដើមសាងសង់បទបង្ហាញ (ឬចុច <span class="ui-badge">&times;</span> នៅជ្រុងស្ដាំលើដើម្បីបិទផ្ទាំងនេះ)។'
      ],
      tip: 'ការបញ្ជាក់ប្រធានបទឱ្យច្បាស់ក្នុងប្រអប់ Prompt ជួយឱ្យ <span class="ui-badge">Cora</span> រៀបចំគ្រោងស្លាយ រូបភាព និងខ្លឹមសារបានត្រឹមត្រូវតាំងពីដំបូង។'
    },
    {
      type: 'lesson',
      number: 40,
      topic: 'ជំហានទី ៣៨ • តាមដាន AI បង្កើតស្លាយ',
      title: 'ការតាមដានដំណើរការគិត និងសាងសង់ស្លាយរបស់ Canva AI',
      subtitle: 'Thought & Working... — មើលគ្រោងគំនិត AI និងគ្រប់គ្រងសំណើបច្ចុប្បន្ន',
      image: 'image/37.png',
      imageAlt: 'ផ្ទាំងដំណើរការរបស់ Cora AI បង្ហាញសំណើអ្នកប្រើ, ប្រអប់ Thought, Creating a fast English-learning presentation, Working..., ប៊ូតុង Stop និង Add to the current request',
      intro:
        'ក្រោយពេលផ្ញើ Prompt រួច Canva AI នឹងបង្ហាញដំណើរការគិតរៀបចំគ្រោងស្លាយជាជំហានៗ មុនពេលចេញជាលទ្ធផលបទបង្ហាញពេញលេញ។',
      steps: [
        'ផ្នែកខាងលើបង្ហាញសារសំណើរបស់អ្នក និងប្រអប់ <span class="ui-badge">&#8964; Thought</span> ដែលពន្យល់ពីរបៀប AI រៀបចំរចនាប័ទ្ម និងចំណុចសំខាន់ៗនៃស្លាយនីមួយៗ (ដូចជា Title slide, 15-minute daily practice, Shadowing និង Closing slide)។',
        'ខាងក្រោមមានសញ្ញាបង្ហាញស្ថានភាព <span class="ui-badge ui-badge--violet">&gt; Creating a fast English-learning presentation</span> ដែលកំពុងដំណើរការសាងសង់ស្លាយដោយស្វ័យប្រវត្តិ។',
        'នៅរបារខាងក្រោមបង្ហាញពាក្យ <span class="ui-badge">Working...</span> និងប៊ូតុង <span class="ui-badge">Stop</span> (សម្រាប់បញ្ឈប់ដំណើរការ) ព្រមទាំងប្រអប់ <span class="ui-badge">Add to the current request</span> ប្រសិនបើចង់បញ្ចូលការណែនាំបន្ថែម។'
      ],
      tip: 'សូមរង់ចាំប៉ុន្មានវិនាទីរហូតដល់ស្ថានភាព <span class="ui-badge">Working...</span> បញ្ចប់ ដើម្បីឱ្យ AI បង្កើតស្លាយគ្រប់ទំព័របានពេញលេញ។'
    },
    {
      type: 'lesson',
      number: 41,
      topic: 'ជំហានទី ៣៩ • ពិនិត្យលទ្ធផល Preview',
      title: 'ការពិនិត្យលទ្ធផល Preview ស្លាយទាំង ៩ និងប៊ូតុង Edit this design',
      subtitle: 'AI Presentation Preview — មើលស្លាយសាកល្បង ទាញយក ឬបើកកែសម្រួលបន្ត',
      image: 'image/38.png',
      imageAlt: 'ផ្ទាំងលទ្ធផល Cora AI បង្ហាញ Preview ស្លាយទី ១ Learn English Fast, ស្លាយតូចៗខាងក្រោមរហូតដល់ +5 (សរុប ៩ ស្លាយ), ប៊ូតុង Edit this design, Download និងប្រអប់ How can I help?',
      intro:
        'នៅពេលដំណើរការបង្កើតចប់សព្វគ្រប់ Cora AI នឹងបង្ហាញផ្ទាំង Preview នៃបទបង្ហាញ <strong>"Learn English Fast"</strong> ដែលមានស្លាយសរុបចំនួន ៩ ស្លាយ។',
      steps: [
        'លោកអ្នកអាចមើលស្លាយធំខាងលើ និងចុចលើស្លាយតូចៗ (Thumbnails) ខាងក្រោមដើម្បីពិនិត្យទំព័រទាំង ៩ (មានបង្ហាញស្លាយ ១–៤ និងប្រអប់ <span class="ui-badge">+5</span> សម្រាប់ស្លាយនៅសល់)។',
        'ចុចប៊ូតុងពណ៌ស្វាយ <span class="ui-badge ui-badge--violet">Edit this design</span> ដើម្បីនាំបទបង្ហាញនេះចូលទៅកែសម្រួលលម្អិតក្នុងផ្ទាំង Canva Editor ឬចុច <span class="ui-badge">Download</span> ដើម្បីទាញយកភ្លាមៗ។',
        'ប្រសិនបើចង់ឱ្យ AI កែប្រែពាក្យពេចន៍ ឬកែសម្រួលប្លង់បន្ថែមមុនពេលបើក Editor អាចវាយបញ្ជាក្នុងប្រអប់ <span class="ui-badge">How can I help?</span> នៅខាងក្រោមបាន។'
      ],
      tip: 'គួរចុចពិនិត្យគ្រប់ស្លាយទាំង ៩ ជាមុន រួចចុច <span class="ui-badge">Edit this design</span> ដើម្បីកែតម្រូវអក្សរ រូបភាព និងបន្ថែមព័ត៌មានផ្ទាល់ខ្លួន។'
    },
    {
      type: 'lesson',
      number: 42,
      topic: 'ជំហានទី ៤០ • កែសម្រួលស្លាយក្នុង Editor',
      title: 'ការកែសម្រួលស្លាយដែល AI បង្កើតនៅក្នុងផ្ទាំង Canva Editor',
      subtitle: 'Learning English Fast — គ្រប់គ្រងស្លាយទាំង ៩ ទំព័រជាមួយ Cora និងឧបករណ៍ Editor',
      image: 'image/39.png',
      imageAlt: 'ផ្ទាំង Canva Editor សម្រាប់ឯកសារ Learning English Fast បង្ហាញផ្ទាំង Cora ខាងឆ្វេងរាយស្លាយ 1. Cover ដល់ 9. Closing, ក្រដាសកែស្លាយ Learn English Fast នៅកណ្ដាល, ជួរស្លាយខាងក្រោម, Pages 1 / 9, Zoom 61%, Present និង Share',
      intro:
        'ក្រោយចុច <span class="ui-badge ui-badge--violet">Edit this design</span> បទបង្ហាញ <span class="ui-badge">Learning English Fast</span> នឹងបើកក្នុងផ្ទាំង Canva Editor ពេញលេញ ដែលអាចកែបានទាំងដោយដៃ និងតាមរយៈជំនួយការ AI។',
      steps: [
        '<strong>បន្ទះ Cora ខាងឆ្វេង៖</strong> បង្ហាញបញ្ជីស្លាយទាំង ៩ (<span class="ui-badge">1. Cover</span> ដល់ <span class="ui-badge">9. Closing</span>) ជាមួយប្រអប់ <span class="ui-badge">How can I help?</span> សម្រាប់បញ្ជាឱ្យ AI កែសម្រួលបន្ត ខណៈរបារឧបករណ៍ខាងឆ្វេងបំផុតមាន <span class="ui-badge">Templates</span> <span class="ui-badge">Elements</span> <span class="ui-badge">Text</span> <span class="ui-badge">Uploads</span> ជាដើម។',
        '<strong>ផ្ទាំងកណ្ដាល និងរបារខាងក្រោម៖</strong> ចុចលើប្រអប់អក្សរដូចជា <span class="ui-badge ui-badge--violet">Learn English Fast</span> ឬរូបភាពដើម្បីកែសម្រួលផ្ទាល់ ហើយប្រើជួរទំព័រខាងក្រោម (<span class="ui-badge">1 - Cover</span> ដល់ <span class="ui-badge">9 - Closing</span>) រួមជាមួយ <span class="ui-badge">Notes</span> <span class="ui-badge">Timer</span> កម្រិតពង្រីក <span class="ui-badge">61%</span> និង <span class="ui-badge">Pages 1 / 9</span>។',
        '<strong>របារខាងលើ៖</strong> រួមមាន <span class="ui-badge">File</span> <span class="ui-badge">Resize</span> និង <span class="ui-badge">Editing</span> នៅខាងឆ្វេង ព្រមទាំងប៊ូតុង <span class="ui-badge ui-badge--violet">Present</span> (បញ្ចាំងស្លាយ) និង <span class="ui-badge">Share</span> (ចែករំលែក ឬ Download) នៅជ្រុងខាងស្ដាំ។'
      ],
      tip: 'ការផ្សំគ្នារវាងការបង្កើតរហ័សដោយ <span class="ui-badge">Cora AI</span> និងការកែលម្អផ្ទាល់ក្នុង <span class="ui-badge">Canva Editor</span> ជួយឱ្យលោកអ្នកផលិតបទបង្ហាញស្អាតមានវិជ្ជាជីវៈក្នុងពេលដ៏ខ្លី។'
    }
  ];

  window.CANVA_COURSE = Object.freeze({
    COURSE_META,
    SLIDES
  });
})();
