// Episode 24: "ฮันนิบาลพาช้างข้ามเทือกเขาแอลป์" — world history explainer (non-graphic).
// Main account follows Polybius and Livy; disputed points (route, numbers, the vinegar story) are told from both sides. Sources: publish/ep24/youtube.md.

export const META = {
  title: 'ฮันนิบาลพาช้างข้ามเทือกเขาแอลป์',
  disclaimer: 'เรียบเรียงจากบันทึกของโพลีบิอุส ลิวี และงานศึกษาสมัยใหม่ ตัวเลขและเส้นทางบางส่วนยังถกเถียงกันอยู่',
  endcard: ['ถ้าคุณเป็นฮันนิบาล', 'จะบุกโรมต่อไหม?'],
  fps: 30,
};

export const SFX = {
  amb_snow:  { prompt: 'howling mountain blizzard, strong cold wind, snow blowing, distant creaking, no music', dur: 22, loop: true },
  amb_mtn:   { prompt: 'high mountain pass, cold thin wind, distant echoing calls, pebbles sliding, no music', dur: 22, loop: true },
  amb_hall:  { prompt: 'ancient stone temple hall, soft echo, crackling altar fire, quiet, no music', dur: 22, loop: true },
  amb_senate:{ prompt: 'large stone hall with murmuring crowd of men debating, echo, no music', dur: 22, loop: true },
  amb_river: { prompt: 'wide fast river flowing, water lapping wooden raft, ropes creaking, men calling, no music', dur: 22, loop: true },
  amb_plain: { prompt: 'open cold winter valley, wind over frozen grass, distant crows, no music', dur: 22, loop: true },
  amb_fog:   { prompt: 'foggy lakeside at dawn, soft water lapping, eerie silence, distant birds, no music', dur: 22, loop: true },
  amb_map:   { prompt: 'quiet study room, soft paper rustle, distant clock ticking, calm, no music', dur: 22, loop: true },
  amb_today: { prompt: 'sunny alpine meadow today, gentle wind, distant cow bells, birds, no music', dur: 22, loop: true },
  elephant:  { prompt: 'elephant trumpeting loudly, echoing in the mountains', dur: 3 },
  ele_steps: { prompt: 'heavy elephant footsteps crunching on snow and gravel, slow', dur: 4 },
  march:     { prompt: 'many soldiers marching on a mountain path, footsteps and clinking gear', dur: 5 },
  horn:      { prompt: 'ancient war horn blowing one long low note, echoing', dur: 4 },
  rocks:     { prompt: 'rockslide, stones tumbling down a mountain slope, rumble', dur: 4 },
  splash:    { prompt: 'large animal splashing into a river, big water splash', dur: 3 },
  fire:      { prompt: 'fire crackling and roaring, logs burning', dur: 4 },
  chisel:    { prompt: 'iron tools chipping at rock, steady hammering on stone', dur: 4 },
  crowd:     { prompt: 'crowd of men gasping and murmuring in alarm, echo', dur: 3 },
  unroll:    { prompt: 'old paper map unrolled on a wooden table', dur: 2 },
  page:      { prompt: 'old paper card flipping onto a wooden table, single soft paper sound', dur: 1.5 },
  hmm:       { prompt: 'curious mysterious short sting, soft chime', dur: 2 },
  epic_hit:  { prompt: 'epic cinematic title hit, deep taiko boom with brass swell', dur: 4 },
};

export const MUSIC = {
  m_epic:    'epic cinematic ancient war theme, big drums, low brass and strings, heroic and tense, Mediterranean flavour, no vocals',
  m_ancient: 'ancient Mediterranean instrumental, lyre and frame drum with soft strings, stately and mysterious, no vocals',
  m_doc:     'neutral documentary underscore, soft pulse, light hand percussion and warm pads, curious and thoughtful, no vocals',
  m_cold:    'cold desolate cinematic underscore, high thin strings, slow low drum, struggle and endurance, no vocals',
  m_hope:    'rising hopeful orchestral swell, warm brass over strings, triumphant view, no vocals',
  m_sad:     'mournful cinematic underscore, solo woodwind over soft strings, loss and reflection, slow, no vocals',
};

