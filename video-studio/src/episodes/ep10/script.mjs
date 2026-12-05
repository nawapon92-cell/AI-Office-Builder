// Episode 10: "สมเด็จพระสุริโยทัย" — history explainer (non-graphic). Chronicle account first, then where sources differ.
// Same shot format as ep06/ep07. Sources: publish/ep10/youtube.md.

export const META = {
  title: 'สมเด็จพระสุริโยทัย ศึกปี 2091',
  disclaimer: 'เรียบเรียงจากพงศาวดารและงานศึกษาทางประวัติศาสตร์ หลักฐานบางส่วนยังเล่าไว้ไม่ตรงกัน',
  endcard: ['เรื่องไหนในประวัติศาสตร์ไทย', 'ที่คุณอยากรู้เบื้องหลังมากที่สุด?'],
  fps: 30,
};

export const SFX = {
  amb_city:  { prompt: 'busy ancient Asian river city by day, distant market crowd, wooden boats and oars on water, far temple bells, birds, no music', dur: 22, loop: true },
  amb_hall:  { prompt: 'quiet grand palace hall, soft echo, distant gong, birds outside, calm, no music', dur: 22, loop: true },
  amb_camp:  { prompt: 'large military camp outdoors, distant war drums, men talking far away, horses, wind, crackling campfires, no music', dur: 22, loop: true },
  amb_war:   { prompt: 'distant battle ambience, far cannon booms, war drums, distant shouting armies, wind, no music', dur: 22, loop: true },
  amb_map:   { prompt: 'quiet study room, soft paper rustle, distant clock ticking, calm, no music', dur: 22, loop: true },
  amb_field: { prompt: 'open dry field at midday, warm wind through grass, cicadas, distant birds, no music', dur: 22, loop: true },
  drums:     { prompt: 'ancient war drums pounding, large army marching, rhythmic and powerful', dur: 6 },
  elephant:  { prompt: 'war elephant trumpeting loudly in the distance', dur: 3 },
  ele_charge:{ prompt: 'two huge war elephants charging, heavy thundering footsteps shaking the ground, loud trumpeting', dur: 5 },
  ele_clash: { prompt: 'two giant elephants colliding head to head, deep heavy thud, tusks clacking, angry trumpet', dur: 3 },
  swing:     { prompt: 'heavy polearm blade swinging through the air, fast whoosh', dur: 1.5 },
  cannon:    { prompt: 'old bronze cannon firing, deep boom with long echo', dur: 3 },
  march:     { prompt: 'many soldiers marching on a dirt road, footsteps and clinking gear', dur: 5 },
  horn:      { prompt: 'ancient war horn blowing one long low note', dur: 4 },
  gong:      { prompt: 'large bronze gong struck once, long resonant decay', dur: 4 },
  unroll:    { prompt: 'old paper map unrolled on a wooden table', dur: 2 },
  page:      { prompt: 'old paper card flipping onto a wooden table, single soft paper sound', dur: 1.5 },
  hit:       { prompt: 'deep cinematic horror impact boom with a short reverb tail', dur: 3 },
  epic_hit:  { prompt: 'epic cinematic title hit, deep taiko boom with brass swell', dur: 4 },
};

export const MUSIC = {
  m_epic:    'epic cinematic historical war theme, Southeast Asian traditional percussion with gongs and big drums, low strings and brass, tense and heroic, no vocals',
  m_court:   'stately calm music inspired by traditional Thai court ensemble, ranat xylophone and soft gongs with gentle strings, elegant, no vocals',
  m_doc:     'neutral documentary underscore, soft pulse, light hand percussion and warm pads, curious and thoughtful, no vocals',
  m_tension: 'tense cinematic war underscore, low string drones, slow steady war drums, ominous and heavy, no vocals',
  m_sad:     'mournful cinematic underscore, solo bamboo flute over soft strings, grief and loss, slow, no vocals',
  m_duel:    'intense cinematic duel music, pounding taiko and Southeast Asian gongs, fast rhythmic strings, rising to a huge climax, no vocals',
};

