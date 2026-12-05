// Episode 33: "ทำไมคนไทยกินข้าวด้วยช้อนส้อม" — odd-facts explainer. Sources: publish/ep33/youtube.md.

export const META = {
  title: 'ทำไมคนไทยกินข้าวด้วยช้อนส้อม',
  disclaimer: 'เรียบเรียงจากงานเขียนด้านประวัติศาสตร์อาหารและวัฒนธรรมไทย บางประเด็นยังมีคำอธิบายมากกว่าหนึ่งแบบ',
  endcard: ['บ้านคุณ', 'ถือช้อนมือไหน?'],
  fps: 30,
};

export const SFX = {
  amb_rest:  { prompt: 'busy Thai restaurant, plates and cutlery clinking, chatter, fan whirring, no music', dur: 22, loop: true },
  amb_street:{ prompt: 'busy Bangkok street food area in the evening, sizzling woks, chatter, motorbikes, no music', dur: 22, loop: true },
  amb_old:   { prompt: 'old Thai wooden house by a canal, birds, soft breeze, gentle water, no music', dur: 22, loop: true },
  amb_map:   { prompt: 'quiet study room, soft paper rustle, distant clock ticking, calm, no music', dur: 22, loop: true },
  clink:     { prompt: 'metal spoon and fork clinking on a ceramic plate', dur: 2 },
  chop:      { prompt: 'wooden chopsticks tapping on a bowl', dur: 2 },
  knife:     { prompt: 'knife cutting on a plate, short scrape', dur: 2 },
  slurp:     { prompt: 'person slurping noodles happily', dur: 2 },
  confused:  { prompt: 'cartoon confused sound, short boing with a question tone', dur: 2 },
  ding:      { prompt: 'bright cheerful ding, idea moment', dur: 2 },
  page:      { prompt: 'old paper card flipping onto a wooden table, single soft paper sound', dur: 1.5 },
  title_hit: { prompt: 'playful cinematic title hit, cutlery clink and a bright shimmer', dur: 4 },
};

export const MUSIC = {
  m_fun:   'playful light documentary music, pizzicato strings and marimba, curious and fun, no vocals',
  m_old:   'gentle traditional Thai instrumental, ranat xylophone and khim, calm, no vocals',
  m_think: 'curious thoughtful underscore, soft piano and pizzicato, light mystery, no vocals',
  m_warm:  'warm upbeat acoustic music, light ukulele and claps, happy ending, no vocals',
};

const A = (id, x, y, s = 1.5, o = {}) => ({ id, x, y, s, ...o });
const S = (loc, spec, ...lines) => ({ loc, ...spec, lines });
const emma = (t) => ({ t, who: 'emma' });
const ton = (t) => ({ t, who: 'ton' });
const hist = (t) => ({ t, who: 'hist' });