const A = (id, x, y, s = 1.5, o = {}) => ({ id, x, y, s, ...o });
const S = (loc, spec, ...lines) => ({ loc, ...spec, lines });
const P = (type, x, y, s = 1, o = {}) => ({ type, x, y, s, ...o });
const ELE = (x, y, s, o = {}) => P('elephant', x, y, s, { depth: 1, ...o });
const RIDE = (id, x, y, s, flip = false, o = {}) => {
  const k = flip ? -1 : 1, off = (v) => v + 75 * s * k;
  return A(id, Array.isArray(x) ? x.map(off) : off(x), y - 215 * s, 0.82 * s, { ride: true, walk: Array.isArray(x), flip, ...o });
};
const row = (id, x0, n, step, y, s, o = {}, walk = 0) => Array.from({ length: n }, (_, i) => {
  const x = x0 + i * step, yy = y + (i % 2) * 16;
  return A(id, walk ? [x, x + walk] : x, yy, s, { walk: !!walk, ...o });
});
const MG = (lon, lat) => [Math.round((lon + 9.5) * 64), Math.round((46.5 - lat) * 86)];
const route = (pts, o = {}) => ({ type: 'route', pts, depth: 1, ...o });
const onMap = (id, [x, y], o = {}) => A(id, x, y + 8, 0.42, o);
const C = { cartagena: MG(-0.98, 37.6), rhone: MG(4.7, 44.1), alps: MG(6.9, 45.2), trebia: MG(9.7, 45.05), trasimene: MG(12.1, 43.13), cannae: MG(16.13, 41.3), carthage: MG(10.32, 36.85), zama: MG(9.4, 36.3), rome: MG(12.5, 41.9) };
const R_MARCH = [C.cartagena, MG(-0.3, 39.7), MG(0.9, 41.1), MG(2.0, 42.3), MG(3.0, 43.3), MG(4.2, 43.7), C.rhone, MG(5.5, 44.9), C.alps, MG(7.6, 45.1), C.trebia];
const R_ITALY = [C.trebia, MG(10.6, 44.2), C.trasimene, MG(13.6, 42.6), MG(15.0, 41.8), C.cannae];
const R_HOME = [C.cannae, MG(16.4, 39.4), MG(14.0, 38.4), MG(11.0, 37.3), C.zama];
const AMBER = '#8a4a2a', WINE = '#6a2a4a', SLATE = '#4a5a6a';

