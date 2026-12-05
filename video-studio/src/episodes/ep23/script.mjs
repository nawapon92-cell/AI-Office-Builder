// Episode 23: "ข้าวเหนียว vs ข้าวเจ้า ทำไมกินต่างภาค" — odd-facts explainer. Sources: publish/ep23/youtube.md.

export const META = {
  title: 'ข้าวเหนียว vs ข้าวเจ้า',
  disclaimer: 'เรียบเรียงจากบทความประวัติศาสตร์อาหารและงานวิจัยด้านพันธุกรรมข้าว บางประเด็นยังเป็นข้อสันนิษฐาน',
  endcard: ['คุณเป็นทีมไหน', 'ข้าวเหนียว หรือ ข้าวเจ้า?'],
  fps: 30,
};

export const SFX = {
  amb_field: { prompt: 'Thai countryside rice fields, birds, gentle wind, distant buffalo bell, no music', dur: 22, loop: true },
  amb_home:  { prompt: 'rural Thai house kitchen in the morning, roosters outside, steam bubbling, light chatter, no music', dur: 22, loop: true },
  amb_city:  { prompt: 'Bangkok food court lunchtime, plates and spoons clinking, people chatting, no music', dur: 22, loop: true },
  amb_lab:   { prompt: 'quiet laboratory, soft equipment hum, glass clinking softly, no music', dur: 22, loop: true },
  amb_port:  { prompt: 'old river port, sacks being loaded onto wooden boats, men calling, water lapping, no music', dur: 22, loop: true },
  amb_map:   { prompt: 'quiet study room, soft paper rustle, distant clock ticking, calm, no music', dur: 22, loop: true },
  steam:     { prompt: 'rice steaming in a bamboo basket over a pot, steam hissing softly', dur: 3 },
  spoon:     { prompt: 'metal spoon and fork clinking on a ceramic plate', dur: 2 },
  pop:       { prompt: 'cheerful cartoon pop and sparkle', dur: 1.5 },
  hmm:       { prompt: 'playful curious cartoon question sting, short', dur: 2 },
  page:      { prompt: 'old paper card flipping onto a wooden table, single soft paper sound', dur: 1.5 },
  vs:        { prompt: 'playful versus fight sting, short whoosh and punch, cartoon', dur: 2 },
  title_hit: { prompt: 'upbeat playful documentary title hit with a light drum and whoosh', dur: 3 },
};

export const MUSIC = {
  m_fun:   'playful upbeat documentary music, plucked strings and light percussion, curious and fun, no vocals',
  m_isan:  'cheerful Isan folk instrumental, khaen and phin, bright and fun, no vocals',
  m_think: 'curious thoughtful underscore, soft piano and pizzicato, light mystery, no vocals',
  m_warm:  'warm gentle acoustic underscore, soft guitar and light percussion, homely, no vocals',
};

const A = (id, x, y, s = 1.5, o = {}) => ({ id, x, y, s, ...o });
const S = (loc, spec, ...lines) => ({ loc, ...spec, lines });