// ---- helpers (same elephant/rider kit as ep07) ----
const A = (id, x, y, s = 1.5, o = {}) => ({ id, x, y, s, ...o });
const S = (loc, spec, ...lines) => ({ loc, ...spec, lines });
const P = (type, x, y, s = 1, o = {}) => ({ type, x, y, s, ...o });
const row = (id, x0, n, step, y, s, o = {}, walk = 0) => Array.from({ length: n }, (_, i) => {
  const x = x0 + i * step, yy = y + (i % 2) * 16;
  return A(id, walk ? [x, x + walk] : x, yy, s, { walk: !!walk, ...o });
});
const G = (lon, lat) => [Math.round((lon - 91.5) * 100), Math.round((22.6 - lat) * 100)];
const C = { ayutthaya: G(100.57, 14.35), pegu: G(96.48, 17.33), threepagodas: G(98.4, 15.3), kanchanaburi: G(99.53, 14.0) };
const route = (pts, o = {}) => ({ type: 'route', pts, depth: 1, ...o });
const R_INVADE = [C.pegu, G(97.3, 16.6), G(97.9, 15.9), C.threepagodas, G(99.0, 14.6), C.kanchanaburi, G(100.2, 14.3), C.ayutthaya];
const onMap = (id, [x, y], o = {}) => A(id, x, y + 8, 0.42, o);
const ELE = (x, y, s, o = {}) => P('elephant', x, y, s, { depth: 1, ...o });
const RIDE = (id, x, y, s, flip = false, o = {}) => {
  const k = flip ? -1 : 1, off = (v) => v + 75 * s * k;
  return A(id, Array.isArray(x) ? x.map(off) : off(x), y - 215 * s, 0.82 * s, { ride: true, walk: Array.isArray(x), flip, ...o });
};
const RED = '#b8282a', PLUM = '#7a2a4a', GREEN = '#2e5a4a';

