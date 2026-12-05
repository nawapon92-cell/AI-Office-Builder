// Episode 19: "ศึกบางระจัน ตำนานกับหลักฐาน" — history explainer (non-graphic). Sources: publish/ep19/youtube.md.
// The traditional (chronicle) account is told first, then the historians' doubts, both sides presented.

export const META = {
  title: 'ศึกบางระจัน ตำนานกับหลักฐาน',
  disclaimer: 'เรียบเรียงจากพงศาวดารและงานศึกษาประวัติศาสตร์ บางรายละเอียดนักประวัติศาสตร์ยังเห็นต่างกัน',
  endcard: ['คุณคิดว่า', 'บางระจันสู้เพื่ออะไร?'],
  fps: 30,
};

export const SFX = {
  amb_camp:  { prompt: 'large military camp outdoors, distant war drums, men talking far away, horses, wind, crackling campfires, no music', dur: 22, loop: true },
  amb_village:{ prompt: 'Thai village by a river long ago, roosters, buffalo bells, birds, gentle wind, no music', dur: 22, loop: true },
  amb_war:   { prompt: 'distant battle ambience, far cannon booms, war drums, distant shouting armies, wind, no music', dur: 22, loop: true },
  amb_fire:  { prompt: 'huge fire at night far away, roaring flames, crackling wood, wind, no voices, no music', dur: 22, loop: true },
  amb_map:   { prompt: 'quiet study room, soft paper rustle, distant clock ticking, calm, no music', dur: 22, loop: true },
  amb_temple:{ prompt: 'quiet Thai temple grounds in the afternoon, birds, soft wind chimes, distant bell, no music', dur: 22, loop: true },
  drums:     { prompt: 'ancient war drums pounding, large army marching, rhythmic and powerful', dur: 6 },
  cannon:    { prompt: 'old bronze cannon firing, deep boom with long echo', dur: 3 },
  clash:     { prompt: 'swords and spears clashing in a short skirmish, no voices', dur: 3 },
  march:     { prompt: 'many soldiers marching on a dirt road, footsteps and clinking gear', dur: 5 },
  horn:      { prompt: 'ancient war horn blowing one long low note', dur: 4 },
  cheer:     { prompt: 'group of villagers cheering in victory outdoors', dur: 3 },
  dig:       { prompt: 'shovels digging into earth, wooden logs being hammered into the ground', dur: 4 },
  crack:     { prompt: 'molten bronze hissing then a metal casting cracking loudly', dur: 3 },
  unroll:    { prompt: 'old paper map unrolled on a wooden table', dur: 2 },
  page:      { prompt: 'old paper card flipping onto a wooden table, single soft paper sound', dur: 1.5 },
  book:      { prompt: 'old heavy book opened and pages turned', dur: 2 },
  epic_hit:  { prompt: 'epic cinematic title hit, deep taiko boom with brass swell', dur: 4 },
};

export const MUSIC = {
  m_epic:    'epic cinematic historical war theme, Southeast Asian traditional percussion with gongs and big drums, low strings and brass, tense and heroic, no vocals',
  m_doc:     'neutral documentary underscore, soft pulse, light hand percussion and warm pads, curious and thoughtful, no vocals',
  m_village: 'gentle rural Thai folk instrumental, soft phin and flute, calm countryside mood, no vocals',
  m_tension: 'tense cinematic war underscore, low string drones, slow steady war drums, ominous and heavy, no vocals',
  m_sad:     'mournful cinematic underscore, solo bamboo flute over soft strings, grief and loss, slow, no vocals',
  m_think:   'curious thoughtful underscore, soft piano and pizzicato, light mystery, no vocals',
};

