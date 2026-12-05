// Episode 42: "กฎ 7 ข้อ ของกระท่อมเฝ้าไร่อ้อย" — fictional Thai horror story (non-graphic), rules series.
// { t, voice: 'yai' } = the eerie voice from outside the hut.

export const META = {
  title: 'กฎ 7 ข้อ ของกระท่อมเฝ้าไร่อ้อย',
  disclaimer: 'เรื่องนี้เป็นเรื่องแต่ง ตัวละคร สถานที่ และเหตุการณ์ไม่มีอยู่จริง',
  endcard: ['ถ้าเป็นคุณ', 'จะเปิดประตูไหม?'],
  fps: 30,
};

export const SFX = {
  amb_day:   { prompt: 'rural Thai sugarcane field in the afternoon, wind rustling tall cane leaves, birds, distant tractor, no music', dur: 22, loop: true },
  amb_night: { prompt: 'sugarcane field at night, wind rustling dry cane leaves, crickets, frogs far away, eerie, no music', dur: 22, loop: true },
  amb_hut:   { prompt: 'inside a small wooden hut at night, creaking bamboo floor, wind outside, oil lamp hiss, no music', dur: 22, loop: true },
  amb_dawn:  { prompt: 'countryside at dawn, roosters crowing, birds, gentle breeze in cane, no music', dur: 20, loop: true },
  rustle:    { prompt: 'something moving through tall dry sugarcane, leaves rustling close, then stopping', dur: 3 },
  call:      { prompt: 'faint man voice calling a name from far away in a field at night, eerie, unintelligible', dur: 3 },
  knock:     { prompt: 'slow knocking on a wooden stair post, seven knocks, eerie', dur: 5 },
  crack:     { prompt: 'single sugarcane stalk snapping in the dark', dur: 1.5 },
  truck:     { prompt: 'old pickup truck arriving on a dirt road, engine then stopping', dur: 4 },
  rooster:   { prompt: 'single rooster crowing at dawn', dur: 3 },
  hit:       { prompt: 'deep cinematic horror impact boom with a short reverb tail', dur: 3 },
  riser:     { prompt: 'slow tense horror riser, dissonant strings swelling, ends abruptly', dur: 5 },
  page:      { prompt: 'old paper card flipping onto a wooden table, single soft paper sound', dur: 1.5 },
  title_hit: { prompt: 'cinematic horror title hit, low boom with dry leaves rushing', dur: 4 },
};

export const MUSIC = {
  m_rural:   'calm rural Thai afternoon music, soft phin and light percussion, peaceful, no vocals',
  m_mystery: 'slow dark ambient horror underscore, low drone, sparse plucked notes, quiet, no vocals',
  m_tension: 'quiet creeping horror tension underscore, low string drones, dissonant swells, no vocals',
  m_climax:  'intense but restrained horror climax underscore, pulsing low strings, heartbeat drum, rising tension, no vocals',
  m_sad:     'gentle bittersweet Thai melody on khim and soft strings, warm and a little sad, no vocals',
};

const A = (id, x, y, s = 1.5, o = {}) => ({ id, x, y, s, ...o });
const S = (loc, spec, ...lines) => ({ loc, ...spec, lines });
const lung = (t) => ({ t, who: 'lung' });
const yam = (t) => ({ t, who: 'yam' });
const voice = (t) => ({ t, voice: 'yai' });
const scared = (o = {}) => ({ eyes: 'wide', mouth: 'flat', ...o });

