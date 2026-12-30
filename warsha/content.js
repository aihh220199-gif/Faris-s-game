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

const LQC = ['#1fa39a', '#ef7a6c', '#3d8bd4', '#8a6bc9', '#e07b8f', '#2f8fc4', '#d99a1e', '#2a9d7a'];
const K = t => `<span class="kw">${t}</span>`;
const LQ = [
  [`ما ${K('أكثر')} فئات التربية الخاصة ${K('انتشاراً')} في الفصول الدراسية؟`, ['فرط الحركة وتشتت الانتباه', 'صعوبات التعلم', 'بطء التعلم', 'المشكلات العقلية'], 1, 'صعوبات التعلم هي الفئة الأكبر… وأغلب طالباتها معنا في فصول التعليم العام', 'سلسلة تجميعات كفايات عام'],
  [`سعد ${K('لا يقرأ بطلاقة ولا يكتب بدقة')}، وفيصل ${K('ضعيف في جميع المواد')}، ونواف ${K('مهمل وغير متفاعل')} فانخفضت درجاته. ما التشخيص الصحيح لكل منهم؟`, ['سعد صعوبات تعلم، فيصل تأخر دراسي، نواف بطء تعلم', 'سعد تأخر دراسي، فيصل بطء تعلم، نواف صعوبات تعلم', 'سعد صعوبات تعلم، فيصل بطء تعلم، نواف تأخر دراسي', 'سعد بطء تعلم، فيصل ونواف تأخر دراسي'], 2, 'مهارة محددة ← صعوبات تعلم.. ضعف في كل المواد ← بطء تعلم.. سبب خارجي كالإهمال ← تأخر دراسي', 'أسئلة اختبار الرخصة المهنية ٢٠٢٣'],
  [`طالبة في الصف الخامس ${K('تتحاشى القراءة')} و${K('لا تقرأ بطلاقة')} و${K('تخلط بين الكلمات المتشابهة')}. ما تشخيص حالتها؟`, ['بطء تعلم', 'عوق إدراكي', 'تأخر دراسي', 'صعوبات تعلم'], 3, 'مؤشرات محددة في مهارة القراءة نفسها… فهي صعوبات تعلم', 'قناة الرخصة المهنية في تيليجرام'],
  [`طالب ${K('ضعيف في جميع المواد')} و${K('قدرته العقلية طبيعية')}. إلى أي فئة ينتمي؟`, ['تأخر دراسي', 'صعوبات تعلم', 'بطء تعلم', 'طيف توحد'], 0, 'الضعف عام والذكاء طبيعي… فالسبب غالباً خارجي: غياب أو ظروف أو دافعية', 'كتيب تجميعات عام تربوي ٢٠٢١'],
  [`طالب ${K('ضعيف في الرياضيات')} و${K('مستواه عالٍ في اللغة العربية')}. إلى أي فئة ينتمي؟`, ['صعوبات التعلم', 'تأخر دراسي', 'تشتت الانتباه', 'ضعف في الذاكرة'], 0, 'تفاوت واضح بين المواد مع قدرة جيدة… علامة صعوبات التعلم', 'اختبارات عامر التعليمية، تجميعات ١٤٤٥'],
  [`إلامَ يشير مصطلح ${K('(الدسلكسيا)')} تحديداً؟`, ['عسر القراءة', 'اضطرابات انفعالية', 'الحبسة الكلامية النمائية', 'الاختلال الوظيفي الدماغي الأدنى'], 0, 'الدسلكسيا = عسر القراءة… أشهر صعوبات التعلم الأكاديمية', 'تجميعات عام ١٤٤٥، سكربيد'],
  [`طلاب ${K('قدراتهم متوسطة')} و${K('يتعثرون في مادة لغوية واحدة')}. إلى أي فئة ينتمون؟`, ['بطء التعلم', 'صعوبات التعلم', 'تأخر دراسي', 'طلاب عاديون'], 1, 'قدرة متوسطة وتعثر في مادة محددة… صعوبات تعلم', 'كتيب تجميعات عام تربوي ٢٠٢١'],
  [`${K('الانتباه والإدراك والفهم والكلام وحل المشكلات')}، من أي أنواع صعوبات التعلم؟`, ['النمائية', 'المعرفية', 'السلوكية', 'الأكاديمية'], 0, 'النمائية: العمليات التي يحتاجها التعلم… والأكاديمية: القراءة والكتابة والرياضيات', 'سلسلة أسئلة التربوي العام'],
];
const CASE = `طالبة في الصف الخامس الابتدائي، تلاحظ معلمتها أنها <span class="h" data-q="1">تواجه صعوبة في قراءة بعض الكلمات الجديدة</span>، و<span class="h" data-q="1">تقرأ ببطء وتتوقف كثيراً</span> أثناء القراءة. كما <span class="h" data-q="1">تجد صعوبة في دمج الأصوات لتكوين الكلمات</span>، و<span class="h" data-q="1">تحتاج إلى تكرار التدريب أكثر من مرة</span>. <span class="h" data-q="1">عند مناقشة الدرس شفهياً، تستطيع الطالبة الإجابة عن بعض الأسئلة بصورة أفضل</span> من أدائها عند قراءة النص بنفسها. وقد لاحظت المعلمة <span class="h" data-q="1">استمرار هذه الصعوبات</span>، فبدأت <span class="h" data-q="2">بتوثيق أداء الطالبة ومتابعة استجابتها</span> للتدريبات القرائية.`;
const QA = [
  ['ما المؤشرات التي تظهر على الطالبة؟', ['بطء القراءة والتوقف كثيراً، وصعوبة الكلمات الجديدة', 'صعوبة دمج الأصوات لتكوين الكلمة', 'تحتاج تكرار التدريب… والصعوبة مستمرة', 'فهمها الشفهي أفضل من قراءتها'], 'صفحة ٤٣ و٥٩'],
  ['ماذا تفعل المعلمة مع معلمة صعوبات التعلم؟', ['تسلّمها ما وثّقته عن أداء الطالبة وما قدّمته لها من تدريب', 'تحيلها بنموذج الإحالة رقم (١)', 'تطبّق معها داخل الفصل ما تتفقان عليه'], 'صفحة ٢٨ و٥٧']
];
const FILES = [
  ['ملف الحالة رقم ١', 'طالبة تغيبت عن عدة حصص، ثم واجهت صعوبة في قراءة المهارة التي شُرحت أثناء غيابها.', 'ما المعلومات التي تحتاج المعلمة إلى التحقق منها قبل تفسير الصعوبة؟', ['كم حصة غابت؟ وهل عوّضت ما فاتها من شرح وتدريب؟', 'هل تتقن المهارات التي قبلها؟', 'الغياب ظرف تعلّم، فالبداية: تعويض ما فات… ثم الملاحظة'], 'تحقّقي قبل أن تفسّري', 'صفحة ١٢ و٥٩'],
  ['ملف الحالة رقم ٢', 'طالبة تتلقى تدريباً متكرراً على قراءة الكلمات، لكنها ما زالت تواجه صعوبة في دمج الأصوات وقراءة كلمات جديدة.', 'ما الخطوات المناسبة للملاحظة والدعم والمتابعة؟', ['دوّني: ماذا دربتِها عليه؟ وكم مدته؟ وماذا تحسّن؟', 'استمرار الصعوبة رغم التدريب المنتظم مؤشر مهم', 'أحيلي لمعلمة الصعوبات… والقرار لفريق العمل'], 'وثّقي… ثم أحيلي', 'صفحة ٥٧ و٦١'],
  ['ملف الحالة رقم ٣', 'طالبة تجيب شفهياً عن الأسئلة، لكنها ترتكب أخطاء كثيرة عندما تقرأ النص بنفسها.', 'كيف يمكن للمعلمة أن تستفيد من هذه الملاحظة في تخطيط الدعم؟', ['فهمها الشفهي نقطة قوة نبني عليها', 'اقرئي لها السؤال أو النص، واقبلي إجابتها الشفهية', 'دوّني هذا الفرق وشاركيه معلمة الصعوبات'], 'ابني على قوتها', 'صفحة ٥٩ و٩٦']
];
const QUIZ = [['ذكاء طالبة صعوبات التعلم…', 'عادي أو أعلى', 'أقل من زميلاتها', 0], ['تراجعت بعد غياب طويل… هي أقرب إلى', 'صعوبات التعلم', 'التأخر الدراسي', 1], ['هل يلزم تشخيص من خارج المدرسة؟', 'لا', 'نعم', 0], ['أول ما أفعله إذا شككتُ في طالبة', 'ألاحظ وأدوّن', 'أحكم عليها', 0], ['الذاكرة العاملة تشبه…', 'خزانة لا تمتلئ', 'سبورة صغيرة تُمسح بسرعة', 1]];

