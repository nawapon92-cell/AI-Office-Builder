// Episode 28: "ทำไมคนไทยบอกเวลาว่า ตี โมง ทุ่ม" — odd-facts explainer. Sources: publish/ep28/youtube.md.

export const META = {
  title: 'ทำไมคนไทยบอกเวลาว่า ตี โมง ทุ่ม',
  disclaimer: 'เรียบเรียงจากงานเขียนด้านภาษาและวัฒนธรรมไทย ที่มาของคำบางคำยังมีคำอธิบายมากกว่าหนึ่งแบบ',
  endcard: ['คุณเคยนัดเพื่อน', 'แล้วสับสนเวลาไหม?'],
  fps: 30,
};

export const SFX = {
  amb_street:{ prompt: 'busy Bangkok street in the evening, motorbikes, street food sizzling, chatter, no music', dur: 22, loop: true },
  amb_old:   { prompt: 'old Southeast Asian town square, birds, wooden carts, distant chatter, no music', dur: 22, loop: true },
  amb_night: { prompt: 'old town at night, crickets, soft wind, very calm, no music', dur: 22, loop: true },
  amb_map:   { prompt: 'quiet study room, soft paper rustle, distant clock ticking, calm, no music', dur: 22, loop: true },
  gong:      { prompt: 'single bronze gong struck once, deep mong sound with long resonance', dur: 4 },
  drum:      { prompt: 'single large barrel drum struck once, deep thum sound', dur: 3 },
  drums_roll:{ prompt: 'large temple drum beaten many times in a row, rolling, then fading', dur: 5 },
  tick:      { prompt: 'clock ticking clearly, a few seconds', dur: 3 },
  confused:  { prompt: 'cartoon confused sound, short boing with a question tone', dur: 2 },
  ding:      { prompt: 'bright cheerful ding, idea moment', dur: 2 },
  page:      { prompt: 'old paper card flipping onto a wooden table, single soft paper sound', dur: 1.5 },
  title_hit: { prompt: 'playful cinematic title hit, gong and drum together with a bright shimmer', dur: 4 },
};

export const MUSIC = {
  m_fun:   'playful light documentary music, pizzicato strings and marimba, curious and fun, no vocals',
  m_old:   'gentle traditional Thai instrumental, ranat xylophone, soft gongs and drum, calm, no vocals',
  m_think: 'curious thoughtful underscore, soft piano and pizzicato, light mystery, no vocals',
  m_warm:  'warm upbeat acoustic music, light ukulele and claps, happy ending, no vocals',
};

const A = (id, x, y, s = 1.5, o = {}) => ({ id, x, y, s, ...o });
const S = (loc, spec, ...lines) => ({ loc, ...spec, lines });
const mike = (t) => ({ t, who: 'mike' });
const ploy = (t) => ({ t, who: 'ploy' });

