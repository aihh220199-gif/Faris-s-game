// مفاتيح العد: كل إجابة لها عداد مستقل، بدون أي بيانات شخصية
const TEST = new URLSearchParams(location.search).has('test');
const NS = 'hawas-sayl-1448-k7q' + (TEST ? '-test' : '');
const API = 'https://abacus.jasoncameron.dev/';
const LEVELS = ['ضعيف', 'متوسط', 'جيد', 'ممتاز'];
const SKILLS = ['فهمي للاستراتيجية', 'معرفتي بخطواتها', 'قدرتي على تطبيقها'];
const SUBJECTS = ['لغتي', 'رياضيات', 'صعوبات التعلم', 'مادة أخرى'];
const EFFECT = ['تحسن كبير', 'تحسن متوسط', 'تحسن بسيط', 'لم ألاحظ تحسنًا', 'لم أطبّقها بعد'];
const ar = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]).replace('.', '٫');
const wait = ms => new Promise(r => setTimeout(r, ms));
async function call(op, key) {
  for (let i = 0; i < 4; i++) {
    try {
      const r = await fetch(API + op + '/' + NS + '/' + key, { cache: 'no-store' });
      if (r.ok) return (await r.json()).value;
      if (op === 'get' && r.status === 404) return 0;
    } catch (e) { if (op === 'hit' && i > 0) throw e; }
    await wait(1200 * (i + 1));
  }
  throw new Error(key);
}
