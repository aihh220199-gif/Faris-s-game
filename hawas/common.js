// مفاتيح العد: كل إجابة لها عداد مستقل، بدون أي بيانات شخصية
const TEST = new URLSearchParams(location.search).has('test');
const NS = 'hawas-sayl-1448-r2m' + (TEST ? '-test' : '');
const API = 'https://abacus.jasoncameron.dev/';
const LEVELS = ['ضعيف', 'متوسط', 'جيد', 'ممتاز'];
const SKILLS = ['فهمي للاستراتيجية', 'معرفتي بخطواتها', 'قدرتي على تطبيقها'];
const SUBJECTS = ['لغتي', 'رياضيات', 'صعوبات التعلم', 'مادة أخرى'];
const EFFECT = ['تحسن كبير', 'تحسن متوسط', 'تحسن بسيط', 'لم ألاحظ تحسنًا', 'لم أطبّقها بعد'];
const ar = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]).replace('.', '٫');
const wait = ms => new Promise(r => setTimeout(r, ms));
// الخدمة تسمح بـ٣٠ طلبًا كل ١٠ ثوانٍ لكل شبكة، لذلك ننتظر ونعيد المحاولة
async function call(op, key) {
  for (const pause of [2500, 5000, 8000, 11000, 11000, 0]) {
    try {
      const r = await fetch(API + op + '/' + NS + '/' + key, { cache: 'no-store' });
      if (r.ok) return (await r.json()).value;
      if (op === 'get' && r.status === 404) return 0;
    } catch (e) {}
    if (pause) await wait(pause + Math.random() * 1500);
  }
  throw new Error(key);
}
