// محتوى الورشة: كل مشهد مرحلة على اللوحة، وكل خطوة ضغطة «التالي»
const C = { ink:'#1f3a5f', teal:'#1fa39a', gold:'#e9a62b', coral:'#ec6a58', sky:'#3d8bd4', plum:'#8a6bc9' };
const SRC = 'المصدر: دليل معلم صعوبات التعلم، ';

const I = {
  book:`<svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><path d="M4 19V5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2"/><path d="M8 7h7M8 11h5"/></svg>`,
  loop:`<svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><path d="M17 2l3 3-3 3"/><path d="M4 11V9a4 4 0 0 1 4-4h12"/><path d="M7 22l-3-3 3-3"/><path d="M20 13v2a4 4 0 0 1-4 4H4"/></svg>`,
  cal:`<svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4M9 14l6 4M15 14l-6 4"/></svg>`,
  brain:`<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"><path d="M9 3a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 1 5 3 3 0 0 0 4 4 2 2 0 0 0 3-1V5a2 2 0 0 0-3-2z"/><path d="M15 3a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-1 5 3 3 0 0 1-4 4 2 2 0 0 1-3-1"/><circle cx="16" cy="11" r="1.5"/></svg>`,
  target:`<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="#fff"/></svg>`,
  eye:`<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/><path d="M4 4l16 16"/></svg>`,
  house:`<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><path d="M3 11l9-7 9 7v9H3z"/><path d="M9 20v-6h6v6"/><path d="M2 2l20 20"/></svg>`,
  play:`<svg width="54" height="54" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="#1f3a5f"/></svg>`,
  pin:`<svg width="70" height="70" viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7z" fill="#ec6a58"/><circle cx="12" cy="9" r="2.6" fill="#fff"/></svg>`
};
const person = `<svg viewBox="0 0 56 86"><circle cx="28" cy="17" r="14"/><path d="M6 86C6 52 13 37 28 37S50 52 50 86Z"/></svg>`;
const girl = (bg, c) => `<svg class="av" viewBox="0 0 120 120"><circle cx="60" cy="60" r="58" fill="${bg}"/><path d="M60 20c-18 0-29 13-29 31v13c0 7 4 12 9 15-12 5-20 14-22 29h84c-2-15-10-24-22-29 5-3 9-8 9-15V51c0-18-11-31-29-31z" fill="${c}"/><ellipse cx="60" cy="55" rx="15" ry="18" fill="#f3dccb"/></svg>`;
const kick = (t, c) => `<div class="kick"${c ? ` style="color:${c}"` : ''}>${t}</div>`;
const ttl = t => `<div class="ttl${t.length > 34 ? ' long' : ''}">${t}</div><div class="bar3"><i></i><i></i><i></i></div>`;
const src = t => `<div class="src">${t}</div>`;
const intro = (n, t, s) => ({ cls: 'intro', steps: 0, html: `<div class="num">${n}</div><div class="t">${t}</div><div class="ln"></div><div class="s">${s}</div>` });

const CLIPS = [
  ['r','القراءة','r1','الخلط بين المتشابهات','تقرأ «طريق» المكتوبة في دفترها، ثم تخلط بينها وبين كلمات تشبهها في الشكل: طرق وطروق','الخلط والإبدال في الحروف والكلمات المتماثلة',948,540],
  ['r','القراءة','r2','الإضافة','«ريش» تقرؤها «إرياش».. تعجز عن قراءتها، وتنطق الياء حرفًا مستقلًا لا مدًّا، وتضيف أصواتًا غير موجودة','إضافة المقاطع أو الأحرف إلى الكلمة المقروءة',948,540],
  ['r','القراءة','r3','الإبدال','«حصان» تقرؤها «حمار».. تطول عند الكلمة وتحاول، ثم تستبدلها بكلمة قريبة منها في المعنى','إبدال بعض الكلمات بكلمات أخرى قد تحمل نفس المعنى',948,540],
  ['r','القراءة','r4','الإبدال','«يطير» تقرؤها «يصير».. ولما طلبنا منها أسرع قالت «طريق»، ولم تقرأها صحيحة إلا بالتقطيع','الخلط والإبدال في الحروف والكلمات المتماثلة',948,540],
  ['r','القراءة','r5','الإضافة','«ماجد» تقرؤها «ماجيد».. تمدّ كسرة الجيم القصيرة مدًّا طويلًا، حتى وضّحنا لها أنها حركة قصيرة','إضافة المقاطع أو الأحرف إلى الكلمة المقروءة',948,540],
  ['r','القراءة','r6','سرعة فقد المعلومات','الطالبة بلا صعوبات تقرأ الكلمات صحيحة بعد التدرب عليها.. أما هنا فحتى بعد التدريب ترجع للخطأ نفسه: «حصان» «حمار»','سرعة فقد المعلومات (خصائص الذاكرة)',948,540],
  ['r','القراءة','r7','الإضافة','تقرأ «فيل» وتنطق الياء وحدها كأنها حرف مستقل.. ثم تضيف مدًّا غير موجود','إضافة المقاطع أو الأحرف إلى الكلمة المقروءة',308,540],
  ['r','القراءة','r8','الإبدال','كلمة «كتب».. تُبدل حرف التاء ياءً، وتحتاج وقتًا حتى تقرأها صحيحة','الخلط والإبدال في الحروف والكلمات المتماثلة',334,540],
  ['w','الكتابة','w1','الإدراك السمعي','«يرسم».. أربع محاولات حتى كتبتها صحيحة.. تلتقط الأصوات الأقوى في السمع: الراء (مجهورة مكررة) والميم (مجهورة بغنة)، أما السين فمهموسة رخوة أضعف في السمع','صعوبة في الإدراك السمعي (التمييز بين أصوات الحروف والكلمات)',862,540],
  ['w','الكتابة','w2','الحذف','«يلعب الأطفال في الساحة».. تفصل حروف الكلمة وتحذف المدود رغم أن الجملة أمامها','الحذف والإضافة والإبدال',862,540],
  ['w','الكتابة','w3','القلب','«العصفور».. ترتيب الحروف مقلوب، وتصححه بالتقطيع والمقارنة','عكس الأحرف أو الكلمات أو الجمل',720,540],
  ['w','الكتابة','w4','القلب','«سعيد».. تقدّم وتؤخّر الحروف، وتكتبها صحيحة حين تُنطق لها حرفًا حرفًا','عكس الأحرف أو الكلمات أو الجمل',948,540],
  ['w','الكتابة','w5','الإبدال','تكتب «السوق» صحيحة.. ثم «كبير» تكتبها «كثير»: تُبدل الباء ثاءً وتحذف الياء','الخلط في الكتابة بين الأحرف المتشابهة شكلًا، والحذف',322,540],
  ['m','الرياضيات','m1','قراءة الأعداد','«ثلاثة وخمسون».. تتردد بين ٣٥ و٥٣ و٥٠٣','صعوبة في كتابة أو قراءة الأعداد المكونة من أكثر من منزلة',334,540],
  ['m','الرياضيات','m2','التسلسل التصاعدي','تقرأ ٣٢ «٢٣».. فيخرج الترتيب من الأصغر إلى الأكبر خطأ','صعوبة في معرفة قيم المنازل والتسلسل التصاعدي أو التنازلي للأرقام',862,540],
  ['m','الرياضيات','m3','المنازل','تكتب ٧٠٠ صحيحة، ثم تقلب منازل العدد التالي.. و٨٩٤ تقرؤها «أربعة تسعة»','صعوبة في معرفة قيم المنازل',862,540],
  ['m','الرياضيات','m4','التسلسل التصاعدي','بعد ٤٩ لا تعرف ٥٠.. تحتاج لوحة الأعداد لتتذكر الترتيب','صعوبة في معرفة التسلسل التصاعدي للأرقام، وسرعة نسيان الأرقام والأعداد',340,540]
];
const CLIPCOL = { r: C.sky, w: C.coral, m: C.plum };
const AR = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);

