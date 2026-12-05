// Episode 18: "กฎ 7 ข้อ ของพยาบาลกะดึก ตึกเก่า" — fictional Thai horror story (non-graphic), rules series.
// { t, voice: 'yai', who } = the old voice on the phone / old nurse; { t, who } animates with the narrator voice.

export const META = {
  title: 'กฎ 7 ข้อ ของพยาบาลกะดึก ตึกเก่า',
  disclaimer: 'เรื่องนี้เป็นเรื่องแต่ง ตัวละคร โรงพยาบาล และเหตุการณ์ไม่มีอยู่จริง',
  endcard: ['ถ้าเป็นคุณ', 'จะกดลิฟต์ชั้น 4 ไหม?'],
  fps: 30,
};

export const SFX = {
  amb_night:  { prompt: 'outside an old hospital at night, crickets, distant traffic, a lone dog barking far away, no music', dur: 22, loop: true },
  amb_ward:   { prompt: 'quiet hospital ward at night, soft fluorescent light hum, distant heart monitor beeping slowly, ventilation, no music', dur: 22, loop: true },
  amb_hall:   { prompt: 'empty hospital corridor at night, flickering fluorescent tube buzzing, faint ventilation hum, eerie quiet, no music', dur: 22, loop: true },
  amb_dawn:   { prompt: 'hospital parking lot at dawn, birds waking, distant motorbikes, calm, no music', dur: 20, loop: true },
  ding:       { prompt: 'old elevator arrival bell ding, single chime, slightly out of tune', dur: 2 },
  lift_door:  { prompt: 'old elevator doors sliding open slowly with a mechanical rattle', dur: 3 },
  lift_close: { prompt: 'old elevator doors sliding closed with a thud', dur: 2 },
  lift_move:  { prompt: 'old elevator motor humming as the cab moves upward, cables creaking', dur: 4 },
  phone:      { prompt: 'old landline telephone ringing twice in a quiet room', dur: 4 },
  pickup:     { prompt: 'old telephone handset picked up, click', dur: 1 },
  buzz:       { prompt: 'hospital nurse call buzzer beeping repeatedly', dur: 3 },
  steps:      { prompt: 'slow soft footsteps on a linoleum hospital floor, approaching then stopping', dur: 5 },
  curtain:    { prompt: 'hospital bed curtain sliding on a metal rail', dur: 2 },
  wheel:      { prompt: 'squeaky hospital gurney wheel rolling slowly in a corridor', dur: 4 },
  switch:     { prompt: 'light switch flicked off, room goes quiet', dur: 1 },
  hit:        { prompt: 'deep cinematic horror impact boom with a short reverb tail', dur: 3 },
  riser:      { prompt: 'slow tense horror riser, dissonant strings swelling, ends abruptly', dur: 5 },
  page:       { prompt: 'old paper card flipping onto a wooden table, single soft paper sound', dur: 1.5 },
  title_hit:  { prompt: 'cinematic horror title hit, low boom with whispering reverse swell', dur: 4 },
  paper:      { prompt: 'a folded sheet of paper being unfolded', dur: 2 },
};

export const MUSIC = {
  m_mystery: 'slow dark ambient horror underscore, low drone, faint distant hospital beeps blended in, sparse and quiet, no vocals',
  m_warm:    'gentle nostalgic underscore, soft acoustic guitar and light piano, slow tempo, no vocals',
  m_tension: 'quiet creeping horror tension underscore, low string drones, dissonant swells, no vocals',
  m_climax:  'intense but restrained horror climax underscore, pulsing low strings, heartbeat drum, rising tension, no vocals',
  m_sad:     'tender melancholic piano, bittersweet, slow, with an unsettling low note at the very end, no vocals',
};

const A = (id, x, y, s = 1.5, o = {}) => ({ id, x, y, s, ...o });
const S = (loc, spec, ...lines) => ({ loc, ...spec, lines });
const voice = (t) => ({ t, voice: 'yai', who: 'yai' });
const oldv = (t) => ({ t, voice: 'yai', who: 'old' });
const mint = (t) => ({ t, who: 'mint' });
const jaew = (t) => ({ t, who: 'jaew' });
const scared = (o = {}) => ({ eyes: 'wide', mouth: 'flat', ...o });
// behind the nurses' counter (the desk hides the legs)
const sy = 870;