const A = (id, x, y, s = 1.5, o = {}) => ({ id, x, y, s, ...o });
const S = (loc, spec, ...lines) => ({ loc, ...spec, lines });
const P = (type, x, y, s = 1, o = {}) => ({ type, x, y, s, ...o });
const row = (id, x0, n, step, y, s, o = {}, walk = 0) => Array.from({ length: n }, (_, i) => {
  const x = x0 + i * step, yy = y + (i % 2) * 16;
  return A(id, walk ? [x, x + walk] : x, yy, s, { walk: !!walk, ...o });
});
// map coordinates (match GEO in locations.mjs): x = (lon-91.5)*100, y = (22.6-lat)*100
const G = (lon, lat) => [Math.round((lon - 91.5) * 100), Math.round((22.6 - lat) * 100)];
const C = { ava: G(95.97, 21.85), chiangmai: G(98.98, 18.79), sukhothai: G(99.8, 17.0), phitsanulok: G(100.26, 16.82), ayutthaya: G(100.57, 14.35), bangrachan: G(100.3, 14.9) };
const route = (pts, o = {}) => ({ type: 'route', pts, depth: 1, ...o });
const R_NORTH = [C.ava, G(97.6, 21.4), C.chiangmai, C.sukhothai, C.phitsanulok, G(100.15, 15.6), C.bangrachan, C.ayutthaya];