export const SHOTS = [
  // ================= HOOK =================
  S('cane_light', { cam: { z: [1.0, 1.1], f: [700, 500] }, music: 'm_mystery', amb: 'amb_night', sfx: [{ id: 'rustle', at: 1.2, vol: 0.4 }] },
    'กลางไร่อ้อยตอนเที่ยงคืน มีแสงตะเกียงดวงหนึ่ง ค่อย ๆ เดินอยู่ระหว่างแถวอ้อย', 'แต่คืนนั้น นอกจากก้องที่นั่งเฝ้าอยู่บนกระท่อม ไม่มีใครอยู่ในไร่นี้เลย'),
  S('black', {}, 'ก้องเป็นนักศึกษาที่รับจ็อบช่วงปิดเทอม เฝ้าไร่อ้อยของลุงคนหนึ่ง เจ็ดคืนก่อนวันตัดอ้อย'),
  S('black', { title: true, hold: 3.5, sfx: [{ id: 'title_hit', at: 0 }] }),

  // ================= CH1: ARRIVAL =================
  S('cane_dusk', { cam: { z: [1.0, 1.06] }, music: 'm_rural', amb: 'amb_day',
    actors: [A('kong', 600, 1080, 1.2, { eyes: 'happy', mouth: 'smile' }), A('lung', 950, 1080, 1.25, { flip: true, armR: 'point' })] },
    'งานดูง่ายมาก แค่นอนเฝ้าบนกระท่อมกลางไร่ คอยดูว่าไม่มีใครมาขโมยอ้อย หรือจุดไฟเผาไร่', 'ก่อนลุงขับรถกลับบ้าน ลุงยื่นกระดาษพับไว้ให้แผ่นหนึ่ง', lung('อ่านให้จบ แล้วทำตามทุกข้อ คนเฝ้าคนก่อน เขาไม่ได้ทำ')),

  // ================= CH2: THE RULES =================
  S('card', { rule: ['กฎของกระท่อมเฝ้าไร่', '7 คืนก่อนตัดอ้อย'], sfx: [{ id: 'page', at: 0 }], hold: 2.4, music: 'm_mystery' }),
  S('card', { rule: [1, 'ถ้ามีเสียงเรียกชื่อคุณ\nมาจากในไร่อ้อย\nห้ามขานรับ'], sfx: [{ id: 'page', at: 0 }, { id: 'call', at: 0.8, vol: 0.3 }], hold: 2.6 }),
  S('card', { rule: [2, 'ถ้าเห็นแสงตะเกียง\nเดินอยู่ในไร่\nห้ามเดินตามไป'], sfx: [{ id: 'page', at: 0 }], hold: 2.6 }),
  S('card', { rule: [3, 'ถ้ามีอ้อยหักวางไว้\nที่หัวบันได\nห้ามกิน'], sfx: [{ id: 'page', at: 0 }], hold: 2.6 }),
  S('card', { rule: [4, 'ถ้ามีคนมาขอน้ำตอนดึก\nให้วางขันน้ำไว้ที่บันได\nห้ามยื่นให้กับมือ'], sfx: [{ id: 'page', at: 0 }], hold: 2.6 }),
  S('card', { rule: [5, 'ห้ามจุดไฟทุกชนิดในไร่\nยกเว้นตะเกียงในกระท่อม'], sfx: [{ id: 'page', at: 0 }], hold: 2.6 }),
  S('card', { rule: [6, 'ถ้าเห็นคนใส่หมวกสาน\nยืนอยู่ใต้กระท่อม\nไม่ต้องกลัว ปล่อยเขาไว้'], sfx: [{ id: 'page', at: 0 }], hold: 2.6 }),
  S('card', { rule: [7, 'คืนสุดท้าย ถ้ามีเสียงเคาะ\nเสาบันไดเจ็ดครั้ง\nห้ามเปิดประตูจนไก่ขัน'], sfx: [{ id: 'page', at: 0 }, { id: 'hit', at: 0.6, vol: 0.4 }], hold: 2.8 }),

  // ================= CH3: FIRST NIGHTS =================
  S('cane_hut', { cam: { z: [1.0, 1.08] }, music: 'm_tension', amb: 'amb_hut', sfx: [{ id: 'call', at: 2.0, vol: 0.45 }],
    actors: [A('kong', 1100, 1080, 1.2, scared())] },
    'คืนแรก ราวตีหนึ่ง มีเสียงผู้ชายเรียกชื่อก้องมาจากในไร่อ้อย', voice('ก้อง ก้องเอ๊ย ลงมาช่วยลุงหน่อย'), 'เสียงนั้นเหมือนเสียงลุงเจ้าของไร่ แต่ลุงกลับบ้านไปตั้งแต่หัวค่ำแล้ว ก้องกัดฟันไม่ขานรับ'),
  S('cane_light', { cam: { z: [1.04, 1.14], f: [600, 520] }, amb: 'amb_night', sfx: [{ id: 'rustle', at: 0.8, vol: 0.4 }] },
    'คืนที่สาม มีแสงตะเกียงดวงหนึ่งเดินวนอยู่ในไร่ ช้า ๆ เหมือนกำลังหาอะไรบางอย่าง', 'มันวนอยู่อย่างนั้นทั้งคืน และทุกรอบที่วน มันเข้ามาใกล้กระท่อมมากขึ้นอีกนิด'),
  S('cane_night', { cam: { z: [1.0, 1.08], f: [1500, 800] }, amb: 'amb_night', sfx: [{ id: 'crack', at: 0.6, vol: 0.5 }],
    actors: [A('kong', 1500, 1080, 1.1, scared({ sweat: true }))] },
    'เช้าวันที่สี่ มีอ้อยลำหนึ่งหักครึ่งวางอยู่ที่หัวบันได เปลือกยังสด เหมือนเพิ่งหักมาเมื่อครู่', 'ก้องคอแห้งมาทั้งคืน แต่เขาโยนมันทิ้งลงไปในไร่ โดยไม่แม้แต่จะชิม'),

  // ================= CH4: THE MAN IN THE STRAW HAT =================
  S('cane_night', { cam: { z: [1.04, 1.12], f: [1300, 800] }, music: 'm_tension', amb: 'amb_night',
    actors: [A('yam', 1300, 1080, 1.15, { flip: true })] },
    'คืนที่ห้า ก้องชะโงกมองลงไปใต้กระท่อม', 'มีชายแก่ใส่หมวกสานยืนนิ่งอยู่ใต้พื้น หันหน้าออกไปทางไร่อ้อย เหมือนกำลังเฝ้ายามแทนเขา', 'ก้องนึกถึงกฎข้อหก เขาค่อย ๆ ถอยกลับเข้าไปข้างใน แล้วปล่อยชายคนนั้นไว้อย่างนั้น'),
  S('cane_hut', { cam: { z: [1.0, 1.08] }, amb: 'amb_hut', sfx: [{ id: 'riser', at: 2.0, vol: 0.3 }],
    actors: [A('kong', 900, 1080, 1.2, scared())] },
    'คืนที่หก มีเสียงแหบ ๆ ดังขึ้นที่ตีนบันได', voice('ขอน้ำกินหน่อยเถอะ คอแห้งเหลือเกิน ยื่นมาให้หน่อย'), 'ก้องตักน้ำใส่ขัน แล้ววางไว้ที่บันไดขั้นบนสุด โดยไม่ยื่นมือออกไป', 'เช้ามา ขันน้ำว่างเปล่า แต่ไม่มีรอยเท้าขึ้นมาบนบันไดเลยสักรอย'),

  // ================= CH5: THE LAST NIGHT =================
  S('cane_hut', { cam: { z: [1.04, 1.14], f: [960, 700] }, music: 'm_climax', amb: 'amb_hut', sfx: [{ id: 'knock', at: 0.6, vol: 0.6 }, { id: 'hit', at: 6.0, vol: 0.5 }],
    actors: [A('kong', 900, 1080, 1.2, scared({ sweat: true }))] },
    'คืนสุดท้ายก่อนตัดอ้อย ตีสามตรง มีเสียงเคาะเสาบันได', 'หนึ่ง สอง สาม สี่ ห้า หก เจ็ด', voice('ก้อง เปิดประตูเร็ว ไฟไหม้ไร่แล้ว ลงมาช่วยลุงดับไฟเร็ว'), 'ก้องได้กลิ่นควันลอยมาจริง ๆ'),
  S('cane_night', { cam: { z: [1.06, 1.16], f: [1400, 760] }, amb: 'amb_night', sfx: [{ id: 'rustle', at: 0.5, vol: 0.5 }],
    actors: [A('yam', 1350, 1080, 1.2, { flip: true, armR: 'point' })] },
    'มือของก้องจับกลอนประตูไว้แล้ว แต่จากช่องไม้ เขาเห็นชายแก่ใส่หมวกสานยืนขวางอยู่ที่ตีนบันได', yam('อย่าลงมานะไอ้หนู ไฟมันไม่มีจริง คืนที่ไฟมีจริง ข้าลงไปแล้วไม่ได้ขึ้นมาอีกเลย'), 'เสียงเคาะเงียบไป กลิ่นควันหายไป เหลือแค่เสียงลมพัดใบอ้อย จนไก่ขัน'),

  // ================= CH6: MORNING =================
  S('cane_dawn', { cam: { z: [1.0, 1.08] }, music: 'm_sad', amb: 'amb_dawn', sfx: [{ id: 'rooster', at: 0.3, vol: 0.5 }, { id: 'truck', at: 2.0, vol: 0.4 }],
    actors: [A('lung', 700, 1080, 1.25), A('kong', 1050, 1080, 1.2, { flip: true, eyes: 'wide', mouth: 'o' })] },
    'เช้านั้นลุงขับรถมาพร้อมคนงานตัดอ้อย ไร่ทั้งไร่ยังเขียวสด ไม่มีรอยไฟไหม้เลยสักนิด', 'ลุงบอกว่าเมื่อคืนนอนหลับอยู่ที่บ้านทั้งคืน ไม่ได้ออกมาไหนเลย', lung('ส่วนตาแก่หมวกสาน คือลุงแย้ม คนเฝ้าไร่คนเก่า เขาหายไปในคืนที่ไร่ไฟไหม้ เมื่อสิบปีก่อน'), lung('ตั้งแต่นั้นมา ทุกปีก่อนตัดอ้อย เขาก็ยังมาเฝ้าไร่อยู่ทุกคืน')),
  S('cane_dawn', { cam: { z: [1.06, 1.18], f: [1420, 680] }, dof: true, amb: 'amb_dawn', sfx: [{ id: 'hit', at: 2.5, vol: 0.35 }] },
    'ก่อนกลับ ก้องปีนขึ้นไปเก็บของบนกระท่อมเป็นครั้งสุดท้าย', 'ที่บันไดขั้นบนสุด ขันน้ำใบนั้นถูกตักน้ำไว้เต็มขัน', 'ข้าง ๆ มีหมวกสานเก่า ๆ ใบหนึ่ง วางไว้ เหมือนฝากให้คนเฝ้าคนต่อไป'),
  S('card', { endcard: true, hold: 1.0 },
    'ถ้าเป็นคุณ ได้กลิ่นควันแบบนั้น จะเปิดประตูไหม', 'หรือแถวบ้านคุณมีกฎแปลก ๆ ของไร่หรือนาบ้างหรือเปล่า คอมเมนต์เล่าให้ฟังหน่อย'),
  S('black', { hold: 3, sfx: [{ id: 'knock', at: 0.3, vol: 0.3 }] }),
];
