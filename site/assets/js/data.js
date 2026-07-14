/* Million Coders — content data. Plain JS (not fetched JSON) so pages work from file://.
   When a real backend/CMS arrives, this file is what it replaces. */

var MC_DATA = {

  /* ================= TRACKS / MODULES / LESSONS ================= */
  tracks: [
    {
      id: 'py1', icon: '🐍', core: true,
      name: { en: 'Python · Level 1', ar: 'بايثون · المستوى 1' },
      desc: { en: 'The core track: from zero to loops and functions.', ar: 'المسار الأساسي: من الصفر إلى الحلقات والدوال.' },
      tag: { en: 'Core', ar: 'أساسي' },
      modules: [
        {
          id: 'py1-m1', icon: '🎒',
          title: { en: 'Module 1 · Python basics', ar: 'الوحدة 1 · أساسيات بايثون' },
          lessons: [
            {
              id: 'py1-m1-l1',
              title: { en: 'Lesson 1 · Hello, Python', ar: 'الدرس 1 · مرحبًا بايثون' },
              videoMeta: { en: '🎬 06:15 · Arabic with subtitles', ar: '🎬 06:15 · بالعربية مع ترجمة' },
              body: {
                en: 'print() puts text on the screen — your first superpower. In this lesson you write and run your very first Python program.',
                ar: 'print()‎ تعرض نصًا على الشاشة — قوّتك الخارقة الأولى. في هذا الدرس تكتب وتشغّل أول برنامج بايثون لك.'
              },
              quiz: {
                question: { en: 'What does this program show?', ar: 'ماذا يعرض هذا البرنامج؟' },
                code: 'print("Hi!")\nprint("Hi!")',
                answers: [{ en: 'Hi! once', ar: 'Hi!‎ مرة واحدة' }, { en: 'Hi! twice', ar: 'Hi!‎ مرتين' }, { en: 'Nothing', ar: 'لا شيء' }],
                correct: 1
              }
            },
            {
              id: 'py1-m1-l2',
              title: { en: 'Lesson 2 · Variables & input', ar: 'الدرس 2 · المتغيرات والإدخال' },
              videoMeta: { en: '🎬 07:40 · Arabic with subtitles', ar: '🎬 07:40 · بالعربية مع ترجمة' },
              body: {
                en: 'Variables are labeled boxes for values. input() reads what the user types, and int() turns text into a number you can calculate with.',
                ar: 'المتغيرات علب مسمّاة للقيم. input()‎ تقرأ ما يكتبه المستخدم، وint()‎ تحوّل النص إلى عدد يمكن الحساب به.'
              },
              quiz: {
                question: { en: 'What is x at the end?', ar: 'ما قيمة x في النهاية؟' },
                code: 'x = 3\nx = x + 2',
                answers: [{ en: '3', ar: '3' }, { en: '5', ar: '5' }, { en: 'x + 2', ar: 'x + 2' }],
                correct: 1
              }
            }
          ]
        },
        {
          id: 'py1-m2', icon: '🔁',
          title: { en: 'Module 2 · Loops & logic', ar: 'الوحدة 2 · الحلقات والمنطق' },
          lessons: [
            {
              id: 'py1-m2-l1',
              title: { en: 'Lesson 1 · For loops', ar: 'الدرس 1 · حلقات for' },
              videoMeta: { en: '🎬 08:05 · Arabic with subtitles', ar: '🎬 08:05 · بالعربية مع ترجمة' },
              body: {
                en: 'A for loop repeats code a known number of times. Instead of copying print() five times, you write it once and let the loop count.',
                ar: 'حلقة for تكرر الكود عددًا معلومًا من المرات. بدل نسخ print()‎ خمس مرات، تكتبها مرة واحدة وتترك الحلقة تعدّ.'
              },
              quiz: {
                question: { en: 'How many times does this print?', ar: 'كم مرة يطبع هذا الكود؟' },
                code: 'for i in range(4):\n    print("hop")',
                answers: [{ en: '3', ar: '3' }, { en: '4', ar: '4' }, { en: '5', ar: '5' }],
                correct: 1
              }
            },
            {
              id: 'py1-m2-l2',
              title: { en: 'Lesson 2 · Ranges', ar: 'الدرس 2 · المجالات' },
              videoMeta: { en: '🎬 05:50 · Arabic with subtitles', ar: '🎬 05:50 · بالعربية مع ترجمة' },
              body: {
                en: 'range(1, n + 1) counts from 1 up to n — it stops one before the end. Master this and half your loop bugs disappear.',
                ar: 'range(1, n + 1)‎ تعدّ من 1 إلى n — تتوقف قبل النهاية بواحد. أتقن هذا ونصف أخطاء حلقاتك سيختفي.'
              },
              quiz: {
                question: { en: 'What does list(range(2, 5)) contain?', ar: 'ماذا يحتوي list(range(2, 5))‎؟' },
                code: 'list(range(2, 5))',
                answers: [{ en: '[2, 3, 4]', ar: '[2, 3, 4]' }, { en: '[2, 3, 4, 5]', ar: '[2, 3, 4, 5]' }, { en: '[3, 4, 5]', ar: '[3, 4, 5]' }],
                correct: 0
              }
            },
            {
              id: 'py1-m2-l3',
              title: { en: 'Lesson 3 · While loops', ar: 'الدرس 3 · حلقات while' },
              videoMeta: { en: '🎬 08:42 · Arabic with subtitles', ar: '🎬 08:42 · بالعربية مع ترجمة' },
              body: {
                en: 'A while loop repeats code as long as a condition is true. In this lesson you’ll learn when to prefer it over for — and how to avoid infinite loops.',
                ar: 'حلقة while تعيد تنفيذ الكود ما دام الشرط صحيحًا. في هذا الدرس نتعلم متى نستخدمها بدل for، وكيف نتجنب الحلقات اللانهائية.'
              },
              quiz: {
                question: { en: 'How many times will "go" be printed?', ar: 'كم مرة سيُطبع "go"؟' },
                code: 'i = 0\nwhile i < 3:\n    print("go")\n    i = i + 1',
                answers: [{ en: '2', ar: '2' }, { en: '3', ar: '3' }, { en: 'Forever', ar: 'إلى ما لا نهاية' }],
                correct: 1
              }
            }
          ]
        },
        {
          id: 'py1-m3', icon: '🧰', comingSoon: true,
          title: { en: 'Module 3 · Functions', ar: 'الوحدة 3 · الدوال' },
          lessons: []
        }
      ]
    },
    {
      id: 'web', icon: '🌐', comingSoon: true,
      name: { en: 'Web: HTML/CSS/JS', ar: 'الويب: HTML/CSS/JS' },
      desc: { en: 'Build real pages and share them.', ar: 'ابنِ صفحات حقيقية وشاركها.' },
      tag: { en: 'Optional', ar: 'اختياري' }, modules: []
    },
    {
      id: 'blocks', icon: '🧩', comingSoon: true,
      name: { en: 'Python blocks', ar: 'مكعبات بايثون' },
      desc: { en: 'The bridge from blocks to real Python code.', ar: 'جسر من المكعبات إلى كود بايثون حقيقي.' },
      tag: { en: 'Optional', ar: 'اختياري' }, modules: []
    },
    {
      id: 'arduino', icon: '🤖', comingSoon: true,
      name: { en: 'Arduino simulation', ar: 'محاكاة أردوينو' },
      desc: { en: 'Virtual circuits and robots (Wokwi).', ar: 'دوائر وروبوتات افتراضية (Wokwi).' },
      tag: { en: 'Optional', ar: 'اختياري' }, modules: []
    },
    {
      id: 'cpp', icon: '⚙️', lockedUntilTrack: 'py1',
      name: { en: 'Competitive C/C++', ar: '‪C/C++‬ تنافسي' },
      desc: { en: 'Olympiad-style algorithms.', ar: 'خوارزميات بأسلوب الأولمبياد.' },
      tag: { en: 'Locked', ar: 'مقفل' }, modules: []
    }
  ],

  /* ================= PROBLEMS ================= */
  problems: [
    {
      id: 'sum-two', icon: '💻', lang: 'python', diff: 1, kind: 'judge', xp: 15,
      title: { en: 'Sum of two numbers', ar: 'مجموع عددين' },
      meta: { en: 'Read two numbers, print their sum · Module 1', ar: 'اقرأ عددين واطبع مجموعهما · الوحدة 1' },
      statement: {
        en: 'Read two integers, one per line, and print their sum.',
        ar: 'اقرأ عددين صحيحين، كل واحد في سطر، واطبع مجموعهما.'
      },
      sampleIn: '3\n4', sampleOut: '7',
      hint: { en: 'Read each line with int(input()), then print(a + b).', ar: 'اقرأ كل سطر بـ int(input())‎ ثم print(a + b)‎.' },
      starter: '# read two numbers, print the sum\n',
      tests: [{ i: '3\n4', o: '7' }, { i: '10\n-2', o: '8' }, { i: '0\n0', o: '0' }, { i: '250\n750', o: '1000' }]
    },
    {
      id: 'even-odd', icon: '💻', lang: 'python', diff: 1, kind: 'judge', xp: 15,
      title: { en: 'Even or odd?', ar: 'زوجي أم فردي؟' },
      meta: { en: 'If/else practice · Module 1', ar: 'تمرين if/else · الوحدة 1' },
      statement: {
        en: 'Read an integer n. Print "even" if it is even, "odd" if it is odd.',
        ar: 'اقرأ عددًا صحيحًا n. اطبع "even" إن كان زوجيًا و"odd" إن كان فرديًا.'
      },
      sampleIn: '6', sampleOut: 'even',
      hint: { en: 'n % 2 gives the remainder when dividing by 2.', ar: 'n % 2 يعطي باقي القسمة على 2.' },
      starter: 'n = int(input())\n',
      tests: [{ i: '6', o: 'even' }, { i: '7', o: 'odd' }, { i: '0', o: 'even' }, { i: '-3', o: 'odd' }]
    },
    {
      id: 'counting-robot', icon: '💻', lang: 'python', diff: 2, kind: 'judge', xp: 20,
      title: { en: 'The counting robot', ar: 'روبوت العدّ' },
      meta: { en: 'Loops: print a pattern · Module 2', ar: 'الحلقات: اطبع نمطًا · الوحدة 2' },
      statement: {
        en: 'Our robot is learning to count! Read an integer n, then print the numbers from 1 to n on one line, separated by spaces.',
        ar: 'روبوتنا يتعلّم العدّ! اقرأ عددًا صحيحًا n ثم اطبع الأعداد من 1 إلى n في سطر واحد، مفصولة بفراغ.'
      },
      sampleIn: '5', sampleOut: '1 2 3 4 5',
      hint: { en: 'Use range(1, n + 1) — remember that range stops one before the end!', ar: 'استعمل range(1, n + 1)‎ — تذكّر أن range تتوقف قبل النهاية بواحد!' },
      starter: 'n = int(input())\n',
      tests: [{ i: '5', o: '1 2 3 4 5' }, { i: '1', o: '1' }, { i: '10', o: '1 2 3 4 5 6 7 8 9 10' }]
    },
    {
      id: 'fox-cheese', icon: '🧩', lang: 'blocks', diff: 1, kind: 'blocks', xp: 20,
      title: { en: 'Help the fox reach the cheese', ar: 'ساعد الثعلب ليصل إلى الجبن' },
      meta: { en: 'Maze · move blocks', ar: 'متاهة · مكعبات التحرك' },
      instruction: {
        en: 'Line up arrow blocks so the fox walks to the cheese 🧀 — watch out for rocks!',
        ar: 'رتّب مكعبات الأسهم ليمشي الثعلب إلى الجبن 🧀 — انتبه للصخور!'
      },
      maze: { w: 5, h: 5, start: { x: 0, y: 4 }, goal: { x: 4, y: 0 }, walls: ['1,3', '2,3', '1,1', '3,1'], star3: 8, star2: 10 }
    },
    {
      id: 'loop-the-loop', icon: '🧩', lang: 'blocks', diff: 2, kind: 'blocks', xp: 25,
      title: { en: 'Loop the loop', ar: 'كرّر الحركة' },
      meta: { en: 'Maze · fewer blocks, more stars', ar: 'متاهة · مكعبات أقل، نجوم أكثر' },
      instruction: {
        en: 'A longer path this time. Fewer blocks earn more stars — plan before you run!',
        ar: 'الطريق أطول هذه المرة. المكعبات الأقل تكسب نجومًا أكثر — خطّط قبل التشغيل!'
      },
      maze: { w: 6, h: 6, start: { x: 0, y: 5 }, goal: { x: 5, y: 0 }, walls: ['1,4', '2,4', '3,4', '4,2', '3,2', '2,2', '5,4', '0,2'], star3: 10, star2: 13 }
    },
    {
      id: 'html-skeleton', icon: '🌐', lang: 'web', diff: 2, kind: 'mcq', xp: 15,
      title: { en: 'Tags quiz: build a page skeleton', ar: 'اختبار الوسوم: هيكل صفحة' },
      meta: { en: '4 questions · HTML basics', ar: '4 أسئلة · أساسيات HTML' },
      questions: [
        {
          q: { en: 'Which tag holds everything the visitor sees?', ar: 'أي وسم يحتوي كل ما يراه الزائر؟' },
          answers: ['<head>', '<body>', '<title>'], correct: 1
        },
        {
          q: { en: 'Which tag makes the biggest heading?', ar: 'أي وسم يصنع أكبر عنوان؟' },
          answers: ['<h1>', '<h6>', '<p>'], correct: 0
        },
        {
          q: { en: 'Which tag creates a link?', ar: 'أي وسم يصنع رابطًا؟' },
          answers: ['<img>', '<a>', '<div>'], correct: 1
        },
        {
          q: { en: 'Where does the page title (browser tab) go?', ar: 'أين يوضع عنوان الصفحة (تبويب المتصفح)؟' },
          answers: [{ en: 'Inside <head>', ar: 'داخل <head>' }, { en: 'Inside <body>', ar: 'داخل <body>' }, { en: 'Anywhere', ar: 'في أي مكان' }], correct: 0
        }
      ]
    },
    {
      id: 'secret-decoder', icon: '💻', lang: 'python', diff: 3, kind: 'judge', xp: 30,
      lockedUntilModule: 'py1-m3',
      title: { en: 'Secret message decoder', ar: 'فك الرسالة السرية' },
      meta: { en: 'Strings & loops · unlocks at Module 3', ar: 'السلاسل والحلقات · تُفتح مع الوحدة 3' },
      statement: { en: '', ar: '' }, tests: []
    },
    {
      id: 'fast-sums', icon: '⚙️', lang: 'cpp', diff: 3, kind: 'judge', xp: 30,
      lockedUntilTrack: 'py1',
      title: { en: 'Fast sums (C++)', ar: 'مجاميع سريعة (‪C++‬)' },
      meta: { en: 'Unlocks after Python L1', ar: 'تُفتح بعد بايثون م1' },
      statement: { en: '', ar: '' }, tests: []
    }
  ],

  /* ================= EVENTS (calendar) ================= */
  /* date: YYYY-MM-DD, time optional "HH:MM", durMin for calendar links */
  events: [
    {
      id: 'live-jul18', date: '2026-07-18', time: '18:00', durMin: 60, icon: '🔴', kind: 'live',
      title: { en: 'Live meeting — Champions', ar: 'لقاء مباشر — الأبطال' },
      meta: { en: 'Greater Tunis region · 18:00 · Google Meet', ar: 'جهة تونس الكبرى · 18:00 · Google Meet' }
    },
    {
      id: 'selftest-open', date: '2026-07-20', icon: '🧪', kind: 'test',
      title: { en: 'Self-test window · Modules 1–3', ar: 'نافذة الاختبار الذاتي · الوحدات 1–3' },
      meta: { en: 'Jul 20–26 · 45 min · counts toward qualification', ar: '20–26 جويلية · 45 دقيقة · يحسب في التأهل' }
    },
    {
      id: 'live-jul25', date: '2026-07-25', time: '18:00', durMin: 60, icon: '🔴', kind: 'live',
      title: { en: 'Live meeting — Champions', ar: 'لقاء مباشر — الأبطال' },
      meta: { en: 'Greater Tunis region · 18:00 · Google Meet', ar: 'جهة تونس الكبرى · 18:00 · Google Meet' }
    },
    {
      id: 'selftest-close', date: '2026-07-26', icon: '🧪', kind: 'test',
      title: { en: 'Self-test window closes', ar: 'نافذة الاختبار الذاتي تغلق' },
      meta: { en: 'Last day to take the self-test', ar: 'آخر يوم لإجراء الاختبار الذاتي' }
    },
    {
      id: 'qualifier', date: '2026-08-08', time: '10:00', durMin: 90, icon: '🏁', kind: 'round', dark: true,
      title: { en: 'Selection round — online qualifier', ar: 'جولة الاختيار — التصفية عبر الإنترنت' },
      meta: { en: 'All leagues · from home · 90 min', ar: 'كل الفئات · من المنزل · 90 دقيقة' }
    },
    {
      id: 'finals', date: '2026-09-19', time: '09:00', durMin: 480, icon: '🏆', kind: 'finals',
      title: { en: 'National onsite finals', ar: 'النهائي الوطني الحضوري' },
      meta: { en: 'Tunis · qualifiers only · families welcome', ar: 'تونس العاصمة · المتأهلون فقط · مع أولياء الأمور' }
    }
  ],

  /* ================= BADGES ================= */
  badges: [
    { id: 'first-steps', icon: '🐣', name: { en: 'First steps', ar: 'أول خطوة' }, test: function (p) { return Object.keys(p.lessons || {}).length >= 1; } },
    { id: 'python-tamer', icon: '🐍', name: { en: 'Python tamer', ar: 'مروّض بايثون' }, test: function (p) { return Object.keys(p.lessons || {}).length >= 3; } },
    { id: 'problem-solver', icon: '✅', name: { en: 'Problem solver', ar: 'حلّال مسائل' }, test: function (p) { return Object.keys(p.solved || {}).length >= 1; } },
    { id: 'week-streak', icon: '🔥', name: { en: 'Week streak', ar: 'أسبوع متواصل' }, test: function (p) { return (p.days || []).length >= 7; } },
    { id: 'test-ace', icon: '🧪', name: { en: 'Test ace', ar: 'نجم الاختبار' }, test: function () { return false; } },
    { id: 'qualifier', icon: '🏆', name: { en: 'Qualifier', ar: 'متأهل' }, test: function () { return false; } }
  ]
};

