// YouTube thumbnail (1280x720) for an episode: reuses the episode's field layers + characters.
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';
import { chibi, shadowFigure } from './lib/chibi.mjs';
import { propSvg } from './build/assets.mjs';

const ep = process.argv[2] || 'ep01';
const root = path.resolve('.');
const { CAST } = await import(`./episodes/${ep}/cast.mjs`);
const man = JSON.parse(fs.readFileSync(`out/${ep}/manifest.json`, 'utf8'));
const THUMB = {
  ep01: { loc: 'field_night', big: 'ห้ามขานรับ!', sub: 'ถ้าได้ยินใครเรียกชื่อ', tag: 'กฎข้อที่ ๑ ของหมู่บ้านนี้' },
  ep03: { loc: 'sala_dark', big: 'ห้ามตามไป!', sub: 'ถ้าได้ยินเสียงตาเรียก', tag: 'กฎข้อที่ ๗ ของงานศพ' },
  ep04: { loc: 'market', big: 'อย่าบอกชื่อ!', sub: 'ตลาดนัดตอนตีสาม', tag: 'กฎข้อที่ ๒ ของตลาดผี' },
  ep05: { loc: 'dorm_sleeper', big: 'ห้ามตอบว่าจำได้!', sub: 'ถ้ามีคนถามว่า จำเราได้ไหม', tag: 'กฎข้อที่ ๗ ของหอพัก' },
  ep06: { loc: 'ayutthaya_fire', big: 'กรุงแตก!', sub: 'ล้อมเมือง 14 เดือน', tag: 'เสียกรุงศรีอยุธยาครั้งที่ 2', style: 'history' },
  ep07: { loc: 'battle_tree', big: 'ยุทธหัตถี!', sub: 'ชนช้างตัวต่อตัว', tag: 'ศึกหนองสาหร่าย ปี 2135', style: 'history' },
  ep08: { loc: 'lablae_dusk', big: 'ห้ามโกหก!', sub: 'แม้แต่ครั้งเดียว', tag: 'ตำนานเมืองลับแล', style: 'history' },
  ep16: { loc: 'house_night', big: 'แม่นาค!', sub: 'ตำนานผีที่คนไทยรู้จักมากที่สุด', tag: 'เรื่องจริง หรือเรื่องเล่า?' },
  ep15: { loc: 'ferry', big: 'ห้ามนับคน!', sub: 'เรือข้ามฟากเที่ยวสุดท้าย คืนวันพระ', tag: 'กฎข้อที่ ๑ ของเรือข้ามฟาก' },
  ep23: { loc: 'rice_both', big: 'ทีมไหนดี?', sub: 'ข้าวเหนียว vs ข้าวเจ้า', tag: 'ทำไมคนไทยกินข้าวต่างภาค', style: 'history' },
  ep22: { loc: 'camp_blue', big: 'ห้ามนับเต็นท์!', sub: 'กฎ 7 ข้อ ของลานกางเต็นท์บนดอย', tag: 'ตื่นมามีเต็นท์เพิ่มมาหนึ่งหลัง' },
  ep28: { loc: 'dial', big: 'สองโมง = 8 โมง?!', sub: 'ทำไมคนไทยบอกเวลาว่า ตี โมง ทุ่ม', tag: 'ฝรั่งงงทุกคน!', style: 'history' },
  ep27: { loc: 'cc_desk_own', big: 'ห้ามรับสาย!', sub: 'กฎ 7 ข้อ ของคอลเซ็นเตอร์กะดึก', tag: 'สายเข้าจากเบอร์ของตัวเอง' },
  ep26: { loc: 'giza', big: 'สร้างยังไง?!', sub: 'ปิรามิด หิน 2.3 ล้านก้อน ไม่มีเครื่องจักร', tag: 'หลักฐานใหม่ที่เพิ่งค้นพบ', style: 'history' },
  ep25: { loc: 'g_krasue', big: 'ผีไทย 9 ตัว!', sub: 'กระสือ กระหัง ปอบ โพง ตะเคียน...', tag: 'ตัวไหนที่คุณกลัวที่สุด?' },
  ep43: { loc: 'tt_somtam', big: 'ไม่ใช่ไทยแท้?', sub: 'ส้มตำ มาจากไหน', tag: 'มะละกอ + พริก มาจากอเมริกา', style: 'history' },
  ep42: { loc: 'cane_night', big: 'ห้ามเปิดประตู!', sub: 'กฎ 7 ข้อ ของกระท่อมเฝ้าไร่อ้อย', tag: 'เสียงเคาะเสาบันได 7 ครั้ง' },
  ep41: { loc: 'nz_bird', big: 'ใครวาด?', sub: 'เส้นนาสกา ปริศนาทะเลทราย', tag: 'AI เพิ่งเจอรูปใหม่ 303 รูป', style: 'history' },
  ep40: { loc: 'sk_swim', big: 'หนู vs แมว!', sub: 'ตำนานเกาะหนู เกาะแมว', tag: 'นิทานพื้นบ้านสงขลา', style: 'history' },
  ep39: { loc: 'steppe_camp', big: 'เด็กถูกทิ้ง สู่ข่าน', sub: 'เจงกีสข่าน ทำได้ยังไง?', tag: 'จักรวรรดิผืนเดียวใหญ่ที่สุดในโลก', style: 'history' },
  ep38: { loc: 'tt_guava', big: 'คน หรือ ผลไม้?', sub: 'ทำไมเรียกต่างชาติว่า ฝรั่ง', tag: 'คำนี้เดินทางมาจากเปอร์เซีย', style: 'history' },
  ep37: { loc: 'sk_yard_night', big: 'ห้ามสาดน้ำ!', sub: 'กฎ 7 ข้อ บ้านยายช่วงสงกรานต์', tag: 'หลังพระอาทิตย์ตก' },
  ep36: { loc: 'atlantis_sink', big: 'แอตแลนติสมีจริง?', sub: 'เมืองที่จมในคืนเดียว', tag: '3 ทฤษฎี ที่คนเชื่อ', style: 'history' },
  ep35: { loc: 'nonghan_flood', big: 'เมืองล่มทั้งเมือง!', sub: 'ผาแดงนางไอ่ ตำนานหนองหาน', tag: 'ตำนานอีสาน บั้งไฟ กระรอกเผือก', style: 'history' },
  ep34: { loc: 'troy_horse', big: 'ม้าไม้มีจริง?!', sub: 'ตำนาน หรือประวัติศาสตร์?', tag: 'สงครามทรอย ~1200 ปีก่อน ค.ศ.', style: 'history' },
  ep33: { loc: 'tt_spoonfork', big: 'มีดหายไปไหน?!', sub: 'ทำไมคนไทยกินข้าวด้วยช้อนส้อม', tag: 'เรื่องแปลกที่ฝรั่งงง', style: 'history' },
  ep32: { loc: 'tu_room_who', big: 'คนที่ 21!', sub: 'กฎ 7 ข้อ ของตึกกวดวิชาเก่า', tag: 'ห้ามหันไปดูแถวหลังสุด' },
  ep31: { loc: 'zh_fleet', big: 'เรือยาว 120 ม.?!', sub: 'ปริศนากองเรือเจิ้งเหอ', tag: 'ค.ศ. 1405 ก่อนโคลัมบัส 87 ปี', style: 'history' },
  ep30: { loc: 'river_dusk', big: 'ปราบชาละวัน!', sub: 'ตำนานพญาจระเข้เมืองพิจิตร', tag: 'ตำนานไทย ไกรทอง', style: 'history' },
  ep29: { loc: 'thermo_dusk', big: '300 vs แสน!', sub: 'เรื่องจริง ไม่ได้มีแค่ 300 คน', tag: 'ปี 480 ก่อน ค.ศ. กรีก vs เปอร์เซีย', style: 'history' },
  ep24: { loc: 'alps', big: 'ช้างข้ามแอลป์!', sub: 'ฮันนิบาล แม่ทัพที่เลือกทางที่ไม่มีใครกล้า', tag: 'ปี 218 ก่อน ค.ศ. คาร์เธจ vs โรม', style: 'history' },
  ep21: { loc: 'sithep_dusk', big: 'เมืองที่ถูกลืม!', sub: 'ศรีเทพ มรดกโลกที่ไม่มีใครรู้ชื่อจริง', tag: 'ทิ้งร้างมาหลายร้อยปี เพราะอะไร?', style: 'history' },
  ep20: { loc: 'mekong_balls', big: 'ลูกไฟพญานาค!', sub: 'ความเชื่อ vs วิทยาศาสตร์', tag: 'ปริศนาคืนออกพรรษา ริมแม่น้ำโขง', style: 'history' },
  ep19: { loc: 'bangrachan', big: 'บางระจัน!', sub: 'ตำนาน หรือ ประวัติศาสตร์?', tag: 'ชาวบ้านธรรมดา vs ทัพพม่า ปี 2308', style: 'history' },
  ep18: { loc: 'lift_4', big: 'ห้ามกดชั้น 4!', sub: 'กฎ 7 ข้อ ของพยาบาลกะดึก', tag: 'ตึกเก่าที่ชั้น 4 ปิดมา 20 ปี' },
  ep17: { loc: 'padthai', big: 'ใครคิดผัดไทย?', sub: 'ประวัติผัดไทย ที่หลายคนไม่เคยรู้', tag: 'จากรถเข็นริมทาง สู่อาหารดังทั่วโลก', style: 'history' },
  ep14: { loc: 'cottage_dusk', big: 'หายไปเฉยๆ!', sub: 'ราชาผ้าไหมไทย จิม ทอมป์สัน', tag: 'ปี 1967 · ไม่เคยพบร่องรอยจนถึงวันนี้', style: 'history' },
  ep13: { loc: 'beach_dawn', big: 'ญี่ปุ่นบุกไทย!', sub: '8 ธันวาคม 2484', tag: 'สู้ได้ไม่กี่ชั่วโมง แล้วทำไมต้องหยุดยิง?', style: 'history' },
  ep12: { loc: 'hall_red', big: 'ห้ามอัดวิดีโอ!', sub: 'รอบเที่ยงคืน ของโรงหนังที่ถูกรื้อไปแล้ว', tag: 'กฎข้อที่ ๗ ของโรงหนังรอบเที่ยงคืน' },
  ep11: { loc: 'ayutthaya_fire', big: 'ซามูไรอยุธยา!', sub: 'ยามาดะ นางามาซะ', tag: 'ออกญาเสนาภิมุข · จุดจบที่ยังเป็นปริศนา', style: 'history' },
  ep10: { loc: 'battle_smoke', big: 'ขวางช้างศึก!', sub: 'สมเด็จพระสุริโยทัย', tag: 'ศึกปี 2091 · หลักฐานเล่าไม่ตรงกัน', style: 'history' },
  ep09: { loc: 'train_window_who', big: 'ห้ามหันไปมอง!', sub: 'ถ้ามีคนเรียกชื่อจากชานชาลา', tag: 'กฎข้อที่ ๖ ของรถไฟเที่ยวสุดท้าย' },
  ep02: { loc: 'counter_317', big: 'ห้ามทัก!', sub: 'ลูกค้าตอนตีสามสิบเจ็ด', tag: 'กฎข้อที่ ๑ ของกะดึก' },
}[ep];
const L = Object.fromEntries(man.layers[THUMB.loc].layers.filter((l) => l !== 'ACTORS').map((l) => [l.id, l.src]));
const b64 = (f) => 'data:image/png;base64,' + fs.readFileSync(path.join('out/assets', f)).toString('base64');
const font = (w) => `@font-face{font-family:Kanit;font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(`node_modules/@fontsource/kanit/files/kanit-thai-${w}-normal.woff2`).toString('base64')}) format('woff2');unicode-range:U+0E01-0E5B;}
@font-face{font-family:Kanit;font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(`node_modules/@fontsource/kanit/files/kanit-latin-${w}-normal.woff2`).toString('base64')}) format('woff2');}`;