export const SHOTS = [
  // ================= HOOK =================
  S('rice_both', { cam: { z: [1.0, 1.08] }, music: 'm_fun', amb: 'amb_city', sfx: [{ id: 'vs', at: 1.2, vol: 0.5 }] },
    'คนเหนือกับคนอีสาน ปั้นข้าวเหนียวจิ้มน้ำพริกด้วยมือ', 'ส่วนคนภาคกลาง ตักข้าวสวยด้วยช้อนส้อม', 'ประเทศเดียวกันแท้ ๆ ทำไมข้าวที่กินถึงไม่เหมือนกัน'),
  S('paddy', { cam: { z: [1.04, 1.12] }, amb: 'amb_field', actors: [A('isan', 640, 1080, 1.25, { armR: 'wave' }), A('bkk', 1280, 1080, 1.25, { flip: true })] },
    'คำตอบเกี่ยวข้องกับทั้งวิทยาศาสตร์ ประวัติศาสตร์ และวิถีชีวิต', 'และอาจทำให้คุณมองข้าวในจานเปลี่ยนไป'),
  S('black', { title: true, hold: 3.0, sfx: [{ id: 'title_hit', at: 0 }] }),

  // ================= CH1: SCIENCE =================
  S('card', { rule: ['เหนียว หรือ ร่วน', 'ความต่างอยู่ที่แป้ง'], sfx: [{ id: 'page', at: 0 }, { id: 'pop', at: 0.6, vol: 0.4 }], hold: 2.0, music: 'm_think' }),
  S('gov_room', { cam: { z: [1.0, 1.06] }, amb: 'amb_lab', actors: [A('scientist', 960, 1080, 1.3, { armR: 'point' })] },
    'ข้าวทุกเม็ดมีแป้งสองแบบ คือ อะไมโลส กับ อะไมโลเพคติน', 'ข้าวเจ้ามีอะไมโลสอยู่พอสมควร หุงแล้วจึงร่วนเป็นเม็ด ๆ', 'ส่วนข้าวเหนียวแทบไม่มีอะไมโลสเลย มีแต่อะไมโลเพคติน ที่ทำให้เม็ดข้าวเกาะกันแน่น'),
  S('gov_room', { cam: { z: [1.06, 1.12], f: [960, 620] }, amb: 'amb_lab', actors: [A('scientist', 960, 1080, 1.3, { eyes: 'happy' })] },
    'นักวิทยาศาสตร์พบว่า ความเหนียวนี้เกิดจากการเปลี่ยนแปลงของยีนเพียงตัวเดียว', 'แล้วชาวนาในอดีตก็เลือกเก็บพันธุ์ข้าวที่เหนียวไว้ปลูกต่อ รุ่นแล้วรุ่นเล่า', 'พูดง่าย ๆ คือ ข้าวเหนียวเกิดจากธรรมชาติ บวกกับรสนิยมของคนกินมาหลายพันปี'),

  // ================= CH2: HISTORY =================
  S('card', { rule: ['ย้อนเวลา', 'ข้าวเหนียว\nอาหารหลักของคนไท-ลาว'], sfx: [{ id: 'page', at: 0 }], hold: 2.0, music: 'm_isan' }),
  S('lablae', { cam: { z: [1.0, 1.06] }, amb: 'amb_field', actors: [A('nuea', 760, 1080, 1.25), A('farmer', 1140, 1080, 1.25, { flip: true })] },
    'นักประวัติศาสตร์หลายคนเชื่อว่า ข้าวเหนียวเป็นอาหารหลักของกลุ่มคนที่พูดภาษาตระกูลไท-ลาวมาตั้งแต่โบราณ', 'บางบทความเล่าว่า ในอดีตคนกินข้าวเหนียวกันกว้างกว่าทุกวันนี้มาก', 'ทุกวันนี้ ลาวกับไทยเป็นสองประเทศที่ยังกินข้าวเหนียวเป็นอาหารหลักกันมากที่สุดในโลก'),
  S('rice_sticky', { cam: { z: [1.0, 1.1], f: [960, 780] }, amb: 'amb_home', sfx: [{ id: 'steam', at: 0.6, vol: 0.5 }] },
    'ข้าวเหนียวไม่ได้หุงด้วยน้ำ แต่ต้องแช่ไว้ แล้วนึ่งในหวด', 'นึ่งเสร็จก็ใส่กระติ๊บ พกไปกินได้ทั้งวัน', 'กินกับแจ่ว ส้มตำ ลาบ หรือปลาปิ้ง ปั้นเป็นก้อนแล้วจิ้ม ไม่ต้องใช้ช้อนเลย'),

  // ================= CH3: WHY THE CENTRAL PLAINS CHANGED =================
  S('card', { rule: ['ทำไมภาคกลาง', 'หันมากินข้าวเจ้า?'], sfx: [{ id: 'page', at: 0 }, { id: 'hmm', at: 0.6, vol: 0.4 }], hold: 2.0, music: 'm_think' }),
  S('river', { cam: { z: [1.0, 1.06] }, amb: 'amb_port', actors: [A('trader', 760, 1080, 1.25, { armR: 'wave' }), A('farmer', 1140, 1080, 1.25, { flip: true })] },
    'ไม่มีคำตอบเดียว แต่มีหลายปัจจัยที่นักวิชาการพูดถึง', 'ข้อแรก คือการค้า ภาคกลางเป็นเมืองท่า ติดต่อกับพ่อค้าต่างชาติมาตลอด', 'และเมื่อไทยเริ่มส่งข้าวขายต่างประเทศเป็นจำนวนมาก ตลาดโลกต้องการข้าวเจ้ามากกว่าข้าวเหนียว'),
  S('noodle_street', { cam: { z: [1.0, 1.06] }, amb: 'amb_city', sfx: [{ id: 'spoon', at: 1.0, vol: 0.5 }], actors: [A('bkk', 700, 1080, 1.25, { eyes: 'happy' }), A('trader', 1150, 1090, 1.25, { armR: 'hold' })] },
    'ข้อที่สอง คืออิทธิพลจากครัวจีน ทั้งการผัดในกระทะ อาหารที่มีน้ำแกง และการใช้ช้อน', 'อาหารแบบนี้ เข้ากับข้าวสวยร่วน ๆ มากกว่าข้าวเหนียวที่เป็นก้อน', 'ข้าวเหนียวในภาคกลางจึงค่อย ๆ กลายเป็นของหวาน และอาหารในงานบุญแทน'),
  S('paddy_gold', { cam: { z: [1.0, 1.08] }, amb: 'amb_field', actors: [A('farmer', 960, 1080, 1.3, { armR: 'wave' })] },
    'ส่วนในภาคเหนือและอีสาน ข้าวเหนียวเข้ากับวิถีชีวิตชาวนามาก', 'นึ่งครั้งเดียวตอนเช้า ห่อไปกินที่นาได้ทั้งวัน หลายคนบอกว่ากินแล้วอยู่ท้องกว่า', 'ทุกวันนี้ ชาวนาหลายบ้านยังปลูกข้าวเหนียวไว้กินเอง และปลูกข้าวหอมมะลิไว้ขาย'),

  // ================= OUTRO =================
  S('rice_both', { cam: { z: [1.06, 1.0] }, music: 'm_warm', amb: 'amb_home' },
    'ข้าวเหนียวกับข้าวเจ้า จึงไม่ใช่แค่เรื่องของรสนิยม', 'แต่เป็นร่องรอยของพันธุกรรม การค้า และประวัติศาสตร์ ที่ซ่อนอยู่ในจานข้าวทุกมื้อ'),
  S('paddy_dusk', { cam: { z: [1.0, 1.08] }, amb: 'amb_field', actors: [A('isan', 640, 1080, 1.25, { eyes: 'happy', mouth: 'smile' }), A('nuea', 960, 1080, 1.2, { eyes: 'happy', mouth: 'smile' }), A('bkk', 1280, 1080, 1.25, { flip: true, eyes: 'happy', mouth: 'smile' })] },
    'และไม่ว่าคุณจะเป็นทีมไหน', 'ข้าวไทยทั้งสองแบบ ก็อร่อยไม่แพ้กัน'),
  S('card', { endcard: true, hold: 1.0 },
    'คุณเป็นทีมข้าวเหนียว หรือทีมข้าวเจ้า', 'แล้วเมนูไหนที่ต้องกินกับข้าวเหนียวเท่านั้น คอมเมนต์บอกกันหน่อย'),
  S('black', { hold: 3, sfx: [{ id: 'pop', at: 0.4, vol: 0.4 }] }),
];