/* ===== helpers over the data ===== */
var MC_HELP = {
  findTrack: function (id) { return MC_DATA.tracks.find(function (t) { return t.id === id; }) || null; },
  findProblem: function (id) { return MC_DATA.problems.find(function (p) { return p.id === id; }) || null; },
  allLessons: function (track) {
    var out = [];
    (track.modules || []).forEach(function (m) { (m.lessons || []).forEach(function (l) { out.push({ mod: m, lesson: l }); }); });
    return out;
  },
  findLesson: function (id) {
    for (var ti = 0; ti < MC_DATA.tracks.length; ti++) {
      var t = MC_DATA.tracks[ti];
      var all = MC_HELP.allLessons(t);
      for (var i = 0; i < all.length; i++) {
        if (all[i].lesson.id === id) return { track: t, mod: all[i].mod, lesson: all[i].lesson, index: i, all: all };
      }
    }
    return null;
  },
  trackPct: function (track) {
    var all = MC_HELP.allLessons(track);
    if (!all.length) return 0;
    var done = all.filter(function (x) { return MC.isLessonDone(x.lesson.id); }).length;
    return Math.round(100 * done / all.length);
  },
  moduleDone: function (mod) {
    return (mod.lessons || []).length > 0 && mod.lessons.every(function (l) { return MC.isLessonDone(l.id); });
  },
  moduleUnlocked: function (track, mod) {
    var idx = track.modules.indexOf(mod);
    if (idx <= 0) return true;
    return MC_HELP.moduleDone(track.modules[idx - 1]);
  },
  problemUnlocked: function (p) {
    if (p.lockedUntilTrack) return MC_HELP.trackPct(MC_HELP.findTrack(p.lockedUntilTrack)) >= 100;
    if (p.lockedUntilModule) {
      var tr = MC_DATA.tracks.find(function (t) { return t.modules.some(function (m) { return m.id === p.lockedUntilModule; }); });
      var mod = tr && tr.modules.find(function (m) { return m.id === p.lockedUntilModule; });
      return !!(mod && !mod.comingSoon && MC_HELP.moduleDone(mod));
    }
    return true;
  }
};