function clipScene(c, i, total, idx) {
  const [g, gname, id, title, desc, guide, w, h] = c, col = CLIPCOL[g];
  const portrait = h > w;
  let vb, panel;
  if (portrait) { const vh = 780, vw = Math.round(vh * w / h); vb = `left:${Math.round(380 - vw / 2) + 40}px;top:60px;width:${vw}px;height:${vh}px`; panel = 'right:90px;width:760px'; }
  else { const vw = 900, vh = Math.round(vw * h / w); vb = `left:70px;top:${Math.round((900 - vh) / 2)}px;width:${vw}px;height:${vh}px`; panel = 'right:80px;width:520px'; }
  return { cls: 'clip', steps: 1, clip: id, html:
    `<div class="vbox" style="${vb}"><video src="m/${id}.mp4" poster="m/${id}.jpg" preload="none" playsinline webkit-playsinline controls></video><div class="play"><i>${I.play}</i></div></div>
     <div class="panel" style="${panel}"><div class="k2" style="color:${col}">من فصولنا: ${gname} (${AR(idx)} من ${AR(total)})</div><h2>${title}</h2><p>${desc}</p>
     <div class="gd" data-s="1" style="border-color:${col}"><span>في الدليل</span><b>${guide}</b></div></div>
     <div class="perm" style="${portrait ? 'right:90px' : 'right:80px'}">مقاطع حقيقية من غرفة المصادر بإذن أولياء الأمور.. والخصائص من دليل معلم صعوبات التعلم، صفحة ٤٣ إلى ٤٩</div>` };
}
const clipsOf = g => { const L = CLIPS.filter(c => c[0] === g); return L.map((c, i) => clipScene(c, i, L.length, i + 1)); };

function timerScene(title, sub, mins, items) {
  return { cls: 'timer', steps: 0, timer: mins * 60, html: `${kick(sub)}${ttl(title)}
    <div class="sm" style="position:absolute;top:240px;right:80px;left:80px;text-align:center;color:var(--ink2)">${items}</div>
    <div class="tclock">${AR(mins)}:٠٠</div><div class="tbar"><i></i></div>
    <div class="tbtns"><button class="tgo" style="background:${C.teal};color:#fff">ابدئي ▶</button><button class="tstop" style="background:#eef1f4;color:${C.ink}">توقفي ■</button><button class="tre" style="background:#eef1f4;color:${C.ink}">من جديد ↻</button></div>
    <div class="tdone">انتهى الوقت… لنسمع إجاباتكن</div>` };
}

const CASE = `طالبة في الصف الخامس الابتدائي، تلاحظ معلمتها أنها <span class="h" data-q="1">تواجه صعوبة في قراءة بعض الكلمات الجديدة</span>، و<span class="h" data-q="1">تقرأ ببطء وتتوقف كثيراً</span> أثناء القراءة. كما <span class="h" data-q="1 2">تجد صعوبة في دمج الأصوات لتكوين الكلمات</span>، و<span class="h" data-q="3">تحتاج إلى تكرار التدريب أكثر من مرة</span>. <span class="h" data-q="1 2">عند مناقشة الدرس شفهياً، تستطيع الطالبة الإجابة عن بعض الأسئلة بصورة أفضل</span> من أدائها عند قراءة النص بنفسها. وقد لاحظت المعلمة <span class="h" data-q="3">استمرار هذه الصعوبات</span>، فبدأت <span class="h" data-q="4">بتوثيق أداء الطالبة ومتابعة استجابتها</span> للتدريبات القرائية.`;
const QA = [
  ['ما المؤشرات التي لاحظتِها في الحالة؟', ['بطء القراءة والتوقف كثيراً، وصعوبة الكلمات الجديدة', 'صعوبة دمج الأصوات لتكوين الكلمة', 'فهمها الشفهي أفضل من قراءتها… فجوة تستحق التوثيق'], 'صفحة ٤٣ و٥٩'],
  ['ما الاستراتيجيات التي يمكن تطبيقها لمساعدة الطالبة؟', ['تقرأ معكِ بصوت واحد وإصبعها على السطر', 'تقسيم الكلمة الجديدة إلى مقاطع ثم قراءتها', 'نبني على قوتها: نص أقصر، وقبول الإجابة الشفهية'], 'صفحة ٩٦ إلى ٩٨'],
  ['ما المعلومات الإضافية التي تحتاج إليها المعلمة لفهم الصعوبة؟', ['هل سمعها وبصرها سليمان؟ هل غابت كثيراً؟ هل هناك ظرف أسري؟', 'كيف أداؤها في المواد الأخرى؟', 'ما التدريب الذي قُدّم لها؟ وكم مدته؟ وماذا تحسّن؟'], 'صفحة ١٢ و٥٩'],
  ['كيف يمكن التعاون مع معلمة صعوبات التعلم؟', ['سلّمي ما وثّقتِه لمعلمة الصعوبات', 'الإحالة بنموذج الإحالة رقم (١)', 'طبّقي معها ما تتفقان عليه داخل الفصل'], 'صفحة ٢٨ و٥٧']
];
const FILES = [
  ['ملف الحالة رقم ١', 'طالبة تغيبت عن عدة حصص، ثم واجهت صعوبة في قراءة المهارة التي شُرحت أثناء غيابها.', 'ما المعلومات التي تحتاج المعلمة إلى التحقق منها قبل تفسير الصعوبة؟', ['كم حصة غابت؟ وهل عوّضت ما فاتها من شرح وتدريب؟', 'هل تتقن المهارات التي قبلها؟', 'الغياب ظرف تعلّم، فالبداية: تعويض ما فات… ثم الملاحظة'], 'تحقّقي قبل أن تفسّري', 'صفحة ١٢ و٥٩'],
  ['ملف الحالة رقم ٢', 'طالبة تتلقى تدريباً متكرراً على قراءة الكلمات، لكنها ما زالت تواجه صعوبة في دمج الأصوات وقراءة كلمات جديدة.', 'ما الخطوات المناسبة للملاحظة والدعم والمتابعة؟', ['دوّني: ماذا دربتِها عليه؟ وكم مدته؟ وماذا تحسّن؟', 'استمرار الصعوبة رغم التدريب المنتظم مؤشر مهم', 'أحيلي لمعلمة الصعوبات… والقرار لفريق العمل'], 'وثّقي… ثم أحيلي', 'صفحة ٥٧ و٦١'],
  ['ملف الحالة رقم ٣', 'طالبة تجيب شفهياً عن الأسئلة، لكنها ترتكب أخطاء كثيرة عندما تقرأ النص بنفسها.', 'كيف يمكن للمعلمة أن تستفيد من هذه الملاحظة في تخطيط الدعم؟', ['فهمها الشفهي نقطة قوة نبني عليها', 'اقرئي لها السؤال أو النص، واقبلي إجابتها الشفهية', 'دوّني هذا الفرق وشاركيه معلمة الصعوبات'], 'ابني على قوتها', 'صفحة ٥٩ و٩٦']
];
const QUIZ = [['ذكاء طالبة صعوبات التعلم…', 'عادي أو أعلى', 'أقل من زميلاتها', 0], ['تراجعت بعد غياب طويل… هي أقرب إلى', 'صعوبات التعلم', 'التأخر الدراسي', 1], ['هل يلزم تشخيص من خارج المدرسة؟', 'لا', 'نعم', 0], ['أول ما أفعله إذا شككتُ في طالبة', 'ألاحظ وأدوّن', 'أحكم عليها', 0], ['الذاكرة العاملة تشبه…', 'خزانة لا تمتلئ', 'سبورة صغيرة تُمسح بسرعة', 1]];

