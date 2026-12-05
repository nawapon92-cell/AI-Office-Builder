// Episode 43: "ส้มตำ ของไทยแท้แค่ไหน" — odd-facts explainer on the American origins of papaya, chili and tomato. Sources: publish/ep43/youtube.md.

export const META = {
  title: 'ส้มตำ ไทยแท้แค่ไหน?',
  disclaimer: 'เรียบเรียงจากงานด้านประวัติศาสตร์อาหาร ที่มาของอาหารพื้นบ้านบางอย่างยังมีคำอธิบายมากกว่าหนึ่งแบบ',
  endcard: ['คุณเป็นทีมส้มตำไทย', 'หรือทีมตำปูปลาร้า?'],
  fps: 30,
};

export const SFX = {
  amb_street:{ prompt: 'busy Bangkok street food area in the evening, motorbikes, chatter, wok sizzling, no music', dur: 22, loop: true },
  amb_field: { prompt: 'Isan countryside rice fields, wind, birds, cicadas, calm afternoon, no music', dur: 22, loop: true },
  amb_map:   { prompt: 'quiet study room, soft paper rustle, distant clock ticking, calm, no music', dur: 22, loop: true },
  amb_sea:   { prompt: 'old wooden sailing ship at sea, creaking, waves, wind in sails, no music', dur: 22, loop: true },
  pok:       { prompt: 'wooden pestle pounding in a clay mortar, pok pok rhythm, several hits', dur: 4 },
  confused:  { prompt: 'cartoon confused sound, short boing with a question tone', dur: 2 },
  ding:      { prompt: 'bright cheerful ding, idea moment', dur: 2 },
  hot:       { prompt: 'cartoon spicy sound, sizzling whoosh with a small comedic gasp', dur: 2 },
  unroll:    { prompt: 'old paper map unrolled on a wooden table', dur: 2 },
  page:      { prompt: 'old paper card flipping onto a wooden table, single soft paper sound', dur: 1.5 },
  title_hit: { prompt: 'playful cinematic title hit, wooden pok pok hit with a bright shimmer', dur: 4 },
};

export const MUSIC = {
  m_fun:   'playful light documentary music, pizzicato strings and marimba, curious and fun, no vocals',
  m_isan:  'cheerful Isan folk instrumental, khaen and phin, light and bouncy, no vocals',
  m_sea:   'adventurous sea voyage music, light strings and percussion, rolling rhythm, no vocals',
  m_warm:  'warm upbeat acoustic music, light ukulele and claps, happy ending, no vocals',
};

const A = (id, x, y, s = 1.5, o = {}) => ({ id, x, y, s, ...o });
const S = (loc, spec, ...lines) => ({ loc, ...spec, lines });
const mike = (t) => ({ t, who: 'mike' });
const ploy = (t) => ({ t, who: 'ploy' });
const vendor = (t) => ({ t, who: 'vendor' });

