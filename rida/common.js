// كل إجابة لها عداد مستقل، بدون أي بيانات شخصية
const P = new URLSearchParams(location.search);
const TEST = P.has('test');
const nsOf = r => 'rida-sayl-1448-m4x-r' + r + (TEST ? '-test' : '');
const API = 'https://abacus.jasoncameron.dev/';
const QS = [
  'اطلاعي على خطة ابنتي وأهدافها',
  'تعامل معلمة صعوبات التعلم مع ابنتي',
  'الإرشادات التي تساعدني على متابعة ابنتي في البيت',
  'ملاءمة غرفة صعوبات التعلم لابنتي',
  'تحسن مستوى ابنتي بعد التحاقها بالبرنامج',
  'البرنامج بشكل عام'
];
// أرقام العدادات ثابتة حتى تبقى الإجابات السابقة صحيحة
const QID = [1, 2, 4, 5, 6, 7, 8];
const SCALE = [['😞', 'غير راضية أبدًا'], ['🙁', 'غير راضية'], ['😐', 'محايدة'], ['🙂', 'راضية'], ['😍', 'راضية جدًا']];
const IMP = ['أنشطة تساعدني في البيت', 'مكان الغرفة أو تجهيزها', 'مواعيد حصص البرنامج', 'لا شيء، كل الأمور مناسبة'];
const ar = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]).replace('.', '٫');
const wait = ms => new Promise(r => setTimeout(r, ms));
// الخدمة تسمح بـ٣٠ طلبًا كل ١٠ ثوانٍ، لذلك ننتظر ونعيد المحاولة
async function call(op, key, round) {
  for (const pause of [2500, 5000, 8000, 11000, 11000, 0]) {
    try {
      const r = await fetch(API + op + '/' + nsOf(round) + '/' + key, { cache: 'no-store' });
      if (r.ok) return (await r.json()).value;
      if (op === 'get' && r.status === 404) return 0;
    } catch (e) {}
    if (pause) await wait(pause + Math.random() * 1500);
  }
  throw new Error(key);
}