export const SHOTS = [
  // ================= HOOK =================
  S('battle_smoke', { cam: { z: [1.0, 1.1] }, music: 'm_epic', amb: 'amb_war', sfx: [{ id: 'ele_charge', at: 0.6, vol: 0.6 }],
    props: [ELE([300, 760], 1010, 0.95, { color: PLUM }), ELE(1500, 1010, 0.95, { color: GREEN, flip: true })],
    actors: [RIDE('suri', [300, 760], 1010, 0.95), RIDE('prome', 1500, 1010, 0.95, true)] },
    'ปี 2091 กลางทุ่งนอกกรุงศรีอยุธยา', 'ช้างศึกเชือกหนึ่ง พุ่งเข้าขวางระหว่างกษัตริย์อยุธยา กับแม่ทัพพม่าที่กำลังไล่ตามมา', 'บนคอช้างเชือกนั้น คือผู้หญิงที่แต่งกายเป็นนักรบชาย'),
  S('battle_smoke', { cam: { z: [1.1, 1.18], f: [960, 640] }, sfx: [{ id: 'gong', at: 1.0, vol: 0.4 }],
    props: [ELE(700, 1010, 0.95, { color: PLUM }), ELE(1240, 1010, 0.95, { color: GREEN, flip: true })], actors: [RIDE('suri', 700, 1010, 0.95), RIDE('prome', 1240, 1010, 0.95, true)] },
    'เธอคือสมเด็จพระสุริโยทัย พระมเหสีของกษัตริย์อยุธยา', 'เรื่องนี้เป็นหนึ่งในวีรกรรมที่คนไทยรู้จักมากที่สุด', 'แต่หลักฐานบางชิ้น กลับเล่าเรื่องนี้ไว้ต่างออกไป'),
  S('black', { title: true, hold: 3.5, sfx: [{ id: 'epic_hit', at: 0 }] }),

  // ================= CH1: A NEW KING =================
  S('card', { rule: ['ปี 2091', 'สมเด็จพระมหาจักรพรรดิ\nเพิ่งขึ้นครองราชย์'], sfx: [{ id: 'page', at: 0 }], hold: 2.0, music: 'm_court' }),
  S('throne_siam', { cam: { z: [1.0, 1.08] }, amb: 'amb_hall', actors: [A('king', 760, 1060, 1.35, { weapon: '', armR: 'down' }), A('suri', 1160, 1060, 1.3, { hat: '', weapon: '', armR: 'down', flip: true })] },
    'ก่อนหน้านั้น ราชสำนักอยุธยาเพิ่งผ่านช่วงแย่งชิงอำนาจที่วุ่นวาย', 'จนในที่สุด สมเด็จพระมหาจักรพรรดิได้ขึ้นครองราชย์', 'โดยมีสมเด็จพระสุริโยทัยเป็นพระมเหสี'),
  S('throne_siam', { cam: { z: [1.06, 1.0] }, actors: [A('king', 760, 1060, 1.35, { weapon: '', armR: 'down', eyes: 'worried' }), A('suri', 1160, 1060, 1.3, { hat: '', weapon: '', armR: 'down', flip: true, eyes: 'worried' })] },
    'พระราชประวัติของพระสุริโยทัย ไม่ค่อยมีบันทึกไว้มากนัก', 'นักประวัติศาสตร์บางท่านสันนิษฐานว่า พระองค์อาจสืบเชื้อสายมาจากราชวงศ์สุโขทัย', 'แต่ข่าวร้ายก็มาถึง ไม่กี่เดือนหลังพิธีบรมราชาภิเษก'),

  // ================= CH2: THE INVASION =================
  S('throne_ava', { cam: { z: [1.0, 1.08] }, music: 'm_tension', sfx: [{ id: 'gong', at: 0.4, vol: 0.5 }], actors: [A('tabin', 960, 1060, 1.4, { armR: 'point' }), A('bayin', 520, 1100, 1.25), A('prome', 1420, 1100, 1.25, { flip: true, weapon: '' })] },
    'ทางฝั่งพม่า พระเจ้าตะเบ็งชะเวตี้แห่งราชวงศ์ตองอู กำลังขยายอำนาจอย่างรวดเร็ว', 'พระองค์ยกทัพใหญ่มาตีอยุธยา โดยมีแม่ทัพคนสำคัญอย่างบุเรงนอง และพระเจ้าแปร', 'ศึกครั้งนี้ ถือเป็นครั้งแรกที่ทัพพม่ายกมาถึงกรุงศรีอยุธยา'),
  S('map_west', { cam: { z: [1.0, 1.1], f: [820, 700] }, amb: 'amb_map', sfx: [{ id: 'unroll', at: 0 }, { id: 'march', at: 0.6, vol: 0.5 }],
    actors: [onMap('tabin', C.kanchanaburi, { flip: true })], props: [route(R_INVADE, { from: 0.05, to: 0.9 })] },
    'ทัพพม่าเดินทัพผ่านด่านเจดีย์สามองค์ ลงมาทางกาญจนบุรี', 'แล้วตรงเข้ามาตั้งค่ายที่ชานพระนคร', 'อยุธยาจึงต้องเตรียมรับศึกใหญ่ ทั้งที่กษัตริย์องค์ใหม่เพิ่งขึ้นครองราชย์ไม่นาน'),

  // ================= CH3: RIDING OUT =================
  S('card', { rule: ['ยกทัพออกไปดูกำลังข้าศึก', 'สมเด็จพระมหาจักรพรรดิ\nเสด็จออกนอกพระนคร'], sfx: [{ id: 'page', at: 0 }, { id: 'horn', at: 0.6, vol: 0.5 }], hold: 2.2, music: 'm_epic' }),
  S('battle', { cam: { z: [1.0, 1.08] }, amb: 'amb_field', sfx: [{ id: 'march', at: 0.3, vol: 0.5 }, { id: 'elephant', at: 2.0, vol: 0.5 }],
    props: [ELE([-200, 520], 1020, 1.0, { color: RED }), ELE([-620, 120], 1040, 0.85, { color: PLUM }), ELE([-980, -260], 1050, 0.7, { color: '#4a2a6a' })],
    actors: [RIDE('king', [-200, 520], 1020, 1.0), RIDE('suri', [-620, 120], 1040, 0.85), RIDE('dilok', [-980, -260], 1050, 0.7)] },
    'ตามพงศาวดาร สมเด็จพระมหาจักรพรรดิเสด็จยกทัพออกไปนอกเมือง เพื่อดูกำลังของข้าศึก', 'สมเด็จพระสุริโยทัยทรงแต่งพระองค์อย่างนักรบชาย ทรงช้างตามเสด็จไปด้วย', 'พร้อมกับพระราชธิดาพระองค์หนึ่ง ที่ทรงช้างตามไปเช่นกัน'),
  S('battle', { cam: { z: [1.06, 1.12], f: [760, 700] }, props: [ELE(760, 1030, 0.95, { color: PLUM })], actors: [RIDE('suri', 760, 1030, 0.95, false, { eyes: 'determined' }), ...row('tsol', 1150, 3, 150, 1040, 0.9, { flip: true })] },
    'ในสมัยนั้น การที่ผู้หญิงออกรบเป็นเรื่องที่ไม่ธรรมดาเลย', 'บางคนเชื่อว่า พระองค์ทรงแต่งกายเป็นชาย เพื่อไม่ให้ข้าศึกรู้ว่าเป็นผู้หญิง', 'แต่ไม่มีใครรู้ว่าวันนั้น จะเป็นวันสุดท้ายของพระองค์'),

  // ================= CH4: THE CHARGE =================
  S('battle_smoke', { cam: { z: [1.0, 1.08] }, music: 'm_duel', amb: 'amb_war', sfx: [{ id: 'ele_clash', at: 0.8 }, { id: 'drums', at: 2.0, vol: 0.5 }],
    props: [ELE(700, 1010, 1.0, { color: RED }), ELE(1280, 1010, 1.0, { color: GREEN, flip: true })], actors: [RIDE('king', 700, 1010, 1.0, false, { eyes: 'worried' }), RIDE('prome', 1280, 1010, 1.0, true)] },
    'เมื่อทัพทั้งสองปะทะกัน สมเด็จพระมหาจักรพรรดิทรงช้างเข้าชนกับพระเจ้าแปร แม่ทัพฝ่ายพม่า', 'ช้างทรงของพระมหาจักรพรรดิเสียหลัก', 'แล้วหันหลังวิ่งหนีออกไป โดยมีช้างของพระเจ้าแปรไล่ตามมาติด ๆ'),
  S('battle_smoke', { cam: { z: [1.0, 1.1] }, sfx: [{ id: 'ele_charge', at: 0.3, vol: 0.7 }],
    props: [ELE([500, 100], 1030, 0.9, { color: RED, flip: true }), ELE([1700, 1100], 1010, 1.0, { color: GREEN, flip: true }), ELE([-200, 640], 1020, 1.0, { color: PLUM })],
    actors: [RIDE('king', [500, 100], 1030, 0.9, true, { eyes: 'worried' }), RIDE('prome', [1700, 1100], 1010, 1.0, true), RIDE('suri', [-200, 640], 1020, 1.0, false, { eyes: 'fierce' })] },
    'ตอนนั้นเอง สมเด็จพระสุริโยทัยทรงไสช้างพุ่งเข้าไปขวางกลาง', 'กันไม่ให้พระเจ้าแปรไล่ตามพระสวามีไปได้'),
  S('battle_smoke', { cam: { z: [1.12, 1.22], f: [960, 620] }, sfx: [{ id: 'ele_clash', at: 0.3 }, { id: 'swing', at: 2.2 }, { id: 'hit', at: 2.6, vol: 0.6 }],
    props: [ELE(700, 1010, 1.0, { color: PLUM }), ELE(1220, 1010, 1.0, { color: GREEN, flip: true })], actors: [RIDE('suri', 700, 1010, 1.0, false, { armR: 'wave' }), RIDE('prome', 1220, 1010, 1.0, true, { armR: 'wave' })] },
    'ช้างทั้งสองเชือกชนกัน แต่ช้างของพระสุริโยทัยตัวเล็กกว่า', 'จึงเสียท่า ถูกช้างของพระเจ้าแปรงัดจนเบนไป', 'พระเจ้าแปรฟันของ้าวลงมา ถูกพระสุริโยทัยสิ้นพระชนม์อยู่บนคอช้าง'),
  S('battle_dusk', { cam: { z: [1.08, 1.0] }, music: 'm_sad', sfx: [{ id: 'gong', at: 0.8, vol: 0.5 }], actors: [A('ramesuan', 760, 1070, 1.3, { eyes: 'sad', mouth: 'frown', weapon: '', armR: 'down' }), A('mahin', 1160, 1070, 1.3, { flip: true, eyes: 'sad', mouth: 'frown', weapon: '', armR: 'down' })] },
    'พงศาวดารเล่าว่า พระราชธิดาที่ตามเสด็จก็สิ้นพระชนม์ในศึกนี้ด้วย', 'พระราเมศวรและพระมหินทร์ พระราชโอรส ไสช้างเข้าไปกันข้าศึก', 'แล้วอัญเชิญพระศพของพระมารดา กลับเข้าพระนคร'),

  // ================= CH5: THE SIEGE =================
  S('ayutthaya_siege', { cam: { z: [1.0, 1.08] }, music: 'm_tension', amb: 'amb_war', sfx: [{ id: 'cannon', at: 0.6, vol: 0.6 }, { id: 'cannon', at: 3.0, vol: 0.5 }], props: [P('cannon', 400, 1020, 1.0), P('cannon', 1500, 1040, 1.0, { flip: true })], actors: [A('gunner', 700, 1060, 1.1), A('gunner', 1200, 1060, 1.1, { flip: true })] },
    'หลังจากนั้น ทัพพม่าเข้าล้อมกรุงศรีอยุธยา', 'แต่ฝ่ายอยุธยามีปืนใหญ่ตั้งอยู่บนกำแพง บางแหล่งบอกว่ามีทหารรับจ้างชาวโปรตุเกสช่วยยิงด้วย', 'ทัพพม่าบุกเข้าเมืองไม่ได้ และเสบียงก็เริ่มร่อยหรอลงเรื่อย ๆ'),
  S('camp', { cam: { z: [1.0, 1.06] }, amb: 'amb_camp', props: [P('tent', 500, 740, 0.6, { depth: 0.85 })], actors: [A('tabin', 960, 1060, 1.35, { eyes: 'angry', mouth: 'frown', vein: true }), A('bayin', 1300, 1080, 1.2, { flip: true })] },
    'ล้อมอยู่ราวหนึ่งเดือน พระเจ้าตะเบ็งชะเวตี้ก็ตัดสินใจถอยทัพกลับ', 'ระหว่างทางถอย ทัพพม่าซุ่มจับพระราเมศวร และพระมหาธรรมราชาไปได้', 'อยุธยาจึงต้องยอมแลกตัวคืน ด้วยช้างชนะงาสองเชือก ตามที่พงศาวดารบันทึกไว้'),

  // ================= CH6: WHAT OTHER SOURCES SAY =================
  S('card', { rule: ['อีกมุมหนึ่งของหลักฐาน', 'พงศาวดารพม่า ไม่ได้เล่าถึง\nการชนช้างครั้งนี้เลย'], sfx: [{ id: 'page', at: 0 }], hold: 2.4, music: 'm_doc' }),
  S('throne_ava', { cam: { z: [1.0, 1.06] }, amb: 'amb_hall' },
    'เรื่องที่เล่ามา มาจากพระราชพงศาวดารของไทยเป็นหลัก', 'ส่วนพงศาวดารพม่า เล่าถึงสงครามครั้งนี้ไว้อย่างละเอียด', 'แต่กลับไม่ได้กล่าวถึงการชนช้างที่พระมเหสีอยุธยาสิ้นพระชนม์เลย'),
  S('map_west', { cam: { z: [1.0, 1.06] }, amb: 'amb_map', props: [route(R_INVADE, { from: 0, to: 0.01 })] },
    'ที่น่าสนใจกว่านั้น คือเอกสารที่ได้จากฝั่งพม่าอีกชิ้นหนึ่ง', 'ซึ่งเล่าว่าผู้ที่ทรงช้างออกรบแล้วสิ้นพระชนม์ คือพระราชธิดาที่ชื่อ มหาบรมดิลก', 'นักประวัติศาสตร์จึงยังถกเถียงกันอยู่ ว่ารายละเอียดจริงในวันนั้นเป็นอย่างไร'),
  S('ruins', { cam: { z: [1.0, 1.08] } },
    'แต่ไม่ว่ารายละเอียดจะเป็นแบบไหน', 'เรื่องของสตรีที่ทรงช้างออกรบเพื่อปกป้องคนที่รัก', 'ก็ถูกเล่าต่อกันมาหลายร้อยปี จนกลายเป็นวีรกรรมที่คนไทยจดจำ'),

  // ================= OUTRO =================
  S('donchedi', { cam: { z: [1.0, 1.1] }, music: 'm_sad', amb: 'amb_field' },
    'ปัจจุบันที่วัดสวนหลวงสบสวรรค์ ในจังหวัดพระนครศรีอยุธยา', 'มีเจดีย์ศรีสุริโยทัยตั้งอยู่ เชื่อกันว่าสร้างไว้บริเวณที่ถวายพระเพลิงพระศพ', 'เจดีย์องค์นี้เคยถูกทิ้งร้างและถูกลืมไปนาน ก่อนจะได้รับการบูรณะในภายหลัง'),
  S('donchedi', { cam: { z: [1.1, 1.2], f: [960, 520] }, dof: true },
    'เรื่องนี้ทำให้เห็นว่า ประวัติศาสตร์ที่เราเรียนมา', 'บางครั้งก็มีมากกว่าหนึ่งมุมให้ศึกษา', 'และการรู้ว่าหลักฐานแต่ละชิ้นเล่าไว้อย่างไร ก็ทำให้เราเข้าใจอดีตได้ลึกขึ้น'),
  S('card', { endcard: true, hold: 1.0 },
    'มีเรื่องไหนในประวัติศาสตร์ไทย ที่คุณอยากรู้ว่าหลักฐานแต่ละฝั่งเล่าไว้อย่างไร', 'คอมเมนต์บอกกันได้เลย'),
  S('black', { hold: 3, sfx: [{ id: 'gong', at: 0.4, vol: 0.6 }] }),
];