const SEATS = (() => { const a = []; [[115, 13], [395, 13]].forEach(([y, n]) => { const per = Math.ceil(n / 2); for (let k = 0; k < n; k++) { const top = k < per, c = top ? k : k - per, cnt = top ? per : n - per; a.push([60 + (680 / cnt) * (c + .5) + (top ? 0 : 0), top ? y - 62 : y + 118, 0]); } }); return a; })();
const DEFC = [
  ['ما معنى «اضطراب»؟', 'يعني أن الدماغ يستقبل المعلومة ويعالجها بطريقة مختلفة… فيتأخر أو يتعثر في ربطها وتذكّرها. ليس مرضاً، ولا نقصاً في الذكاء، ولا كسلاً.', '#1fa39a', ['الانتباه', 'الإدراك', 'الذاكرة', 'التفكير'], 'هذه هي «العمليات النفسية الأساسية»'],
  ['أين يظهر أثره؟', 'في المهارات الأساسية: الاستماع والكلام والقراءة والكتابة والرياضيات. يكون الضعف أوضح في مهارة… ويمتد أثره لغيرها بدرجات متفاوتة.', '#3d8bd4', null, 'مثال: تفهم الدرس شفهياً… وتتعثر حين تقرؤه بنفسها'],
  ['ليس بسبب إعاقة', 'سمعها وبصرها وقدرتها العقلية سليمة… فلا توجد إعاقة أخرى تفسّر هذا الضعف.', '#8a6bc9', null, 'إن وُجدت إعاقة… فهي السبب، ولا نقول صعوبات تعلم'],
  ['ولا بسبب ظرف', 'لم يأتِ الضعف من غياب كثير، أو تغيير مدرسة، أو ظرف أسري.', '#ec6a58', null, 'إن كان السبب ظرفاً… فهو تأخر دراسي يزول بزواله']
];
const GPAGES = [22, 23, 24, 25, 54, 55, 56, 57, 148, 149, 150, 'z27', 58, 59, 60, 61, 147];
const GST = [{"p": 25, "b": [[326, 450, 483, 36]], "c": ""}, {"p": 57, "b": [[404, 233, 438, 36]], "c": ""}, {"p": 148, "b": [[645, 131, 232, 24], [410, 611, 467, 24]], "c": ""}, {"p": 149, "b": [[538, 131, 357, 24], [430, 541, 465, 24]], "c": "", "lx": -158}, {"p": 150, "b": [[612, 129, 265, 24], [470, 513, 408, 26]], "c": ""}, {"p": "z27", "b": [[130, 342, 510, 27], [162, 362, 678, 30], [499, 383, 143, 27]], "c": ""}, {"p": 61, "b": [[114, 586, 728, 36]], "c": ""}, {"p": 61, "b": [[331, 586, 125, 36], [436, 209, 409, 34]], "c": "o"}, {"p": 147, "b": [[176, 234, 706, 71], [176, 421, 706, 60]], "c": "o"}];
const GCONN = () => { const a = GST[7].b[0], b = GST[7].b[1], x1 = a[0] + a[2] / 2, y1 = a[1], x2 = b[0] + b[2] * .55, y2 = b[1] + b[3], mx = (x1 + x2) / 2 + 90, my = (y1 + y2) / 2; return `<svg class="gconn" viewBox="0 0 1000 855" style="position:absolute;left:0;top:0;width:1000px;height:855px;overflow:visible"><defs><marker id="gar" markerWidth="5" markerHeight="5" refX="2.5" refY="2.5" orient="auto"><path d="M0 0L5 2.5L0 5Z" fill="#e07b1a"/></marker></defs><path d="M${x1} ${y1 - 4} C ${x1 + 40} ${y1 - 200}, ${x2 + 60} ${y2 + 200}, ${x2} ${y2 + 8}" fill="none" stroke="#e07b1a" stroke-width="6" stroke-linecap="round" marker-end="url(#gar)" pathLength="1"/><g class="gcl"><rect x="${mx - 115}" y="${my - 28}" width="230" height="56" rx="28" fill="#e07b1a"/><text x="${mx}" y="${my + 9}" text-anchor="middle" font-size="27" font-weight="700" fill="#fff" font-family="T,Tajawal">هذا هو التقرير</text></g></svg>`; };
const GSAY = [['٢٥', 'من مهام معلمة صعوبات التعلم: <b>إجراء التقييم والتشخيص التربوي</b>… داخل المدرسة', '#1fa39a'],
  ['٥٧', 'وبعد التقييم: <b>الإحالة لمركز الخدمات المساندة</b>… متى تكون؟', '#e9a62b'],
  ['٥٧', 'انتبهي للعبارة: <b>«إن تطلّب الأمر ذلك»</b>… يعني ليست خطوة لكل طالبة، بل عند الحاجة فقط… وليست شرطاً', '#d64535'],
  ['٥٧', 'وتكون الإحالة <b>«وفق النماذج (٤، ٥، ٦)»</b>… فما هذه النماذج؟', '#d64535'],
  ['١٤٨', '<b>نموذج (٤): تقرير فني عن حالة الطالبة</b><br>يكتبه فريق العمل، ويوصي فيه <b>بتحويلها للقياس والتشخيص</b>', '#8a6bc9'],
  ['١٤٩', '<b>نموذج (٥): موافقة ولي الأمر</b><br>على التحويل للقياس والتشخيص… فلا تحويل دون موافقتها', '#8a6bc9'],
  ['١٥٠', '<b>نموذج (٦): خطاب تحويل</b> من قائدة المدرسة: <b>«نأمل منكم إجراء عمليات القياس والتشخيص»</b><br>إذن المركز يجري القياس والتشخيص… عند الحاجة فقط', '#8a6bc9'],
  ['٢٧ من الدليل التنظيمي لبرامج ذوي الإعاقة ١٤٤٨هـ', 'فما الخدمات المساندة؟ منها: <b>الخدمات النفسية الإكلينيكية</b>، وتتضمن <b>«تشخيص المشكلات النفسية… وعمل الاختبارات والتقييم النفسي الرسمي وغير الرسمي»</b>', '#d64535'],
  ['٦١', 'والقرار: <b>يوصي فريق العمل</b> بحاجتها للخدمة «وفق تقرير التشخيص»… فأيّ تقرير يقصد؟', '#ec6a58'],
  ['٦١', 'الصفحة نفسها تجيب: هو <b>التقرير النهائي وفق نموذج رقم (٣) التقييم والتشخيص</b>… من نماذج الدليل نفسه', '#e07b1a'],
  ['١٤٧', 'وفي آخر نموذج (٣): يوقّعه <b>فريق العمل</b> وتعتمده <b>قائدة المدرسة</b> بالختم… فهو تشخيص من داخل المدرسة', '#8a6bc9']];