const horror = `@font-face{font-family:Chonburi;src:url(data:font/woff2;base64,${fs.readFileSync('node_modules/@fontsource/chonburi/files/chonburi-thai-400-normal.woff2').toString('base64')}) format('woff2');unicode-range:U+0E01-0E5B;}
@font-face{font-family:Chonburi;src:url(data:font/woff2;base64,${fs.readFileSync('node_modules/@fontsource/chonburi/files/chonburi-latin-400-normal.woff2').toString('base64')}) format('woff2');}`;

const strip = (c) => { const { name, ...r } = c; return r; };
const boss = ep !== 'ep01' ? '' : chibi({ ...strip(CAST.boss), eyes: 'wide', mouth: 'o', candle: 'R', armR: 'hold', x: 1180, y: 1110, scale: 2.9 }, 'sticker');
const shadow = ep !== 'ep01' ? '' : shadowFigure({ x: 1740, y: 1010, scale: 1.3, opacity: 0.97 });

const ep02scene = () => {
  const oat = chibi({ ...strip(CAST.oat), eyes: 'closed', mouth: 'wavy', x: 1050, y: 1150, scale: 2.5 }, 'sticker');
  const sh = shadowFigure({ x: 1700, y: 1150, scale: 1.45, opacity: 0.97 });
  return `<img class="l" src="${b64(L.back)}" style="filter:brightness(.55) saturate(.8)">
<svg class="l" viewBox="-96 -54 2112 1188" style="left:-96px;top:-54px">
  <defs><radialGradient id="v" cx=".5" cy=".5" r=".75"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></radialGradient>
  <radialGradient id="e"><stop offset="0" stop-color="#ff4a3a"/><stop offset="1" stop-color="#ff4a3a" stop-opacity="0"/></radialGradient>
  <radialGradient id="g"><stop offset="0" stop-color="#bfffe0" stop-opacity=".6"/><stop offset="1" stop-color="#bfffe0" stop-opacity="0"/></radialGradient></defs>
  ${oat}
  <rect x="-96" y="-54" width="2112" height="1188" fill="#24384a" opacity=".35" style="mix-blend-mode:multiply"/>
  <circle cx="1050" cy="300" r="600" fill="url(#g)" style="mix-blend-mode:screen"/>
</svg>
<img class="l" src="${b64(L.counter)}" style="filter:brightness(.6);transform:translateY(160px)">
<svg class="l" viewBox="-96 -54 2112 1188" style="left:-96px;top:-54px"><defs><radialGradient id="e2"><stop offset="0" stop-color="#ff4a3a"/><stop offset="1" stop-color="#ff4a3a" stop-opacity="0"/></radialGradient></defs>${sh}<circle cx="${1700 - 16 * 1.45}" cy="${1150 - 505 * 1.45}" r="42" fill="url(#e2)"/><circle cx="${1700 + 16 * 1.45}" cy="${1150 - 505 * 1.45}" r="42" fill="url(#e2)"/></svg>
<svg class="l" viewBox="-96 -54 2112 1188" style="left:-96px;top:-54px"><rect x="-96" y="-54" width="2112" height="1188" fill="url(#v)"/></svg>`;
};
const ep03scene = () => {
  const ton = chibi({ ...strip(CAST.ton), eyes: 'wide', mouth: 'flat', candle: 'R', armR: 'hold', x: 1000, y: 1180, scale: 2.7 }, 'sticker');
  const sh = shadowFigure({ x: 1660, y: 1120, scale: 1.4, opacity: 0.97 });
  return `<img class="l" src="${b64(L.far)}" style="filter:brightness(.6)"><img class="l" src="${b64(L.hall)}" style="filter:brightness(.42) saturate(.7)">
<svg class="l" viewBox="-96 -54 2112 1188" style="left:-96px;top:-54px">
  <defs><radialGradient id="g"><stop offset="0" stop-color="#ffb25e" stop-opacity=".95"/><stop offset=".35" stop-color="#ffb25e" stop-opacity=".35"/><stop offset="1" stop-color="#ffb25e" stop-opacity="0"/></radialGradient>
  <radialGradient id="v" cx=".5" cy=".5" r=".75"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></radialGradient>
  <radialGradient id="e"><stop offset="0" stop-color="#ff4a3a"/><stop offset="1" stop-color="#ff4a3a" stop-opacity="0"/></radialGradient></defs>
  ${sh}<circle cx="${1660 - 16 * 1.4}" cy="${1120 - 505 * 1.4}" r="40" fill="url(#e)"/><circle cx="${1660 + 16 * 1.4}" cy="${1120 - 505 * 1.4}" r="40" fill="url(#e)"/>
  ${ton}
  <rect x="-96" y="-54" width="2112" height="1188" fill="#1a1830" opacity=".3" style="mix-blend-mode:multiply"/>
  <circle cx="1022" cy="915" r="650" fill="url(#g)" style="mix-blend-mode:screen" opacity=".6"/>
  <circle cx="1022" cy="915" r="150" fill="url(#g)" style="mix-blend-mode:screen"/>
  <rect x="-96" y="-54" width="2112" height="1188" fill="url(#v)"/>
</svg>
<img class="l" src="${b64(L.fore)}" style="opacity:.8">`;
};
const ep04scene = () => {
  const boss = chibi({ ...strip(CAST.boss), eyes: 'wide', mouth: 'o', x: 1000, y: 1180, scale: 2.7 }, 'sticker');
  const girl = chibi({ ...strip(CAST.girl), eyes: 'happy', mouth: 'smile', x: 1650, y: 1100, scale: 2.0 }, 'sticker');
  return `<img class="l" src="${b64(L.far)}" style="filter:brightness(.7)"><img class="l" src="${b64(L.stalls)}" style="filter:brightness(.6) saturate(.9)">
<svg class="l" viewBox="-96 -54 2112 1188" style="left:-96px;top:-54px">
  <defs><radialGradient id="g"><stop offset="0" stop-color="#ff9a4a" stop-opacity=".9"/><stop offset=".35" stop-color="#ff9a4a" stop-opacity=".3"/><stop offset="1" stop-color="#ff9a4a" stop-opacity="0"/></radialGradient>
  <radialGradient id="v" cx=".5" cy=".5" r=".75"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></radialGradient></defs>
  <g opacity=".75" style="filter:saturate(.4) brightness(.8)">${girl}</g>
  <rect x="1500" y="300" width="300" height="300" fill="#000" opacity="0"/>
  ${boss}
  <rect x="-96" y="-54" width="2112" height="1188" fill="#1a1830" opacity=".3" style="mix-blend-mode:multiply"/>
  <circle cx="960" cy="240" r="700" fill="url(#g)" style="mix-blend-mode:screen" opacity=".5"/>
  <rect x="-96" y="-54" width="2112" height="1188" fill="url(#v)"/>
</svg>
<img class="l" src="${b64(L.fore)}" style="opacity:.8">`;
};
const ep05scene = () => {
  const prae = chibi({ ...strip(CAST.prae), eyes: 'wide', mouth: 'flat', x: 900, y: 1190, scale: 2.6 }, 'sticker');
  const nam = chibi({ ...strip(CAST.nam), eyes: 'happy', mouth: 'smile', x: 1560, y: 900, scale: 1.7 }, 'sticker');
  return `<img class="l" src="${b64(L.back)}" style="filter:brightness(.55) saturate(.8);transform:scale(1.25);transform-origin:80% 70%">
<svg class="l" viewBox="-96 -54 2112 1188" style="left:-96px;top:-54px">
  <defs><radialGradient id="v" cx=".5" cy=".5" r=".75"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></radialGradient>
  <radialGradient id="g"><stop offset="0" stop-color="#9ab0ff" stop-opacity=".6"/><stop offset="1" stop-color="#9ab0ff" stop-opacity="0"/></radialGradient></defs>
  <g opacity=".6">${nam}</g>
  ${prae}
  <rect x="-96" y="-54" width="2112" height="1188" fill="#101830" opacity=".35" style="mix-blend-mode:multiply"/>
  <circle cx="1100" cy="500" r="700" fill="url(#g)" style="mix-blend-mode:screen" opacity=".5"/>
  <rect x="-96" y="-54" width="2112" height="1188" fill="url(#v)"/>
</svg>`;
};
const ep06scene = () => {
  const C = (id, o) => chibi({ ...strip(CAST[id]), ...o }, 'sticker');
  const army = (id, x0, n, step, y, sc, o = {}) => Array.from({ length: n }, (_, i) => C(id, { x: x0 + i * step, y: y + (i % 2) * 12, scale: sc, ...o })).join('');
  const flame = (x, y, k) => `<g transform="translate(${x},${y}) scale(${k})"><path d="M0,0 C-60,-20 -70,-120 -20,-200 C-10,-140 20,-150 10,-230 C70,-170 90,-60 50,0 Z" fill="#ff7a1a"/><path d="M0,0 C-30,-20 -30,-80 0,-130 C10,-90 40,-80 26,0 Z" fill="#ffd84a"/></g>`;
  return `<img class="l" src="${b64(L.far)}" style="filter:brightness(1.3)"><img class="l" src="${b64(L.city)}" style="filter:brightness(1.35);transform:scale(1.15);transform-origin:50% 60%"><img class="l" src="${b64(L.water)}" style="transform:translateY(80px)">
<svg class="l" viewBox="-96 -54 2112 1188" style="left:-96px;top:-54px">
  <defs><radialGradient id="v" cx=".5" cy=".5" r=".75"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".8"/></radialGradient>
  <radialGradient id="g"><stop offset="0" stop-color="#ff8a2a" stop-opacity=".8"/><stop offset="1" stop-color="#ff8a2a" stop-opacity="0"/></radialGradient></defs>
  <circle cx="1100" cy="560" r="800" fill="url(#g)" style="mix-blend-mode:screen" opacity=".55"/>
  ${flame(700, 640, 1.3)}${flame(1150, 600, 1.7)}${flame(1900, 640, 1.2)}
  ${army('bsol', 1020, 4, 120, 1000, 0.75, { flip: true })}${C('bflag', { x: 1500, y: 980, scale: 0.8, flip: true })}
  ${army('tsol', 560, 3, 120, 1010, 0.75)}${C('tflag', { x: 470, y: 990, scale: 0.8 })}
  ${C('tak', { x: 300, y: 1300, scale: 1.95, eyes: 'angry', mouth: 'shout' })}
  ${C('mangra', { x: 1560, y: 1210, scale: 2.4, flip: true, vein: true, eyes: 'angry', mouth: 'shout', armR: 'point' })}
  <rect x="-96" y="-54" width="2112" height="1188" fill="url(#v)"/>
</svg>`;
};
const ep07scene = () => {
  const C = (id, o) => chibi({ ...strip(CAST[id]), ...o }, 'sticker');
  const ele = (x, y, k, color, flip) => `<g transform="translate(${x},${y}) scale(${flip ? -k : k},${k})">${propSvg({ type: 'elephant', color }).replace('width="1280" height="860"', 'x="-320" y="-420" width="640" height="430"')}</g>`;
  const k = 1.35, y = 1160, xl = 860, xr = 1660;
  return `<img class="l" src="${b64(L.far)}" style="filter:brightness(1.05) saturate(1.2)"><img class="l" src="${b64(L.ground)}" style="filter:saturate(1.2)">
<svg class="l" viewBox="-96 -54 2112 1188" style="left:-96px;top:-54px">
  <defs><radialGradient id="v" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient>
  <radialGradient id="g"><stop offset="0" stop-color="#fff2c0" stop-opacity=".9"/><stop offset="1" stop-color="#fff2c0" stop-opacity="0"/></radialGradient></defs>
  ${Array.from({ length: 5 }, (_, i) => C('bsol', { x: 1900 - i * 90, y: 900 + (i % 2) * 10, scale: 0.55, flip: true })).join('')}
  ${Array.from({ length: 4 }, (_, i) => C('tsol', { x: 560 + i * 90, y: 900 + (i % 2) * 10, scale: 0.55 })).join('')}
  <circle cx="1270" cy="760" r="300" fill="url(#g)" style="mix-blend-mode:screen"/>
  ${C('naresuan', { x: xl + 75 * k, y: y - 215 * k, scale: 0.85 * k, eyes: 'fierce', mouth: 'shout', armR: 'wave' })}
  ${C('swa', { x: xr - 75 * k, y: y - 215 * k, scale: 0.85 * k, flip: true, vein: true, eyes: 'angry', mouth: 'shout', armR: 'wave' })}
  ${ele(xl, y, k, '#b8282a', false)}${ele(xr, y, k, '#2e6a4a', true)}
  <g fill="#fff6d0" opacity=".9">${[[-60, 0], [-40, -50], [40, -40], [60, 10], [0, -70]].map(([dx, dy]) => `<path d="M${1265 + dx * 0.4},${760 + dy * 0.4} L${1265 + dx * 2.4},${760 + dy * 2.4} L${1265 + dx * 0.5 + 8},${760 + dy * 0.5} Z"/>`).join('')}</g>
  <rect x="-96" y="-54" width="2112" height="1188" fill="url(#v)"/>
</svg>`;
};
const ep08scene = () => {
  const C = (id, o) => chibi({ ...strip(CAST[id]), ...o }, 'sticker');
  return `<img class="l" src="${b64(L.far)}"><img class="l" src="${b64(L.mid)}" style="transform:scale(1.1);transform-origin:60% 70%"><img class="l" src="${b64(L.ground)}">
<svg class="l" viewBox="-96 -54 2112 1188" style="left:-96px;top:-54px">
  <defs><radialGradient id="v" cx=".5" cy=".5" r=".75"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".75"/></radialGradient>
  <radialGradient id="g"><stop offset="0" stop-color="#ffd84a" stop-opacity=".9"/><stop offset="1" stop-color="#ffd84a" stop-opacity="0"/></radialGradient>
  <filter id="mist"><feGaussianBlur stdDeviation="30"/></filter></defs>
  <g filter="url(#mist)" opacity=".7"><ellipse cx="1500" cy="700" rx="500" ry="220" fill="#fff"/></g>
  <g opacity=".75">${C('wife', { x: 1560, y: 1000, scale: 1.7, flip: true, eyes: 'sad', mouth: 'flat' })}</g>
  <circle cx="1080" cy="1060" r="260" fill="url(#g)" style="mix-blend-mode:screen"/>
  ${C('man', { x: 700, y: 1260, scale: 2.5, eyes: 'wide', mouth: 'o', sweat: true, armL: 'point' })}
  ${C('kid', { x: 1060, y: 1200, scale: 1.3, eyes: 'closed', mouth: 'open' })}
  <rect x="-96" y="-54" width="2112" height="1188" fill="url(#v)"/>
</svg>`;
};
const ep09scene = () => {
  const ton = chibi({ ...strip(CAST.ton), eyes: 'closed', mouth: 'frown', sweat: true, x: 760, y: 1240, scale: 2.7 }, 'sticker');
  return `<img class="l" src="${b64(L.out)}" style="filter:brightness(.8)"><img class="l" src="${b64(L.frame)}" style="filter:brightness(.45)">
<svg class="l" viewBox="-96 -54 2112 1188" style="left:-96px;top:-54px">
  <defs><radialGradient id="v" cx=".5" cy=".5" r=".75"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></radialGradient>
  <radialGradient id="e"><stop offset="0" stop-color="#ff4a3a"/><stop offset="1" stop-color="#ff4a3a" stop-opacity="0"/></radialGradient></defs>
  <circle cx="1166" cy="516" r="16" fill="url(#e)"/><circle cx="1194" cy="516" r="16" fill="url(#e)"/>
  ${ton}
  <rect x="-96" y="-54" width="2112" height="1188" fill="#101830" opacity=".3" style="mix-blend-mode:multiply"/>
  <rect x="-96" y="-54" width="2112" height="1188" fill="url(#v)"/>
</svg>`;
};
const ep10scene = () => {
  const C = (id, o) => chibi({ ...strip(CAST[id]), ...o }, 'sticker');
  const ele = (x, y, k, color, flip) => `<g transform="translate(${x},${y}) scale(${flip ? -k : k},${k})">${propSvg({ type: 'elephant', color }).replace('width="1280" height="860"', 'x="-320" y="-420" width="640" height="430"')}</g>`;
  const k = 1.35, y = 1160, xl = 860, xr = 1660;
  return `<img class="l" src="${b64(L.far)}" style="filter:brightness(.95) saturate(1.2)"><img class="l" src="${b64(L.ground)}" style="filter:saturate(1.2)">
<svg class="l" viewBox="-96 -54 2112 1188" style="left:-96px;top:-54px">
  <defs><radialGradient id="v" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient>
  <radialGradient id="g"><stop offset="0" stop-color="#fff2c0" stop-opacity=".9"/><stop offset="1" stop-color="#fff2c0" stop-opacity="0"/></radialGradient></defs>
  <circle cx="1270" cy="760" r="300" fill="url(#g)" style="mix-blend-mode:screen"/>
  ${C('suri', { x: xl + 75 * k, y: y - 215 * k, scale: 0.85 * k, eyes: 'fierce', mouth: 'shout', armR: 'wave' })}
  ${C('prome', { x: xr - 75 * k, y: y - 215 * k, scale: 0.85 * k, flip: true, eyes: 'angry', mouth: 'shout', armR: 'wave' })}
  ${ele(xl, y, k, '#7a2a4a', false)}${ele(xr, y, k, '#2e5a4a', true)}
  <rect x="-96" y="-54" width="2112" height="1188" fill="url(#v)"/>
</svg>`;
};
const ep11scene = () => {
  const C = (id, o) => chibi({ ...strip(CAST[id]), ...o }, 'sticker');
  return `<img class="l" src="${b64(L.far)}" style="filter:brightness(1.5) saturate(1.3)"><img class="l" src="${b64(L.city)}" style="filter:brightness(1.5) saturate(1.3)"><img class="l" src="${b64(L.water)}" style="filter:brightness(1.4)">
<svg class="l" viewBox="-96 -54 2112 1188" style="left:-96px;top:-54px">
  <defs><radialGradient id="v" cx=".5" cy=".5" r=".75"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".75"/></radialGradient></defs>
  ${C('jsol', { x: 1120, y: 1060, scale: 1.2 })}${C('jsol', { x: 1820, y: 1060, scale: 1.2, flip: true })}
  ${C('yamada', { x: 1460, y: 1300, scale: 2.6, eyes: 'fierce', mouth: 'grit', armR: 'wave' })}
  <rect x="-96" y="-54" width="2112" height="1188" fill="url(#v)"/>
</svg>`;
};
const ep12scene = () => {
  const C = (id, o) => chibi({ ...strip(CAST[id]), ...o }, 'sticker');
  return `<img class="l" src="${b64(L.back)}" style="filter:brightness(.9)">
<svg class="l" viewBox="-96 -54 2112 1188" style="left:-96px;top:-54px">
  <defs><radialGradient id="v" cx=".5" cy=".5" r=".75"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></radialGradient></defs>
  <g opacity=".75">${C('g1', { x: 1180, y: 900, scale: 1.2, eyes: 'wide' })}${C('neigh', { x: 1840, y: 900, scale: 1.2, flip: true, eyes: 'wide', mouth: 'smile' })}</g>
  ${C('nat', { x: 1500, y: 1280, scale: 2.6, eyes: 'wide', mouth: 'o', sweat: true })}
  <rect x="-96" y="-54" width="2112" height="1188" fill="#5a0808" opacity=".3" style="mix-blend-mode:multiply"/>
  <rect x="-96" y="-54" width="2112" height="1188" fill="url(#v)"/>
</svg>`;
};
const ep13scene = () => {
  const C = (id, o) => chibi({ ...strip(CAST[id]), ...o }, 'sticker');
  return `<img class="l" src="${b64(L.far)}" style="filter:brightness(1.2)"><img class="l" src="${b64(L.sea)}" style="filter:brightness(1.2)">
<svg class="l" viewBox="-96 -54 2112 1188" style="left:-96px;top:-54px">
  <defs><radialGradient id="v" cx=".5" cy=".5" r=".75"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".75"/></radialGradient></defs>
  ${C('jsol', { x: 1060, y: 1000, scale: 1.0, flip: true })}${C('jsol', { x: 1240, y: 1010, scale: 1.0, flip: true })}
  ${C('cadet', { x: 1420, y: 1300, scale: 2.2, eyes: 'determined', mouth: 'grit' })}${C('airman', { x: 1800, y: 1300, scale: 2.0, flip: true, mouth: 'shout' })}
  <rect x="-96" y="-54" width="2112" height="1188" fill="url(#v)"/>
</svg>`;
};
const ep14scene = () => {
  const C = (id, o) => chibi({ ...strip(CAST[id]), ...o }, 'sticker');
  return `<img class="l" src="${b64(L.far)}"><img class="l" src="${b64(L.house)}">
<svg class="l" viewBox="-96 -54 2112 1188" style="left:-96px;top:-54px">
  <defs><radialGradient id="v" cx=".5" cy=".5" r=".75"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".8"/></radialGradient></defs>
  <g opacity=".55">${C('jim', { x: 1180, y: 1000, scale: 1.4, eyes: 'closed' })}</g>
  ${C('host', { x: 1620, y: 1300, scale: 2.4, flip: true, eyes: 'wide', mouth: 'o', sweat: true })}
  <text x="1300" y="560" font-family="Kanit" font-weight="700" font-size="260" fill="#ffd060" stroke="#2a1a10" stroke-width="12" paint-order="stroke">?</text>
  <rect x="-96" y="-54" width="2112" height="1188" fill="url(#v)"/>
</svg>`;
};
const ep15scene = () => {
  const C = (id, o) => chibi({ ...strip(CAST[id]), ...o }, 'sticker');
  return `<img class="l" src="${b64(L.far)}"><img class="l" src="${b64(L.boat)}" style="filter:brightness(.8)">
<svg class="l" viewBox="-96 -54 2112 1188" style="left:-96px;top:-54px">
  <defs><radialGradient id="v" cx=".5" cy=".5" r=".75"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></radialGradient></defs>
  <g opacity=".7">${C('p1', { x: 1000, y: 880, scale: 1.1, eyes: 'wide' })}${C('p4', { x: 1220, y: 880, scale: 1.1, eyes: 'wide' })}${C('p3', { x: 1880, y: 880, scale: 1.1, flip: true, eyes: 'wide' })}</g>
  ${C('fon', { x: 1520, y: 1280, scale: 2.5, eyes: 'wide', mouth: 'o', sweat: true })}
  <rect x="-96" y="-54" width="2112" height="1188" fill="#0a1028" opacity=".3" style="mix-blend-mode:multiply"/>
  <rect x="-96" y="-54" width="2112" height="1188" fill="url(#v)"/>
</svg>`;
};
const ep16scene = () => {
  const C = (id, o) => chibi({ ...strip(CAST[id]), ...o }, 'sticker');
  return `<img class="l" src="${b64(L.far)}"><img class="l" src="${b64(L.mid)}"><img class="l" src="${b64(L.ground)}">
<svg class="l" viewBox="-96 -54 2112 1188" style="left:-96px;top:-54px">
  <defs><radialGradient id="v" cx=".5" cy=".5" r=".75"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></radialGradient>
  <filter id="gl"><feGaussianBlur stdDeviation="14"/></filter></defs>
  <g opacity=".85"><g filter="url(#gl)" opacity=".6">${C('nak', { x: 1500, y: 1250, scale: 2.6, eyes: 'closed', mouth: 'smile' })}</g>${C('nak', { x: 1500, y: 1250, scale: 2.6, eyes: 'closed', mouth: 'smile' })}</g>
  ${C('mak', { x: 900, y: 1220, scale: 1.7, eyes: 'wide', mouth: 'o', sweat: true })}
  <rect x="-96" y="-54" width="2112" height="1188" fill="#0a1830" opacity=".3" style="mix-blend-mode:multiply"/>
  <rect x="-96" y="-54" width="2112" height="1188" fill="url(#v)"/>
</svg>`;
};
const ep17scene = () => {
  const C = (id, o) => chibi({ ...strip(CAST[id]), ...o }, 'sticker');
  return `<img class="l" src="${b64(L.far)}"><img class="l" src="${b64(L.plate)}" style="transform:translate(380px,60px) scale(1.25);transform-origin:960px 780px">
<svg class="l" viewBox="-96 -54 2112 1188" style="left:-96px;top:-54px">
  <defs><radialGradient id="v" cx=".5" cy=".5" r=".75"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".75"/></radialGradient></defs>
  ${C('pm', { x: 1760, y: 1300, scale: 2.3, flip: true, eyes: 'happy', mouth: 'smile' })}
  <text x="1420" y="640" font-family="Kanit" font-weight="700" font-size="200" fill="#ffd060" stroke="#2a1a10" stroke-width="12" paint-order="stroke">?</text>
  <rect x="-96" y="-54" width="2112" height="1188" fill="url(#v)"/>
</svg>`;
};
const ep18scene = () => {
  const C = (id, o) => chibi({ ...strip(CAST[id]), ...o }, 'sticker');
  return `<img class="l" src="${b64(L.back)}" style="filter:brightness(.75)">
<svg class="l" viewBox="-96 -54 2112 1188" style="left:-96px;top:-54px">
  <defs><radialGradient id="v" cx=".5" cy=".5" r=".75"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></radialGradient>
  <filter id="gl"><feGaussianBlur stdDeviation="14"/></filter></defs>
  <g opacity=".75"><g filter="url(#gl)" opacity=".6">${C('old', { x: 1100, y: 880, scale: 1.3, eyes: 'closed', mouth: 'smile' })}</g>${C('old', { x: 1100, y: 880, scale: 1.3, eyes: 'closed', mouth: 'smile' })}</g>
  ${C('mint', { x: 1640, y: 1300, scale: 2.4, flip: true, eyes: 'wide', mouth: 'o', sweat: true })}
  <rect x="-96" y="-54" width="2112" height="1188" fill="#0a1830" opacity=".3" style="mix-blend-mode:multiply"/>
  <rect x="-96" y="-54" width="2112" height="1188" fill="url(#v)"/>
</svg>`;
};
const ep19scene = () => {
  const C = (id, o) => chibi({ ...strip(CAST[id]), ...o }, 'sticker');
  return `<img class="l" src="${b64(L.far)}"><img class="l" src="${b64(L.wall)}">
<svg class="l" viewBox="-96 -54 2112 1188" style="left:-96px;top:-54px">
  <defs><radialGradient id="v" cx=".5" cy=".5" r=".75"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".8"/></radialGradient>
  <radialGradient id="g"><stop offset="0" stop-color="#ff8a2a" stop-opacity=".8"/><stop offset="1" stop-color="#ff8a2a" stop-opacity="0"/></radialGradient></defs>
  <circle cx="1400" cy="700" r="800" fill="url(#g)" style="mix-blend-mode:screen" opacity=".5"/>
  ${C('in', { x: 1180, y: 1180, scale: 1.6 })}${C('thongmen', { x: 1880, y: 1180, scale: 1.6, flip: true })}
  ${C('thaen', { x: 1530, y: 1300, scale: 2.3, eyes: 'fierce', mouth: 'shout' })}
  <rect x="-96" y="-54" width="2112" height="1188" fill="url(#v)"/>
</svg>`;
};
const ep20scene = () => {
  const C = (id, o) => chibi({ ...strip(CAST[id]), ...o }, 'sticker');
  return `<img class="l" src="${b64(L.far)}" style="filter:brightness(1.2)"><img class="l" src="${b64(L.water)}" style="filter:brightness(1.2)"><img class="l" src="${b64(L.bank)}">
<svg class="l" viewBox="-96 -54 2112 1188" style="left:-96px;top:-54px">
  <defs><radialGradient id="v" cx=".5" cy=".5" r=".75"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".75"/></radialGradient>
  <radialGradient id="g"><stop offset="0" stop-color="#ff8a4a" stop-opacity=".9"/><stop offset="1" stop-color="#ff8a4a" stop-opacity="0"/></radialGradient></defs>
  ${[[1300, 620, 1.4], [1560, 480, 1.0], [1760, 700, 1.2], [1150, 420, 0.8]].map(([x, y, k]) => `<circle cx="${x}" cy="${y}" r="${150 * k}" fill="url(#g)"/><circle cx="${x}" cy="${y}" r="${34 * k}" fill="#fff0d8"/>`).join('')}
  ${C('boy', { x: 1420, y: 1300, scale: 2.0, eyes: 'wide', mouth: 'o' })}${C('yai', { x: 1820, y: 1300, scale: 2.0, flip: true, eyes: 'happy', mouth: 'smile' })}
  <rect x="-96" y="-54" width="2112" height="1188" fill="url(#v)"/>
</svg>`;
};
const ep21scene = () => {
  const C = (id, o) => chibi({ ...strip(CAST[id]), ...o }, 'sticker');
  return `<img class="l" src="${b64(L.far)}"><img class="l" src="${b64(L.mid)}" style="transform:translate(260px,40px) scale(1.15);transform-origin:960px 780px">
<svg class="l" viewBox="-96 -54 2112 1188" style="left:-96px;top:-54px">
  <defs><radialGradient id="v" cx=".5" cy=".5" r=".75"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".8"/></radialGradient></defs>
  ${C('arch', { x: 1720, y: 1300, scale: 2.2, flip: true, eyes: 'wide', mouth: 'o' })}
  <text x="1380" y="560" font-family="Kanit" font-weight="700" font-size="220" fill="#ffd060" stroke="#2a1a10" stroke-width="12" paint-order="stroke">?</text>
  <rect x="-96" y="-54" width="2112" height="1188" fill="url(#v)"/>
</svg>`;
};
const ep22scene = () => {
  const C = (id, o) => chibi({ ...strip(CAST[id]), ...o }, 'sticker');
  return `<img class="l" src="${b64(L.far)}" style="filter:brightness(1.4)"><img class="l" src="${b64(L.ground)}" style="filter:brightness(1.3);transform:translate(-200px,60px) scale(1.5);transform-origin:960px 760px">
<svg class="l" viewBox="-96 -54 2112 1188" style="left:-96px;top:-54px">
  <defs><radialGradient id="v" cx=".5" cy=".5" r=".75"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></radialGradient>
  <filter id="gl"><feGaussianBlur stdDeviation="14"/></filter></defs>
  <g opacity=".8"><g filter="url(#gl)" opacity=".6">${C('extra', { x: 1180, y: 900, scale: 1.2, eyes: 'closed', mouth: 'smile' })}</g>${C('extra', { x: 1180, y: 900, scale: 1.2, eyes: 'closed', mouth: 'smile' })}</g>
  ${C('khao', { x: 1680, y: 1300, scale: 2.4, flip: true, eyes: 'wide', mouth: 'o', sweat: true })}
  <rect x="-96" y="-54" width="2112" height="1188" fill="#0a1830" opacity=".25" style="mix-blend-mode:multiply"/>
  <rect x="-96" y="-54" width="2112" height="1188" fill="url(#v)"/>
</svg>`;
};
const ep23scene = () => {
  const C = (id, o) => chibi({ ...strip(CAST[id]), ...o }, 'sticker');
  return `<img class="l" src="${b64(L.far)}"><img class="l" src="${b64(L.table)}" style="transform:translate(80px,40px)">
<svg class="l" viewBox="-96 -54 2112 1188" style="left:-96px;top:-54px">
  <defs><radialGradient id="v" cx=".5" cy=".5" r=".75"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient></defs>
  ${C('isan', { x: 220, y: 1320, scale: 2.0, eyes: 'happy', mouth: 'open' })}${C('bkk', { x: 1800, y: 1320, scale: 2.0, flip: true, eyes: 'happy', mouth: 'open' })}
  <text x="900" y="760" font-family="Kanit" font-weight="700" font-size="200" fill="#ffd060" stroke="#2a1a10" stroke-width="12" paint-order="stroke">VS</text>
  <rect x="-96" y="-54" width="2112" height="1188" fill="url(#v)"/>
</svg>`;
};
const ep24scene = () => {
  const C = (id, o) => chibi({ ...strip(CAST[id]), ...o }, 'sticker');
  const ele = (x, y, k, color, flip) => `<g transform="translate(${x},${y}) scale(${flip ? -k : k},${k})">${propSvg({ type: 'elephant', color }).replace('width="1280" height="860"', 'x="-320" y="-420" width="640" height="430"')}</g>`;
  const k = 1.5, x = 1450, y = 1120;
  return `<img class="l" src="${b64(L.far)}" style="filter:brightness(1.05) saturate(1.15)"><img class="l" src="${b64(L.mid)}">
<svg class="l" viewBox="-96 -54 2112 1188" style="left:-96px;top:-54px">
  <defs><radialGradient id="v" cx=".5" cy=".5" r=".75"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".75"/></radialGradient></defs>
  ${Array.from({ length: 4 }, (_, i) => C('csol', { x: 860 + i * 95, y: 960 + (i % 2) * 10, scale: 0.6 })).join('')}
  ${ele(x, y, k, '#8a4a2a', true)}
  ${C('hannibal', { x: x - 75 * k, y: y - 180 * k, scale: 0.82 * k, flip: true, eyes: 'fierce', mouth: 'shout', armR: 'point' })}
  ${Array.from({ length: 70 }, (_, i) => `<circle cx="${(i * 197) % 2100 - 90}" cy="${(i * 131) % 1180 - 50}" r="${3 + (i % 4) * 2}" fill="#fff" opacity=".75"/>`).join('')}
  <rect x="-96" y="-54" width="2112" height="1188" fill="url(#v)"/>
</svg>`;
};
const ep25scene = () => {
  const C = (id, o) => chibi({ ...strip(CAST[id]), ...o }, 'sticker');
  return `<img class="l" src="${b64(L.far)}" style="filter:brightness(1.3)"><img class="l" src="${b64(L.mid)}" style="filter:brightness(1.3)"><img class="l" src="${b64(L.ground)}" style="filter:brightness(1.2)">
<img class="l" src="${b64(L.ghost)}" style="transform:translate(330px,70px) scale(1.2);transform-origin:1300px 500px">
<svg class="l" viewBox="-96 -54 2112 1188" style="left:-96px;top:-54px">
  <defs><radialGradient id="v" cx=".5" cy=".5" r=".75"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></radialGradient></defs>
  ${C('girl', { x: 760, y: 1210, scale: 1.6, eyes: 'wide', mouth: 'o', sweat: true })}${C('boy', { x: 1150, y: 1230, scale: 1.6, flip: true, eyes: 'wide', mouth: 'o', sweat: true })}
  <rect x="-96" y="-54" width="2112" height="1188" fill="url(#v)"/>
</svg>`;
};
const ep26scene = () => {
  const C = (id, o) => chibi({ ...strip(CAST[id]), ...o }, 'sticker');
  const blk = (x, y, k) => `<g transform="translate(${x},${y}) scale(${k})">${propSvg({ type: 'block' }).replace('width="640" height="320"', 'x="-160" y="-140" width="320" height="160"')}</g>`;
  return `<img class="l" src="${b64(L.far)}" style="filter:saturate(1.2);transform:translate(260px,30px) scale(1.25);transform-origin:1180px 660px"><img class="l" src="${b64(L.ground)}">
<svg class="l" viewBox="-96 -54 2112 1188" style="left:-96px;top:-54px">
  <defs><radialGradient id="v" cx=".5" cy=".5" r=".75"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient></defs>
  ${blk(1180, 1010, 2.2)}${Array.from({ length: 3 }, (_, i) => C('worker', { x: 300 + i * 170, y: 1090, scale: 1.0, armR: 'hold' })).join('')}
  ${C('arch', { x: 1760, y: 1300, scale: 2.0, flip: true, eyes: 'wide', mouth: 'o' })}
  <text x="1500" y="640" font-family="Kanit" font-weight="700" font-size="220" fill="#ffd060" stroke="#2a1a10" stroke-width="12" paint-order="stroke">?</text>
  <rect x="-96" y="-54" width="2112" height="1188" fill="url(#v)"/>
</svg>`;
};
const ep27scene = () => {
  const C = (id, o) => chibi({ ...strip(CAST[id]), ...o }, 'sticker');
  return `<img class="l" src="${b64(L.back)}" style="filter:brightness(1.2)"><img class="l" src="${b64(L.desk)}" style="transform:translate(-80px,120px) scale(1.15);transform-origin:1500px 500px">
<svg class="l" viewBox="-96 -54 2112 1188" style="left:-96px;top:-54px">
  <defs><radialGradient id="v" cx=".5" cy=".5" r=".75"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></radialGradient>
  <radialGradient id="g"><stop offset="0" stop-color="#ff3a2a" stop-opacity=".7"/><stop offset="1" stop-color="#ff3a2a" stop-opacity="0"/></radialGradient></defs>
  <circle cx="1450" cy="620" r="600" fill="url(#g)" style="mix-blend-mode:screen"/>
  ${C('fon', { x: 420, y: 1320, scale: 2.3, eyes: 'wide', mouth: 'o', sweat: true })}
  <rect x="-96" y="-54" width="2112" height="1188" fill="url(#v)"/>
</svg>`;
};
const ep28scene = () => {
  const C = (id, o) => chibi({ ...strip(CAST[id]), ...o }, 'sticker');
  return `<svg class="l" viewBox="-96 -54 2112 1188" style="left:-96px;top:-54px"><rect x="-96" y="-54" width="2112" height="1188" fill="#1e1a2a"/></svg><img class="l" src="${b64(L.dial)}" style="transform:translate(560px,150px) scale(1.05);transform-origin:960px 560px">
<svg class="l" viewBox="-96 -54 2112 1188" style="left:-96px;top:-54px">
  <defs><radialGradient id="v" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient></defs>
  ${C('mike', { x: 360, y: 1320, scale: 2.2, eyes: 'wide', mouth: 'o', sweat: true })}
  <rect x="-96" y="-54" width="2112" height="1188" fill="url(#v)"/>
</svg>`;
};
const ep43scene = () => {
  const C = (id, o) => chibi({ ...strip(CAST[id]), ...o }, 'sticker');
  return `<img class="l" src="${b64(L.far)}"><img class="l" src="${b64(L.mid)}" style="transform:translate(560px,120px) scale(.95)">
<svg class="l" viewBox="-96 -54 2112 1188" style="left:-96px;top:-54px">
  <defs><radialGradient id="v" cx=".5" cy=".5" r=".75"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient></defs>
  ${C('mike', { x: 380, y: 1300, scale: 2.2, eyes: 'wide', mouth: 'o', sweat: true })}
  <rect x="-96" y="-54" width="2112" height="1188" fill="url(#v)"/>
</svg>`;
};
const ep42scene = () => {
  const C = (id, o) => chibi({ ...strip(CAST[id]), ...o }, 'sticker');
  return `<img class="l" src="${b64(L.far)}" style="filter:brightness(1.4)"><img class="l" src="${b64(L.mid)}" style="filter:brightness(1.4);transform:translate(220px,60px) scale(1.25);transform-origin:1400px 900px">
<svg class="l" viewBox="-96 -54 2112 1188" style="left:-96px;top:-54px">
  <defs><radialGradient id="v" cx=".5" cy=".5" r=".75"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></radialGradient>
  <radialGradient id="g"><stop offset="0" stop-color="#ffb040" stop-opacity=".5"/><stop offset="1" stop-color="#ffb040" stop-opacity="0"/></radialGradient></defs>
  <circle cx="1560" cy="860" r="340" fill="url(#g)" style="mix-blend-mode:screen"/>
  ${C('yam', { x: 1560, y: 1170, scale: 1.4, flip: true })}
  ${C('kong', { x: 420, y: 1320, scale: 2.3, eyes: 'wide', mouth: 'o', sweat: true })}
  <rect x="-96" y="-54" width="2112" height="1188" fill="url(#v)"/>
</svg>`;
};
const ep41scene = () => {
  const C = (id, o) => chibi({ ...strip(CAST[id]), ...o }, 'sticker');
  return `<img class="l" src="${b64(L.far)}" style="filter:saturate(1.15)"><img class="l" src="${b64(L.mid)}" style="transform:translate(420px,40px) scale(.85)">
<svg class="l" viewBox="-96 -54 2112 1188" style="left:-96px;top:-54px">
  <defs><radialGradient id="v" cx=".5" cy=".5" r=".75"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient></defs>
  ${C('tourist', { x: 380, y: 1260, scale: 2.0, eyes: 'wide', mouth: 'o', armR: 'point' })}
  <rect x="-96" y="-54" width="2112" height="1188" fill="url(#v)"/>
</svg>`;
};
const ep40scene = () => {
  const pr = (o) => propSvg(o);
  return `<img class="l" src="${b64(L.far)}" style="filter:brightness(1.25) saturate(1.2)">
<svg class="l" viewBox="-96 -54 2112 1188" style="left:-96px;top:-54px">
  <defs><radialGradient id="v" cx=".5" cy=".5" r=".75"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient>
  <radialGradient id="gl"><stop offset="0" stop-color="#bfe8ff" stop-opacity=".9"/><stop offset="1" stop-color="#bfe8ff" stop-opacity="0"/></radialGradient></defs>
  <circle cx="1470" cy="960" r="220" fill="url(#gl)"/>
  <g transform="translate(760,1080) scale(3.6)">${pr({ type: 'kitty' }).replace('width="400" height="360"', 'x="-100" y="-170" width="200" height="180"')}</g>
  <g transform="translate(1720,1010) scale(-3.2,3.2)">${pr({ type: 'rat', orb: true }).replace('width="360" height="220"', 'x="-80" y="-80" width="180" height="110"')}</g>
  <rect x="-96" y="-54" width="2112" height="1188" fill="url(#v)"/>
</svg>`;
};
const ep39scene = () => {
  const C = (id, o) => chibi({ ...strip(CAST[id]), ...o }, 'sticker');
  return `<img class="l" src="${b64(L.far)}" style="filter:saturate(1.2)"><img class="l" src="${b64(L.ground)}">
<svg class="l" viewBox="-96 -54 2112 1188" style="left:-96px;top:-54px">
  <defs><radialGradient id="v" cx=".5" cy=".5" r=".75"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".75"/></radialGradient></defs>
  ${Array.from({ length: 5 }, (_, i) => C(i % 2 ? 'rider2' : 'rider', { x: 1250 + i * 140, y: 1020 + (i % 2) * 14, scale: 0.8, flip: true })).join('')}
  ${C('temujin', { x: 260, y: 1180, scale: 1.2, eyes: 'worried' })}
  ${C('khan', { x: 760, y: 1300, scale: 2.1, eyes: 'fierce', mouth: 'grit', armR: 'point' })}
  <rect x="-96" y="-54" width="2112" height="1188" fill="url(#v)"/>
</svg>`;
};
const ep38scene = () => {
  const C = (id, o) => chibi({ ...strip(CAST[id]), ...o }, 'sticker');
  return `<img class="l" src="${b64(L.far)}"><img class="l" src="${b64(L.mid)}" style="transform:translate(470px,160px) scale(.85);transform-origin:960px 560px">
<svg class="l" viewBox="-96 -54 2112 1188" style="left:-96px;top:-54px">
  <defs><radialGradient id="v" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient></defs>
  ${C('john', { x: 360, y: 1320, scale: 2.2, eyes: 'wide', mouth: 'o', sweat: true })}
  <rect x="-96" y="-54" width="2112" height="1188" fill="url(#v)"/>
</svg>`;
};
const ep37scene = () => {
  const C = (id, o) => chibi({ ...strip(CAST[id]), ...o }, 'sticker');
  return `<img class="l" src="${b64(L.far)}" style="filter:brightness(1.4)"><img class="l" src="${b64(L.mid)}" style="filter:brightness(1.5)">
<svg class="l" viewBox="-96 -54 2112 1188" style="left:-96px;top:-54px">
  <defs><radialGradient id="v" cx=".5" cy=".5" r=".75"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></radialGradient>
  <radialGradient id="g"><stop offset="0" stop-color="#9fe0ff" stop-opacity=".45"/><stop offset="1" stop-color="#9fe0ff" stop-opacity="0"/></radialGradient></defs>
  <circle cx="1460" cy="760" r="380" fill="url(#g)" style="mix-blend-mode:screen"/>
  ${C('dek', { x: 1460, y: 1150, scale: 1.4, flip: true, armR: 'point' })}
  ${C('paan', { x: 420, y: 1320, scale: 2.3, eyes: 'wide', mouth: 'o', sweat: true })}
  <rect x="-96" y="-54" width="2112" height="1188" fill="url(#v)"/>
</svg>`;
};
const ep36scene = () => {
  const C = (id, o) => chibi({ ...strip(CAST[id]), ...o }, 'sticker');
  return `<img class="l" src="${b64(L.far)}" style="filter:brightness(1.5)"><img class="l" src="${b64(L.mid)}" style="filter:brightness(1.3);transform:translate(330px,40px) scale(1.05);transform-origin:960px 720px">
<svg class="l" viewBox="-96 -54 2112 1188" style="left:-96px;top:-54px">
  <defs><radialGradient id="v" cx=".5" cy=".5" r=".75"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".75"/></radialGradient></defs>
  ${C('geo', { x: 360, y: 1320, scale: 2.1, eyes: 'wide', mouth: 'o', sweat: true })}
  <text x="1720" y="560" font-family="Kanit" font-weight="700" font-size="220" fill="#ffd060" stroke="#2a1a10" stroke-width="12" paint-order="stroke">?</text>
  <rect x="-96" y="-54" width="2112" height="1188" fill="url(#v)"/>
</svg>`;
};
const ep35scene = () => {
  const C = (id, o) => chibi({ ...strip(CAST[id]), ...o }, 'sticker');
  const sq = (x, y, k) => `<g transform="translate(${x},${y}) scale(${k})">${propSvg({ type: 'squirrel' }).replace('width="300" height="300"', 'x="-75" y="-140" width="150" height="150"')}</g>`;
  return `<img class="l" src="${b64(L.far)}" style="filter:brightness(1.4)"><img class="l" src="${b64(L.mid)}" style="filter:brightness(1.5)">
<svg class="l" viewBox="-96 -54 2112 1188" style="left:-96px;top:-54px">
  <defs><radialGradient id="v" cx=".5" cy=".5" r=".75"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".75"/></radialGradient></defs>
  ${sq(1160, 1060, 2.6)}
  ${C('nangai', { x: 400, y: 1320, scale: 2.1, eyes: 'wide', mouth: 'o', sweat: true })}
  <rect x="-96" y="-54" width="2112" height="1188" fill="url(#v)"/>
</svg>`;
};
const ep34scene = () => {
  const C = (id, o) => chibi({ ...strip(CAST[id]), ...o }, 'sticker');
  return `<img class="l" src="${b64(L.far)}" style="filter:saturate(1.2)"><img class="l" src="${b64(L.mid)}" style="transform:translate(300px,80px) scale(1.15);transform-origin:1000px 700px">
<svg class="l" viewBox="-96 -54 2112 1188" style="left:-96px;top:-54px">
  <defs><radialGradient id="v" cx=".5" cy=".5" r=".75"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".75"/></radialGradient></defs>
  ${C('trojan2', { x: 380, y: 1320, scale: 2.1, eyes: 'wide', mouth: 'o', sweat: true })}
  <rect x="-96" y="-54" width="2112" height="1188" fill="url(#v)"/>
</svg>`;
};
const ep33scene = () => {
  const C = (id, o) => chibi({ ...strip(CAST[id]), ...o }, 'sticker');
  return `<img class="l" src="${b64(L.far)}"><img class="l" src="${b64(L.mid)}" style="transform:translate(420px,140px) scale(.95);transform-origin:960px 560px">
<svg class="l" viewBox="-96 -54 2112 1188" style="left:-96px;top:-54px">
  <defs><radialGradient id="v" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient></defs>
  ${C('emma', { x: 360, y: 1320, scale: 2.2, eyes: 'wide', mouth: 'o', sweat: true })}
  <rect x="-96" y="-54" width="2112" height="1188" fill="url(#v)"/>
</svg>`;
};
const ep32scene = () => {
  const C = (id, o) => chibi({ ...strip(CAST[id]), ...o }, 'sticker');
  return `<img class="l" src="${b64(L.far)}" style="filter:brightness(1.3)"><img class="l" src="${b64(L.back)}" style="filter:brightness(1.6);transform:translate(-200px,40px) scale(1.5);transform-origin:1660px 640px">
<svg class="l" viewBox="-96 -54 2112 1188" style="left:-96px;top:-54px">
  <defs><radialGradient id="v" cx=".5" cy=".5" r=".75"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></radialGradient>
  <radialGradient id="g"><stop offset="0" stop-color="#9fe0ff" stop-opacity=".5"/><stop offset="1" stop-color="#9fe0ff" stop-opacity="0"/></radialGradient></defs>
  <circle cx="1460" cy="640" r="380" fill="url(#g)" style="mix-blend-mode:screen"/>
  ${C('mei', { x: 420, y: 1320, scale: 2.3, eyes: 'wide', mouth: 'o', sweat: true })}
  <rect x="-96" y="-54" width="2112" height="1188" fill="url(#v)"/>
</svg>`;
};
const ep31scene = () => {
  const C = (id, o) => chibi({ ...strip(CAST[id]), ...o }, 'sticker');
  return `<img class="l" src="${b64(L.far)}" style="filter:saturate(1.2)"><img class="l" src="${b64(L.mid)}" style="transform:translate(380px,60px) scale(1.15);transform-origin:960px 700px">
<svg class="l" viewBox="-96 -54 2112 1188" style="left:-96px;top:-54px">
  <defs><radialGradient id="v" cx=".5" cy=".5" r=".75"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".75"/></radialGradient></defs>
  ${C('zhenghe', { x: 380, y: 1320, scale: 2.1, eyes: 'determined', mouth: 'smile', armR: 'point' })}
  <text x="1700" y="560" font-family="Kanit" font-weight="700" font-size="220" fill="#ffd060" stroke="#2a1a10" stroke-width="12" paint-order="stroke">?</text>
  <rect x="-96" y="-54" width="2112" height="1188" fill="url(#v)"/>
</svg>`;
};
const ep30scene = () => {
  const C = (id, o) => chibi({ ...strip(CAST[id]), ...o }, 'sticker');
  const croc = (x, y, k) => `<g transform="translate(${x},${y}) scale(${-k},${k})">${propSvg({ type: 'croc', crown: true }).replace('width="1200" height="400"', 'x="-300" y="-180" width="600" height="200"')}</g>`;
  return `<img class="l" src="${b64(L.far)}" style="filter:saturate(1.2)"><img class="l" src="${b64(L.water)}">
<svg class="l" viewBox="-96 -54 2112 1188" style="left:-96px;top:-54px">
  <defs><radialGradient id="v" cx=".5" cy=".5" r=".75"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".75"/></radialGradient></defs>
  ${croc(1620, 1020, 2.2)}
  ${C('kraithong', { x: 480, y: 1320, scale: 2.1, eyes: 'fierce', mouth: 'shout', armR: 'point' })}
  <rect x="-96" y="-54" width="2112" height="1188" fill="url(#v)"/>
</svg>`;
};
const ep29scene = () => {
  const C = (id, o) => chibi({ ...strip(CAST[id]), ...o }, 'sticker');
  return `<img class="l" src="${b64(L.far)}" style="filter:saturate(1.2)"><img class="l" src="${b64(L.mid)}">
<svg class="l" viewBox="-96 -54 2112 1188" style="left:-96px;top:-54px">
  <defs><radialGradient id="v" cx=".5" cy=".5" r=".75"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".75"/></radialGradient></defs>
  ${Array.from({ length: 6 }, (_, i) => C(i % 2 ? 'persian2' : 'persian', { x: 1300 + i * 120, y: 1000 + (i % 2) * 14, scale: 0.75, flip: true })).join('')}
  ${Array.from({ length: 3 }, (_, i) => C(i % 2 ? 'spartan2' : 'spartan', { x: 180 + i * 150, y: 1180, scale: 1.2 })).join('')}
  ${C('leonidas', { x: 760, y: 1300, scale: 2.1, eyes: 'fierce', mouth: 'shout', armR: 'point' })}
  <rect x="-96" y="-54" width="2112" height="1188" fill="url(#v)"/>
</svg>`;
};
const HIST = THUMB.style === 'history';
const scene = ep === 'ep43' ? ep43scene() : ep === 'ep42' ? ep42scene() : ep === 'ep41' ? ep41scene() : ep === 'ep40' ? ep40scene() : ep === 'ep39' ? ep39scene() : ep === 'ep38' ? ep38scene() : ep === 'ep37' ? ep37scene() : ep === 'ep36' ? ep36scene() : ep === 'ep35' ? ep35scene() : ep === 'ep34' ? ep34scene() : ep === 'ep33' ? ep33scene() : ep === 'ep32' ? ep32scene() : ep === 'ep31' ? ep31scene() : ep === 'ep30' ? ep30scene() : ep === 'ep29' ? ep29scene() : ep === 'ep28' ? ep28scene() : ep === 'ep27' ? ep27scene() : ep === 'ep26' ? ep26scene() : ep === 'ep25' ? ep25scene() : ep === 'ep24' ? ep24scene() : ep === 'ep23' ? ep23scene() : ep === 'ep22' ? ep22scene() : ep === 'ep21' ? ep21scene() : ep === 'ep20' ? ep20scene() : ep === 'ep19' ? ep19scene() : ep === 'ep18' ? ep18scene() : ep === 'ep17' ? ep17scene() : ep === 'ep16' ? ep16scene() : ep === 'ep15' ? ep15scene() : ep === 'ep14' ? ep14scene() : ep === 'ep13' ? ep13scene() : ep === 'ep12' ? ep12scene() : ep === 'ep11' ? ep11scene() : ep === 'ep10' ? ep10scene() : ep === 'ep09' ? ep09scene() : ep === 'ep08' ? ep08scene() : ep === 'ep07' ? ep07scene() : ep === 'ep06' ? ep06scene() : ep === 'ep05' ? ep05scene() : ep === 'ep04' ? ep04scene() : ep === 'ep03' ? ep03scene() : ep === 'ep02' ? ep02scene() : `<img class="l" src="${b64(L.far)}" style="filter:brightness(.8)"><img class="l" src="${b64(L.mid)}">
<svg class="l" viewBox="-96 -54 2112 1188" style="left:-96px;top:-54px">
  <defs><radialGradient id="g"><stop offset="0" stop-color="#ffb25e" stop-opacity=".95"/><stop offset=".35" stop-color="#ffb25e" stop-opacity=".35"/><stop offset="1" stop-color="#ffb25e" stop-opacity="0"/></radialGradient>
  <radialGradient id="v" cx=".5" cy=".5" r=".75"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".8"/></radialGradient>
  <radialGradient id="e"><stop offset="0" stop-color="#ff4a3a"/><stop offset="1" stop-color="#ff4a3a" stop-opacity="0"/></radialGradient></defs>
  <rect x="-96" y="-54" width="2112" height="1188" fill="#0d0f1a" opacity=".35"/>
  ${shadow}
  <circle cx="1719" cy="354" r="40" fill="url(#e)"/><circle cx="1761" cy="354" r="40" fill="url(#e)"/>
  ${boss}
  <rect x="-96" y="-54" width="2112" height="1188" fill="#1a1830" opacity=".3" style="mix-blend-mode:multiply"/>
  <circle cx="1203" cy="826" r="700" fill="url(#g)" style="mix-blend-mode:screen" opacity=".7"/>
  <circle cx="1203" cy="826" r="160" fill="url(#g)" style="mix-blend-mode:screen"/>
</svg>
<img class="l" src="${b64(L.front)}" style="transform:translateY(120px)"><img class="l" src="${b64(L.fore)}" style="opacity:.8">
<svg class="l" viewBox="-96 -54 2112 1188" style="left:-96px;top:-54px;pointer-events:none"><rect x="-96" y="-54" width="2112" height="1188" fill="url(#v)"/></svg>
`;

