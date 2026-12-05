// Episode 22: "กฎ 7 ข้อ ของลานกางเต็นท์บนดอย" — fictional Thai horror story (non-graphic), rules series.
// { t, voice: 'yai', who } = the ranger / the fifth voice; { t, who } animates with the narrator voice.

export const META = {
  title: 'กฎ 7 ข้อ ของลานกางเต็นท์บนดอย',
  disclaimer: 'เรื่องนี้เป็นเรื่องแต่ง ตัวละคร สถานที่ และเหตุการณ์ไม่มีอยู่จริง',
  endcard: ['ถ้าเป็นคุณ', 'จะนับเต็นท์ไหม?'],
  fps: 30,
};

export const SFX = {
  amb_day:   { prompt: 'mountain campsite in the afternoon, wind through pine trees, birds, distant laughter, no music', dur: 22, loop: true },
  amb_night: { prompt: 'mountain forest at night, crickets, gentle cold wind in pines, a crackling campfire nearby, no music', dur: 22, loop: true },
  amb_tent:  { prompt: 'inside a tent at night, nylon fabric rustling softly in the wind, crickets outside, very quiet, no music', dur: 22, loop: true },
  amb_dawn:  { prompt: 'mountain at dawn, birds waking, soft wind, mist, calm, no music', dur: 20, loop: true },
  zip:       { prompt: 'tent zipper being opened slowly from outside', dur: 3 },
  zip_stop:  { prompt: 'a tent zipper pulled a little then stopping suddenly', dur: 2 },
  steps:     { prompt: 'slow footsteps on dry leaves and grass circling around a tent at night', dur: 5 },
  fire:      { prompt: 'campfire crackling then flaring with a soft whoosh', dur: 3 },
  fire_out:  { prompt: 'campfire suddenly dying out with a hiss, then silence', dur: 3 },
  shutter:   { prompt: 'phone camera shutter click', dur: 1 },
  knock:     { prompt: 'soft tapping on tent fabric from outside, three times', dur: 2 },
  car:       { prompt: 'pickup truck engine starting and driving away on a dirt road', dur: 4 },
  hit:       { prompt: 'deep cinematic horror impact boom with a short reverb tail', dur: 3 },
  riser:     { prompt: 'slow tense horror riser, dissonant strings swelling, ends abruptly', dur: 5 },
  page:      { prompt: 'old paper card flipping onto a wooden table, single soft paper sound', dur: 1.5 },
  title_hit: { prompt: 'cinematic horror title hit, low boom with whispering reverse swell', dur: 4 },
  whisper:   { prompt: 'faint breathy unintelligible whisper very close behind the listener, eerie', dur: 3 },
};

export const MUSIC = {
  m_mystery: 'slow dark ambient horror underscore, low drone, wind-like textures, sparse and quiet, no vocals',
  m_warm:    'gentle acoustic guitar campfire music, warm and friendly, slow, no vocals',
  m_tension: 'quiet creeping horror tension underscore, low string drones, dissonant swells, no vocals',
  m_climax:  'intense but restrained horror climax underscore, pulsing low strings, heartbeat drum, rising tension, no vocals',
  m_sad:     'quiet melancholic piano, slow, with an unsettling low note at the very end, no vocals',
};

const A = (id, x, y, s = 1.5, o = {}) => ({ id, x, y, s, ...o });
const S = (loc, spec, ...lines) => ({ loc, ...spec, lines });
const ranger = (t) => ({ t, voice: 'yai', who: 'ranger' });
const fifth = (t) => ({ t, voice: 'yai', who: 'extra' });
const khao = (t) => ({ t, who: 'khao' });
const tum = (t) => ({ t, who: 'tum' });
const ploy = (t) => ({ t, who: 'ploy' });
const scared = (o = {}) => ({ eyes: 'wide', mouth: 'flat', ...o });
const gang = (o = {}, y = 1080) => [A('khao', 560, y, 1.2, o), A('ploy', 800, y, 1.15, o), A('tum', 1120, y, 1.2, { flip: true, ...o }), A('nam', 1360, y, 1.15, { flip: true, ...o })];

