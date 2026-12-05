// Episode 32: "กฎ 7 ข้อ ของตึกกวดวิชาเก่า" — fictional Thai horror story (non-graphic), rules series.
// { t, voice: 'yai', who } = Pa Fai / the quiet boy; { t, who } animates with the narrator voice.

export const META = {
  title: 'กฎ 7 ข้อ ของตึกกวดวิชาเก่า',
  disclaimer: 'เรื่องนี้เป็นเรื่องแต่ง ตัวละคร สถานที่ และเหตุการณ์ไม่มีอยู่จริง',
  endcard: ['ถ้าเป็นคุณ', 'จะให้ยืมปากกาไหม?'],
  fps: 30,
};

export const SFX = {
  amb_class: { prompt: 'quiet classroom at night, air conditioner hum, pens scratching paper, a video lecture faintly playing, no music', dur: 22, loop: true },
  amb_hall:  { prompt: 'empty old building corridor at night, buzzing fluorescent light, distant traffic, no music', dur: 22, loop: true },
  amb_street:{ prompt: 'Bangkok street at night outside an old building, distant traffic, motorbike passing, no music', dur: 22, loop: true },
  amb_dawn:  { prompt: 'city morning, birds, school bus, light traffic, calm, no music', dur: 20, loop: true },
  bell:      { prompt: 'old electric school bell ringing briefly', dur: 3 },
  lift_ding: { prompt: 'old elevator arrival ding and doors sliding open slowly', dur: 3 },
  static:    { prompt: 'old TV losing signal, harsh static hiss', dur: 3 },
  pen:       { prompt: 'a pen placed gently on a wooden desk, single tap', dur: 1 },
  steps:     { prompt: 'slow footsteps in an empty corridor behind, echo', dur: 4 },
  knock:     { prompt: 'three slow knocks on a wooden door from inside, muffled', dur: 3 },
  whisper:   { prompt: 'faint young voice whispering a name from behind a door, unintelligible, eerie', dur: 3 },
  lights_off:{ prompt: 'fluorescent ceiling lights switching off with a clunk', dur: 2 },
  paper:     { prompt: 'paper sheet slid across a desk', dur: 1.5 },
  hit:       { prompt: 'deep cinematic horror impact boom with a short reverb tail', dur: 3 },
  riser:     { prompt: 'slow tense horror riser, dissonant strings swelling, ends abruptly', dur: 5 },
  page:      { prompt: 'old paper card flipping onto a wooden table, single soft paper sound', dur: 1.5 },
  title_hit: { prompt: 'cinematic horror title hit, low boom with a distorted school bell reversing', dur: 4 },
};

export const MUSIC = {
  m_mystery: 'slow dark ambient horror underscore, low drone, sparse piano notes, quiet, no vocals',
  m_calm:    'soft lo-fi study music, gentle electric piano, calm, slightly lonely, no vocals',
  m_tension: 'quiet creeping horror tension underscore, low string drones, dissonant swells, no vocals',
  m_climax:  'intense but restrained horror climax underscore, pulsing low strings, heartbeat drum, rising tension, no vocals',
  m_sad:     'gentle bittersweet piano, slow and warm, a little sad, hopeful ending, no vocals',
};

const A = (id, x, y, s = 1.5, o = {}) => ({ id, x, y, s, ...o });
const S = (loc, spec, ...lines) => ({ loc, ...spec, lines });
const pa = (t) => ({ t, voice: 'yai', who: 'pa' });
const boy = (t) => ({ t, voice: 'yai', who: 'boy' });
const mei = (t) => ({ t, who: 'mei' });
const scared = (o = {}) => ({ eyes: 'wide', mouth: 'flat', ...o });
const seat = (o = {}) => A('mei', 730, 1000, 1.3, o);