export const SHOTS = [
  // ================= HOOK =================
  S('bangrachan', { cam: { z: [1.0, 1.1] }, music: 'm_epic', amb: 'amb_camp', sfx: [{ id: 'drums', at: 1.0, vol: 0.5 }],
    actors: [A('thongmen', 560, 1060, 1.25), A('thaen', 960, 1080, 1.4, { eyes: 'fierce' }), A('in', 1360, 1060, 1.25, { flip: true })] },
    'ปี 2308 กองทัพพม่ากำลังเดินทัพลงมาตีกรุงศรีอยุธยา', 'หัวเมืองรายทางหลายแห่งต้านไม่ไหว', 'แต่ที่หมู่บ้านเล็ก ๆ ชื่อบางระจัน ชาวบ้านธรรมดากลับลุกขึ้นมาตั้งค่ายสู้'),
  S('bangrachan_fire', { cam: { z: [1.06, 1.0] }, amb: 'amb_fire', props: [P('fire', 400, 820, 1.0, { depth: 0.75 }), P('fire', 1500, 800, 1.1, { depth: 0.75 })] },
    'ตามพงศาวดาร พวกเขาต้านทัพพม่าได้นานหลายเดือน', 'เรื่องนี้กลายเป็นวีรกรรมที่คนไทยเรียนกันในโรงเรียน และถูกสร้างเป็นภาพยนตร์', 'แต่นักประวัติศาสตร์ก็ยังถกเถียงกันว่า เรื่องไหนคือประวัติศาสตร์ และเรื่องไหนคือตำนาน'),
  S('black', { title: true, hold: 3.5, sfx: [{ id: 'epic_hit', at: 0 }] }),

  // ================= CH1: BACKGROUND =================
  S('card', { rule: ['พ.ศ. 2308', 'ทัพพม่าบุกสยาม\nสองทาง'], sfx: [{ id: 'page', at: 0 }, { id: 'horn', at: 0.8, vol: 0.5 }], hold: 2.0, music: 'm_doc' }),
  S('map', { cam: { z: [1.0, 1.08] }, amb: 'amb_map', sfx: [{ id: 'unroll', at: 0 }, { id: 'march', at: 1.6, vol: 0.4 }], props: [route(R_NORTH, { from: 0.05, to: 0.85, color: '#d9622a' })] },
    'ครั้งนั้นพม่ายกทัพมาสองสาย สายหนึ่งมาทางตะวันตก อีกสายลงมาจากทางเหนือ', 'ทัพสายเหนือเคลื่อนลงมาตามลำน้ำ ผ่านหัวเมืองต่าง ๆ', 'บางระจัน อยู่ในเขตเมืองสิงห์บุรีปัจจุบัน ห่างจากกรุงศรีอยุธยาไปทางเหนือไม่มากนัก'),
  S('camp', { cam: { z: [1.0, 1.06] }, amb: 'amb_camp', actors: [...row('bsol', 900, 4, 230, 1010, 1.05, { flip: true }), A('bflag', 1850, 990, 1.1, { flip: true })] },
    'ตามที่พงศาวดารเล่า ระหว่างที่ทัพพม่าตั้งค่ายอยู่แถบนั้น', 'ทหารบางส่วนออกไปเก็บเสบียง และกดขี่ชาวบ้านในหมู่บ้านใกล้เคียง', 'ชาวบ้านหลายครอบครัวจึงทนไม่ไหว'),

  // ================= CH2: THE STOCKADE =================
  S('card', { rule: ['ค่ายบางระจัน', 'ชาวบ้านจากหลายหมู่บ้าน\nรวมตัวกันตั้งค่าย'], sfx: [{ id: 'page', at: 0 }, { id: 'dig', at: 0.6, vol: 0.4 }], hold: 2.0, music: 'm_village' }),
  S('temple_day', { cam: { z: [1.0, 1.08] }, amb: 'amb_temple', actors: [A('villager2', 640, 1080, 1.2), A('woman', 900, 1080, 1.15, { flip: true }), A('kid', 1100, 1090, 0.95)] },
    'ชาวบ้านจากเมืองวิเศษไชยชาญ เมืองสิงห์บุรี และเมืองสรรคบุรี พากันอพยพมาที่วัดโพธิ์เก้าต้น', 'ที่นี่มีพระอาจารย์ธรรมโชติ พระที่ชาวบ้านเคารพนับถือ จำพรรษาอยู่', 'ผู้คนที่หนีภัยมารวมกัน จึงเริ่มคิดว่าจะไม่หนีอีกต่อไป'),
  S('bangrachan', { cam: { z: [1.0, 1.06] }, amb: 'amb_village', sfx: [{ id: 'dig', at: 0.8, vol: 0.5 }], actors: [A('thaen', 700, 1080, 1.3, { armR: 'point', weapon: undefined }), ...row('villager', 1000, 3, 220, 1060, 1.15, { flip: true })] },
    'พวกเขาช่วยกันตั้งค่ายไม้ มีคูและรั้วล้อมรอบ', 'พงศาวดารบันทึกชื่อหัวหน้าชาวบ้านไว้หลายคน เช่น นายแท่น นายอิน นายเมือง นายโชติ และนายดอก', 'มีคนเข้ามาร่วมในค่ายหลายร้อยคน ทั้งผู้ชาย ผู้หญิง และเด็ก'),

  // ================= CH3: THE FIGHTS =================
  S('card', { rule: ['ตามพงศาวดาร', 'ค่ายบางระจัน\nตีทัพพม่าแตกหลายครั้ง'], sfx: [{ id: 'page', at: 0 }, { id: 'drums', at: 0.6, vol: 0.5 }], hold: 2.0, music: 'm_epic' }),
  S('battle', { cam: { z: [1.0, 1.08] }, amb: 'amb_war', sfx: [{ id: 'clash', at: 1.0, vol: 0.5 }, { id: 'cheer', at: 4.2, vol: 0.4 }],
    actors: [...row('villager', 160, 3, 210, 1020, 1.1, { walk: false }), A('thaen', 760, 1050, 1.25), ...row('bsol', 1180, 3, 230, 1010, 1.05, { flip: true })] },
    'ทัพพม่ายกมาตีค่ายหลายครั้ง แต่ชาวบ้านก็ตีโต้กลับไปได้ทุกครั้ง', 'พงศาวดารเล่าว่า ชาวบ้านชนะมาถึงเจ็ดครั้ง', 'แม้อาวุธจะมีแค่ดาบ หอก และเครื่องมือทำนา'),
  S('battle_smoke', { cam: { z: [1.04, 1.12], f: [900, 620] }, amb: 'amb_war', actors: [A('thongmen', 900, 1070, 1.35, { mouth: 'shout' })] },
    'หนึ่งในวีรบุรุษที่คนจำได้มากที่สุด คือนายทองเหม็น', 'เรื่องเล่าว่าเขาขี่ควายออกไปรบอย่างไม่กลัวตาย จนถูกล้อมไว้', 'เรื่องเล่าแบบนี้ ทำให้บางระจันกลายเป็นภาพของความกล้าหาญของคนธรรมดา'),

  // ================= CH4: THE CANNON =================
  S('card', { rule: ['ขอปืนใหญ่', 'ชาวบ้านส่งคน\nไปขอปืนใหญ่จากกรุงศรีฯ'], sfx: [{ id: 'page', at: 0 }, { id: 'cannon', at: 0.8, vol: 0.4 }], hold: 2.0, music: 'm_tension' }),
  S('bangrachan', { cam: { z: [1.0, 1.08] }, amb: 'amb_village', actors: [A('in', 760, 1080, 1.3, { eyes: 'worried' }), A('mueang', 1160, 1080, 1.3, { flip: true, eyes: 'worried' })] },
    'ยิ่งรบนานเข้า กำลังของค่ายก็ยิ่งลดลง ชาวบ้านจึงส่งคนไปขอปืนใหญ่จากกรุงศรีอยุธยา', 'แต่ตามพงศาวดาร ทางกรุงไม่ส่งปืนใหญ่มาให้', 'เพราะเกรงว่าถ้าค่ายแตก ปืนจะตกไปเป็นของพม่า แล้วถูกนำมายิงใส่กรุงเสียเอง'),
  S('camp_night', { cam: { z: [1.0, 1.06] }, amb: 'amb_fire', sfx: [{ id: 'crack', at: 3.0, vol: 0.6 }], props: [P('fire', 960, 900, 0.9, { depth: 0.85 })], actors: [A('smith', 700, 1080, 1.3, { eyes: 'wide', mouth: 'o' }), A('villager2', 1200, 1080, 1.2, { flip: true })] },
    'ชาวบ้านจึงพยายามหล่อปืนใหญ่ขึ้นเอง', 'แต่ปืนที่หล่อออกมาร้าว ใช้การไม่ได้', 'หลายคนเริ่มรู้สึกว่า ค่ายบางระจันกำลังถูกทิ้งให้สู้อยู่ลำพัง'),

  // ================= CH5: THE FALL =================
  S('card', { rule: ['สุกี้ พระนายกอง', 'แม่ทัพที่ไม่รีบร้อน'], sfx: [{ id: 'page', at: 0 }, { id: 'horn', at: 0.6, vol: 0.5 }], hold: 2.0 }),
  S('camp', { cam: { z: [1.0, 1.08], f: [900, 600] }, amb: 'amb_camp', sfx: [{ id: 'dig', at: 1.0, vol: 0.5 }], actors: [A('suki', 900, 1080, 1.35), ...row('bsol', 1240, 3, 220, 1010, 1.05, { flip: true })] },
    'ในที่สุด ฝ่ายพม่าก็ส่งแม่ทัพคนใหม่มา พงศาวดารไทยเรียกเขาว่า สุกี้ พระนายกอง', 'เล่ากันว่าเขาเป็นคนมอญที่เคยอยู่เมืองไทยมาก่อน จึงรู้จักวิธีรบของคนไทยดี', 'สุกี้ไม่บุกตรง ๆ แต่ค่อย ๆ ตั้งค่ายรุกเข้าไปใกล้ขึ้นทีละน้อย ขุดอุโมงค์ และใช้ปืนใหญ่ยิงเข้าใส่ค่าย'),
  S('bangrachan_fire', { cam: { z: [1.0, 1.08] }, music: 'm_sad', amb: 'amb_fire', sfx: [{ id: 'cannon', at: 0.6, vol: 0.4 }], props: [P('fire', 400, 820, 1.0, { depth: 0.75 }), P('fire', 1500, 800, 1.1, { depth: 0.75 })], actors: [A('woman', 760, 1080, 1.2, { eyes: 'sad' }), A('kid', 960, 1090, 0.95, { eyes: 'sad', mouth: 'frown' }), A('villager2', 1180, 1080, 1.2, { flip: true, eyes: 'sad' })] },
    'หัวหน้าค่ายหลายคนเสียชีวิตไปทีละคน', 'จนกลางปี 2309 ค่ายบางระจันก็ถูกตีแตก', 'ไม่ถึงหนึ่งปีหลังจากนั้น กรุงศรีอยุธยาก็เสียแก่พม่าในปี 2310'),

  // ================= CH6: THE DEBATE =================
  S('card', { rule: ['อีกมุมหนึ่งของหลักฐาน', 'บางระจัน\nจริงแค่ไหน?'], sfx: [{ id: 'page', at: 0 }, { id: 'book', at: 0.6, vol: 0.4 }], hold: 2.2, music: 'm_think' }),
  S('ruins', { cam: { z: [1.0, 1.06] }, amb: 'amb_temple', actors: [A('historian', 960, 1080, 1.3, { armR: 'point' })] },
    'เรื่องที่เราเล่ามาทั้งหมด ส่วนใหญ่มาจากพระราชพงศาวดารของไทย ซึ่งเขียนขึ้นหลังเหตุการณ์หลายสิบปี', 'ส่วนหลักฐานฝั่งพม่า แทบไม่ได้พูดถึงศึกใหญ่ที่บางระจันเลย มีเพียงการกล่าวถึงการต่อต้านของชุมชนเล็ก ๆ', 'นักวิชาการบางคนตั้งข้อสังเกตว่า ทัพพม่าสายเหนือใช้เวลาเดินทัพทั้งหมดราวห้าเดือน จึงยากที่จะติดอยู่ที่บางระจันนานขนาดนั้น'),
  S('ruins', { cam: { z: [1.06, 1.12], f: [960, 620] }, amb: 'amb_temple', actors: [A('historian', 960, 1080, 1.3, { eyes: 'happy' })] },
    'บางคนเสนอว่า เรื่องบางระจันในพงศาวดาร อาจเป็นการรวมเหตุการณ์หลายครั้งเข้าไว้ด้วยกัน', 'และในยุคหลัง เรื่องนี้ถูกเล่าใหม่ผ่านวรรณกรรม บทเรียน และภาพยนตร์ จนกลายเป็นสัญลักษณ์ของความรักชาติ', 'บางคนจึงมองว่า ชาวบ้านอาจไม่ได้สู้เพื่อกรุงศรีฯ แต่สู้เพื่อปกป้องบ้านและครอบครัวของตัวเอง'),
  S('bangrachan', { cam: { z: [1.0, 1.06] }, amb: 'amb_village', actors: [A('thaen', 760, 1080, 1.3, { eyes: 'determined', mouth: 'flat' }), A('woman', 1100, 1080, 1.2, { flip: true, eyes: 'determined' })] },
    'แต่ในอีกด้าน นักประวัติศาสตร์ส่วนใหญ่ก็ไม่ได้ปฏิเสธว่ามีการต่อสู้ของชาวบ้านเกิดขึ้นจริง', 'ช่วงสงครามครั้งนั้น ชาวบ้านหลายแห่งรวมตัวกันป้องกันตัวเองจริง', 'สิ่งที่ยังถกเถียงกัน คือรายละเอียด ระยะเวลา และความหมายของมัน'),

  // ================= OUTRO =================
  S('temple_day', { cam: { z: [1.0, 1.1] }, music: 'm_village', amb: 'amb_temple' },
    'ทุกวันนี้ ที่จังหวัดสิงห์บุรี มีอุทยานค่ายบางระจัน และอนุสาวรีย์วีรชนค่ายบางระจัน', 'ใกล้ ๆ กันคือวัดโพธิ์เก้าต้น ที่ผู้คนยังเดินทางมาเคารพระลึก', 'ไม่ว่ารายละเอียดจะจริงแค่ไหน บางระจันก็ยังเป็นเรื่องของคนธรรมดา ที่เลือกจะไม่หนีในวันที่บ้านเมืองลุกเป็นไฟ'),
  S('card', { endcard: true, hold: 1.0 },
    'คุณคิดว่าชาวบ้านบางระจันสู้เพื่ออะไร', 'เพื่อชาติ เพื่อบ้าน หรือเพื่อครอบครัว คอมเมนต์บอกกันหน่อย'),
  S('black', { hold: 3, sfx: [{ id: 'horn', at: 0.4, vol: 0.4 }] }),
];
