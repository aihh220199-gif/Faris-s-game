// كل إجابة لها عداد مستقل، بدون أسماء أو بيانات شخصية
const TEST = new URLSearchParams(location.search).has('test');
const NS = 'omahat-sayl-1448-k7p' + (TEST ? '-test' : '');
const API = 'https://abacus.jasoncameron.dev/';
const APPLY = ['نعم، بانتظام', 'أحيانًا', 'ليس بعد'];
const ar = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]).replace('.', '٫');
const wait = ms => new Promise(r => setTimeout(r, ms));
async function call(op, key) {
  for (const pause of [2500, 5000, 8000, 11000, 0]) {
    try {
      const r = await fetch(API + op + '/' + NS + '/' + key, { cache: 'no-store' });
      if (r.ok) return (await r.json()).value;
      if (op === 'get' && r.status === 404) return 0;
    } catch (e) {}
    if (pause) await wait(pause + Math.random() * 1000);
  }
  throw new Error(key);
}