export const SHOTS = [
  // ================= HOOK =================
  S('noodle_street_dusk', { cam: { z: [1.0, 1.08] }, music: 'm_fun', amb: 'amb_street', sfx: [{ id: 'pok', at: 0.4, vol: 0.5 }, { id: 'hot', at: 5.0, vol: 0.5 }],
    actors: [A('vendor', 560, 1080, 1.2, { armR: 'point' }), A('ploy', 1000, 1080, 1.2, { flip: true }), A('mike', 1350, 1080, 1.25, { flip: true, eyes: 'wide', mouth: 'o', sweat: true })] },
    'ไมค์กินส้มตำเผ็ดจนน้ำตาไหล แล้วหันมาถามพลอย', mike('ส้มตำนี่ เป็นอาหารไทยแท้ ๆ มาตั้งแต่โบราณเลยใช่ไหม'), ploy('ก็ต้องใช่สิ'), 'แต่ความจริงคือ วัตถุดิบหลักของส้มตำเกือบครึ่งจาน เดินทางมาไกลถึงอีกฟากหนึ่งของโลก'),
  S('black', { title: true, hold: 3.5, sfx: [{ id: 'title_hit', at: 0 }] }),

  // ================= CH1: PAPAYA =================
  S('card', { rule: ['มะละกอ', 'มาจากอเมริกากลาง'], sfx: [{ id: 'page', at: 0 }], hold: 2.0, music: 'm_sea' }),
  S('tt_somtam', { cam: { z: [1.0, 1.1], f: [900, 560] }, amb: 'amb_street', sfx: [{ id: 'pok', at: 0.4, vol: 0.4 }] },
    'มาดูในครกกันทีละอย่าง เริ่มจากพระเอกของจาน คือมะละกอดิบ', 'มะละกอเป็นพืชพื้นเมืองของเม็กซิโกตอนใต้และอเมริกากลาง', 'ก่อนหน้านั้น ทั้งเอเชียไม่มีใครเคยเห็นต้นมะละกอเลย'),
  S('world_papaya', { cam: { z: [1.0, 1.06] }, amb: 'amb_map', sfx: [{ id: 'unroll', at: 0.2, vol: 0.5 }] },
    'ราวสี่ร้อยกว่าปีก่อน เรือของสเปนแล่นข้ามมหาสมุทรแปซิฟิก จากเม็กซิโกมาถึงมะนิลาในฟิลิปปินส์', 'มะละกอติดเรือมาด้วย แล้วค่อย ๆ แพร่ไปทั่วเอเชียตะวันออกเฉียงใต้ จนถึงสยาม', 'ปลูกง่าย โตเร็ว ไม่นานก็มีอยู่ทุกหลังบ้าน'),

  // ================= CH2: CHILI =================
  S('card', { rule: ['พริก', 'ก็มาจากอเมริกาเหมือนกัน'], sfx: [{ id: 'page', at: 0 }, { id: 'hot', at: 0.6, vol: 0.4 }], hold: 2.0, music: 'm_sea' }),
  S('world_chili', { cam: { z: [1.0, 1.06] }, amb: 'amb_sea' },
    'ตัวที่น่าตกใจกว่า คือพริก ที่ทำให้อาหารไทยเผ็ดจนโลกจำได้', 'พริกเป็นพืชจากทวีปอเมริกา โคลัมบัสนำกลับไปยุโรปหลังการเดินทางในปีหนึ่งสี่เก้าสอง', 'จากนั้นพ่อค้าโปรตุเกสก็นำไปปลูกที่อินเดีย และส่งต่อมาถึงเอเชียตะวันออกเฉียงใต้ ภายในเวลาไม่ถึงร้อยปี'),
  S('tt_pepper', { cam: { z: [1.0, 1.08] }, amb: 'amb_map', sfx: [{ id: 'ding', at: 3.0, vol: 0.4 }] },
    'แล้วก่อนมีพริก คนไทยกินเผ็ดกันยังไง', 'คำตอบที่นักประวัติศาสตร์อาหารให้กันบ่อย คือความเผ็ดร้อนมาจากพริกไทย ขิง ข่า และเครื่องเทศอื่น ๆ', 'หลายคนอธิบายว่า พอพริกจากอเมริกามาถึง คนจึงเรียกของเดิมว่าพริกไทย เพื่อแยกจากพริกชนิดใหม่ แต่ที่มาของชื่อนี้ ก็ยังมีคำอธิบายอื่นอยู่ด้วย'),
  S('tt_somtam', { cam: { z: [1.06, 1.16], f: [1000, 640] }, amb: 'amb_street' },
    'และยังไม่หมด มะเขือเทศ กับถั่วลิสงในส้มตำไทย ก็มาจากทวีปอเมริกาทั้งคู่', 'แต่น้ำปลา มะนาว กระเทียม ถั่วฝักยาว และฝีมือการตำ เป็นของฝั่งนี้ล้วน ๆ'),

  // ================= CH3: BEFORE PAPAYA =================
  S('card', { rule: ['ก่อนมีมะละกอ', 'คนอีสานตำอะไร?'], sfx: [{ id: 'page', at: 0 }], hold: 2.0, music: 'm_isan' }),
  S('paddy', { cam: { z: [1.0, 1.08] }, amb: 'amb_field', sfx: [{ id: 'pok', at: 1.0, vol: 0.4 }], actors: [A('farmer', 760, 1080, 1.2), A('vendor', 1150, 1080, 1.15, { flip: true })] },
    'การตำของในครก เป็นวิธีทำอาหารที่อยู่คู่คนลุ่มน้ำโขงมานาน', 'บางงานอธิบายว่า คนในท้องถิ่นตำแตง ตำผักและผลไม้อื่น ๆ กันมาก่อนแล้ว', 'พอมะละกอเข้ามา มันกรอบ ตำง่าย และหาได้ทั้งปี จึงกลายเป็นวัตถุดิบหลักของจานนี้'),
  S('tt_somtam_old', { cam: { z: [1.0, 1.08] }, amb: 'amb_field' },
    'ในภาษาลาวและภาษาอีสาน มะละกอเรียกว่า หมากหุ่ง ส้มตำจึงถูกเรียกว่า ตำหมากหุ่ง หรือตำบักหุ่ง', 'ส่วนคำถามว่าส้มตำเกิดที่ลาวหรืออีสานก่อน ยังเถียงกันได้ไม่จบ', 'เพราะทั้งสองฝั่งโขง เคยเป็นพื้นที่วัฒนธรรมเดียวกันมาหลายร้อยปี'),
  S('noodle_street', { cam: { z: [1.0, 1.08] }, amb: 'amb_street', sfx: [{ id: 'pok', at: 0.6, vol: 0.4 }], actors: [A('vendor', 700, 1080, 1.2, { armR: 'point' }), A('ploy', 1150, 1080, 1.15, { flip: true })] },
    'ส้มตำมาโด่งดังในกรุงเทพฯ ช่วงหลายสิบปีหลัง ตามคนอีสานที่ย้ายมาทำงานในเมือง', 'แล้วก็แตกออกเป็นหลายแบบ ทั้งตำไทยรสหวานใส่ถั่ว ตำปูปลาร้า ตำซั่ว และอีกสารพัดตำ', vendor('จะเอาเผ็ดกี่เม็ดจ๊ะ')),

  // ================= OUTRO =================
  S('noodle_street_dusk', { cam: { z: [1.04, 1.12], f: [960, 700] }, music: 'm_warm', sfx: [{ id: 'ding', at: 1.0, vol: 0.4 }],
    actors: [A('mike', 800, 1080, 1.25, { eyes: 'happy', mouth: 'smile' }), A('ploy', 1150, 1080, 1.2, { flip: true, eyes: 'happy', mouth: 'smile' })] },
    mike('สรุปว่าส้มตำ ไม่ใช่ของไทยแท้เหรอ'), ploy('วัตถุดิบมาจากทั่วโลก แต่คนที่คิดเอามาตำรวมกันจนอร่อยแบบนี้ คือคนแถวนี้นะ'), 'อาหารประจำชาติหลายจานก็เป็นแบบนี้ เกิดจากของที่เดินทางข้ามโลก มาเจอฝีมือของคนท้องถิ่น'),
  S('card', { endcard: true, hold: 1.0 },
    'คุณเป็นทีมส้มตำไทย หรือทีมตำปูปลาร้า', 'คอมเมนต์บอกกันหน่อย'),
  S('black', { hold: 3, sfx: [{ id: 'pok', at: 0.3, vol: 0.35 }] }),
];