const RES = [[15, 'عرفن أهم محكّ لصعوبات التعلم', 'التباعد بين القدرة العقلية والتحصيل'], [13, 'فرّقن بين طالبة الصعوبات وطالبة يسير', 'الذكاء الطبيعي مقابل الذكاء الحدّي'], [13, 'عرفن الخطوة الأولى قبل الإحالة', 'استراتيجيات داخل الفصل ثم الإحالة'], [9, 'عرفن طالبة الصعوبات في موقف صفي', 'أقل من النصف.. وهذا محور ورشتنا']];
const TOTAL = 19;

const JIT = [['ذهبت', 'ذهتب', 'دهبت'], ['نورة', 'بورة', 'تورة'], ['إلى'], ['المدرسة', 'المدسرة', 'المدرصة'], ['صباحاً،', 'صناحاً،', 'صباحاً،'], ['وقرأت'], ['قصة', 'قضة', 'فصة'], ['جميلة'], ['عن'], ['البحر،', 'النحر،', 'البجر،'], ['ثم'], ['كتبت', 'كتنت', 'كتيت'], ['ما'], ['فهمته'], ['في'], ['دفترها.', 'دفتر ها.', 'دقترها.']];

const SECTIONS = [
  { t: 'البداية' }, { t: 'ما صعوبات التعلم؟' }, { t: 'صعوبة؟ بطء؟ أم تأخر؟' }, { t: 'كيف تظهر في فصلي؟' }, { t: 'الذاكرة العاملة' }, { t: 'ماذا أفعل في فصلي؟' }, { t: 'نشاطان تطبيقيان' }, { t: 'الختام' }
];