export const SHOTS = [
  // ================= HOOK =================
  S('hosp', { cam: { z: [1.0, 1.1], f: [1000, 400] }, music: 'm_mystery', amb: 'amb_night' },
    'โรงพยาบาลประจำจังหวัดแห่งหนึ่ง มีตึกผู้ป่วยหลังเก่าที่สร้างมาเกือบห้าสิบปี', 'ชั้นสี่ของตึกนี้ ถูกปิดตายมากว่ายี่สิบปีแล้ว', 'แต่บางคืน คนที่ผ่านไปมา ก็ยังเห็นไฟติดอยู่ที่หน้าต่างบานหนึ่ง'),
  S('black', {}, 'เรื่องนี้เกิดขึ้นกับมิ้นท์ พยาบาลจบใหม่ ในคืนแรกที่เธอขึ้นเวรดึกที่ตึกหลังนี้'),
  S('black', { title: true, hold: 3.5, sfx: [{ id: 'title_hit', at: 0 }] }),

  // ================= CH1: FIRST NIGHT =================
  S('nurse', { cam: { z: [1.0, 1.06] }, music: 'm_warm', amb: 'amb_ward', actors: [A('mint', 760, sy, 1.3, { eyes: 'happy', mouth: 'smile' }), A('jaew', 1160, sy, 1.3, { flip: true })] },
    'คืนนั้นมิ้นท์ขึ้นเวรคู่กับพี่แจ๋ว หัวหน้าเวรที่ทำงานที่นี่มาเกือบสิบปี', jaew('ตึกนี้เงียบดี คนไข้ไม่เยอะ แต่มีกฎที่ต้องจำให้ขึ้นใจนะ'),
    'พี่แจ๋วยื่นกระดาษเก่า ๆ แผ่นหนึ่งให้ ลายมือในนั้นมีทั้งปากกาสีน้ำเงิน และสีดำซีด ๆ'),
  S('nurse', { cam: { z: [1.06, 1.14], f: [960, 600] }, sfx: [{ id: 'phone', at: 0.4, vol: 0.5 }], actors: [A('jaew', 1060, sy, 1.3, { flip: true, eyes: 'worried', armR: 'hold' }), A('mint', 760, sy, 1.3, scared())] },
    'ยังไม่ทันได้อ่าน โทรศัพท์ก็ดังขึ้น ห้องฉุกเฉินที่ตึกใหม่ขอคนไปช่วยด่วน', jaew('พี่ต้องไปก่อน อาจจะถึงเช้า มิ้นท์อ่านกฎให้ครบ แล้วทำตามทุกข้อนะ'),
    'แล้วมิ้นท์ก็เหลืออยู่บนตึกนี้คนเดียว'),

  // ================= CH2: THE RULES =================
  S('card', { rule: ['กระดาษในลิ้นชัก', 'กฎสำหรับพยาบาลเวรดึก\nตึกผู้ป่วยหลังเก่า'], sfx: [{ id: 'paper', at: 0 }], hold: 2.0, music: 'm_mystery' }),
  S('card', { rule: [1, 'ห้ามกดลิฟต์ไปชั้น 4\nไม่ว่าจะมีเหตุผลอะไร'], sfx: [{ id: 'page', at: 0 }, { id: 'ding', at: 1.2, vol: 0.4 }], hold: 2.2 }),
  S('card', { rule: [2, 'ถ้าไฟเรียกห้อง 412 ติด ห้ามไปดู\nให้รับสาย แล้วตอบว่า พรุ่งนี้หมอมาค่ะ'], sfx: [{ id: 'page', at: 0 }, { id: 'buzz', at: 1.2, vol: 0.35 }], hold: 2.6 }),
  S('card', { rule: [3, 'ถ้าลิฟต์เปิดเองโดยไม่มีใครกด\nห้ามเดินเข้าไป รอจนประตูปิด'], sfx: [{ id: 'page', at: 0 }, { id: 'lift_door', at: 1.2, vol: 0.4 }], hold: 2.4 }),
  S('card', { rule: [4, 'วอร์ดนี้มีคนไข้ 5 เตียง\nถ้าเตียงที่ 6 ปิดม่านอยู่ ห้ามเปิดม่าน'], sfx: [{ id: 'page', at: 0 }, { id: 'curtain', at: 1.2, vol: 0.4 }], hold: 2.4 }),
  S('card', { rule: [5, 'ถ้าเห็นพยาบาลหมวกขาวแบบเก่า\nให้ไหว้ พูดว่า ขอบคุณค่ะ\nและห้ามเดินตามไป'], sfx: [{ id: 'page', at: 0 }, { id: 'steps', at: 1.2, vol: 0.35 }], hold: 2.8 }),
  S('card', { rule: [6, 'ตีสี่ ถ้าได้ยินลิฟต์จอดที่ชั้นนี้\nให้ปิดไฟ แล้วนั่งนิ่ง ๆ จนเสียงเงียบ'], sfx: [{ id: 'page', at: 0 }, { id: 'switch', at: 1.2, vol: 0.5 }], hold: 2.6 }),
  S('card', { rule: [7, 'ห้ามเล่าเรื่องคืนนี้ให้ใครฟัง\nจนกว่าจะเดินออกจากตึก'], sfx: [{ id: 'page', at: 0 }, { id: 'hit', at: 0.3, vol: 0.6 }], hold: 2.6 }),
  S('nurse', { cam: { z: [1.0, 1.08] }, amb: 'amb_ward', actors: [A('mint', 960, sy, 1.35, { eyes: 'dot' })] },
    'มิ้นท์อ่านจบแล้วหัวเราะเบา ๆ คิดว่าเป็นเรื่องแกล้งน้องใหม่', 'แต่ก็พับกระดาษเก็บใส่กระเป๋าเสื้อไว้ เผื่อไว้ก่อน'),

  // ================= CH3: THE LIFT =================
  S('lift', { cam: { z: [1.0, 1.06] }, music: 'm_tension', amb: 'amb_hall', actors: [A('mint', 1380, 1080, 1.3, { flip: true })] },
    'เที่ยงคืนครึ่ง มิ้นท์เดินไปเอายาที่ห้องยาข้างลิฟต์', 'ทั้งชั้นเงียบมาก ได้ยินแค่เสียงหลอดไฟดังหึ่ง ๆ'),
  S('lift_open', { cam: { z: [1.0, 1.1], f: [960, 560] }, sfx: [{ id: 'ding', at: 0.2, vol: 0.6 }, { id: 'lift_door', at: 0.8, vol: 0.6 }], actors: [A('mint', 1420, 1080, 1.3, scared({ flip: true }))] },
    'ติ๊ง', 'ประตูลิฟต์เปิดออกเอง ทั้งที่ไม่มีใครกด', 'ข้างในว่างเปล่า ไฟสว่าง เหมือนกำลังรอให้ใครสักคนก้าวเข้าไป'),
  S('lift_open', { cam: { z: [1.1, 1.16], f: [960, 560] }, sfx: [{ id: 'lift_close', at: 3.4, vol: 0.6 }], actors: [A('mint', 1420, 1080, 1.3, scared({ flip: true, sweat: true }))] },
    'มิ้นท์นึกถึงกฎข้อสาม เธอยืนนิ่ง ไม่ขยับเข้าไปแม้แต่ก้าวเดียว', 'ผ่านไปเกือบนาที ประตูก็ค่อย ๆ ปิดลง'),
  S('lift_4', { cam: { z: [1.0, 1.1], f: [960, 260] }, sfx: [{ id: 'lift_move', at: 0.2, vol: 0.5 }, { id: 'hit', at: 2.6, vol: 0.5 }] },
    'แล้วเข็มบอกชั้นเหนือประตู ก็ค่อย ๆ หมุนขึ้นไป', 'สาม', 'สี่', 'แล้วก็หยุดอยู่ตรงนั้น'),

  // ================= CH4: ROOM 412 =================
  S('nurse_call', { cam: { z: [1.0, 1.08], f: [700, 400] }, amb: 'amb_ward', sfx: [{ id: 'buzz', at: 0.3, vol: 0.5 }], actors: [A('mint', 1160, sy, 1.3, scared({ flip: true }))] },
    'ตีหนึ่งสี่สิบ เสียงเรียกพยาบาลดังขึ้น', 'ไฟบนแผงเรียก ติดอยู่ที่ห้องสี่ร้อยสิบสอง', 'ห้องบนชั้นสี่ ชั้นที่ไม่มีคนไข้มากว่ายี่สิบปี'),
  S('nurse_call', { cam: { z: [1.06, 1.16], f: [1200, 640] }, sfx: [{ id: 'phone', at: 0.2, vol: 0.6 }, { id: 'pickup', at: 2.6, vol: 0.5 }], actors: [A('mint', 1260, sy, 1.35, scared({ flip: true, armR: 'hold' }))] },
    'แล้วโทรศัพท์บนเคาน์เตอร์ก็ดังตาม มิ้นท์ยกหูขึ้นมาช้า ๆ', voice('หนูพยาบาล ยายปวดเหลือเกิน ขึ้นมาหายายหน่อยได้ไหม'), voice('ยายรอมานานแล้วนะ')),
  S('nurse_call', { cam: { z: [1.16, 1.2], f: [1200, 640] }, sfx: [{ id: 'hit', at: 3.0, vol: 0.4 }], actors: [A('mint', 1260, sy, 1.35, scared({ flip: true, armR: 'hold', sweat: true }))] },
    'เสียงนั้นฟังดูเจ็บปวดจริง ๆ จนมิ้นท์เกือบจะวางสายแล้ววิ่งขึ้นไป', mint('พรุ่งนี้หมอมาค่ะ'), 'ปลายสายเงียบไป แล้วไฟเรียกห้องสี่ร้อยสิบสองก็ดับลง'),

  // ================= CH5: BED 6 =================
  S('ward_dark', { cam: { z: [1.0, 1.06] }, amb: 'amb_ward', actors: [A('mint', [300, 900], 1080, 1.3, { walk: true }), A('yai', 560, 960, 0.95, { eyes: 'happy' })] },
    'ตีสองครึ่ง มิ้นท์เดินตรวจวอร์ดตามเวลา', 'คนไข้ห้าเตียงหลับกันหมด ยกเว้นยายเตียงสามที่ยังลืมตาอยู่'),
  S('ward_shadow', { cam: { z: [1.0, 1.1], f: [1500, 560] }, music: 'm_tension', sfx: [{ id: 'riser', at: 0.6, vol: 0.4 }], actors: [A('mint', 1180, 1080, 1.3, scared())] },
    'แต่ที่ปลายห้อง เตียงที่หก ที่ควรจะว่าง ถูกปิดม่านไว้มิดชิด', 'หลังม่าน มีเงาของใครบางคนนั่งอยู่บนเตียง', 'มิ้นท์ยื่นมือไปที่ม่านโดยไม่รู้ตัว'),
  S('ward_dark', { cam: { z: [1.06, 1.12], f: [700, 600] }, actors: [A('yai', 560, 960, 0.95, { eyes: 'happy', mouth: 'smile' }), A('mint', 1000, 1080, 1.3, scared({ flip: true }))] },
    'หนูพยาบาล อย่าไปเปิดเลยลูก', 'ยายเตียงสามกระซิบ เตียงนั้นไม่มีคนไข้มาหลายปีแล้ว', 'มิ้นท์ชักมือกลับ แล้วรีบเดินออกจากวอร์ด โดยไม่หันกลับไปมอง'),

  // ================= CH6: THE OLD NURSE =================
  S('hall_ward_dark', { cam: { z: [1.0, 1.06] }, music: 'm_mystery', amb: 'amb_hall', sfx: [{ id: 'steps', at: 0.6, vol: 0.5 }], actors: [A('old', [1300, 960], 1000, 0.95, { walk: true, op: 0.85, ghost: true }), A('mint', 420, 1100, 1.35, scared())] },
    'ตีสามสิบห้า มีเสียงฝีเท้าเดินมาตามทางเดิน', 'เป็นพยาบาลคนหนึ่ง สวมชุดขาวยาวกับหมวกพยาบาลแบบที่เลิกใช้ไปนานแล้ว', 'เธอเดินช้า ๆ ตรงไปที่วอร์ด เหมือนคนที่ทำแบบนี้มาทุกคืน'),
  S('ward_dark', { cam: { z: [1.0, 1.08], f: [1200, 600] }, sfx: [{ id: 'curtain', at: 1.4, vol: 0.5 }], actors: [A('old', 1400, 1060, 1.15, { op: 0.85, ghost: true }), A('mint', 640, 1080, 1.3, scared())] },
    'เธอแวะดูคนไข้ทีละเตียง ห่มผ้าให้ยายเตียงสาม', 'แล้วหยุดที่เตียงหก ดึงม่านให้ปิดสนิทขึ้นอีกนิด', 'ก่อนจะหันมามองมิ้นท์'),
  S('ward_dark', { cam: { z: [1.08, 1.16], f: [1000, 600] }, actors: [A('old', 1260, 1060, 1.2, { op: 0.85, ghost: true, mouth: 'smile' }), A('mint', 760, 1080, 1.3, { eyes: 'closed', mouth: 'flat', armR: 'hold' })] },
    'มิ้นท์นึกถึงกฎข้อห้า เธอยกมือไหว้ทั้งที่ตัวสั่น', mint('ขอบคุณค่ะ'), 'พยาบาลคนนั้นยิ้ม พยักหน้าเบา ๆ แล้วเดินหายเข้าไปในความมืดสุดทางเดิน'),

  // ================= CH7: 4 AM =================
  S('hall_ward_red', { cam: { z: [1.0, 1.12] }, music: 'm_climax', amb: 'amb_hall', sfx: [{ id: 'ding', at: 0.4, vol: 0.7 }, { id: 'lift_door', at: 1.2, vol: 0.5 }, { id: 'wheel', at: 3.4, vol: 0.5 }] },
    'ตีสี่ตรง', 'ติ๊ง ลิฟต์มาจอดที่ชั้นนี้', 'ตามมาด้วยเสียงล้อรถเข็นเตียงเสียดสีพื้น ดังเอี๊ยด ๆ ค่อย ๆ ใกล้เข้ามา'),
  S('nurse_dark', { cam: { z: [1.0, 1.1], f: [960, 600] }, lightsOff: true, sfx: [{ id: 'switch', at: 0.3, vol: 0.6 }, { id: 'steps', at: 2.2, vol: 0.5 }], actors: [A('mint', 960, sy, 1.35, scared({ sweat: true, armR: 'hold' }))] },
    'มิ้นท์ปิดไฟห้องพยาบาล แล้วนั่งนิ่ง กลั้นหายใจ', 'เสียงล้อหยุดลงตรงหน้าเคาน์เตอร์พอดี', 'เธอไม่กล้าเงยหน้าขึ้นมอง ได้แต่นับวินาทีในใจ'),
  S('hall_ward_dark', { cam: { z: [1.06, 1.0] }, sfx: [{ id: 'wheel', at: 0.6, vol: 0.4 }, { id: 'lift_close', at: 3.6, vol: 0.5 }] },
    'ไม่รู้ผ่านไปนานแค่ไหน เสียงล้อก็ค่อย ๆ เคลื่อนกลับไปทางลิฟต์', 'ประตูลิฟต์ปิดลง แล้วทุกอย่างก็เงียบสนิท'),

  // ================= CH8: MORNING =================
  S('nurse', { cam: { z: [1.0, 1.06] }, music: 'm_warm', amb: 'amb_ward', actors: [A('jaew', 1160, sy, 1.3, { flip: true, eyes: 'happy', mouth: 'smile' }), A('mint', 760, sy, 1.3, { eyes: 'sad' })] },
    'หกโมงเช้า พี่แจ๋วกลับมาพร้อมเวรเช้า', jaew('เป็นไงบ้างคืนแรก เงียบดีใช่ไหม'), 'มิ้นท์อยากเล่าทุกอย่าง แต่นึกถึงกฎข้อเจ็ด เธอจึงแค่ยิ้ม แล้วพยักหน้า'),
  S('hosp_dawn', { cam: { z: [1.0, 1.06] }, amb: 'amb_dawn', actors: [A('mint', 960, 1100, 1.35, { eyes: 'worried' }), A('jaew', 1300, 1100, 1.3, { flip: true })] },
    'พอเดินออกมาถึงลานจอดรถ มิ้นท์ก็เล่าทุกอย่างให้พี่แจ๋วฟัง', 'โดยเฉพาะเรื่องพยาบาลหมวกขาว ที่มาตรวจวอร์ดตอนตีสาม'),
  S('hosp_dawn', { cam: { z: [1.06, 1.14], f: [1100, 700] }, music: 'm_sad', sfx: [{ id: 'paper', at: 1.8, vol: 0.5 }], actors: [A('jaew', 1200, 1100, 1.35, { flip: true, eyes: 'wide', mouth: 'o' }), A('mint', 860, 1100, 1.3, { eyes: 'worried', armR: 'hold' })] },
    jaew('ข้อห้า? กฎของตึกนี้มีแค่หกข้อมาตลอดนะ'), 'มิ้นท์รีบหยิบกระดาษออกมาดู กฎข้อห้า เขียนด้วยหมึกสีดำซีด ๆ ลายมือไม่เหมือนข้ออื่น',
    jaew('ลายมือนี้ เหมือนของพี่พยาบาลที่ดูแลชั้นสี่ ก่อนตึกจะปิด เขาว่าเธอไม่เคยยอมทิ้งคนไข้ แม้แต่คืนสุดท้าย')),
  S('hosp_dawn', { cam: { z: [1.1, 1.24], f: [1150, 300] }, dof: true, amb: 'amb_dawn' },
    'มิ้นท์เงยหน้าขึ้นมองตึกเก่า', 'ที่หน้าต่างชั้นสี่บานเดิม ไฟยังเปิดอยู่', 'และมีเงาของใครบางคน สวมหมวกพยาบาล ยืนมองลงมา เหมือนกำลังรอส่งเวร'),
  S('card', { endcard: true, hold: 1.0 },
    'ถ้าเป็นคุณ จะทำตามกฎครบทุกข้อไหม', 'หรือจะแอบกดลิฟต์ขึ้นไปดูชั้นสี่ คอมเมนต์บอกกันหน่อย'),
  S('black', { hold: 3, sfx: [{ id: 'ding', at: 0.4, vol: 0.5 }] }),
];