const html = `<!doctype html><html><head><meta charset="utf-8"><style>${font(800)}${font(900)}${horror}
html,body{margin:0;width:1920px;height:1080px;overflow:hidden;background:#000}
.l{position:absolute;left:-96px;top:-54px;width:2112px;height:1188px}
.tx{position:absolute;left:0;top:0;width:1920px;height:1080px}
</style></head><body>
${scene}
<svg class="tx" viewBox="0 0 1920 1080">
  <defs>
    <filter id="rough" x="-5%" y="-5%" width="110%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="9" xChannelSelector="R" yChannelSelector="G" result="d"/>
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="1" seed="3" result="g"/>
      <feColorMatrix in="g" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.4 1.75" result="gm"/>
      <feComposite in="d" in2="gm" operator="in"/>
    </filter>
    <filter id="glowR" x="-20%" y="-30%" width="140%" height="160%"><feGaussianBlur stdDeviation="18"/></filter>
    ${HIST ? '<linearGradient id="blood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3a8"/><stop offset=".5" stop-color="#ffc21a"/><stop offset="1" stop-color="#e0700a"/></linearGradient>' : '<linearGradient id="blood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff2a1f"/><stop offset=".55" stop-color="#c80d0d"/><stop offset="1" stop-color="#7a0505"/></linearGradient>'}
  </defs>
  <!-- title: blood red, distressed, dripping -->
  <g id="title" style="filter:drop-shadow(0 8px 0 rgba(0,0,0,.7))">
    <text x="70" y="215" font-family="Chonburi" font-size="190" fill="${HIST ? '#ff8a1a' : '#ff1a10'}" opacity=".55" filter="url(#glowR)">${THUMB.big}</text>
    <text x="70" y="215" font-family="Chonburi" font-size="190" fill="none" stroke="#0a0303" stroke-width="26" stroke-linejoin="round" filter="url(#rough)">${THUMB.big}</text>
    <g id="drips" filter="url(#rough)"></g>
    <text id="tt" x="70" y="215" font-family="Chonburi" font-size="190" fill="url(#blood)" filter="url(#rough)">${THUMB.big}</text>
  </g>
  <!-- white line -->
  <text x="84" y="420" font-family="Chonburi" font-size="92" fill="none" stroke="#0a0303" stroke-width="16" stroke-linejoin="round" filter="url(#rough)">${THUMB.sub}</text>
  <text x="84" y="420" font-family="Chonburi" font-size="92" fill="#f4efe6" filter="url(#rough)">${THUMB.sub}</text>
  <!-- red tag with white text -->
  <g transform="rotate(-2 400 530)" filter="url(#rough)">
    <rect id="tagbg" x="78" y="462" width="760" height="104" rx="6" fill="#b30f0f" stroke="#0a0303" stroke-width="8"/>
    <text id="tag" x="104" y="540" font-family="Chonburi" font-size="60" fill="#fff">${THUMB.tag}</text>
  </g>
</svg>
<script>
const BIG = ${JSON.stringify(THUMB.big)};
window.layoutDrips = () => {
  const t = document.getElementById('tt'), bb = t.getBBox();
  const tag = document.getElementById('tag').getBBox(); const bg = document.getElementById('tagbg');
  bg.setAttribute('width', tag.width + 52);
  if (${HIST}) return;
  // find the lowest inked pixel per column of the title (canvas copy of the same text)
  const c = document.createElement('canvas'); c.width = 1920; c.height = 400; const g = c.getContext('2d');
  g.font = '190px Chonburi'; g.fillStyle = '#000'; g.fillText(BIG, 70, 215);
  const d = g.getImageData(0, 0, 1920, 400).data, low = [];
  for (let x = 0; x < 1920; x++) { let y = 0; for (let yy = 300; yy > 120; yy--) if (d[(yy * 1920 + x) * 4 + 3] > 200) { y = yy; break; } low[x] = y; }
  let seed = 11; const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const spots = []; const x0 = Math.round(bb.x) + 20, x1 = Math.round(bb.x + bb.width) - 20;
  for (let k = 0; k < 400 && spots.length < 7; k++) {
    const x = Math.round(x0 + r() * (x1 - x0));
    if (low[x] > 200 && low[x - 6] > 200 && low[x + 6] > 200 && spots.every((s) => Math.abs(s - x) > 110)) spots.push(x);
  }
  const ns = 'http://www.w3.org/2000/svg', G = document.getElementById('drips');
  for (const x of spots) {
    const y = Math.min(low[x - 6], low[x], low[x + 6]) - 6, len = 22 + r() * 70, w = 6 + r() * 6;
    const p = document.createElementNS(ns, 'path');
    const a = w * .55, R = a * 1.6;
    p.setAttribute('d', ['M', x - w - 6, y, 'C', x - w, y + 8, x - w * .6, y + len * .5, x - a, y + len, 'A', R, R, 0, 1, 0, x + a, y + len, 'C', x + w * .6, y + len * .5, x + w, y + 8, x + w + 6, y, 'Z'].join(' '));
    p.setAttribute('fill', 'url(#blood)'); p.setAttribute('stroke', '#0a0303'); p.setAttribute('stroke-width', '7'); p.setAttribute('paint-order', 'stroke');
    G.appendChild(p);
  }
};
</script>
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 2 / 3 });
await page.setContent(html, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
await page.evaluate(() => window.layoutDrips());
const out = `out/${ep}/thumbnail_${ep}.png`;
await page.screenshot({ path: out });
await browser.close();
console.log(out);