const SCENES = [
  // ===== 0 البداية
  { sec: 0, cls: 'cover', steps: 0, html: `
    <div class="floater" style="right:140px;top:690px">ب</div><div class="floater" style="right:420px;top:740px;animation-delay:-3s">ت</div><div class="floater" style="left:640px;top:690px;animation-delay:-6s">ث</div><div class="floater" style="left:300px;top:720px;animation-delay:-1.5s">ن</div>
    <img class="logo" src="m/logo.png" alt="">
    <div class="k">ورشة عمل لمعلمات التعليم العام</div>
    <h1><em>صعوبات</em> <em style="transition-delay:.15s;color:${C.teal}">التعلم</em></h1>
    <div class="sub">نفهمها… لنُحسن دعم طالباتنا</div>
    <div class="who">تقديم: <b>أ. أبرار الحبيشي</b> · معلمة صعوبات التعلم<br>برعاية مديرة المدرسة: أ. غادة الكبيدي<br>الابتدائية التاسعة والمتوسطة الثانية عشرة · ١٤٤٨هـ</div>` },
  { sec: 0, steps: 4, html: `${kick('لنبدأ بموقف')}${ttl('ثلاث طالبات في فصلكِ…')}
    <div class="girls">
      <div class="girl card" data-s="1"><div class="ic" style="background:${C.sky}">${I.book}</div>${girl('#e5f0fb', C.sky)}<h3>الطالبة (أ)</h3><p>ذكية في النقاش وتجيب شفهياً بتميّز، لكن دفتر الإملاء مليء بالأخطاء، وقراءتها متقطعة.</p></div>
      <div class="girl card" data-s="2"><div class="ic" style="background:${C.gold}">${I.loop}</div>${girl('#fbf1de', C.gold)}<h3>الطالبة (ب)</h3><p>تحتاج تكراراً كثيراً في كل شيء، ومستواها ضعيف ومتقارب في جميع المواد.</p></div>
      <div class="girl card" data-s="3"><div class="ic" style="background:${C.coral}">${I.cal}</div>${girl('#fde8e4', C.coral)}<h3>الطالبة (ج)</h3><p>كانت متفوقة، ثم تراجع مستواها بعد غياب طويل وظروف أسرية مرّت بها هذا العام.</p></div>
    </div>
    <div class="ask" data-s="4"><span class="q">هل جميعهن لديهن صعوبات تعلم؟</span><div class="sm c-mute" style="margin-top:14px">احتفظي بإجابتكِ… سنعود إليهن</div></div>` },
  { sec: 0, map: true, steps: 7, html: '' },
  { sec: 0, id: 'results', steps: 5, html: `${kick('من إجاباتكن في الاستبيان القبلي')}${ttl('وش قالت نتائجكن؟')}
    <div class="avg" data-s="0" style="opacity:1;transform:none"><svg class="g" viewBox="0 0 220 120"><path d="M20 110a90 90 0 0 1 180 0" fill="none" stroke="#e6ebf0" stroke-width="20" stroke-linecap="round"/><path class="garc" d="M20 110a90 90 0 0 1 180 0" fill="none" stroke="${C.gold}" stroke-width="20" stroke-linecap="round" stroke-dasharray="283" stroke-dashoffset="283" style="transition:stroke-dashoffset 1.6s .6s"/></svg><div style="margin-top:-40px;font-size:44px;font-weight:700"><span class="cnt" data-to="4.6" data-dec="1">٠</span> <small style="font-size:24px;color:var(--mute)">من ٧</small></div><div class="sm c-mute">متوسط الدرجات</div></div>
    <div class="people">${Array.from({ length: TOTAL }, () => `<div class="pp">${person}</div>`).join('')}</div>
    <div class="half"><span>النصف</span></div>
    <div class="rbig"><div class="n"><span class="rn">١٩</span> <small class="rof">معلمة شاركت</small></div><div class="l rl"></div><div class="d rd"></div></div>
    <div class="rlist">${RES.map((r, i) => `<div class="ri card" data-r="${i + 1}"><b style="color:${r[0] >= 13 ? C.teal : C.coral}">${AR(r[0])} <small style="font-size:22px;color:var(--mute)">من ${AR(TOTAL)}</small></b><div class="meter"><i style="background:${r[0] >= 13 ? C.teal : C.coral}" data-w="${Math.round(r[0] / TOTAL * 100)}"></i></div><span>${r[1]}</span></div>`).join('')}</div>` },
  { sec: 0, steps: 3, html: `${kick('في نهاية الورشة.. نأمل أن')}${ttl('ومن نتائجكن بنينا أهداف الورشة')}
    ${[['تميّز', 'المعلمة طالبة صعوبات التعلم من ضعيفة التحصيل في موقف صفي', '٩', C.coral], ['تفرّق', 'المعلمة بين طالبة صعوبات التعلم وطالبة برنامج يسير', '١٣', C.teal], ['ترتّب', 'المعلمة خطوات التعامل مع الطالبة قبل الإحالة', '١٣', C.ink]].map((g, i) =>
      `<div class="goal card fromL" data-s="${i + 1}" style="top:${250 + i * 200}px"><div class="gn" style="background:${g[3]}">${AR(i + 1)}</div><div class="gt"><b style="color:${g[3]}">${g[0]}</b> ${g[1]}</div><div class="gr" style="border-color:${g[3]};color:${g[3]}"><b>${g[2]} من ${AR(TOTAL)}</b><span>نتيجة القبلي</span></div></div>`).join('')}` },
  { sec: 0, id: 'jitter', steps: 3, html: `${kick('الهدف: أن تعيشي جهد الطالبة وتوترها')}${ttl('تجربة: اقرئي بصوت مرتفع… بسرعة!')}
    <div class="jt">${JIT.map(w => `<span class="w" data-v="${w.join('|')}">${w[1] || w[0]}</span>`).join(' ')}</div>
    <div class="note card" data-s="1" style="top:620px;background:#fff6e3;font-weight:700;color:#a8720a;text-align:center">كيف شعرتِ وأنتِ تقرئين؟ وكيف شعرتِ والجميع ينتظر؟</div>
    <div class="note" data-s="3" style="top:720px;background:${C.ink};color:#fff;text-align:center;font-weight:700">هذا ما قد تعيشه الطالبة كل يوم: تجتهد وتتوتر… وهي ليست كسولة<div class="sm" style="color:#bcd0e6;font-weight:500">التجربة لا تُظهر كيف ترى الطالبة الحروف، لكنها تقرّبكِ من شعورها</div></div>` },

  // ===== 1 ما صعوبات التعلم
  { sec: 1, ...intro('١', 'ما صعوبات التعلم؟', 'التعريف المعتمد لدى وزارة التعليم… ببساطة') },
  { sec: 1, id: 'def', steps: 4, html: `${kick('مع كل ضغطة نظلّل جزءاً من التعريف ونشرحه')}${ttl('التعريف المعتمد… نفنّده معاً')}
    <div class="def"><b style="color:${C.ink}">صعوبات التعلم:</b> <span class="h" data-h="1">اضطرابات في واحدة أو أكثر من العمليات النفسية الأساسية</span> التي تتضمن فهم واستخدام اللغة المكتوبة أو اللغة المنطوقة، والتي تبدو في <span class="h" data-h="2">اضطرابات الاستماع والتفكير والكلام، والقراءة، والكتابة (الإملاء، التعبير، الخط) والرياضيات</span>، والتي <span class="h" data-h="3">لا تعود إلى أسباب تتعلق بالإعاقة العقلية أو السمعية أو البصرية أو غيرها من أنواع الإعاقة</span>، <span class="h" data-h="4">أو ظروف التعلم أو الرعاية الأسرية</span>.</div>
    ${[['ذكاؤها عادي', 'خلل في طريقة معالجة المعلومة… لا نقص في الذكاء ولا كسل.', I.brain, C.teal], ['في مهارة محددة', 'قراءة أو كتابة أو رياضيات… يكون الضعف أوضح فيها، ويمتد أثره لغيرها بدرجات متفاوتة.', I.target, C.sky], ['ليست إعاقة أخرى', 'لا إعاقة عقلية ولا سمعية ولا بصرية تفسّر الضعف.', I.eye, C.plum], ['ولا ظرفاً خارجياً', 'الضعف بسبب غياب أو ظرف أسري… هو تأخر دراسي.', I.house, C.coral]].map((d, i) =>
      `<div class="dcard card fromL" data-only="${i + 1}" style="top:300px"><div class="ico" style="background:${d[3]}">${d[2]}</div><h4 style="color:${d[3]}">${AR(i + 1)}  ${d[0]}</h4><p>${d[1]}</p></div>`).join('')}
    ${src(SRC + 'وزارة التعليم، صفحة ١٢')}` },
  { sec: 1, steps: 4, html: `${kick('سؤال سريع للمشاركات… والإجابة تظهر بعد التصويت')}${ttl('صح أم خطأ؟')}
    <div class="flips">${[['طالبة صعوبات التعلم ذكاؤها أقل من زميلاتها.', 'خطأ', 'ذكاؤها عادي أو أعلى، والفجوة في التحصيل.', C.coral], ['كل طالبات صعوبات التعلم متشابهات.', 'خطأ', 'مجموعة غير متجانسة، وخصائصها تختلف من طالبة لأخرى.', C.coral], ['يلزم تشخيصها من جهة خارج المدرسة.', 'خطأ', 'يكفي التقييم التربوي داخل المدرسة وقرار فريق العمل.', C.coral], ['معلمة الفصل أول من يكتشف الصعوبة غالباً.', 'صح', 'ملاحظتكِ وإحالتكِ هي البداية.', C.teal]].map((f, i) =>
      `<div class="flip" data-f="${i + 1}"><div class="in"><div class="f"><span class="sm c-mute">${AR(i + 1)}</span>${f[0]}</div><div class="b" style="background:${f[3]}"><b>${f[1]}</b><span>${f[2]}</span></div></div></div>`).join('')}</div>
    ${src(SRC + 'صفحة ١٢ و٢٥ و٥١ و٥٩ و٦١')}` },
  { sec: 1, steps: 2, html: `${kick('سؤال يتكرر كثيراً…')}
    <div class="bigq">هل يلزم أن تكون طالبة صعوبات التعلم مُشخَّصة من جهة تقييم وتشخيص خارج المدرسة؟</div>
    <div class="slam" data-cls="1">لا</div>
    <div class="note card fade" data-s="2" style="top:660px;text-align:center;font-size:30px;padding:20px 34px">يكفي التقييم والتشخيص التربوي داخل المدرسة الذي تجريه معلمة صعوبات التعلم ويعتمده فريق العمل.<div class="sm c-mute">والدليل يذكر الإحالة لمركز الخدمات المساندة «إن تطلّب الأمر ذلك» فقط.</div></div>
    ${src(SRC + 'صفحة ٢٥ و٥٧ و٦١')}` },

  // ===== 2 الفرق
  { sec: 2, ...intro('٢', 'صعوبة؟ بطء؟ أم تأخر؟', 'ثلاث حالات تتشابه في الدفتر… وتختلف في كل شيء آخر') },
  { sec: 2, id: 'cmp', steps: 3, html: `${kick('اضغطي على كل حالة… وراقبي الأعمدة')}${ttl('الفرق في لمحة')}
    <div class="tabs"><button class="tab" data-p="1">صعوبات التعلم</button><button class="tab" data-p="2">بطء التعلم</button><button class="tab" data-p="3">التأخر الدراسي</button></div>
    <div class="chart"><div class="avgl"><span>المتوسط</span></div><div class="base"></div></div><div class="cnote"></div>
    <div class="cmpinfo"><div class="row"><span>الذكاء</span><b class="i1">—</b></div><div class="row"><span>أين الضعف؟</span><b class="i2">—</b></div><div class="row"><span>السبب</span><b class="i3">—</b></div><div class="row"><span>مثال من الفصل</span><b class="i4">—</b></div></div>
    ${src('المصدر: دليل معلم صعوبات التعلم ١٢ و٥٩؛ الدليل التشخيصي الخامس؛ لي وتشون ٢٠٢٤')}` },
  { sec: 2, steps: 4, html: `${kick('هل تذكرين طالباتنا الثلاث؟')}${ttl('نعود إليهن…')}
    <div class="girls">
      <div class="girl card">${girl('#e5f0fb', C.sky)}<h3>الطالبة (أ)</h3><p>قدرة شفهية جيدة، وضعف في مهارة محددة.</p><div class="stamp" data-cls="1" style="color:${C.sky};border-color:${C.sky}">مؤشرات صعوبات تعلم</div></div>
      <div class="girl card">${girl('#fbf1de', C.gold)}<h3>الطالبة (ب)</h3><p>ضعف عام ومتقارب في كل المواد.</p><div class="stamp" data-cls="2" style="color:#c98710;border-color:${C.gold}">أقرب إلى بطء التعلم</div></div>
      <div class="girl card">${girl('#fde8e4', C.coral)}<h3>الطالبة (ج)</h3><p>كان مستواها جيداً، والتراجع له سبب خارجي واضح.</p><div class="stamp" data-cls="3" style="color:${C.coral};border-color:${C.coral}">أقرب إلى التأخر الدراسي</div></div>
    </div>
    <div class="ask" data-s="4"><span class="q" style="background:${C.gold};color:${C.ink}">هذه مؤشرات لا تشخيص… والقرار لفريق العمل بعد التقييم</span></div>` },

  // ===== 3 كيف تظهر
  { sec: 3, ...intro('٣', 'كيف تظهر في فصلي؟', 'ما ترينه في الدفتر… وما قد يكون خلفه') },
  { sec: 3, id: 'ice', cls: 'icest', steps: 3, html: `<div class="ice"></div>
    <div class="kick" style="color:#fff;text-shadow:0 2px 10px rgba(0,0,0,.3)">جبل الجليد</div><div class="ttl" style="color:${C.ink}">ما نراه… وما لا نراه</div>
    <div class="itag pop" data-s="1" style="background:${C.sky};top:250px;left:120px">ما ترينه: الأكاديمية</div>
    ${['القراءة', 'الكتابة', 'الإملاء', 'الرياضيات'].map((t, i) => `<div class="itag pop" data-s="1" style="background:#fff;color:${C.ink};top:${235 + (i % 2) * 66}px;right:${130 + Math.floor(i / 2) * 190}px;transition-delay:${.15 * i}s">${t}</div>`).join('')}
    <div class="itag pop" data-s="2" style="background:${C.gold};color:${C.ink};top:470px;right:120px">ما لا ترينه: الفكرية</div>
    ${['الانتباه', 'الذاكرة', 'الإدراك', 'التفكير', 'اللغة'].map((t, i) => `<div class="itag pop" data-s="2" style="background:rgba(255,255,255,.18);border:2px solid rgba(255,255,255,.6);top:${560 + (i % 3) * 74}px;left:${150 + (i % 2) * 250 + (i > 2 ? 110 : 0)}px;transition-delay:${.15 * i}s">${t}</div>`).join('')}
    ${Array.from({ length: 10 }, (_, i) => `<div class="bubble" style="width:${10 + i % 4 * 6}px;height:${10 + i % 4 * 6}px;left:${120 + i * 140}px;top:${860 - i % 3 * 20}px;animation-delay:${-i * .7}s"></div>`).join('')}
    <div class="note" data-s="3" style="top:800px;background:rgba(255,255,255,.92);text-align:center;font-weight:700;padding:16px 30px;font-size:30px">والخصائص تختلف من طالبة لأخرى… لا تتشابه طالبتان</div>` },
  { sec: 3, wall: 'r', steps: 0, html: '' },
  ...clipsOf('r'),
  { sec: 3, id: 'nbs', steps: 4, html: `${kick('أمثلة توضيحية لأخطاء ذكرها الدليل… ما الخطأ في كل دفتر؟')}${ttl('من دفتر الإملاء')}
    <div class="nbs">${[['قلب', 'دار ، قلم ، نور', C.sky], ['إبدال', 'بيت ، صباح ، ظهر ، مدرسة', C.plum], ['حذف', 'مدرسة ، الشمس ، كتاب ، حديقة', C.gold], ['إضافة', 'بيتٌ ، قلم ، عمر', C.coral]].map((n, i) =>
      `<div class="nb" data-n="${i + 1}"><img src="m/nb${i + 1}.png" alt=""><div class="lab" style="background:${n[2]}">${n[0]}</div><div class="ans">الصواب: ${n[1]}</div></div>`).join('')}</div>
    ${src(SRC + 'صفحة ٤٣ و٤٥')}` },
  ...clipsOf('w'),
  { sec: 3, id: 'mathnb', steps: 4, html: `${kick('مثال توضيحي لخصائص ذكرها الدليل')}${ttl('من دفتر الرياضيات')}
    <img src="m/math.png" alt="" style="position:absolute;top:240px;left:80px;width:880px;border-radius:20px;box-shadow:0 10px 30px rgba(31,58,95,.12)">
    ${[['تطرح الأصغر من الأكبر في كل منزلة', '٣٥'], ['تجمع بدل أن تطرح', '٥'], ['تعكس العدد عند كتابته', '٢٣'], ['لا ترتب المنازل: آحاد تحت آحاد', '١٥٩']].map((m, i) =>
      `<div class="card fromR" data-s="${i + 1}" style="position:absolute;right:80px;width:520px;top:${240 + i * 145}px;padding:20px 26px;display:flex;align-items:center;gap:18px"><span class="gn" style="width:56px;height:56px;border-radius:50%;background:${C.plum};color:#fff;display:grid;place-items:center;font-size:28px;font-weight:700;flex:none">${AR(i + 1)}</span><span style="font-size:29px;line-height:1.4;flex:1">${m[0]}</span><b style="font-size:30px;color:${C.teal};background:#e8f7f5;padding:6px 16px;border-radius:12px">${m[1]}</b></div>`).join('')}
    ${src(SRC + 'صفحة ٤٦')}` },
  ...clipsOf('m'),
  { sec: 3, id: 'traits', steps: 5, html: `${kick('من الخصائص الفكرية في الدليل')}${ttl('وما لا يظهر في الدفتر… يظهر في سلوكها')}
    <div style="position:absolute;left:640px;top:360px;width:320px;height:320px">${girl('#eef3f7', C.ink).replace('class="av"', 'style="width:320px;height:320px"')}</div>
    ${[['الانتباه', 'تبدأ المهمة ولا تكملها، وتتشتت بسهولة.', C.teal, 'right:110px;top:260px'], ['الذاكرة', 'تحفظ اليوم وتنسى غداً، وتنسى التعليمات.', C.ink, 'left:110px;top:260px'], ['الإدراك', 'تخلط بين الحروف أو الأصوات المتشابهة.', C.sky, 'right:110px;top:560px'], ['التفكير', 'تتسرع في الإجابة قبل فهم السؤال.', C.gold, 'left:110px;top:560px'], ['اللغة الشفوية', 'تعرف الإجابة… ولا تجد الكلمات.', C.coral, 'left:635px;top:700px']].map((t, i) =>
      `<div class="trait card pop" data-s="${i + 1}" style="${t[3]}"><div class="tn" style="background:${t[2]}">${AR(i + 1)}</div><b style="color:${t[2]}">${t[0]}</b><span>${t[1]}</span></div>`).join('')}
    ${src(SRC + 'صفحة ٤٧ إلى ٤٩')}` },

  // ===== 4 الذاكرة العاملة
  { sec: 4, ...intro('٤', 'الذاكرة العاملة… ببساطة', 'النقطة التي تفسّر كثيراً مما يحيّرنا في الفصل') },
  { sec: 4, steps: 4, html: `${ttl('لماذا خصّصنا للذاكرة العاملة وقفة كاملة؟')}
    <div class="cols3" style="top:250px">${[['ماذا يقول الدليل؟', 'من خصائص الطالبة ذات صعوبات التعلم: «ضعف في معالجة المعلومات في الذاكرة وإدارتها والتحكم بها» و«سرعة فقد المعلومات»', C.teal], ['ماذا تقول الدراسات؟', 'تحليل جمع ٢٩ دراسة وجد: ذوات صعوبات القراءة أو الرياضيات أضعف في الذاكرة العاملة من زميلاتهن.. والأشد: من لديها الصعوبتان معاً', C.sky], ['لماذا يهمّكِ أنتِ؟', 'لأنها خلف كثير مما نراه في الفصل: تنسى التعليمات… تضيع وهي تنقل من السبورة… تبدأ ولا تكمل.. فنظنها مهملة… وهي ليست كذلك', C.coral]].map((c, i) =>
      `<div class="colc card" data-s="${i + 1}" style="min-height:460px"><div class="hd" style="color:${c[2]}">${c[0]}</div><p style="font-size:31px;line-height:1.55;color:var(--ink2)">${c[1]}</p></div>`).join('')}</div>
    <div class="note" data-s="4" style="top:760px;background:${C.ink};color:#fff;text-align:center;font-weight:700;padding:18px 30px">فهم الذاكرة العاملة… يغيّر نظرتكِ للطالبة، ويغيّر طريقتكِ معها</div>
    ${src(SRC + 'صفحة ٤٧؛ بنغ وفوكس (٢٠١٦)؛ غاذركول وألواي (٢٠٠٧)')}` },
  { sec: 4, cls: 'clip', steps: 0, html: `${kick('اضغطي على الفيديو لتشغيله')}<div class="ttl" style="font-size:52px">الذاكرة العاملة في الدماغ</div>
    <div class="vbox" style="left:280px;top:200px;width:1040px;height:585px"><video src="m/brain.mp4" poster="m/brain.jpg" preload="none" playsinline webkit-playsinline controls></video><div class="play"><i>${I.play}</i></div></div>
    ${src('المصدر: Baddeley & Hitch (1974)؛ Baddeley (2000)؛ Cowan (2001)؛ Azevedo et al. (2009)؛ Peng & Fuchs (2016)')}` },
  { sec: 4, id: 'digits', steps: 3, html: `${kick('شاركينا')}${ttl('تجربة سريعة… احفظي هذه الأرقام')}
    <div class="digits">${[7, 2, 9, 4, 1, 6].map(d => `<i>${AR(d)}</i>`).join('')}</div>
    <div class="cd"><i></i></div>
    <div class="note" data-s="1" style="top:600px;text-align:center;font-weight:700;font-size:44px;color:${C.ink}">الآن… رتّبيها من الأصغر إلى الأكبر<div class="sm c-mute">في ذهنكِ فقط، دون أن تكتبي!</div></div>
    <div class="note" data-s="3" style="top:600px;background:${C.ink};color:#fff;text-align:center;font-weight:700">احتفظتِ بالأرقام وعملتِ عليها في الوقت نفسه… هذه هي الذاكرة العاملة.<div class="sm" style="color:#bcd0e6;font-weight:500">وما شعرتِ به الآن… قد تعيشه الطالبة في كل حصة.</div></div>` },
  { sec: 4, cls: 'clip', steps: 0, html: `${kick('مثال توضيحي من الفصل… اضغطي على الفيديو لتشغيله')}<div class="ttl" style="font-size:52px">سبّورة لمى الصغيرة</div>
    <div class="vbox" style="left:280px;top:200px;width:1040px;height:585px"><video src="m/lama.mp4" poster="m/lama.jpg" preload="none" playsinline webkit-playsinline controls></video><div class="play"><i>${I.play}</i></div></div>
    ${src('المصدر: غاذركول وألواي (٢٠٠٧)؛ دليل معلم صعوبات التعلم، صفحة ٤٥ و٤٧')}` },
  { sec: 4, steps: 3, html: `${kick('أمثلة توضيحية من الصف')}${ttl('الذاكرة العاملة في حصتكِ')}
    <div class="note" style="top:235px;background:var(--soft);font-size:31px;padding:18px 34px">هي: «القدرة على الاحتفاظ بالمعلومات في الذهن ومعالجتها لفترات قصيرة»… مثل سبورة صغيرة تُمسح بسرعة</div>
    <div class="tiles">${[['الرياضيات', 'تجمع في ذهنها… فتنسى العدد المحمول.', 'اسمحي بالورقة وخط الأعداد.', C.plum], ['لغتي', 'تُملين جملة طويلة… فتكتب كلمتين وتتوقف.', 'أملي جملاً أقصر وكرري المهم.', C.sky], ['الدراسات الإسلامية', 'تحفظ الآية القصيرة… وتتعثر في الطويلة.', 'جزّئي مادة الحفظ إلى مقاطع.', C.teal]].map((t, i) =>
      `<div class="tile card" data-t="${i + 1}"><h4 style="color:${t[3]}">${t[0]}</h4><div class="a">كيف تظهر؟</div><p>${t[1]}</p><div class="fix"><div class="a" style="color:${t[3]}">ماذا أفعل؟</div><p style="font-weight:700">${t[2]}</p></div></div>`).join('')}</div>
    ${src('المصدر: غاذركول وألواي (٢٠٠٧)، دليل الذاكرة العاملة في الصف؛ ودليل معلم صعوبات التعلم، صفحة ٤٧')}` },

  // ===== 5 ماذا أفعل
  { sec: 5, ...intro('٥', 'ماذا أفعل في فصلي؟', 'حلول واقعية تناسب وقتكِ ومنهجكِ') },
  { sec: 5, steps: 4, html: `${ttl('لماذا دوركِ كبير؟')}
    <div class="cols3" style="top:260px">${[['معظم يومها في فصلكِ', 'تقضي معظم اليوم الدراسي في فصل التعليم العام، وتدرس المنهج نفسه الذي تدرسه زميلاتها.', C.teal], ['معلمة الصعوبات: لغتي أولاً', 'ثم الرياضيات إن بقي من نصابها… ولا تدرّس المواد الأخرى (المعمول به في مدرستنا).', C.gold], ['والمواد الأخرى معكِ', 'دوركِ أن تبسّطي لها مادتكِ: الأساسيات، بأسلوب سهل، وتقييم يناسبها.', C.coral]].map((c, i) =>
      `<div class="colc card" data-s="${i + 1}" style="min-height:400px"><div class="hd" style="color:${c[2]}">${c[0]}</div><p style="font-size:31px;line-height:1.55;color:var(--ink2)">${c[1]}</p></div>`).join('')}</div>
    <div class="note" data-s="4" style="top:720px;background:${C.ink};color:#fff;text-align:center;font-weight:700">دعمكِ في مادتكِ… هو ما يكمل خطة معلمة الصعوبات</div>
    ${src(SRC + 'صفحة ٢٤ و٩٥ و٩٦؛ والمعمول به في الميدان')}` },
  { sec: 5, steps: 3, html: `${kick('من الدليل، وتناسب أي مادة')}${ttl('تكييفات بسيطة… أثرها كبير')}
    <div class="cols3">${[['في الشرح', ['ركّزي على المفاهيم الأساسية', 'ملخص قصير بأهم المعلومات', 'نص طويل؟ قسّميه فقرات'], C.teal], ['في الواجبات', ['جزّئي الواجب', 'وقت كافٍ لإنجازه', 'المهم المرتبط بنواتج التعلم'], C.gold], ['في الاختبارات', ['أسئلة مباشرة وخيارات أقل', 'قبول الإجابة الشفهية', 'وقت إضافي'], C.coral]].map((c, i) =>
      `<div class="colc card" data-c="${i + 1}"><div class="hd" style="color:${c[2]}"><span style="width:18px;height:18px;border-radius:50%;background:${c[2]}"></span>${c[0]}</div><ul>${c[1].map(x => `<li>${x}</li>`).join('')}</ul></div>`).join('')}</div>
    ${src(SRC + 'صفحة ٩٦')}` },
  { sec: 5, id: 'road1', steps: 5, html: `${kick('ملخص بأهم المعلومات من الكتاب نفسه')}${ttl('فكرة عملية: «منهجها المختصر»')}
    <div class="road"><svg viewBox="0 0 1440 420"><path class="rp" d="M1290 70 C1100 70 1050 70 930 70 S700 70 570 70 S300 70 150 70" fill="none" stroke="#e3e0d8" stroke-width="14" stroke-linecap="round" stroke-dasharray="2 26"/></svg>
    ${[['تعرّفي عليها', 'خلال الشهر الأول: ما الذي تقدر عليه؟ وأين تتعثر؟'], ['حدّدي الأساسيات', 'من كتاب مادتكِ نفسه: التعريفات والمهارات الأساسية فقط.'], ['اجمعيها في كتيّب', 'ملف أو كتيّب مختصر، واضح الخط، قليل الكلام، فيه صور.'], ['شاركي الأم', 'قابليها وسلّميها الكتيّب، واشرحي لها كيف تراجع معها في البيت.']].map((s, i) =>
      `<div class="stop" data-s="${i + 1}" style="right:${i * 360}px;top:22px"><div class="sn" style="background:${[C.teal, C.sky, C.gold, C.coral][i]}">${AR(i + 1)}</div><b>${s[0]}</b><span>${s[1]}</span></div>`).join('')}
    <div class="marker" style="right:0;top:-60px">${I.pin}</div></div>
    <div class="note" data-s="5" style="top:690px;background:var(--soft);font-size:29px;padding:18px 30px">مثال: في الدراسات الإسلامية تأخذ من كل درس تعريفه الأساسي ودليلاً واحداً… فتحتفظ بالمهم بصورة بسيطة.<div class="sm c-mute">ولتسريع التبسيط: يمكنكِ الاستعانة بالذكاء الاصطناعي، مع مراجعة الناتج على الكتاب، ودون كتابة اسم الطالبة.</div></div>
    ${src(SRC + 'صفحة ٣٣ و٣٤ و٩٦')}` },
  { sec: 5, id: 'road2', steps: 5, html: `${ttl('إذا شككتِ في طالبة… ماذا تفعلين؟')}
    <div class="road"><svg viewBox="0 0 1440 420"><path d="M1290 70 C1100 70 1050 70 930 70 S700 70 570 70 S300 70 150 70" fill="none" stroke="#e3e0d8" stroke-width="14" stroke-linecap="round" stroke-dasharray="2 26"/></svg>
    ${[['لاحظي ودوّني', 'اجمعي أمثلة من دفترها وقراءتها.'], ['جرّبي داخل الفصل', 'تكييفات بسيطة لعدة أسابيع، ودوّني أثرها.'], ['أحيلي', 'نموذج الإحالة رقم (١) لمعلمة صعوبات التعلم.'], ['شاركي في الفريق', 'معلوماتكِ عن الطالبة جزء من القرار.']].map((s, i) =>
      `<div class="stop" data-s="${i + 1}" style="right:${i * 360}px;top:22px"><div class="sn" style="background:${[C.teal, C.sky, C.gold, C.coral][i]}">${AR(i + 1)}</div><b>${s[0]}</b><span>${s[1]}</span></div>`).join('')}
    <div class="marker" style="right:0;top:-60px">${I.pin}</div></div>
    <div class="ask" data-s="5" style="bottom:110px"><span class="q" style="background:${C.coral}">لا تشخيص بالانطباع… القرار لفريق العمل بعد التقييم</span></div>
    ${src(SRC + 'صفحة ٢٨ و٥٧')}` },
  { sec: 5, id: 'form', steps: 2, html: `${kick('من دليل معلم صعوبات التعلم')}${ttl('نموذج رقم (١): الإحالة')}
    <img class="fimg" src="m/form1.png" alt="" style="position:absolute;top:230px;left:50%;margin-left:-440px;width:880px;border-radius:12px;box-shadow:0 14px 40px rgba(31,58,95,.15)">
    ${src(SRC + 'صفحة ١٤٠')}` },

  // ===== 6 الأنشطة
  { sec: 6, ...intro('٦', 'نشاطان تطبيقيان', 'نطبّق ما تعلمناه على مواقف من الفصل') },
  { sec: 6, steps: 4, html: `${kick('نشاط تطبيقي للمشاركات')}${ttl('النشاط الأول: طالبة تواجه صعوبة في القراءة')}
    <div class="case">${CASE.replace(/class="h"/g, 'class="x"')}</div>
    <div class="qa"><div class="sm c-mute" style="margin-bottom:12px;font-weight:700">نتناقش:</div>${QA.map((q, i) => `<div class="card fromL" data-s="${i + 1}" style="padding:18px 24px;margin-bottom:16px;font-size:29px;line-height:1.4;display:flex;gap:14px;align-items:center"><span style="width:48px;height:48px;border-radius:50%;background:${C.ink};color:#fff;display:grid;place-items:center;font-weight:700;flex:none">${AR(i + 1)}</span>${q[0]}</div>`).join('')}</div>` },
  timerScene('النشاط الأول: نتناقش في مجموعات', 'وقت العمل في المجموعات… اضغطي «ابدئي» ليبدأ الشريط', 5, 'اقرئي الحالة مع مجموعتكِ ◂ أجيبي عن الأسئلة الأربعة باختصار ◂ اختاري متحدثة تعرض إجابة المجموعة'),
  { sec: 6, id: 'case', steps: 4, html: `${kick('نقرأ السؤال… نبحث عنه في النص… ثم تظهر الإجابة')}${ttl('النشاط الأول: نفنّد الحالة')}
    <div class="case">${CASE}</div>
    ${QA.map((q, i) => `<div class="qa" data-only="${i + 1}"><div class="qq">${AR(i + 1)}  ${q[0]}</div><ul>${q[1].map(a => `<li>${a}</li>`).join('')}</ul><div class="sm c-mute">${SRC}${q[2]}</div></div>`).join('')}` },
  { sec: 6, steps: 3, html: `${kick('نشاط تطبيقي للمشاركات… أنتنّ اليوم «محققات تربويات»')}${ttl('النشاط الثاني: هل هي صعوبة تعلّم أم مجرد تعثّر دراسي؟')}
    <div class="cols3" style="top:290px">${[['هدف النشاط', 'تدريب المعلمات على ملاحظة المؤشرات، والتفريق بين تعثّر دراسي يحتاج إلى متابعة، وبين الجزم بوجود صعوبة تعلّم.', C.teal], ['المدة والأدوات', 'من ٧ إلى ١٠ دقائق.. بطاقات مطبوعة تتضمن مواقف تعليمية قصيرة.', C.gold], ['طريقة التنفيذ', 'مجموعات صغيرة، لكل مجموعة بطاقة. تحدد المجموعة ما ينبغي على المعلمة ملاحظته أو فعله… دون تشخيص الطالبة.', C.coral]].map((c, i) =>
      `<div class="colc card" data-s="${i + 1}" style="min-height:420px"><div class="hd" style="color:${c[2]}">${c[0]}</div><p style="font-size:31px;line-height:1.55;color:var(--ink2)">${c[1]}</p></div>`).join('')}</div>` },
  timerScene('النشاط الثاني: كل مجموعة مع بطاقتها', 'وقت العمل في المجموعات… اضغطي «ابدئي» ليبدأ الشريط', 7, 'اقرئي الموقف في بطاقتكِ ◂ حدّدي ما تلاحظه المعلمة أو تفعله… دون تشخيص الطالبة ◂ اكتبي إجابتكِ في ورقة العمل'),
  ...FILES.map((f, k) => ({ sec: 6, id: 'file', steps: 4, html: `${kick('ملف تحقيق تربوي… نجمع الأدلة دون تشخيص الطالبة')}<div class="ttl" style="font-size:52px">النشاط الثاني: البطاقة ${['الأولى', 'الثانية', 'الثالثة'][k]}</div>
    <svg class="strings" style="position:absolute;inset:0;width:1600px;height:900px;pointer-events:none"></svg>
    <div class="file"><h3>${f[0]}</h3><p>${f[1]}</p><div class="gq"><b>سؤال المجموعة:</b> ${f[2]}</div></div>
    ${f[3].map((c, i) => `<div class="clue pop" data-s="${i + 1}" style="top:${240 + i * 175}px"><b>خيط ${AR(i + 1)}</b>${c}</div>`).join('')}
    <div class="decide" data-cls="4"><span>القرار</span>${f[4]}</div>
    ${src(SRC + f[5])}` })),

  // ===== 7 الختام
  { sec: 7, steps: 4, html: `${kick('دقيقة واحدة… في ذهنكِ أو على ورقة صغيرة')}${ttl('قبل أن تخرجي… بطاقة الخروج')}
    ${[['فكّري في طالبة واحدة', 'تذكرتِها اليوم وأنتِ تسمعين الورشة… من هي؟'], ['ما الذي لاحظتِه عليها؟', 'خطأ متكرر؟ نسيان؟ فهم شفهي أفضل من كتابتها؟'], ['ما أول خطوة ستفعلينها غداً؟', 'تدوين ملاحظة؟ تبسيط درس؟ حديث مع معلمة الصعوبات؟']].map((g, i) =>
      `<div class="goal card fromL" data-s="${i + 1}" style="top:${250 + i * 180}px;height:150px"><div class="gn" style="background:${[C.teal, C.gold, C.coral][i]}">${AR(i + 1)}</div><div class="gt"><b>${g[0]}</b><div class="sm c-mute">${g[1]}</div></div></div>`).join('')}
    <div class="ask" data-s="4" style="bottom:60px"><span class="q">طالبة واحدة… وخطوة واحدة… تكفي لتبدئي</span></div>` },
  { sec: 7, id: 'quiz', steps: 10, html: `${kick('أسرع مجموعة ترفع يدها بالإجابة الصحيحة')}${ttl('تحدي الدقيقتين')}
    ${QUIZ.map((q, i) => `<div class="qz" data-q="${i + 1}" style="opacity:0;transition:opacity .4s"><div class="qn">السؤال ${AR(i + 1)} من ${AR(QUIZ.length)}</div><div class="qq">${q[0]}</div><div class="ops"><div class="op" data-ok="${q[3] === 0 ? 1 : 0}">${q[1]}</div><div class="op" data-ok="${q[3] === 1 ? 1 : 0}">${q[2]}</div></div></div>`).join('')}` },
  { sec: 7, cls: 'clip', steps: 0, html: `${kick('اضغطي على الفيديو لتشغيله')}<div class="ttl" style="font-size:52px">ملخص الورشة في دقيقة</div>
    <div class="vbox" style="left:280px;top:200px;width:1040px;height:585px"><video src="m/summary.mp4" poster="m/summary.jpg" preload="none" playsinline webkit-playsinline controls></video><div class="play"><i>${I.play}</i></div></div>` },
  { sec: 7, cls: 'intro', steps: 0, html: `<div class="num" style="font-size:520px">؟</div><div class="t">أسئلتكن… ومشاركاتكن</div><div class="ln"></div><div class="s">كل سؤال اليوم… خطوة لطالبة في فصلكِ غداً</div>` },
  { sec: 7, steps: 0, html: `${kick('قياس أثر الورشة')}${ttl('رأيكِ يهمّنا')}
    <div class="card" style="position:absolute;top:260px;right:80px;width:760px;padding:44px 50px"><div class="pill" style="background:${C.teal};color:#fff;font-size:30px;margin-bottom:24px">الاستبيان البعدي</div><p class="mid">نأمل مسح الرمز والإجابة عن الأسئلة نفسها.. لنقيس أثر الورشة معاً.</p><p class="sm c-mute" style="margin-top:12px">لا نطلب الاسم… ودقيقتان تكفيان.</p></div>
    <a href="https://aihh220199-gif.github.io/Faris-s-game/ld-quiz/?post" target="_blank" style="position:absolute;top:240px;left:150px;width:440px;height:440px;background:#fff;border-radius:30px;padding:24px;box-shadow:0 14px 40px rgba(31,58,95,.15)"><img src="m/qr.png" alt="" style="width:100%;height:100%"></a>
    <div class="sm c-mute" style="position:absolute;top:700px;left:150px;width:440px;text-align:center">اضغطي على الرمز لفتحه</div>` },
  { sec: 7, cls: 'closing', steps: 0, html: `${Array.from({ length: 24 }, (_, i) => `<i class="spark" style="left:${(i * 137) % 1560 + 20}px;top:${(i * 263) % 860 + 20}px;animation-delay:${-i * .37}s"></i>`).join('')}
    <img src="m/logo.png" alt="" style="position:absolute;top:50px;left:50%;margin-left:-130px;width:260px;filter:brightness(0) invert(1);opacity:.9">
    <div class="t1">وطنٌ يتعلّم فيه كل أبنائه وبناته… كلٌّ بطريقته</div>
    <div class="t2">رؤية المملكة ٢٠٣٠: تعليم يضمن استقلاليتهم واندماجهم بوصفهم عناصر فاعلة في المجتمع</div>
    <div class="t3">اللهم احفظ وطننا وولاة أمرنا، وبارك في أبنائنا وبناتنا</div>
    <div class="t4">شكراً لحسن إصغائكن · أ. أبرار الحبيشي · معلمة صعوبات التعلم</div>` }
];