export const SHOTS = [
  // ================= HOOK =================
  S('tu_ext', { cam: { z: [1.0, 1.1], f: [960, 300] }, music: 'm_mystery', amb: 'amb_street' },
    'ตึกแถวเก่าห้าชั้นริมถนน ตอนสามทุ่ม เกือบทุกชั้นมืดสนิท', 'ยกเว้นชั้นห้า ที่ยังมีนักเรียนนั่งเรียนพิเศษอยู่', 'และหน้าต่างบานหนึ่งของชั้นนั้น ไม่เคยเปิดไฟเลย มาตั้งแต่ยี่สิบปีก่อน'),
  S('black', {}, 'เรื่องนี้เกิดขึ้นกับเมย์ นักเรียน ม.หก ที่มาเรียนคอร์สติวเข้มรอบค่ำเป็นวันแรก'),
  S('black', { title: true, hold: 3.5, sfx: [{ id: 'title_hit', at: 0 }] }),

  // ================= CH1: FIRST NIGHT =================
  S('tu_desk', { cam: { z: [1.0, 1.06] }, music: 'm_calm', amb: 'amb_hall', actors: [A('pa', 520, 900, 1.2), A('mei', 1500, 1080, 1.2, { flip: true, eyes: 'happy', mouth: 'smile' })] },
    'ชั้นล่างมีป้าฝ้าย นั่งเฝ้าเคาน์เตอร์มาตั้งแต่ตึกนี้เปิด', 'ป้ายื่นกระดาษพับไว้แผ่นหนึ่งให้เมย์ พร้อมรอยยิ้ม', pa('กฎของชั้นห้า อ่านให้จบก่อนขึ้นไปนะหนู'), pa('ทำตามทุกข้อ แล้วจะสอบติดสมใจ')),

  // ================= CH2: THE RULES =================
  S('card', { rule: ['กฎของชั้นห้า', 'นักเรียนรอบค่ำ\nโปรดปฏิบัติตามกฎ 7 ข้อ'], sfx: [{ id: 'page', at: 0 }], hold: 2.4, music: 'm_mystery' }),
  S('card', { rule: [1, 'ห้องเรียนมี 20 ที่นั่ง\nถ้านับได้ 21 คน\nห้ามหันไปดูแถวหลังสุด'], sfx: [{ id: 'page', at: 0 }, { id: 'riser', at: 0.6, vol: 0.25 }], hold: 2.6 }),
  S('card', { rule: [2, 'ถ้าครูในวิดีโอหยุดสอน\nแล้วมองมาที่คุณ\nให้ก้มหน้าจดต่อไป'], sfx: [{ id: 'page', at: 0 }], hold: 2.6 }),
  S('card', { rule: [3, 'ถ้ามีคนขอยืมปากกา\nให้ยืมไปเลย\nห้ามขอคืน'], sfx: [{ id: 'page', at: 0 }], hold: 2.6 }),
  S('card', { rule: [4, 'ห้ามรับชีทเรียน\nจากคนที่ไม่ได้ติดป้ายชื่อ'], sfx: [{ id: 'page', at: 0 }], hold: 2.6 }),
  S('card', { rule: [5, 'ถ้าได้ยินเสียงเรียกชื่อ\nจากห้อง 504\nห้ามตอบ'], sfx: [{ id: 'page', at: 0 }, { id: 'whisper', at: 0.8, vol: 0.3 }], hold: 2.6 }),
  S('card', { rule: [6, 'หลังสามทุ่ม ห้ามใช้ลิฟต์\nถ้าลิฟต์เปิดเองที่ชั้นห้า\nห้ามมองเข้าไป'], sfx: [{ id: 'page', at: 0 }], hold: 2.6 }),
  S('card', { rule: [7, 'ก่อนกลับ ต้องลงชื่อออก\nถ้ามีชื่อคุณอยู่แล้ว\nให้ลงชื่อซ้ำ แล้วรีบกลับบ้าน'], sfx: [{ id: 'page', at: 0 }, { id: 'hit', at: 0.6, vol: 0.4 }], hold: 2.8 }),

  // ================= CH3: CLASS =================
  S('tu_room', { cam: { z: [1.0, 1.06] }, music: 'm_calm', amb: 'amb_class', sfx: [{ id: 'bell', at: 0.4, vol: 0.4 }],
    actors: [seat({ eyes: 'happy', mouth: 'smile' }), A('fah', 1180, 1000, 1.25, { flip: true })] },
    'ห้องเรียนชั้นห้าเป็นคอร์สวิดีโอ มีครูประจำห้องแค่คอยเปิดเครื่อง แล้วก็ออกไป', 'เมย์นั่งข้างฟ้า เพื่อนใหม่ที่เรียนคอร์สนี้มาหลายเดือนแล้ว', 'ระหว่างพัก เมย์นับคนในห้องเล่น ๆ ได้ยี่สิบคนพอดี'),
  S('tu_room_who', { cam: { z: [1.04, 1.12], f: [1300, 650] }, music: 'm_tension', amb: 'amb_class', sfx: [{ id: 'lights_off', at: 0.3, vol: 0.4 }, { id: 'riser', at: 2.5, vol: 0.3 }],
    actors: [seat(scared({ sweat: true })), A('fah', 1180, 1000, 1.25, { flip: true, eyes: 'closed' })] },
    'สองทุ่มครึ่ง ไฟแถวหลังกะพริบแล้วดับไปครึ่งหนึ่ง', 'เมย์นับใหม่อีกรอบ คราวนี้ได้ยี่สิบเอ็ด', 'มีใครบางคนนั่งอยู่แถวหลังสุด ตรงโต๊ะที่เมื่อกี้ยังว่างอยู่', 'เธอนึกถึงกฎข้อหนึ่ง แล้วบังคับตัวเองให้มองแต่กระดาน'),
  S('tu_screen', { cam: { z: [1.0, 1.06] }, amb: 'amb_class' },
    'ในจอ ครูกำลังอธิบายสูตรตรีโกณมิติ เสียงดังสม่ำเสมอ'),
  S('tu_screen_look', { cam: { z: [1.06, 1.2], f: [1340, 450] }, music: 'm_climax', amb: 'amb_class', sfx: [{ id: 'hit', at: 0.2, vol: 0.5 }] },
    'แล้วจู่ ๆ เสียงก็หยุด', 'ครูในวิดีโอหันหน้าตรงมาที่กล้อง ไม่สิ มาที่เมย์', 'ทั้งที่มันเป็นวิดีโอที่อัดไว้ตั้งหลายปีแล้ว'),
  S('tu_room_dark', { cam: { z: [1.06, 1.14], f: [730, 800] }, amb: 'amb_class', sfx: [{ id: 'paper', at: 1.0, vol: 0.4 }],
    actors: [seat(scared({ eyes: 'closed' }))] },
    'เมย์ก้มหน้าจดต่อ มือสั่นจนตัวหนังสือเบี้ยว', 'จนเสียงครูกลับมาสอนตามปกติ เหมือนไม่เคยมีอะไรเกิดขึ้น'),

  // ================= CH4: THE PEN =================
  S('tu_room_dark', { cam: { z: [1.0, 1.08], f: [960, 800] }, music: 'm_tension', amb: 'amb_class', sfx: [{ id: 'pen', at: 2.5, vol: 0.5 }],
    actors: [seat(scared()), A('boy', 1180, 1000, 1.2, { flip: true })] },
    'ระหว่างพักรอบสอง เด็กผู้ชายผิวซีดคนหนึ่งมานั่งที่ของฟ้า ซึ่งลุกไปเข้าห้องน้ำ', boy('ขอยืมปากกาหน่อยได้ไหม ของผมหมึกหมด'), 'เขาไม่ได้ติดป้ายชื่อ แต่กฎบอกแค่ห้ามรับชีทจากเขา ไม่ได้ห้ามให้ยืมปากกา', 'เมย์ยื่นปากกาให้ และไม่ขอคืน'),
  S('tu_room_dark', { cam: { z: [1.04, 1.12], f: [960, 800] }, amb: 'amb_class', sfx: [{ id: 'paper', at: 0.6, vol: 0.5 }],
    actors: [seat(scared({ sweat: true })), A('boy', 1180, 1000, 1.2, { flip: true, eyes: 'dot' })] },
    'ก่อนลุกไป เขาเลื่อนชีทแผ่นหนึ่งมาที่โต๊ะเธอ', boy('อันนี้ออกสอบนะ'), 'เมย์ไม่แตะมันเลย จนเขาเดินหายไปทางประตูหลังห้อง', 'พอฟ้ากลับมา ชีทแผ่นนั้นก็หายไปแล้ว'),

  // ================= CH5: ROOM 504 & THE LIFT =================
  S('tu_hall', { cam: { z: [1.0, 1.08], f: [1500, 500] }, music: 'm_tension', amb: 'amb_hall', sfx: [{ id: 'knock', at: 1.5, vol: 0.45 }, { id: 'whisper', at: 4.0, vol: 0.45 }],
    actors: [A('mei', 960, 1080, 1.25, scared({ flip: true }))] },
    'สามทุ่มห้านาที เลิกเรียน เมย์ออกมาที่ทางเดินเป็นคนสุดท้าย', 'ประตูห้อง 504 ที่ถูกตีไม้กากบาทปิดไว้ มีเสียงเคาะดังมาจากข้างใน', 'แล้วก็มีเสียงเบา ๆ เรียกชื่อเธอ เมย์ เมย์', 'เธอกัดริมฝีปาก ไม่ตอบ แล้วเดินผ่านไป'),
  S('tu_lift', { cam: { z: [1.0, 1.1], f: [960, 500] }, music: 'm_climax', amb: 'amb_hall', sfx: [{ id: 'lift_ding', at: 0.5, vol: 0.5 }, { id: 'hit', at: 3.2, vol: 0.5 }],
    actors: [A('mei', 1500, 1080, 1.25, scared({ flip: true, eyes: 'closed', sweat: true }))] },
    'ระหว่างทางไปบันไดหนีไฟ ลิฟต์ที่ไม่มีใครกด เปิดออกเองที่ชั้นห้า', 'ไฟในลิฟต์สว่าง และมีเสียงคนหายใจอยู่ข้างใน', 'เมย์หลับตา หันหน้าเข้ากำแพง จนประตูลิฟต์ค่อย ๆ ปิดลง'),

  // ================= CH6: SIGN OUT =================
  S('tu_desk', { cam: { z: [1.0, 1.08] }, amb: 'amb_hall', actors: [A('pa', 520, 900, 1.2), A('mei', 1500, 1080, 1.2, scared({ flip: true }))] },
    'เมย์วิ่งลงบันไดห้าชั้นมาถึงเคาน์เตอร์ ป้าฝ้ายยังนั่งอยู่ที่เดิม', pa('ลงชื่อออกด้วยนะหนู')),
  S('tu_book_own', { cam: { z: [1.04, 1.16], f: [800, 580] }, music: 'm_climax', amb: 'amb_hall', sfx: [{ id: 'hit', at: 1.6, vol: 0.55 }] },
    'ในสมุด มีชื่อเพื่อน ๆ ที่กลับไปแล้ว', 'และบรรทัดสุดท้าย มีชื่อเมย์ เขียนด้วยลายมือของเธอเอง เวลา สามทุ่มห้านาที', 'ทั้งที่เธอเพิ่งมาถึงเคาน์เตอร์เดี๋ยวนี้'),
  S('tu_desk', { cam: { z: [1.06, 1.14], f: [700, 700] }, amb: 'amb_hall', actors: [A('pa', 520, 900, 1.2, { eyes: 'closed', mouth: 'smile' }), A('mei', 1500, 1080, 1.2, scared({ flip: true, sweat: true }))] },
    'เมย์ทำตามกฎข้อสุดท้าย ลงชื่อซ้ำอีกบรรทัด', pa('ดีแล้วลูก คนที่ลงชื่อไว้ก่อน เขารอให้มีคนลงชื่อออกแทนมานานแล้ว'), 'เมย์ไม่ถามอะไรอีก แล้วรีบเดินออกจากตึก โดยไม่หันกลับไปมอง'),

  // ================= CH7: MORNING =================
  S('tu_ext_dawn', { cam: { z: [1.0, 1.08] }, music: 'm_sad', amb: 'amb_dawn' },
    'วันต่อมา ฟ้าเล่าให้ฟังว่า ยี่สิบปีก่อน มีนักเรียนชายคนหนึ่งเรียนอยู่ห้อง 504 ทุกคืน', 'เขาอ่านหนังสือหนักมาก แต่ป่วยหนักไปก่อนวันสอบ และไม่ได้กลับมาเรียนอีกเลย', 'หลังจากนั้น ห้อง 504 ก็ถูกปิด'),
  S('tu_room_empty', { cam: { z: [1.06, 1.16], f: [730, 900] }, dof: true, amb: 'amb_class', sfx: [{ id: 'pen', at: 1.2, vol: 0.5 }],
    actors: [A('mei', 730, 1000, 1.3, { eyes: 'wide', mouth: 'o' })] },
    'คืนนั้น บนโต๊ะของเมย์ มีปากกาด้ามเดิมวางอยู่', 'พร้อมกระดาษแผ่นเล็ก เขียนด้วยลายมือที่ไม่คุ้นตา', mei('ขอบคุณที่ให้ยืม สอบให้ติดนะ')),
  S('card', { endcard: true, hold: 1.0 },
    'ถ้าเป็นคุณ จะให้ยืมปากกาไหม', 'หรือเคยเจอเรื่องแปลก ๆ ตอนเรียนพิเศษบ้างหรือเปล่า คอมเมนต์เล่าให้ฟังหน่อย'),
  S('black', { hold: 3, sfx: [{ id: 'bell', at: 0.3, vol: 0.3 }] }),
];