const GSTEP = [{ g: 0 }, { g: 1 }, { g: 1, a: 1 }, { g: 1, a: 2 }, { g: 2 }, { g: 3 }, { g: 4 }, { g: 5, a: 3 }, { g: 6 }, { g: 7 }, { g: 8 }];
const GANN = `<svg class="gann" viewBox="0 0 1000 855" style="position:absolute;left:0;top:0;width:1000px;height:855px;overflow:visible">
  <path data-a="1" d="M548 246 C 546 224, 470 220, 420 228 C 384 234, 386 268, 424 274 C 476 282, 552 274, 548 244 C 546 232, 530 226, 512 224" fill="none" stroke="#d64535" stroke-width="4" stroke-linecap="round" pathLength="1"/>
  <path data-a="2" d="M846 278 C 848 262, 800 256, 770 260 C 748 264, 750 294, 774 297 C 806 300, 850 296, 846 276" fill="none" stroke="#d64535" stroke-width="4" stroke-linecap="round" pathLength="1"/>
  <g data-a="2" class="gq"><circle cx="864" cy="258" r="21" fill="#d64535"/><text x="864" y="270" font-size="34" font-weight="700" fill="#fff" text-anchor="middle" font-family="T,Tajawal">؟</text></g>
</svg>`;
const EPAGES = [29, 30];
const EST = [{"p": 29, "c": "", "b": [[81, 560, 856, 39], [844, 595, 93, 38]]}, {"p": 29, "c": "", "b": [[81, 630, 802, 39], [550, 667, 333, 38], [80, 703, 804, 38], [376, 738, 507, 38]]}, {"p": 29, "c": "", "b": [[81, 986, 802, 39], [417, 1023, 467, 38], [81, 1058, 802, 38], [828, 1093, 56, 38], [81, 1128, 802, 41], [348, 1164, 535, 39], [81, 1201, 802, 38], [81, 1236, 802, 38], [81, 1271, 802, 38], [735, 1306, 148, 38]]}, {"p": 30, "c": "", "b": [[81, 245, 798, 39], [81, 282, 798, 38], [657, 317, 222, 39], [169, 353, 711, 38]]}, {"p": 29, "c": "o", "b": [[81, 843, 802, 39], [81, 880, 802, 38], [81, 915, 802, 39], [772, 951, 111, 38]]}, {"p": 29, "c": "g", "b": [[81, 467, 856, 38], [520, 501, 417, 41]]}, {"p": 30, "c": "", "b": [[81, 403, 852, 45], [793, 445, 141, 39]]}];
const ESAY = [['٢٩', 'في <b>جميع المواد</b>: تُقوَّم <b>«بالوسيلة التي تناسب قدراته واحتياجاته»</b><br>مثل: تُقرأ لها الأسئلة، أو تُقوَّم شفهياً، مع فترات راحة', '#d64535'],
  ['٣٠', '<em>والرياضيات؟</em> مادة غرفة المصادر: إذا لم تستفد من فصل التعليم العام… <b>تُقوَّم في محتوى خطتها التربوية الفردية</b>', '#2a9d3a']];
const ESTEP = [{ g: 0, a: 1 }, { g: 6, a: 3 }];
const EANN = p => p === 29 ? `<svg class="gann" viewBox="0 0 1000 1445" style="position:absolute;left:0;top:0;width:1000px;height:1445px;overflow:visible">
  <path data-a="1" d="M482 572 C 480 548, 380 544, 260 548 C 168 552, 130 562, 136 582 C 142 604, 240 608, 360 606 C 446 604, 488 598, 482 570 C 480 558, 462 552, 440 550" fill="none" stroke="#d64535" stroke-width="5" stroke-linecap="round" pathLength="1"/>
</svg>` : `<svg class="gann" viewBox="0 0 1000 1445" style="position:absolute;left:0;top:0;width:1000px;height:1445px;overflow:visible">
  <path data-a="3" d="M302 428 C 302 396.8, 68.3 399.2, 74 430 C 79.7 459.2, 311.12 456.8, 298 424 C 294 408.8, 267.8 401.6, 245.0 400.4" fill="none" stroke="#d64535" stroke-width="5" stroke-linecap="round" pathLength="1"/>
  <path data-a="3" d="M942 465 C 942 435.1, 782.1 437.4, 786 467 C 789.9 494.9, 948.24 492.6, 938 461 C 934 446.6, 918.6 439.7, 903.0 438.55" fill="none" stroke="#d64535" stroke-width="5" stroke-linecap="round" pathLength="1"/>
</svg>`;
const ZANN = `<svg class="gann" viewBox="0 0 1000 855" style="position:absolute;left:0;top:0;width:1000px;height:855px;overflow:visible"><path data-a="3" d="M848 376 C 848 352, 716 350, 666 358 C 644 366, 652 398, 696 400 C 756 404, 852 398, 846 372 C 844 362, 826 356, 806 354" fill="none" stroke="#d64535" stroke-width="5" stroke-linecap="round" pathLength="1"/></svg>`;
const IQX = v => 20 + (v - 50) / 100 * 660, IQY = v => 140 - 118 * Math.exp(-Math.pow((v - 100) / 15, 2) / 2);
const IQP = () => Array.from({ length: 101 }, (_, k) => (k ? 'L' : 'M') + IQX(50 + k).toFixed(1) + ' ' + IQY(50 + k).toFixed(1)).join('');
const IQZONES = [[50, 75, 'إعاقة فكرية', '#fbe1dc', '#c4523f'], [75, 85, 'حدّي', '#fbecd2', '#b07a12'], [85, 90, '', '#eef1f4', ''], [90, 110, 'متوسط', '#dff3f0', '#178a82'], [110, 130, 'فوق المتوسط', '#e4eefa', '#2f74b5'], [130, 150, 'مرتفع جداً', '#ece6f8', '#7255b5']];
const IQZ = (a, b) => 'M' + IQX(a) + ' 140' + Array.from({ length: b - a + 1 }, (_, k) => 'L' + IQX(a + k).toFixed(1) + ' ' + IQY(a + k).toFixed(1)).join('') + 'L' + IQX(b) + ' 140Z';
const SV = [['يسير:<br>من هي الطالبة؟', 46, 0, 0, 4], ['صعوبات أم<br>بطء تعلم؟', 50, 0, 0, 1], ['فئة<br>برنامج يسير', 58, 0, 0, 4], ['إجراءات<br>الإحالة', 62, 0, 0, 3], ['الفرق بين<br>يسير والصعوبات', 62, 0, 0, 2], ['محكّات<br>التحديد', 73], ['التكييف<br>للإعاقة الجسدية', 81]];
const SVG = [['التمييز بين صعوبات التعلم وبطء التعلم والتأخر الدراسي', '٨ معلمات ظنّتها «ضعفاً بسبب قلة المتابعة»', '#1fa39a'], ['الفرق بين طالبة الصعوبات وطالبة يسير', '٨ معلمات عكسن التعريف بين الفئتين', '#3d8bd4'], ['استراتيجيات داخل الفصل… قبل الإحالة', '٥ معلمات اخترن الإحالة المباشرة', '#ef7a6c'], ['برنامج يسير: لمن؟ وماذا يقدّم؟', '٧ معلمات ظنّته «خطة علاجية داخل الفصل فقط»', '#8a6bc9']];
const RES = [[19, 'عرفن أهم محكّ لصعوبات التعلم', 'التباعد بين القدرة العقلية والتحصيل'], [16, 'فرّقن بين طالبة الصعوبات وطالبة يسير', 'الذكاء الطبيعي مقابل الذكاء الحدّي'], [16, 'عرفن الخطوة الأولى قبل الإحالة', 'استراتيجيات داخل الفصل ثم الإحالة'], [13, 'عرفن طالبة الصعوبات في موقف صفي', 'النصف فقط.. وهذا محور ورشتنا']];
const TOTAL = 26;

