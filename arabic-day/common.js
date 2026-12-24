const TEST = new URLSearchParams(location.search).get('test');
const API = 'https://abacus.jasoncameron.dev/';
// ترتيب الأنواع ثابت لأن الإجابات محفوظة برقمه
const TYPES = [['🎙️','إذاعة مدرسية'],['🏆','مسابقة'],['📚','نشاط داخل الفصل'],['🖼️','ركن أو معرض'],['🎨','لوحة أو وسيلة'],['🎬','فيديو أو عرض'],['🤝','تنظيم وإشراف'],['✨','مشاركة أخرى']];
const STAGES = ['', 'ابتدائي', 'متوسط', 'المرحلتان'], BIG = 2 ** 38;
const START = Date.UTC(2026, 11, 1) / 60000;
let NS = '', PEOPLE = [], SCHOOL = '';
const $ = id => document.getElementById(id);
const ar = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
const wait = ms => new Promise(r => setTimeout(r, ms));
const bytes = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
async function unlock() {
  const raw = bytes(location.hash.slice(1).split('&')[0]), d = bytes(DATA);
  const key = await crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['decrypt']);
  const o = JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: d.slice(0, 12) }, key, d.slice(12))));
  NS = o.ns + (TEST ? '-test' + TEST : ''); PEOPLE = o.people; SCHOOL = o.school;
}
// ٣٠ طلبًا كل ١٠ ثوانٍ لكل شبكة، لذلك ننتظر ونعيد المحاولة
async function call(path) {
  for (const pause of [1500, 4000, 8000, 11000, 11000, 0]) {
    try {
      const r = await fetch(API + path, { cache: 'no-store' });
      if (r.ok) return (await r.json()).value ?? true;
      if (r.status === 404) return null;
      if (r.status === 409) return false;
    } catch (e) {}
    if (pause) await wait(pause + Math.random() * 1500);
  }
  throw new Error('net');
}
const pack = (who, yes, mask, stage) => stage * BIG + (Math.floor(Date.now() / 60000) - START) * 131072 + who * 512 + (yes ? 256 : 0) + mask;
const unpack = v => ({ stage: Math.floor(v / BIG), t: Math.floor(v % BIG / 131072) + START, who: Math.floor(v % 131072 / 512), yes: !!(v & 256), mask: v % 256 });
async function save(who, yes, mask, stage = 0) {
  const v = pack(who, yes, mask, stage);
  for (let i = 0; i < 3; i++) {
    const n = await call('hit/' + NS + '/count');
    if (await call('create/' + NS + '/s-' + n + '?initializer=' + v)) return;
  }
  throw new Error('save');
}