export const SHOTS = [
  // ================= HOOK =================
  S('restaurant', { cam: { z: [1.0, 1.08] }, music: 'm_fun', amb: 'amb_rest', sfx: [{ id: 'clink', at: 1.0, vol: 0.4 }, { id: 'confused', at: 4.5, vol: 0.5 }],
    actors: [A('emma', 760, 1080, 1.25, { eyes: 'wide', mouth: 'o' }), A('ton', 1180, 1080, 1.2, { flip: true })] },
    'เอ็มม่า นักท่องเที่ยวจากอังกฤษ มากินข้าวกับต้นเพื่อนคนไทยเป็นครั้งแรก', emma('มีดอยู่ไหนเหรอ แล้วทำไมคุณเอาช้อนเข้าปาก ไม่ใช่ส้อม'), 'คำถามนี้ ชาวต่างชาติสงสัยกันเยอะมาก'),
  S('tt_spoonfork', { cam: { z: [1.0, 1.08] }, amb: 'amb_rest', sfx: [{ id: 'clink', at: 0.6, vol: 0.4 }] },
    'คนไทยส่วนใหญ่ถือช้อนมือขวา ส้อมมือซ้าย', 'ใช้ส้อมเขี่ยกับข้าวขึ้นช้อน แล้วกินด้วยช้อน', 'แต่ทำไมถึงเป็นแบบนี้ และคนไทยสมัยก่อนกินข้าวด้วยอะไร'),
  S('black', { title: true, hold: 3.5, sfx: [{ id: 'title_hit', at: 0 }] }),

  // ================= CH1: HANDS =================
  S('card', { rule: ['ก่อนมีช้อนส้อม', 'คนไทยกินข้าว\nด้วยมือ'], sfx: [{ id: 'page', at: 0 }], hold: 2.0, music: 'm_old' }),
  S('tt_hands', { cam: { z: [1.0, 1.08] }, amb: 'amb_old' },
    'คนไทยสมัยก่อน นั่งล้อมวงกินข้าวบนพื้นเรือน', 'ใช้มือขวาปั้นข้าวเป็นคำเล็ก ๆ แล้วจิ้มกับข้าว', 'มีช้อนกลางบ้าง สำหรับตักแกง แต่ช้อนส้อมแบบที่เราใช้กันทุกวันนี้ ยังไม่มี'),
  S('house_day', { cam: { z: [1.0, 1.08] }, amb: 'amb_old', actors: [A('oldman', 800, 1080, 1.25, { eyes: 'happy', mouth: 'smile' })] },
    'ทุกวันนี้ วิธีกินแบบนี้ก็ยังอยู่ โดยเฉพาะข้าวเหนียวทางภาคเหนือและภาคอีสาน', 'ที่คนส่วนใหญ่ยังปั้นด้วยมือ เพราะอร่อยและสะดวกกว่า'),

  // ================= CH2: CHOPSTICKS =================
  S('card', { rule: ['แล้วตะเกียบล่ะ?', 'มากับชาวจีน\nและก๋วยเตี๋ยว'], sfx: [{ id: 'page', at: 0 }, { id: 'chop', at: 0.6, vol: 0.4 }], hold: 2.0, music: 'm_fun' }),
  S('noodle_street', { cam: { z: [1.0, 1.08] }, amb: 'amb_street', sfx: [{ id: 'slurp', at: 3.0, vol: 0.4 }], actors: [A('vendor', 700, 1080, 1.2, { armR: 'point' }), A('emma', 1200, 1080, 1.15, { flip: true, eyes: 'happy', mouth: 'smile' })] },
    'ตะเกียบเข้ามาพร้อมกับชาวจีนที่ย้ายมาอยู่ในไทยหลายร้อยปี', 'และพร้อมกับอาหารจีนอย่างก๋วยเตี๋ยว', 'ร้านก๋วยเตี๋ยวจึงยังวางตะเกียบไว้คู่กับช้อน มาจนถึงทุกวันนี้'),
  S('tt_chop', { cam: { z: [1.0, 1.06] }, amb: 'amb_street', sfx: [{ id: 'chop', at: 0.5, vol: 0.4 }] },
    'แต่สำหรับข้าวสวยกับแกง คนไทยไม่ค่อยใช้ตะเกียบ', 'เพราะข้าวของไทยร่วนกว่า และกับข้าวไทยมักมีน้ำแกง ใช้ช้อนตักง่ายกว่ามาก'),

  // ================= CH3: SPOON & FORK =================
  S('card', { rule: ['ช้อนส้อมมาจากไหน?', 'ของฝรั่ง\nที่คนไทยเอามาปรับใช้'], sfx: [{ id: 'page', at: 0 }, { id: 'ding', at: 0.6, vol: 0.4 }], hold: 2.0, music: 'm_think' }),
  S('tt_knife', { cam: { z: [1.0, 1.06] }, amb: 'amb_map', sfx: [{ id: 'knife', at: 0.6, vol: 0.4 }] },
    'ช้อนส้อมแบบโลหะ เข้ามาพร้อมกับชาวตะวันตก ราวร้อยกว่าปีก่อน', 'ช่วงแรกใช้กันในหมู่ชนชั้นสูงในกรุงเทพฯ ที่รับธรรมเนียมการกินบนโต๊ะแบบฝรั่ง', 'แต่คนไทยเลือกเอามาแค่ช้อนกับส้อม แล้วทิ้งมีดไป'),
  S('restaurant', { cam: { z: [1.04, 1.12], f: [960, 700] }, amb: 'amb_rest', actors: [A('hist', 960, 1080, 1.25, { armR: 'point' })] },
    'เหตุผลง่าย ๆ คือ อาหารไทยถูกหั่นเป็นชิ้นพอดีคำตั้งแต่อยู่ในครัว', 'บนโต๊ะจึงไม่ต้องหั่นอะไรอีก มีดเลยไม่จำเป็น', hist('และในวัฒนธรรมไทย การถือมีดบนสำรับอาหาร ยังดูไม่ค่อยเหมาะด้วย')),
  S('gov_room', { cam: { z: [1.0, 1.08] }, amb: 'amb_map', actors: [A('hist', 960, 1080, 1.25)] },
    'แล้วช้อนส้อมแพร่ไปทั่วประเทศได้อย่างไร นักประวัติศาสตร์มีคำอธิบายสองแบบ', 'แบบแรกบอกว่า ช่วงทศวรรษ 2480 รัฐบาลรณรงค์ให้คนไทยใช้ชีวิตแบบสมัยใหม่ รวมถึงกินข้าวบนโต๊ะด้วยช้อนส้อม', 'อีกแบบบอกว่า มันค่อย ๆ แพร่ไปเองตามการเติบโตของเมือง โรงเรียน และร้านอาหาร ซึ่งน่าจะมีส่วนทั้งสองอย่าง'),

  // ================= CH4: ETIQUETTE =================
  S('card', { rule: ['มารยาทบนโต๊ะ', 'ส้อม\nไม่เข้าปาก'], sfx: [{ id: 'page', at: 0 }], hold: 2.0, music: 'm_fun' }),
  S('restaurant', { cam: { z: [1.0, 1.08] }, amb: 'amb_rest', sfx: [{ id: 'clink', at: 0.6, vol: 0.4 }, { id: 'ding', at: 5.5, vol: 0.4 }],
    actors: [A('ton', 760, 1080, 1.25, { armR: 'point' }), A('emma', 1180, 1080, 1.2, { flip: true, eyes: 'happy', mouth: 'smile' })] },
    ton('ส้อมเอาไว้ช่วยตักนะ ปกติเราไม่เอาส้อมเข้าปาก'), 'ผู้ใหญ่หลายบ้านสอนว่าเอาส้อมเข้าปากดูไม่สุภาพ', 'และถ้ากินอิ่มแล้ว ให้วางช้อนส้อมคว่ำคู่กันไว้กลางจาน เป็นสัญญาณว่าเสร็จแล้ว'),
  S('tt_spoonfork', { cam: { z: [1.04, 1.1] }, amb: 'amb_rest' },
    'ที่น่าสนใจคือ ไม่ได้มีแค่คนไทยที่กินแบบนี้', 'ในฟิลิปปินส์ มาเลเซีย และอินโดนีเซีย ก็นิยมใช้ช้อนกับส้อมคู่กันเหมือนกัน'),

  // ================= OUTRO =================
  S('restaurant', { cam: { z: [1.04, 1.12], f: [960, 700] }, music: 'm_warm', amb: 'amb_rest', sfx: [{ id: 'clink', at: 0.5, vol: 0.4 }],
    actors: [A('emma', 760, 1080, 1.25, { eyes: 'happy', mouth: 'smile' }), A('ton', 1180, 1080, 1.2, { flip: true, eyes: 'happy', mouth: 'smile' })] },
    'ช้อนส้อมคู่หนึ่งบนโต๊ะ จึงเป็นเรื่องเล่าของการกินด้วยมือ ตะเกียบจากจีน และช้อนส้อมจากฝรั่ง', 'ที่คนไทยหยิบมาผสม จนกลายเป็นแบบไทย ๆ ของตัวเอง', emma('งั้นฉันก็ไม่ต้องหามีดแล้วสินะ')),
  S('card', { endcard: true, hold: 1.0 },
    'บ้านคุณถือช้อนมือไหน', 'แล้วเคยโดนผู้ใหญ่ดุเรื่องเอาส้อมเข้าปากไหม คอมเมนต์บอกกันหน่อย'),
  S('black', { hold: 3, sfx: [{ id: 'clink', at: 0.3, vol: 0.35 }] }),
];