const JIT = [['ذهبت', 'ذهتب', 'دهبت'], ['نورة', 'بورة', 'تورة'], ['إلى'], ['المدرسة', 'المدسرة', 'المدرصة'], ['صباحاً،', 'صناحاً،', 'صباحاً،'], ['وقرأت'], ['قصة', 'قضة', 'فصة'], ['جميلة'], ['عن'], ['البحر،', 'النحر،', 'البجر،'], ['ثم'], ['كتبت', 'كتنت', 'كتيت'], ['ما'], ['فهمته'], ['في'], ['دفترها.', 'دفتر ها.', 'دقترها.']];

const SECTIONS = [
  { t: 'البداية' }, { t: 'ما صعوبات التعلم؟' }, { t: 'صعوبة؟ بطء؟ أم تأخر؟' }, { t: 'كيف تظهر في فصلي؟' }, { t: 'الذاكرة العاملة' }, { t: 'ماذا أفعل في فصلي؟' }, { t: 'نشاط تطبيقي' }, { t: 'الختام' }
];

const SCENES = [
  // ===== 0 البداية
  { sec: 0, cls: 'cover', steps: 0, html: `
    <div class="fl" style="left:80px;top:60px;animation-delay:-1s">ب</div><div class="fl" style="left:560px;top:90px;animation-delay:-4s">ت</div><div class="fl" style="left:1480px;top:40px;animation-delay:-7s">ث</div><div class="fl" style="left:860px;top:680px;animation-delay:-2s">ن</div><div class="fl" style="left:300px;top:420px;animation-delay:-9s">ج</div><div class="fl" style="left:1240px;top:700px;animation-delay:-5s">ح</div><div class="fl" style="left:620px;top:330px;animation-delay:-11s">خ</div><div class="fl" style="left:1420px;top:520px;animation-delay:-3s">د</div><div class="fl" style="left:40px;top:760px;animation-delay:-6s">ذ</div><div class="fl" style="left:980px;top:40px;animation-delay:-8s">ر</div><div class="fl" style="left:160px;top:220px;animation-delay:-12s">ع</div><div class="fl" style="left:1100px;top:420px;animation-delay:-10s">غ</div>
    <img class="logo" src="m/logo.png" alt="">
    <div class="k">ورشة عمل لمعلمات التعليم العام</div>
    <h1><em>صعوبات</em> <em style="color:${C.teal}">التعلم</em></h1><i class="uline"></i><i class="ring"></i><i class="ring"></i>
    <div class="sub">نفهمها… لنُحسن دعم طالباتنا</div>
    <div class="who">تقديم: <b>أ. أبرار الحبيشي</b> · معلمة صعوبات التعلم<br>برعاية مديرة المدرسة: أ. غادة الكبيدي<br>الابتدائية التاسعة والمتوسطة الثانية عشرة · ١٤٤٨هـ</div>` },
  { sec: 0, id: 'girls', steps: 4, html: `${kick('لنبدأ بموقف')}${ttl('ثلاث طالبات في فصلكِ…')}
    <div class="girls">
      <div class="girl card" data-s="1"><div class="ic" style="background:${C.sky}">${I.book}</div>${girl('#e5f0fb', C.sky)}<h3>الطالبة (أ)</h3><p><span class="gk">ذكية في النقاش</span> وتجيب <span class="gk">شفهياً بتميّز</span>، لكن <span class="gk">دفتر الإملاء مليء بالأخطاء</span>، و<span class="gk">قراءتها متقطعة</span>.</p><svg class="gsk" viewBox="0 0 300 110"><path class="sk" pathLength="1" style="--d:1.2s;stroke:#3d8bd4" d="M40 20 h80 a14 14 0 0 1 14 14 v26 a14 14 0 0 1 -14 14 h-50 l-18 16 v-16 h-12 a14 14 0 0 1 -14 -14 v-26 a14 14 0 0 1 14 -14 z"/><path class="sk" pathLength="1" style="--d:1.6s;stroke:#f0b44a" d="M80 30 a12 12 0 1 1 0.1 0 M74 54 h12 M76 60 h8"/><path class="sk" pathLength="1" style="--d:2.0s;stroke:#8a96a8" d="M175 18 h90 v80 h-90 z M190 38 h60 M190 56 h60 M190 74 h60"/><path class="sk" pathLength="1" style="--d:2.6s;stroke:#d64535" d="M200 30 l14 14 M214 30 l-14 14 M232 50 l14 14 M246 50 l-14 14 M206 68 l14 14 M220 68 l-14 14"/></svg></div>
      <div class="girl card" data-s="2"><div class="ic" style="background:${C.gold}">${I.loop}</div>${girl('#fbf1de', C.gold)}<h3>الطالبة (ب)</h3><p>تحتاج <span class="gk">تكراراً كثيراً في كل شيء</span>، ومستواها <span class="gk">ضعيف ومتقارب في جميع المواد</span>.</p><svg class="gsk" viewBox="0 0 300 110"><path class="sk" pathLength="1" style="--d:1.0s;stroke:#e0a21e" d="M70 55 a32 32 0 1 1 -10 -24 M60 18 l2 14 l-14 0"/><path class="sk" pathLength="1" style="--d:1.6s;stroke:#8a96a8" d="M150 96 h130"/><path class="sk" pathLength="1" style="--d:1.9s;stroke:#e0a21e" d="M165 96 v-34 h22 v34 M205 96 v-36 h22 v36 M245 96 v-33 h22 v33"/><path class="sk" pathLength="1" style="--d:2.5s;stroke:#d64535" d="M155 56 h125"/></svg></div>
      <div class="girl card" data-s="3"><div class="ic" style="background:${C.coral}">${I.cal}</div>${girl('#fde8e4', C.coral)}<h3>الطالبة (ج)</h3><p><span class="gk">كانت متفوقة</span>، ثم <span class="gk">تراجع مستواها</span> بعد <span class="gk">غياب طويل وظروف أسرية</span> مرّت بها هذا العام.</p><svg class="gsk" viewBox="0 0 300 110"><path class="sk" pathLength="1" style="--d:1.0s;stroke:#1fa39a" d="M20 95 C 60 80, 80 30, 130 22"/><path class="sk" pathLength="1" style="--d:1.6s;stroke:#ef7a6c" d="M130 22 C 160 26, 175 70, 215 88"/><path class="sk" pathLength="1" style="--d:2.2s;stroke:#ef7a6c" d="M235 40 h46 v46 h-46 z M235 54 h46 M246 34 v12 M270 34 v12 M246 64 l22 16 M268 64 l-22 16"/></svg></div>
    </div>
    <div class="ask" data-s="4"><span class="q">هل جميعهن لديهن صعوبات تعلم؟</span><div class="sm c-mute" style="margin-top:14px">احتفظي بإجابتكِ… سنعود إليهن</div></div>` },
  { sec: 0, map: true, steps: 7, html: '' },
  { sec: 0, id: 'survey', steps: 4, html: `${kick('من إجاباتكن في الاستبيان القبلي… ٢٦ معلمة · متوسط ٤٫٣ من ٧')}${ttl('وش قالت نتائجكن؟')}
    <div class="sv">
      <div class="tubes">${SV.map((q, i) => `<div class="tb${q[1] < 70 ? ' weak' : ' strong'}" style="--p:${q[1]};--i:${i}">${q[1] < 70 ? `<em class="gtag" style="--gc:${SVG[q[4]-1][2]}">هدف ${AR(q[4])}</em>` : '<em class="ok">✓</em>'}<div class="tube"><i></i><span class="tv"><b data-to="${q[1]}">٠</b>٪</span></div><label>${q[0]}</label></div>`).join('')}
        <div class="mline"><span>خط الإتقان ٧٠٪</span></div></div>
      <div class="svnote" data-only="2">٥ محاور تحت الخط… <b>هنا كان القصور</b></div>
      <div class="goals" data-s="3"><div class="gh">فبنينا أهداف ورشتنا منها:</div>${SVG.map((g, i) => `<div class="gcard" style="--i:${i};border-color:${g[2]}"><b style="background:${g[2]}">${AR(i + 1)}</b><div><div class="gt">${g[0]}</div><div class="gw">${g[1]}</div></div></div>`).join('')}</div>
      <div class="gfin" data-s="4">أهدافنا… بنيناها من إجاباتكن</div>
    </div>` },
  { sec: 0, id: 'jitter', steps: 3, html: `${kick('الهدف: أن تعيشي جهد الطالبة وتوترها')}${ttl('تجربة: اقرئي بصوت مرتفع… بسرعة!')}
    <div class="jt">${JIT.map(w => `<span class="w" data-v="${w.join('|')}">${w[1] || w[0]}</span>`).join(' ')}</div>
    <div class="note card" data-s="1" style="top:620px;background:#fff6e3;font-weight:700;color:#a8720a;text-align:center">كيف شعرتِ وأنتِ تقرئين؟ وكيف شعرتِ والجميع ينتظر؟</div>
    <div class="note" data-s="3" style="top:720px;background:${C.ink};color:#fff;text-align:center;font-weight:700">هذا ما قد تعيشه الطالبة كل يوم: تجتهد وتتوتر… وهي ليست كسولة<div class="sm" style="color:#bcd0e6;font-weight:500">التجربة لا تُظهر كيف ترى الطالبة الحروف، لكنها تقرّبكِ من شعورها</div></div>` },

  // ===== 1 ما صعوبات التعلم
  { sec: 1, ...intro('١', 'ما صعوبات التعلم؟', 'التعريف المعتمد لدى وزارة التعليم… ببساطة') },
  { sec: 1, id: 'def', steps: 4, html: `${kick('مع كل ضغطة نلوّن جزءاً من التعريف… ونشرحه بكلام بسيط')}${ttl('التعريف المعتمد… نفنّده معاً')}
    <div class="def"><b style="color:${C.ink}">صعوبات التعلم:</b> <span class="h" data-h="1" style="--hc:${C.teal}">اضطرابات في واحدة أو أكثر من العمليات النفسية الأساسية</span> التي تتضمن فهم واستخدام اللغة المكتوبة أو اللغة المنطوقة، والتي تبدو في <span class="h" data-h="2" style="--hc:${C.sky}">اضطرابات الاستماع والتفكير والكلام، والقراءة، والكتابة (الإملاء، التعبير، الخط) والرياضيات</span>، والتي <span class="h" data-h="3" style="--hc:${C.plum}">لا تعود إلى أسباب تتعلق بالإعاقة العقلية أو السمعية أو البصرية أو غيرها من أنواع الإعاقة</span>، <span class="h" data-h="4" style="--hc:${C.coral}">أو ظروف التعلم أو الرعاية الأسرية</span>.</div>
    <div class="dcard card fromL dz" data-only="1" style="top:205px;border-top:10px solid #1fa39a">
      <div class="dq" style="color:#1fa39a">«اضطراب» يعني…</div>
      <div class="zbig">خلل في طريقة عمل الدماغ وهو يستقبل المعلومة ويعالجها ويتذكّرها</div>
      <div class="znot"><span>✕ ليس قصوراً في الذكاء</span><span>✕ ليس مرضاً</span><span>✕ ليس كسلاً ولا إهمالاً</span></div>
      <div class="zsim">مثل جوال ممتاز… لكن الإرسال (الشبكة) فيه ضعيف</div>
      <div class="zchips"><b>«العمليات النفسية الأساسية» هي:</b><span>الانتباه</span><span>الإدراك</span><span>الذاكرة</span><span>التفكير</span></div>
      <div class="ztype">والصعوبة في هذه العمليات تسمّى: <b>صعوبات نمائية</b></div>
    </div>
    ${DEFC.slice(1).map((d, i0) => { const i = i0 + 1; return `<div class="dcard card fromL" data-only="${i + 1}" style="top:${i === 1 ? 205 : 250}px;border-top:10px solid ${d[2]}"><div class="dq" style="color:${d[2]}">${d[0]}</div><p>${d[1]}</p>${d[3] ? `<div class="chips">${d[3].map(c => `<span style="background:${d[2]}">${c}</span>`).join('')}</div>` : ''}<div class="dx">${d[4]}</div>${i === 1 ? `<div class="ztype" style="margin-top:16px">والصعوبة في هذه المهارات تسمّى: <b>صعوبات أكاديمية</b></div><div class="dys"><div class="dy1"><b>Dyslexia</b><span>دِسلِكسيا = عسر القراءة</span></div></div>` : ''}</div>`; }).join('')}
    ${src(SRC + 'وزارة التعليم، صفحة ١٢')}` },
  { sec: 1, id: 'causes', steps: 6, html: `${kick('ملف التحقيق العلمي… ماذا وجد العلماء حين بحثوا عن السبب؟')}${ttl('أسباب صعوبات التعلم… بالأرقام')}
    <div class="helix">${Array.from({length: 18}, (_, i) => `<i style="--d:${-i * .19}s"${[2, 5, 6, 9, 11, 14, 16].includes(i) ? ' class="lc"' : ''}></i>`).join('')}</div>
    <div class="ctabs"><span data-t="1"><b>١</b>الوراثة</span><span data-t="2"><b>٢</b>الحمل والولادة</span><span data-t="3"><b>٣</b>عوامل مكتسبة</span></div>
    <div class="cintro" data-only="0"><div class="cq">نصف قرن من الأبحاث…<br>وملايين الأشخاص… فماذا وجدوا؟</div><div class="cmag"></div></div>
    <div class="cev" data-only="1"><div class="cring"><svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="84" class="bg"/><circle cx="100" cy="100" r="84" class="fg" pathLength="100" style="--p:70"/></svg><div class="cnum"><span data-to="70">٠</span>٪</div></div>
      <div class="ctxt"><div class="ch">دراسة التوائم</div><p>قارنوا التوائم المتطابقة بغير المتطابقة وبالأطفال المتبنَّين…</p><div class="cbig">الوراثة تفسّر قرابة <b>٧٠٪</b> من الفروق في القراءة</div><p>يعني: الفرق بين قارئة قوية وقارئة ضعيفة… أغلبه وراثي</p><div class="csrc">كولورادو · <span data-to="4886" data-sep="1">٠</span> توأماً ومتبنَّى</div></div></div>
    <div class="cev" data-only="2"><div class="cbars"><div class="cb"><div class="cbf" style="--h:45;background:#ef7a6c"><span data-to="45">٠</span>٪</div><label>في عائلتها<br>عسر قراءة</label></div><div class="cb"><div class="cbf" style="--h:12;background:#9fb3c8"><span data-to="12">٠</span>٪</div><label>لا يوجد<br>في عائلتها</label></div><div class="cx4">٤<br><small>أضعاف</small></div></div>
      <div class="ctxt"><div class="ch">إن كان أبوها أو أمها أو أختها…</div><div class="cbig">احتمال عسر القراءة <b>٤٥٪</b>… مقابل <b>١٢٪</b> فقط</div><div class="csrc">تحليل <span data-to="95">٠</span> دراسة · جامعة أكسفورد · ٢٠١٦</div></div></div>
    <div class="cev" data-only="3"><div class="cpeople"><span data-to="1138870" data-sep="1">٠</span><small>شخصاً في دراسة واحدة</small></div>
      <div class="ctxt"><div class="ch">أكبر دراسة جينات عن عسر القراءة</div><div class="cbig">وجدوا <b>٤٢</b> موقعاً في الجينات… <b>لا جيناً واحداً</b></div><p>جينات كثيرة… كلٌّ منها أثره صغير، وتجتمع معاً</p><div class="cleg"><i></i>كل خط ذهبي في الشريط = جين له علاقة</div><div class="csrc">مجلة Nature Genetics · ٢٠٢٢</div></div></div>
    <div class="cev" data-only="4"><div class="cbabies">${[0, 1, 2].map(i => `<svg viewBox="0 0 80 110" class="${i === 1 ? 'on' : ''}"><circle cx="40" cy="28" r="22"/><path d="M14 104 C 14 64, 66 64, 66 104 Z"/></svg>`).join('')}<div class="cbl">١ من كل ٣</div></div>
      <div class="ctxt"><div class="ch">الولادة قبل موعدها</div><div class="cbig"><b>٣٣</b> دراسة أكّدت: المولودون مبكراً أضعف في القراءة والرياضيات</div><p>ومن المولودين مبكراً جداً… طفل من كل ثلاثة لديه صعوبة تعلم</p><div class="csrc">تحليل منشور في مجلة JAMA · ٢٠٢٠</div></div></div>
    <div class="cev" data-only="5"><div class="ckohl"><svg viewBox="0 0 120 150"><rect x="38" y="6" width="44" height="20" rx="6"/><path d="M24 40 Q60 26 96 40 L92 138 Q60 148 28 138 Z"/><text x="60" y="100" text-anchor="middle">رصاص</text></svg></div>
      <div class="ctxt"><div class="ch">بعد الولادة… الرصاص</div><div class="cbig">مادة سامّة للدماغ… ومن مصادرها <b>الكحل الشعبي غير المرخّص</b></div><div class="cmini"><i style="--w:4"></i><span>أثره صغير: ١–٤٪ فقط من الفروق</span></div><div class="csrc">منظمة الصحة العالمية</div></div></div>
    <div class="cend" data-s="6"><div class="cx"><span>كسل</span><span>إهمال</span><span>تقصير الأم</span></div><div class="cw">السبب الأول… <b>الوراثة</b><br><small>ليست ذنب الطالبة… ولا ذنب أمها</small></div></div>` },
  { sec: 1, steps: 4, html: `${kick('سؤال سريع للمشاركات… والإجابة تظهر بعد التصويت')}${ttl('صح أم خطأ؟')}
    <div class="flips">${[['طالبة صعوبات التعلم ذكاؤها أقل من زميلاتها.', 'خطأ', 'ذكاؤها عادي أو أعلى، والفجوة في التحصيل.', C.coral], ['كل طالبات صعوبات التعلم متشابهات.', 'خطأ', 'مجموعة غير متجانسة، وخصائصها تختلف من طالبة لأخرى.', C.coral], ['يلزم تشخيصها من جهة خارج المدرسة.', 'خطأ', 'يكفي التقييم التربوي داخل المدرسة وقرار فريق العمل.', C.coral], ['معلمة الفصل أول من يكتشف الصعوبة غالباً.', 'صح', 'ملاحظتكِ وإحالتكِ هي البداية.', C.teal]].map((f, i) =>
      `<div class="flip" data-f="${i + 1}"><div class="in"><div class="f"><span class="sm c-mute">${AR(i + 1)}</span>${f[0]}</div><div class="b" style="background:${f[3]}"><b>${f[1]}</b><span>${f[2]}</span></div></div></div>`).join('')}</div>
    ${src(SRC + 'صفحة ١٢ و٢٥ و٥١ و٥٩ و٦١')}` },
  { sec: 1, id: 'gdoc', steps: 13, html: `${kick('سؤال يتكرر كثيراً… نفتح الدليل ونرى بأنفسنا')}
    <div class="bigq">هل يلزم أن تكون طالبة صعوبات التعلم مُشخَّصة من جهة تقييم وتشخيص خارج المدرسة؟</div>
    <div class="slam" data-cls="1">لا</div>
    <div class="gwin"><div class="gtag">دليل معلم صعوبات التعلم</div>${GPAGES.map(p => `<div class="gpg"><img src="m/g${p}.jpg" alt="">${GST.map((g, n) => g.p !== p ? '' : g.b.map(b => `<i class="ghl ${g.c}" data-g="${n}" style="left:${b[0]}px;top:${b[1]}px;width:${b[2]}px;height:${b[3]}px"></i>`).join('')).join('')}${p === 61 ? GCONN() : ''}${p === 57 ? GANN : ''}${p === 'z27' ? ZANN : ''}</div>`).join('')}</div>
    ${GSAY.map((g, i) => `<div class="gsay card" data-only="${i + 2}"><span class="pill" style="background:${g[2]};color:#fff">صفحة ${g[0]}</span><p>${g[1]}</p></div>`).join('')}
    <div class="gend" data-s="13">إذن: يكفي التقييم والتشخيص التربوي داخل المدرسة… تجريه معلمة صعوبات التعلم ويعتمده فريق العمل</div>` },

  // ===== 2 الفرق
  { sec: 2, ...intro('٢', 'صعوبة؟ بطء؟ أم تأخر؟', 'ثلاث حالات تتشابه في الدفتر… وتختلف في كل شيء آخر') },
  { sec: 2, id: 'cmp', steps: 3, html: `${kick('اضغطي على كل حالة… وراقبي الأعمدة')}${ttl('الفرق في لمحة')}
    <div class="tabs"><button class="tab" data-p="1">صعوبات التعلم</button><button class="tab" data-p="2">بطء التعلم</button><button class="tab" data-p="3">التأخر الدراسي</button></div>
    <div class="iq"><svg viewBox="0 0 700 170">${IQZONES.map(z => `<path d="${IQZ(z[0], z[1])}" fill="${z[3]}"/>`).join('')}<path d="${IQP()}" fill="none" stroke="#9fb0c2" stroke-width="3"/>${[75, 85, 90, 110, 130].map(v => `<line x1="${IQX(v)}" y1="140" x2="${IQX(v)}" y2="148" stroke="#9fb0c2" stroke-width="2"/><text x="${IQX(v)}" y="166" text-anchor="middle" font-size="17" fill="#7f93a8">${AR(v)}</text>`).join('')}</svg>
      ${IQZONES.map((z, n) => z[2] ? `<div class="iqz" data-z="${n}" style="left:${IQX((z[0] + z[1]) / 2) - 50}px;color:${z[4]}">${z[2]}</div>` : '').join('')}
      <div class="iqm"><b>الذكاء</b><i></i></div><div class="iqt">درجة الذكاء (وكسلر)</div></div>
    <div class="chart"><div class="avgl"><span>المتوسط</span></div><div class="base"></div></div><div class="cnote"></div>
    <div class="cmpinfo"><div class="row"><span>الذكاء</span><b class="i1">—</b></div><div class="row"><span>أين الضعف؟</span><b class="i2">—</b></div><div class="row"><span>السبب</span><b class="i3">—</b></div><div class="row"><span>مثال من الفصل</span><b class="i4">—</b></div></div>
    <div class="src" style="left:auto;width:600px;bottom:24px;line-height:1.4;font-size:18px">المصادر: دليل معلم صعوبات التعلم ص١٢ و٥٩ · آلية العمل في برنامج يسير لذوي الذكاء الحدّي ١٤٣٧هـ (٧٦–٨٥ على وكسلر) · شروط القبول في التربية الفكرية (٥٥–٧٥) · تصنيف وكسلر للذكاء</div>` },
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
  { sec: 3, id: 'nbs', steps: 5, html: `${kick('أمثلة توضيحية لأخطاء ذكرها الدليل… ما الخطأ في كل دفتر؟')}${ttl('من دفتر الإملاء')}
    <div class="nbs">${[['قلب', 'دار ، قلم ، نور', C.sky], ['إبدال', 'بيت ، صباح ، ظهر ، مدرسة', C.plum], ['حذف', 'مدرسة ، الشمس ، كتاب ، حديقة', C.gold], ['إضافة', 'بيتٌ ، قلم ، عمر', C.coral]].map((n, i) =>
      `<div class="nb" data-n="${i + 1}"><img src="m/nb${i + 1}.png" alt=""><div class="lab" style="background:${n[2]}">${n[0]}</div><div class="ans">الصواب: ${n[1]}</div>${i ? '' : `<div class="rev"><div class="rw">${['د', 'ا', 'ر'].map((c, k) => `<span data-k="${k}">${c}</span>`).join('')}</div><div class="rh">اضغطي على الكلمة… لنعدّلها</div></div>`}</div>`).join('')}</div>
    ${src(SRC + 'صفحة ٤٣ و٤٥')}` },
  ...clipsOf('w'),
  { sec: 3, id: 'mathnb', steps: 4, html: `${kick('مثال توضيحي لخصائص ذكرها الدليل')}${ttl('من دفتر الرياضيات')}
    <img src="m/math.png" alt="" style="position:absolute;top:240px;left:80px;width:880px;border-radius:20px;box-shadow:0 10px 30px rgba(31,58,95,.12)">
    ${[['تطرح الأصغر من الأكبر في كل منزلة', '٣٥'], ['تجمع بدل أن تطرح', '٥'], ['تعكس العدد عند كتابته', '٢٣'], ['لا ترتب المنازل: آحاد تحت آحاد', '١٥٩']].map((m, i) =>
      `<div class="card fromR" data-s="${i + 1}" style="position:absolute;right:80px;width:520px;top:${240 + i * 145}px;padding:20px 26px;display:flex;align-items:center;gap:18px"><span class="gn" style="width:56px;height:56px;border-radius:50%;background:${C.plum};color:#fff;display:grid;place-items:center;font-size:28px;font-weight:700;flex:none">${AR(i + 1)}</span><span style="font-size:29px;line-height:1.4;flex:1">${m[0]}</span><b style="font-size:30px;color:${C.teal};background:#e8f7f5;padding:6px 16px;border-radius:12px">${m[1]}</b></div>`).join('')}
    ${src(SRC + 'صفحة ٤٦')}` },
  ...clipsOf('m'),
  { sec: 3, id: 'traits', steps: 5, html: `${kick('تذكرين «العمليات النفسية الأساسية» في التعريف؟ هذه هي… وهكذا ترينها في فصلكِ')}${ttl('ما يحدث في رأسها… وكيف يظهر في الفصل')}
    <div style="position:absolute;left:660px;top:280px;width:280px;height:280px">${girl('#eef3f7', C.ink).replace('class="av"', 'style="width:280px;height:280px"')}</div>
    ${[['الانتباه', 'تبدأ الواجب ولا تكمله… وتلتفت لأي صوت حولها.', C.teal, 'right:100px;top:250px'], ['الذاكرة', 'تحفظ الكلمة اليوم وتنساها غداً… وتنسى التعليمات.', C.ink, 'left:100px;top:250px'], ['الإدراك', 'تخلط بين (ب ت ث) أو (س ص) وهي تقرأ وتكتب.', C.sky, 'right:100px;top:530px'], ['التفكير', 'تتسرع في الإجابة قبل أن تفهم السؤال.', C.gold, 'left:100px;top:530px'], ['اللغة الشفوية', 'تعرف الإجابة… لكن لا تجد الكلمات لتقولها.', C.coral, 'left:630px;top:600px']].map((t, i) =>
      `<div class="trait card pop" data-s="${i + 1}" style="${t[3]}"><div class="tn" style="background:${t[2]}">${AR(i + 1)}</div><b style="color:${t[2]}">${t[0]}</b><span>${t[1]}</span></div>`).join('')}
    ${src(SRC + 'صفحة ٤٧ إلى ٤٩')}` },

  // ===== 4 الذاكرة العاملة
  { sec: 4, ...intro('٤', 'الذاكرة العاملة… ببساطة', 'النقطة التي تفسّر كثيراً مما يحيّرنا في الفصل') },
  { sec: 4, steps: 4, html: `${ttl('لماذا خصّصنا للذاكرة العاملة وقفة كاملة؟')}
    <div class="cols3" style="top:250px">${[['ماذا يقول الدليل؟', 'من خصائص الطالبة ذات صعوبات التعلم: «ضعف في معالجة المعلومات في الذاكرة وإدارتها والتحكم بها» و«سرعة فقد المعلومات»', C.teal], ['ماذا تقول الدراسات؟', 'مراجعة جمعت نتائج ٢٩ دراسة وجدت أن ذوات صعوبات القراءة أو الرياضيات أضعف في الذاكرة العاملة من زميلاتهن.. والأشد: من لديها الصعوبتان معاً', C.sky], ['لماذا يهمّكِ أنتِ؟', 'لأنها خلف كثير مما نراه في الفصل: تنسى التعليمات… تضيع وهي تنقل من السبورة… تبدأ ولا تكمل.. فنظنها مهملة… وهي ليست كذلك', C.coral]].map((c, i) =>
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
  { sec: 5, id: 'gexam', cls: 'gex', steps: 3, html: `${kick('من الإجراءات التنفيذية للائحة تقويم الطالب… نقرأ معاً')}
    <div class="bigq">أسئلة اختبار طالبة صعوبات التعلم… هل هي نفس أسئلة زميلاتها؟</div>
    <div class="gwin"><div class="gtag">الإجراءات التنفيذية للائحة تقويم الطالب</div>${EPAGES.map(p => `<div class="gpg"><img src="m/e${p}.jpg" alt="">${EST.map((g, n) => g.p !== p ? '' : g.b.map(b => `<i class="ghl ${g.c}" data-g="${n}" style="left:${b[0]}px;top:${b[1]}px;width:${b[2]}px;height:${b[3]}px"></i>`).join('')).join('')}${EANN(p)}</div>`).join('')}</div>
    ${ESAY.map((g, i) => `<div class="gsay card" data-only="${i + 1}"><span class="pill" style="background:${g[2]};color:#fff">صفحة ${g[0]}</span><p>${g[1]}</p></div>`).join('')}
    <div class="gend" data-s="3">الخلاصة: أسئلتها تناسب قدراتها في كل المواد… وفي مادة غرفة المصادر تُبنى على خطتها الفردية بالتنسيق بيننا</div>` },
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
  { sec: 6, ...intro('٦', 'نشاط تطبيقي', 'أسئلة من اختبار الرخصة المهنية… نحلّها في مجموعات') },
  { sec: 6, cls: 'licin', steps: 0, html: `${kick('نشاط المجموعات')}
    <div class="lbadge">من اختبار الرخصة المهنية · القسم التربوي</div>
    <div class="ttl" style="top:250px;font-size:84px">٨ أسئلة… هل تحلّها مجموعتكِ؟</div>
    <div class="lfan">${LQ.map((q, i) => `<i style="--r:${(i - 3.5) * 7}deg;--d:${i * .08}s;background:${LQC[i]}"><b>${AR(i + 1)}</b></i>`).join('')}</div>
    <div class="lsteps"><span>اقرئي السؤال</span><em>◂</em><span>ظلّلي الكلمات المفتاحية</span><em>◂</em><span>اختاري الإجابة</span></div>` },
  timerScene('نحلّ في مجموعات', 'خمس دقائق… اضغطي «ابدئي» ليبدأ الشريط', 5, 'اقرئي السؤال مع مجموعتكِ ◂ ظلّلي الكلمات المفتاحية ◂ اختاري الإجابة الصحيحة'),
  { sec: 6, id: 'lic', steps: 16, html: `${kick('نعرض السؤال… الكلمات المفتاحية تتظلل… ثم الإجابة')}
    <div class="ldots">${LQ.map((q, i) => `<i data-d="${i + 1}"></i>`).join('')}</div>
    ${LQ.map((q, i) => `<div class="lq${q[0].length > 160 ? ' long' : ''}" data-q="${i + 1}" style="--c:${LQC[i]}"><div class="lhd"><span class="lno">السؤال ${AR(i + 1)}</span><span class="lsrc">${q[4]}</span></div>
      <div class="lqq">${q[0]}</div>
      <div class="lops">${q[1].map((o, j) => `<div class="lop${j === q[2] ? ' ok' : ''}"><b>${'أبجد'[j]}</b>${o}</div>`).join('')}</div>
      <div class="lwhy">${q[3]}</div></div>`).join('')}` },

  // ===== 7 الختام
  { sec: 7, id: 'quiz', steps: 10, html: `${kick('أسرع مجموعة ترفع يدها بالإجابة الصحيحة')}${ttl('تحدي الدقيقتين')}
    ${QUIZ.map((q, i) => `<div class="qz" data-q="${i + 1}" style="opacity:0;transition:opacity .4s"><div class="qn">السؤال ${AR(i + 1)} من ${AR(QUIZ.length)}</div><div class="qq">${q[0]}</div><div class="ops"><div class="op" data-ok="${q[3] === 0 ? 1 : 0}">${q[1]}</div><div class="op" data-ok="${q[3] === 1 ? 1 : 0}">${q[2]}</div></div></div>`).join('')}` },
  { sec: 7, cls: 'clip', steps: 0, html: `${kick('اضغطي على الفيديو لتشغيله')}<div class="ttl" style="font-size:52px">ملخص الورشة… مع وقفات للتفكير</div>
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