export const SHOTS = [
  // ================= HOOK =================
  S('noodle_street_dusk', { cam: { z: [1.0, 1.08] }, music: 'm_fun', amb: 'amb_street', actors: [A('mike', 700, 1080, 1.25, { eyes: 'happy', mouth: 'smile' }), A('ploy', 1200, 1080, 1.2, { flip: true })] },
    'ไมค์ นักท่องเที่ยวที่เพิ่งเรียนภาษาไทย นัดกินข้าวกับพลอย เพื่อนคนไทย', ploy('เจอกันพรุ่งนี้สองทุ่มนะ'), mike('โอเค สองโมง')),
  S('noodle_street', { cam: { z: [1.04, 1.12], f: [800, 700] }, sfx: [{ id: 'confused', at: 2.4, vol: 0.5 }], actors: [A('mike', 800, 1080, 1.3, { eyes: 'wide', mouth: 'o', sweat: true })] },
    'วันรุ่งขึ้น ไมค์มายืนรอที่ร้านตั้งแต่แปดโมงเช้า', 'เพราะในหัวของเขา สองโมงก็คือสอง แต่ทำไมคนไทยถึงหมายถึงแปดโมง', 'และสองทุ่ม ทำไมกลายเป็นสองทุ่มที่แปลว่าแปดโมงกลางคืน'),
  S('black', { title: true, hold: 3.5, sfx: [{ id: 'title_hit', at: 0 }] }),

  // ================= CH1: FOUR PERIODS =================
  S('card', { rule: ['นาฬิกาแบบไทย', 'หนึ่งวัน แบ่งเป็น 4 ช่วง\nช่วงละ 6 ชั่วโมง'], sfx: [{ id: 'page', at: 0 }], hold: 2.0, music: 'm_think' }),
  S('dial', { cam: { z: [1.0, 1.04] }, amb: 'amb_map', sfx: [{ id: 'tick', at: 0.2, vol: 0.4 }] },
    'คนไทยไม่ได้นับเวลาเป็นสองรอบ รอบละสิบสองชั่วโมงแบบฝรั่ง', 'แต่แบ่งวันออกเป็นสี่ช่วง ช่วงละหกชั่วโมง', 'แต่ละช่วง มีคำเรียกของตัวเอง'),
  S('dial_chao', { cam: { z: [1.06, 1.16], f: [1200, 400] }, sfx: [{ id: 'gong', at: 0.3, vol: 0.4 }] },
    'ช่วงเช้า เริ่มที่หกโมงเช้า แล้วนับใหม่ เจ็ดโมง สองโมง สามโมง ไปจนถึงห้าโมงเช้า', 'สองโมงเช้า จึงหมายถึงแปดนาฬิกา เพราะเป็นชั่วโมงที่สองหลังจากหกโมงเช้า'),
  S('dial_bai', { cam: { z: [1.06, 1.16], f: [820, 760] }, sfx: [{ id: 'gong', at: 0.3, vol: 0.4 }] },
    'หลังเที่ยงวันเป็นช่วงบ่าย บ่ายโมง บ่ายสอง บ่ายสาม', 'แล้วต่อด้วยสี่โมงเย็น ห้าโมงเย็น และหกโมงเย็น'),
  S('dial_thum', { cam: { z: [1.06, 1.16], f: [760, 380] }, sfx: [{ id: 'drum', at: 0.3, vol: 0.5 }] },
    'พอตกค่ำ เปลี่ยนมาใช้คำว่าทุ่ม หนึ่งทุ่มคือหนึ่งทุ่มนับจากหกโมงเย็น หรือก็คือสิบเก้านาฬิกา', 'ไปจนถึงห้าทุ่ม แล้วก็เที่ยงคืน'),
  S('dial_ti', { cam: { z: [1.06, 1.16], f: [1200, 300] }, sfx: [{ id: 'gong', at: 0.3, vol: 0.4 }] },
    'หลังเที่ยงคืน ใช้คำว่าตี ตีหนึ่ง ตีสอง ไปจนถึงตีห้า', 'แล้วก็วนกลับมาที่หกโมงเช้าอีกครั้ง'),

  // ================= CH2: GONG AND DRUM =================
  S('card', { rule: ['แล้วคำพวกนี้มาจากไหน?', 'เสียงฆ้อง กับ เสียงกลอง'], sfx: [{ id: 'page', at: 0 }, { id: 'ding', at: 0.6, vol: 0.4 }], hold: 2.0, music: 'm_old' }),
  S('tower', { cam: { z: [1.0, 1.08] }, amb: 'amb_old', sfx: [{ id: 'gong', at: 1.2, vol: 0.6 }], actors: [A('guard', 700, 1080, 1.2, { armR: 'wave' }), A('villager', 1300, 1080, 1.15, { flip: true })] },
    'สมัยก่อน ยังไม่มีนาฬิกาติดบ้านทุกหลัง', 'ในเมืองจึงมีหอสำหรับบอกเวลา ตอนกลางวันจะตีฆ้อง', 'เสียงฆ้องดังว่า โหม่ง คำว่าโมง จึงมาจากเสียงฆ้องนี่เอง'),
  S('tower_night', { cam: { z: [1.0, 1.08], f: [960, 500] }, amb: 'amb_night', sfx: [{ id: 'drum', at: 1.0, vol: 0.6 }], actors: [A('guard', 700, 1080, 1.2, { armR: 'wave' })] },
    'ส่วนตอนกลางคืน เปลี่ยนมาตีกลองแทน', 'เสียงกลองดังว่า ตุ้ม คำว่าทุ่ม จึงมาจากเสียงกลอง', 'และหลังเที่ยงคืน ใช้คำว่าตี ซึ่งก็คือการตีเครื่องบอกเวลานั่นเอง'),
  S('tower_dawn', { cam: { z: [1.0, 1.08] }, amb: 'amb_old', sfx: [{ id: 'drums_roll', at: 0.4, vol: 0.5 }], actors: [A('guard', 700, 1080, 1.2, { armR: 'wave' }), A('villager', 1300, 1080, 1.15, { flip: true, eyes: 'closed', mouth: 'smile' })] },
    'ตอนหกโมงเช้า และหกโมงเย็น จะตีกลองหรือฆ้องรัว ๆ หลายครั้ง เรียกว่าการย่ำ', 'คนโบราณจึงเรียกหกโมงเช้าว่า ย่ำรุ่ง และเรียกหกโมงเย็นว่า ย่ำค่ำ', 'ส่วนเที่ยงคืน บางคนยังเรียกว่าสองยาม เพราะคืนหนึ่งแบ่งเป็นยามละสามชั่วโมง สำหรับคนเฝ้ายาม'),

  // ================= CH3: TODAY =================
  S('card', { rule: ['ทุกวันนี้ล่ะ?', 'ราชการใช้ 24 นาฬิกา\nแต่ปากยังพูดแบบเดิม'], sfx: [{ id: 'page', at: 0 }], hold: 2.0, music: 'm_think' }),
  S('noodle_street', { cam: { z: [1.0, 1.08] }, amb: 'amb_street', actors: [A('vendor', 640, 1080, 1.2, { armR: 'point' }), A('ploy', 1000, 1080, 1.15), A('mike', 1320, 1080, 1.2, { flip: true, eyes: 'wide', mouth: 'o' })] },
    'ทุกวันนี้ เอกสารราชการ ตารางรถไฟ และเวลาบนทีวี ใช้ระบบ 24 นาฬิกา', 'แต่เวลาคุยกันในชีวิตประจำวัน คนไทยยังพูดว่า ตีห้า บ่ายสาม สองทุ่ม กันอยู่', 'ระบบแบบนี้เคยใช้ในลาวและกัมพูชาด้วย แต่เลิกไปในยุคที่อยู่ใต้การปกครองของฝรั่งเศส'),
  S('noodle_street_dusk', { cam: { z: [1.04, 1.12], f: [960, 700] }, music: 'm_warm', sfx: [{ id: 'ding', at: 1.0, vol: 0.4 }], actors: [A('mike', 800, 1080, 1.25, { eyes: 'happy', mouth: 'smile' }), A('ploy', 1150, 1080, 1.2, { flip: true, eyes: 'happy', mouth: 'smile' })] },
    'ไมค์เลยมีสูตรจำง่าย ๆ', mike('ถ้าได้ยินคำว่าโมงเช้า บวกหก ถ้าได้ยินคำว่าทุ่ม บวกสิบแปด'), 'และตั้งแต่วันนั้น เขาก็ไม่เคยมารอผิดเวลาอีกเลย'),

  // ================= OUTRO =================
  S('tower_dusk', { cam: { z: [1.06, 1.16], f: [960, 500] }, dof: true, amb: 'amb_old', sfx: [{ id: 'gong', at: 0.6, vol: 0.4 }] },
    'เสียงฆ้องและเสียงกลองที่ใช้บอกเวลาอาจเงียบไปนานแล้ว', 'แต่มันยังดังอยู่ในคำที่คนไทยพูดทุกวัน', 'ทุกครั้งที่คุณพูดว่า เจอกันสองทุ่ม'),
  S('card', { endcard: true, hold: 1.0 },
    'คุณเคยนัดเพื่อนแล้วสับสนเวลาไหม', 'หรือมีเพื่อนต่างชาติที่งงเรื่องนี้บ้างหรือเปล่า คอมเมนต์บอกกันหน่อย'),
  S('black', { hold: 3, sfx: [{ id: 'gong', at: 0.3, vol: 0.35 }] }),
];