export const SHOTS = [
  // ================= HOOK =================
  S('camp_n', { cam: { z: [1.0, 1.1] }, music: 'm_mystery', amb: 'amb_night', sfx: [{ id: 'fire', at: 0.6, vol: 0.4 }] },
    'บนดอยสูงแห่งหนึ่งทางภาคเหนือ มีลานกางเต็นท์เล็ก ๆ ที่วิวสวยที่สุดในละแวกนั้น', 'แต่ที่ป้ายหน้าลาน มีกฎแปลก ๆ เขียนไว้เจ็ดข้อ', 'และข้อแรกเขียนว่า ห้ามนับเต็นท์ หลังสี่ทุ่ม'),
  S('black', {}, 'เรื่องนี้เกิดขึ้นกับข้าว และเพื่อนอีกสามคน ในทริปกางเต็นท์ปลายปีครั้งหนึ่ง'),
  S('black', { title: true, hold: 3.5, sfx: [{ id: 'title_hit', at: 0 }] }),

  // ================= CH1: ARRIVAL =================
  S('camp_day', { cam: { z: [1.0, 1.06] }, music: 'm_warm', amb: 'amb_day', actors: gang({ eyes: 'happy', mouth: 'smile' }) },
    'บ่ายวันนั้น ข้าว พลอย ตั้ม และน้ำ ขับรถขึ้นมาถึงลานกางเต็นท์ดอยผาหมอก', 'ทั้งสี่คนกางเต็นท์คนละหลัง เรียงกันรอบกองไฟ', 'มีกันแค่สี่คน สี่เต็นท์ ทั้งลาน'),
  S('camp_day', { cam: { z: [1.06, 1.14], f: [1300, 600] }, actors: [A('ranger', 1500, 1080, 1.25, { flip: true }), A('khao', 1100, 1080, 1.2)] },
    'ก่อนลุงเจ้าหน้าที่จะลงเขา แกยื่นกระดาษแผ่นหนึ่งให้', ranger('คืนนี้มีกลุ่มพวกหนูกลุ่มเดียว อ่านกฎให้ดีนะ'), ranger('ทำตามทุกข้อ แล้วพรุ่งนี้เช้าค่อยเจอกัน')),

  // ================= CH2: THE RULES =================
  S('card', { rule: ['กฎของลานกางเต็นท์', 'ผู้ที่ค้างคืนที่ดอยผาหมอก\nโปรดปฏิบัติตามกฎ 7 ข้อ'], sfx: [{ id: 'page', at: 0 }], hold: 2.0, music: 'm_mystery' }),
  S('card', { rule: [1, 'ห้ามนับเต็นท์หลังสี่ทุ่ม\nไม่ว่าจะเห็นกี่หลังก็ตาม'], sfx: [{ id: 'page', at: 0 }, { id: 'steps', at: 1.2, vol: 0.35 }], hold: 2.2 }),
  S('card', { rule: [2, 'ห้ามถ่ายรูปหมู่หลังพระอาทิตย์ตก'], sfx: [{ id: 'page', at: 0 }, { id: 'shutter', at: 1.2, vol: 0.4 }], hold: 2.0 }),
  S('card', { rule: [3, 'ถ้ากองไฟเปลี่ยนเป็นสีฟ้า\nให้ทุกคนเข้าเต็นท์ของตัวเองทันที'], sfx: [{ id: 'page', at: 0 }, { id: 'fire', at: 1.2, vol: 0.4 }], hold: 2.4 }),
  S('card', { rule: [4, 'ถ้ามีคนเรียกชื่อคุณหน้าเต็นท์\nให้ถามรหัสที่กลุ่มตกลงกันไว้ก่อน'], sfx: [{ id: 'page', at: 0 }, { id: 'knock', at: 1.2, vol: 0.4 }], hold: 2.4 }),
  S('card', { rule: [5, 'ถ้าได้ยินเสียงซิปเต็นท์\nถูกเปิดจากข้างนอก\nให้หลับตา แล้วแกล้งหลับ'], sfx: [{ id: 'page', at: 0 }, { id: 'zip', at: 1.2, vol: 0.4 }], hold: 2.6 }),
  S('card', { rule: [6, 'ห้ามเดินเข้าใกล้เต็นท์สีขาว\nที่ไม่มีใครในกลุ่มกาง'], sfx: [{ id: 'page', at: 0 }, { id: 'whisper', at: 1.2, vol: 0.4 }], hold: 2.4 }),
  S('card', { rule: [7, 'ตอนเช้า ถ้านับคนในกลุ่มได้เกิน\nห้ามทัก\nให้เก็บของแล้วลงเขาตามปกติ'], sfx: [{ id: 'page', at: 0 }, { id: 'hit', at: 0.3, vol: 0.6 }], hold: 2.6 }),
  S('camp_dusk', { cam: { z: [1.0, 1.08] }, amb: 'amb_night', actors: gang({ eyes: 'happy', mouth: 'smile' }) },
    tum('กฎอะไรเนี่ย ขู่นักท่องเที่ยวแน่ ๆ'), 'ทุกคนหัวเราะ แล้วตั้มก็ยกมือถือขึ้นมา', tum('มา ถ่ายรูปหมู่ก่อนฟ้ามืด')),
  S('camp_dusk', { cam: { z: [1.06, 1.12] }, sfx: [{ id: 'shutter', at: 2.2, vol: 0.6 }], actors: gang({ eyes: 'happy', mouth: 'smile' }) },
    'พระอาทิตย์เพิ่งลับเหลี่ยมเขาไปพอดี', 'ข้าวนึกถึงกฎข้อสองแวบหนึ่ง แต่ก็ไม่ทันห้าม', 'แชะ'),

  // ================= CH3: THE COUNT =================
  S('camp_n', { cam: { z: [1.0, 1.06] }, music: 'm_tension', amb: 'amb_night', actors: gang({}, 1080) },
    'ตกดึก ทุกคนนั่งล้อมกองไฟ เล่าเรื่องตลกกันจนลืมเวลา', 'จนพลอยลุกไปเข้าห้องน้ำ แล้วเดินกลับมาด้วยหน้าตาแปลก ๆ', ploy('ข้าว เมื่อกี้เรากางกันกี่เต็นท์นะ')),
  S('camp_extra', { cam: { z: [1.0, 1.1], f: [1000, 640] }, sfx: [{ id: 'riser', at: 0.6, vol: 0.4 }], actors: [A('ploy', 700, 1080, 1.2, scared()), A('khao', 1300, 1080, 1.2, scared({ flip: true }))] },
    'ข้าวกำลังจะหันไปนับ แต่ก็นึกขึ้นได้ ตอนนี้เลยสี่ทุ่มมาแล้ว', 'แต่หางตาของเขาก็เห็นจนได้', 'ระหว่างเต็นท์ของพวกเขา มีเต็นท์สีขาวหลังหนึ่งตั้งอยู่ ทั้งที่เมื่อตอนหัวค่ำยังไม่มี'),
  S('camp_blue', { cam: { z: [1.06, 1.14] }, sfx: [{ id: 'fire', at: 0.2, vol: 0.5 }, { id: 'hit', at: 0.4, vol: 0.5 }], actors: gang(scared({ sweat: true })) },
    'แล้วกองไฟตรงหน้า ก็ค่อย ๆ เปลี่ยนเป็นสีฟ้า', khao('เข้าเต็นท์ เดี๋ยวนี้'), 'ก่อนแยกกัน ทั้งสี่คนตกลงรหัสกันไว้ คำว่า ผาหมอก'),

  // ================= CH4: THE TENT =================
  S('tent', { cam: { z: [1.0, 1.06] }, amb: 'amb_tent', actors: [A('khao', 960, 1080, 1.3, scared())] },
    'ในเต็นท์ ข้าวนอนกอดถุงนอน ฟังเสียงลมพัดผ้าเต็นท์'),
  S('tent_shadow', { cam: { z: [1.0, 1.08] }, sfx: [{ id: 'steps', at: 0.4, vol: 0.5 }, { id: 'knock', at: 3.6, vol: 0.5 }], actors: [A('khao', 760, 1080, 1.3, scared())] },
    'ตีหนึ่ง มีเสียงฝีเท้าเดินวนรอบเต็นท์ แล้วหยุดอยู่ข้าง ๆ', fifth('ข้าว ตั้มเองนะ เปิดหน่อย หนาวมาก'), 'เสียงนั้นเหมือนตั้มทุกอย่าง'),
  S('tent_shadow', { cam: { z: [1.08, 1.14], f: [900, 640] }, actors: [A('khao', 760, 1080, 1.3, scared({ sweat: true }))] },
    khao('รหัสล่ะ'), 'ข้างนอกเงียบไปนาน', fifth('รหัสอะไร ข้าว เปิดเถอะ ตั้มเองจริง ๆ')),
  S('tent_zip', { cam: { z: [1.0, 1.1], f: [960, 700] }, music: 'm_climax', sfx: [{ id: 'zip', at: 0.6, vol: 0.6 }, { id: 'zip_stop', at: 3.4, vol: 0.5 }], actors: [A('khao', 700, 1080, 1.3, { eyes: 'closed', mouth: 'flat', sweat: true })] },
    'ข้าวไม่ตอบ แล้วเสียงซิปเต็นท์ก็ค่อย ๆ ถูกรูดเปิดจากข้างนอก', 'เขาหลับตาปี๋ แกล้งหายใจช้า ๆ เหมือนคนหลับ', 'ซิปหยุดอยู่ครึ่งทาง เงาข้างนอกยืนนิ่งอยู่นาน ก่อนจะค่อย ๆ เดินจากไป'),

  // ================= CH5: MORNING =================
  S('camp_dawn_extra', { cam: { z: [1.0, 1.06] }, music: 'm_mystery', amb: 'amb_dawn', actors: [A('khao', 560, 1080, 1.2), A('ploy', 760, 1080, 1.15), A('extra', 960, 1080, 1.15, { op: 0.9 }), A('tum', 1160, 1080, 1.2, { flip: true }), A('nam', 1360, 1080, 1.15, { flip: true })] },
    'เช้ามืด ทุกคนออกมาจากเต็นท์ ปลอดภัยดีทุกคน', 'แต่ตอนยืนเก็บของ ข้าวรู้สึกว่าวงของพวกเขาดูแน่นกว่าเมื่อวาน', 'เขานับในใจ หนึ่ง สอง สาม สี่ ห้า'),
  S('camp_dawn_extra', { cam: { z: [1.06, 1.14], f: [960, 620] }, sfx: [{ id: 'whisper', at: 2.0, vol: 0.4 }], actors: [A('khao', 700, 1080, 1.25, scared()), A('extra', 1060, 1080, 1.2, { op: 0.9, mouth: 'smile' })] },
    'ข้าง ๆ พลอย มีผู้หญิงใส่เสื้อสีขาวยืนยิ้มอยู่ เหมือนเป็นเพื่อนในกลุ่มมาตลอด', 'ไม่มีใครทักเธอ ไม่มีใครถามว่าเธอเป็นใคร', 'ข้าวนึกถึงกฎข้อเจ็ด แล้วก้มหน้าเก็บเต็นท์ต่อ โดยไม่พูดอะไร'),
  S('camp_dawn', { cam: { z: [1.0, 1.06] }, sfx: [{ id: 'car', at: 3.6, vol: 0.5 }], actors: [A('ranger', 1500, 1080, 1.25, { flip: true }), ...gang({ eyes: 'worried' }).slice(0, 2)] },
    'ลุงเจ้าหน้าที่ขึ้นมารับพอดี เต็นท์สีขาวหายไปแล้ว ผู้หญิงคนนั้นก็หายไปด้วย', ranger('คืนนี้รอดกันครบสี่คนนะ ดีแล้ว'), 'ลุงยิ้ม แล้วไม่พูดอะไรต่อ'),

  // ================= TWIST =================
  S('tent', { cam: { z: [1.0, 1.1] }, music: 'm_sad', amb: 'amb_tent', sfx: [{ id: 'hit', at: 3.0, vol: 0.5 }], actors: [A('khao', 960, 1080, 1.3, { eyes: 'worried' })] },
    'คืนนั้นที่บ้าน ข้าวเปิดดูรูปหมู่ที่ถ่ายไว้ตอนพระอาทิตย์ตก', 'ในรูปมีพวกเขาสี่คนยืนยิ้มอยู่หน้ากองไฟ', 'และด้านหลัง ระหว่างเต็นท์ มีเต็นท์สีขาวหลังหนึ่ง ซิปเปิดออกครึ่งหนึ่ง เหมือนกำลังรอให้ใครสักคนเข้าไป'),
  S('card', { endcard: true, hold: 1.0 },
    'ถ้าเป็นคุณ จะหันไปนับเต็นท์ไหม', 'แล้วถ้าตอนเช้านับคนได้เกิน คุณจะกล้าทักหรือเปล่า คอมเมนต์บอกกันหน่อย'),
  S('black', { hold: 3, sfx: [{ id: 'zip', at: 0.4, vol: 0.4 }] }),
];