export const SHOTS = [
  // ================= HOOK =================
  S('alps_snow', { cam: { z: [1.0, 1.1] }, music: 'm_cold', amb: 'amb_snow', sfx: [{ id: 'ele_steps', at: 0.4, vol: 0.5 }, { id: 'elephant', at: 3.2, vol: 0.45 }],
    props: [ELE([-300, 420], 1010, 0.9, { color: AMBER }), ELE([-900, -180], 1030, 0.75, { color: WINE })],
    actors: [...row('csol', 900, 3, 170, 1080, 1.0, { eyes: 'worried', mouth: 'wavy' }, 140), A('mahout', [-200, 520], 1080, 1.0, { walk: true, eyes: 'worried' })] },
    'ปลายปี 218 ก่อนคริสตกาล บนเทือกเขาแอลป์ที่หิมะเริ่มตก', 'กองทัพหลายหมื่นคน กำลังเดินขึ้นช่องเขาที่แคบและสูงชัน', 'และที่เดินอยู่ท่ามกลางพวกเขา คือช้างศึกหลายสิบเชือก'),
  S('alps', { cam: { z: [1.04, 1.12], f: [760, 700] }, amb: 'amb_mtn', actors: [A('hannibal', 760, 1080, 1.35, { eyes: 'determined' })] },
    'คนที่พาทุกคนมาที่นี่ คือแม่ทัพหนุ่มอายุราว 29 ปี ชื่อฮันนิบาล', 'เขาเลือกเส้นทางที่ศัตรูคิดว่า ไม่มีกองทัพไหนผ่านได้', 'คำถามคือ ทำไมต้องเลือกทางที่ยากที่สุด'),
  S('black', { title: true, hold: 3.5, sfx: [{ id: 'epic_hit', at: 0 }] }),

  // ================= CH1: TWO POWERS =================
  S('card', { rule: ['คาร์เธจ ปะทะ โรม', 'สองมหาอำนาจ\nแห่งทะเลเมดิเตอร์เรเนียน'], sfx: [{ id: 'page', at: 0 }], hold: 2.0, music: 'm_ancient' }),
  S('med_rome', { cam: { z: [1.0, 1.08] }, amb: 'amb_map', sfx: [{ id: 'unroll', at: 0 }] },
    'คาร์เธจเป็นนครรัฐการค้าทางทะเล ตั้งอยู่ทางเหนือของแอฟริกา แถวประเทศตูนิเซียในปัจจุบัน', 'ส่วนโรม กำลังขยายอำนาจไปทั่วคาบสมุทรอิตาลี', 'ทั้งสองเคยรบกันมาแล้วครั้งหนึ่ง และคาร์เธจเป็นฝ่ายแพ้ ต้องเสียเกาะซิซิลีไป'),
  S('carthage_hall', { cam: { z: [1.0, 1.08], f: [960, 700] }, amb: 'amb_hall', sfx: [{ id: 'fire', at: 0.2, vol: 0.4 }],
    actors: [A('hamilcar', 640, 1080, 1.4, { armR: 'point' }), A('hannibal_kid', 1260, 1080, 1.0, { flip: true })] },
    'นักประวัติศาสตร์กรีกชื่อโพลีบิอุส เล่าว่า', 'ตอนฮันนิบาลอายุเพียงเก้าขวบ ฮามิลการ์ผู้เป็นพ่อ พาเขาไปที่แท่นบูชา', 'และให้สาบานว่า จะไม่มีวันเป็นมิตรกับโรม', 'เรื่องนี้ฮันนิบาลเล่าเองในภายหลัง แต่เราก็ไม่อาจรู้ได้ว่าถูกเติมแต่งไปมากแค่ไหน'),

  // ================= CH2: THE PLAN =================
  S('card', { rule: ['แผนที่ไม่มีใครคาดคิด', 'เดินทัพทางบก\nจากสเปนไปอิตาลี'], sfx: [{ id: 'page', at: 0 }, { id: 'hmm', at: 0.6, vol: 0.4 }], hold: 2.0, music: 'm_doc' }),
  S('senate', { cam: { z: [1.0, 1.06] }, amb: 'amb_senate', actors: [A('senator', 640, 1080, 1.3), A('senator2', 1000, 1080, 1.3, { armR: 'point' }), A('consul', 1360, 1080, 1.3, { flip: true })] },
    'ปี 219 ก่อนคริสตกาล ฮันนิบาลยึดเมืองซากุนตุมในสเปน ซึ่งเป็นพันธมิตรของโรม', 'สงครามครั้งที่สองจึงเริ่มขึ้น', 'โรมคุมทะเลไว้ได้ จึงคาดว่าจะได้รบในสเปน หรือไม่ก็บุกไปถึงแอฟริกา', 'ไม่มีใครคิดว่า ศัตรูจะเดินเท้ามาถึงอิตาลี'),
  S('med_route', { cam: { z: [1.15, 1.25], f: [520, 520] }, amb: 'amb_map', sfx: [{ id: 'unroll', at: 0 }, { id: 'march', at: 1.6, vol: 0.4 }],
    props: [route(R_MARCH, { from: 0.03, to: 0.98, color: '#b23a2a' })], actors: [onMap('hannibal', C.cartagena)] },
    'ฤดูใบไม้ผลิปี 218 ก่อนคริสตกาล ฮันนิบาลออกจากเมืองคาร์เธจใหม่ในสเปน', 'ข้ามเทือกเขาพิเรนีส ผ่านดินแดนกอล ซึ่งก็คือฝรั่งเศสในปัจจุบัน', 'เป้าหมายคือ ข้ามเทือกเขาแอลป์ แล้วโจมตีโรมจากทางเหนือ'),

  // ================= CH3: THE RHONE =================
  S('card', { rule: ['ด่านแรก', 'ข้ามแม่น้ำโรน'], sfx: [{ id: 'page', at: 0 }], hold: 1.8, music: 'm_epic' }),
  S('rhone_raft', { cam: { z: [1.0, 1.08] }, amb: 'amb_river', sfx: [{ id: 'elephant', at: 1.2, vol: 0.5 }, { id: 'splash', at: 4.0, vol: 0.4 }],
    props: [ELE(760, 830, 0.7, { color: AMBER }), ELE(1180, 830, 0.7, { color: WINE, flip: true })], actors: [A('mahout', 960, 840, 0.75, { armR: 'wave' }), A('csol', 300, 1080, 1.1), A('iber', 1640, 1080, 1.1, { flip: true, eyes: 'wide', mouth: 'o' })] },
    'ปัญหาแรกคือ แม่น้ำโรนที่กว้างและไหลเชี่ยว', 'ช้างไม่ยอมลงน้ำ ทหารจึงต่อแพขนาดใหญ่ แล้วปูดินกับหญ้าทับไว้', 'ให้ช้างรู้สึกเหมือนยังเดินอยู่บนพื้นดิน', 'โพลีบิอุสเล่าว่า บางเชือกตกใจจนตกน้ำ แต่ก็ลุยน้ำจนข้ามไปได้'),

  // ================= CH4: THE ALPS =================
  S('card', { rule: ['เทือกเขาแอลป์', 'ราว 15 วัน\nบนเส้นทางที่โหดที่สุด'], sfx: [{ id: 'page', at: 0 }, { id: 'horn', at: 0.5, vol: 0.4 }], hold: 2.0, music: 'm_cold' }),
  S('alps', { cam: { z: [1.0, 1.08] }, amb: 'amb_mtn', sfx: [{ id: 'march', at: 0.2, vol: 0.4 }, { id: 'rocks', at: 4.5, vol: 0.5 }],
    props: [ELE([200, 700], 1010, 0.85, { color: AMBER })], actors: [...row('csol', 1050, 3, 160, 1080, 1.0, {}, 120), A('gaul', 240, 660, 0.75), A('gaul', 460, 660, 0.7)] },
    'ทัพของฮันนิบาลขึ้นเขาในช่วงปลายฤดูใบไม้ร่วง', 'ชนเผ่าที่อาศัยอยู่บนเขาคอยดักซุ่มโจมตี และกลิ้งหินลงมาจากหน้าผา', 'ทั้งคน ม้า และสัตว์บรรทุกของ พลัดตกลงไปในหุบเหวจำนวนมาก'),
  S('alps_snow', { cam: { z: [1.06, 1.14], f: [960, 760] }, amb: 'amb_snow', actors: [A('csol', 640, 1080, 1.25, { eyes: 'sad', mouth: 'wavy' }), A('iber', 960, 1080, 1.25, { eyes: 'worried', mouth: 'wavy' }), A('mahout', 1280, 1080, 1.2, { flip: true, eyes: 'sad', mouth: 'flat' })] },
    'ยิ่งขึ้นสูง อากาศก็ยิ่งหนาว และหิมะก็เริ่มปกคลุมทางเดิน', 'ทหารจำนวนมากมาจากแอฟริกาและสเปน ไม่เคยเจอหิมะมาก่อนในชีวิต', 'อาหารก็ร่อยหรอลงทุกวัน ทั้งสำหรับคน และสำหรับช้าง'),
  S('alps_summit', { cam: { z: [1.0, 1.1], f: [960, 640] }, music: 'm_hope', amb: 'amb_mtn',
    actors: [A('hannibal', 760, 1080, 1.35, { armR: 'point' }), A('csol', 1120, 1080, 1.15, { flip: true, eyes: 'wide', mouth: 'o' }), A('iber', 1380, 1080, 1.1, { flip: true, eyes: 'happy', mouth: 'smile' })] },
    'เมื่อถึงยอดช่องเขา ฮันนิบาลชี้ให้ทหารดูที่ราบสีเขียวเบื้องล่าง', 'นั่นคืออิตาลี', 'ตามบันทึกของโพลีบิอุส เขาบอกทหารว่า ที่ข้ามมาได้ ก็เหมือนข้ามกำแพงเมืองโรมมาแล้ว'),
  S('alps_rock', { cam: { z: [1.0, 1.08] }, music: 'm_cold', amb: 'amb_mtn', sfx: [{ id: 'chisel', at: 0.4, vol: 0.45 }, { id: 'fire', at: 3.5, vol: 0.35 }],
    actors: [A('csol', 900, 1080, 1.15, { armR: 'point' }), A('iber', 1120, 1080, 1.1, { flip: true, eyes: 'worried' }), A('hannibal', 520, 1080, 1.3)] },
    'แต่ขาลงกลับยากยิ่งกว่า ทางลงชันและลื่น บางช่วงดินถล่มจนทางขาด', 'ลิวี นักประวัติศาสตร์โรมัน เล่าว่า ทหารก่อไฟเผาหินที่ขวางทาง แล้วราดน้ำส้มสายชูให้หินแตก', 'แต่โพลีบิอุสที่เขียนไว้เก่ากว่า เล่าแค่ว่าทหารช่วยกันขุดเจาะทางใหม่', 'นักประวัติศาสตร์หลายคนจึงมองว่า เรื่องน้ำส้มสายชูอาจเป็นการเล่าเติมแต่ง'),

  // ================= CH5: THE PRICE =================
  S('card', { rule: ['ราคาที่ต้องจ่าย', 'ทหารหายไปเกือบครึ่ง'], sfx: [{ id: 'page', at: 0 }], hold: 2.0, music: 'm_sad' }),
  S('italy_winter', { cam: { z: [1.0, 1.08] }, amb: 'amb_plain',
    props: [ELE(1300, 1020, 0.9, { color: AMBER, flip: true })], actors: [RIDE('hannibal', 1300, 1020, 0.9, true), ...row('csol', 260, 3, 170, 1080, 1.0, { eyes: 'sad', mouth: 'flat' })] },
    'ตามตัวเลขของโพลีบิอุส ทัพที่ลงมาถึงอิตาลี เหลือทหารราบราวสองหมื่น และทหารม้าราวหกพัน', 'น้อยกว่าตอนออกเดินทางหลายเท่า', 'ส่วนช้าง ส่วนใหญ่รอดจากเทือกเขามาได้ แต่ทนความหนาวของฤดูหนาวต่อมาไม่ไหว', 'บันทึกเล่าว่า สุดท้ายเหลือเพียงเชือกเดียว ซึ่งฮันนิบาลขี่เดินทางต่อ'),

  // ================= CH6: VICTORIES =================
  S('card', { rule: ['ชนะครั้งแล้วครั้งเล่า', 'เทรเบีย ทราซิเมเน คานเน'], sfx: [{ id: 'page', at: 0 }, { id: 'horn', at: 0.5, vol: 0.4 }], hold: 2.0, music: 'm_epic' }),
  S('med_italy', { cam: { z: [1.2, 1.3], f: [1240, 400] }, amb: 'amb_map', sfx: [{ id: 'march', at: 0.6, vol: 0.4 }],
    props: [route(R_ITALY, { from: 0.03, to: 0.98, color: '#b23a2a' })], actors: [onMap('hannibal', C.trebia)] },
    'แม้ทัพจะเล็กลง แต่ฮันนิบาลก็ชนะโรมได้หลายครั้งติดกัน', 'ที่แม่น้ำเทรเบีย ในฤดูหนาวปีเดียวกัน', 'และอีกปีต่อมา ที่ทะเลสาบทราซิเมเน'),
  S('italy_fog', { cam: { z: [1.0, 1.08] }, amb: 'amb_fog', actors: [...row('rsol', 300, 4, 150, 1080, 1.0, { eyes: 'worried' }, 160), A('csol', 1500, 700, 0.7, { flip: true }), A('csol', 1700, 720, 0.7, { flip: true })] },
    'ที่ทราซิเมเน เขาซ่อนทหารไว้บนเนินเขาริมทะเลสาบ ในเช้าที่หมอกลงหนา', 'ทัพโรมันเดินเข้ามาโดยมองไม่เห็นว่ามีใครรออยู่', 'ปีถัดมา ที่เมืองคานเน เขาใช้ทัพที่น้อยกว่า โอบล้อมทัพโรมันที่ใหญ่กว่าได้ทั้งหมด', 'ศึกคานเนจึงกลายเป็นตัวอย่างที่โรงเรียนการทหารทั่วโลก ยังศึกษากันจนถึงวันนี้'),

  // ================= CH7: WHY NOT ROME? =================
  S('card', { rule: ['ชนะทุกศึก', 'แต่แพ้สงคราม?'], sfx: [{ id: 'page', at: 0 }, { id: 'hmm', at: 0.6, vol: 0.4 }], hold: 2.0, music: 'm_doc' }),
  S('italy_summer', { cam: { z: [1.0, 1.08] }, amb: 'amb_plain', actors: [A('hannibal', 760, 1080, 1.35, { eyes: 'worried' }), A('csol', 1180, 1080, 1.2, { flip: true, armR: 'point' })] },
    'หลังคานเน หลายคนคิดว่าฮันนิบาลจะบุกเมืองโรมทันที แต่เขาไม่ได้ทำ', 'ลิวีเล่าว่า นายทหารคนหนึ่งพูดกับเขาว่า ท่านรู้วิธีชนะ แต่ไม่รู้วิธีใช้ชัยชนะ', 'แต่นักประวัติศาสตร์อีกฝั่งชี้ว่า โรมมีกำแพงแข็งแรง และทัพของเขาไม่มีเครื่องมือล้อมเมือง', 'การบุกโรมตอนนั้น อาจเป็นการเสี่ยงที่เกินตัวก็ได้'),
  S('med_zama', { cam: { z: [1.1, 1.2], f: [1300, 700] }, amb: 'amb_map', sfx: [{ id: 'unroll', at: 0 }],
    props: [route(R_HOME, { from: 0.03, to: 0.98, color: '#b23a2a' })], actors: [onMap('hannibal', C.cannae), onMap('scipio', C.zama, { flip: true })] },
    'ฮันนิบาลอยู่ในอิตาลีนานราว 15 ปี โดยที่โรมไม่ยอมแพ้', 'จนแม่ทัพโรมันชื่อสคิปิโอ ยกทัพไปบุกแอฟริกาแทน', 'คาร์เธจจึงต้องเรียกฮันนิบาลกลับบ้าน', 'ปี 202 ก่อนคริสตกาล ที่เมืองซามา ฮันนิบาลพ่ายแพ้ให้สคิปิโอ และสงครามก็จบลง'),

  // ================= CH8: THE EVIDENCE =================
  S('card', { rule: ['อีกมุมหนึ่งของหลักฐาน', 'ข้ามช่องเขาไหนกันแน่?'], sfx: [{ id: 'page', at: 0 }, { id: 'hmm', at: 0.6, vol: 0.4 }], hold: 2.0, music: 'm_doc' }),
  S('alps_today', { cam: { z: [1.0, 1.08] }, amb: 'amb_today', actors: [A('arch', 640, 1080, 1.3, { armR: 'point' }), A('hiker', 1100, 1080, 1.2, { flip: true, eyes: 'wide', mouth: 'o' })] },
    'จนถึงวันนี้ ยังไม่มีใครรู้แน่ชัดว่า ฮันนิบาลข้ามแอลป์ตรงช่องเขาไหน', 'มีผู้เสนอไว้หลายแห่ง ทั้งช่องเขาโกลดูกลาปีเย มงต์เซนี และโกลเดอลาทราแวร์แซ็ต', 'ปี 2016 ทีมนักวิทยาศาสตร์พบชั้นดินที่มีมูลสัตว์จำนวนมาก ใกล้ช่องเขาทราแวร์แซ็ต อายุราวช่วงเวลาเดียวกัน', 'แต่นักวิชาการอีกหลายคน ยังเห็นว่าหลักฐานนี้ ไม่พอจะสรุปได้'),
  S('alps_today', { cam: { z: [1.06, 1.12], f: [760, 700] }, amb: 'amb_today', actors: [A('arch', 760, 1080, 1.35, { eyes: 'determined' })] },
    'แม้แต่ตัวช้างเอง ก็ยังถกเถียงกัน', 'ส่วนใหญ่เชื่อว่าเป็นช้างป่าแอฟริกาเหนือ ซึ่งสูญพันธุ์ไปแล้ว', 'แต่บางคนคิดว่า อาจมีช้างเอเชียปนอยู่ด้วย อย่างน้อยหนึ่งเชือก'),

  // ================= OUTRO =================
  S('alps_summit', { cam: { z: [1.06, 1.16], f: [960, 600] }, dof: true, music: 'm_hope', amb: 'amb_mtn', actors: [A('hannibal', 960, 1080, 1.3)] },
    'ฮันนิบาลไม่ได้ชนะสงคราม', 'แต่การพาช้างข้ามเทือกเขาแอลป์ ทำให้ชื่อของเขา ถูกจดจำมานานกว่าสองพันปี', 'ในฐานะแม่ทัพที่กล้าเลือกทาง ที่ไม่มีใครคิดว่าจะเป็นไปได้'),
  S('card', { endcard: true, hold: 1.0 },
    'ถ้าคุณเป็นฮันนิบาล หลังชนะที่คานเน', 'จะบุกโรมทันที หรือรอให้พร้อมก่อน คอมเมนต์บอกกันหน่อย'),
  S('black', { hold: 3, sfx: [{ id: 'horn', at: 0.3, vol: 0.35 }] }),
];
