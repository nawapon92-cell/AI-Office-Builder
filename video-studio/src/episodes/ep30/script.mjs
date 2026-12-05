// Episode 30: "ไกรทอง ปราบชาละวัน" — Thai legend explainer (folk tale of Phichit, non-graphic).
// Tells the most widely known version, notes that tellings differ, and links the tale to Phichit today and to the Siamese crocodile. Sources: publish/ep30/youtube.md.

export const META = {
  title: 'ไกรทอง ปราบชาละวัน',
  disclaimer: 'เรียบเรียงจากนิทานพื้นบ้านเมืองพิจิตรและฉบับที่เล่าต่อกันมา รายละเอียดแต่ละสำนวนอาจต่างกัน',
  endcard: ['คุณสงสารชาละวัน', 'หรือเชียร์ไกรทอง?'],
  fps: 30,
};

export const SFX = {
  amb_river: { prompt: 'calm wide Thai river by day, water lapping wooden pier, birds, distant boat paddles, no music', dur: 22, loop: true },
  amb_cave:  { prompt: 'underwater cave, deep muffled water hum, slow bubbles, distant drips, eerie, no music', dur: 22, loop: true },
  amb_under: { prompt: 'underwater ambience, muffled bubbles, deep water current, no music', dur: 22, loop: true },
  amb_house: { prompt: 'old Thai wooden house interior, gentle breeze, birds outside, quiet, no music', dur: 22, loop: true },
  amb_park:  { prompt: 'Thai city park by a lake today, birds, children laughing in the distance, light traffic, no music', dur: 22, loop: true },
  splash:    { prompt: 'huge animal bursting out of a river, big water splash', dur: 3 },
  splash_s:  { prompt: 'small water splash and ripples', dur: 2 },
  bubbles:   { prompt: 'diving into water, rush of bubbles, muffled', dur: 3 },
  roar:      { prompt: 'deep crocodile hiss and low growl, echoing', dur: 3 },
  scream:    { prompt: 'short gasp of surprised young woman, then splash, not graphic', dur: 2 },
  crowd:     { prompt: 'crowd of villagers gasping and murmuring in alarm', dur: 3 },
  cheer:     { prompt: 'crowd of villagers cheering joyfully, clapping', dur: 4 },
  magic:     { prompt: 'magical shimmer, crystal chime with soft whoosh', dur: 3 },
  candle:    { prompt: 'candle wick igniting with a soft whoosh, then a magical hum', dur: 3 },
  gong:      { prompt: 'single bronze gong struck once, deep resonance', dur: 4 },
  page:      { prompt: 'old paper card flipping onto a wooden table, single soft paper sound', dur: 1.5 },
  hmm:       { prompt: 'curious mysterious short sting, soft chime', dur: 2 },
  title_hit: { prompt: 'cinematic title hit, deep drum with Thai gong and water splash shimmer', dur: 4 },
};

export const MUSIC = {
  m_legend: 'Thai folk legend music, ranat xylophone and khlui flute with soft drums, storytelling and mysterious, no vocals',
  m_dark:   'dark mysterious underwater ambient score, low drones and soft bells, tension, no vocals',
  m_action: 'exciting Thai adventure music, fast drums and ranat, heroic chase, no vocals',
  m_doc:    'neutral documentary underscore, soft pulse, light hand percussion and warm pads, curious and thoughtful, no vocals',
  m_warm:   'warm happy Thai traditional music, light ranat and khim, celebration, no vocals',
};

const A = (id, x, y, s = 1.5, o = {}) => ({ id, x, y, s, ...o });
const S = (loc, spec, ...lines) => ({ loc, ...spec, lines });
const P = (type, x, y, s = 1, o = {}) => ({ type, x, y, s, ...o });
const CROC = (x, y, s, o = {}) => P('croc', x, y, s, { depth: 1, ...o });
const guide = (t) => ({ t, who: 'guide' });

export const SHOTS = [
  // ================= HOOK =================
  S('river_dusk', { cam: { z: [1.0, 1.1], f: [1100, 800] }, music: 'm_legend', amb: 'amb_river', sfx: [{ id: 'splash', at: 3.2, vol: 0.5 }],
    props: [CROC(1000, 960, 2.2, { crown: true })] },
    'ใต้แม่น้ำเมืองพิจิตร มีถ้ำลึกที่ไม่มีใครกล้าเข้าใกล้', 'ในถ้ำนั้น มีพญาจระเข้ที่แปลงร่างเป็นคนได้ ชื่อว่า ชาละวัน', 'และคนเดียวที่กล้าดำลงไปหามัน คือชายหนุ่มชื่อ ไกรทอง'),
  S('black', { title: true, hold: 3.5, sfx: [{ id: 'title_hit', at: 0 }] }),

  // ================= CH1: CHALAWAN =================
  S('card', { rule: ['พญาจระเข้ชาละวัน', 'ราชาใต้แม่น้ำ\nผู้มีแก้ววิเศษ'], sfx: [{ id: 'page', at: 0 }], hold: 2.0, music: 'm_dark' }),
  S('croc_cave', { cam: { z: [1.0, 1.1], f: [960, 600] }, amb: 'amb_cave', sfx: [{ id: 'magic', at: 0.6, vol: 0.45 }],
    actors: [A('chalawan', 960, 1080, 1.3), A('wimala', 640, 1080, 1.15)] },
    'นิทานเล่าว่า ชาละวันเป็นพญาจระเข้ที่อาศัยอยู่ในถ้ำทองใต้แม่น้ำ', 'ในถ้ำมีแก้ววิเศษส่องสว่าง ทำให้จระเข้ที่อยู่ในนั้นกลายร่างเป็นมนุษย์ได้', 'ชาละวันมีเมียสองคน คือวิมาลา กับเลื่อมลายวรรณ ใช้ชีวิตเหมือนเจ้าเมืองใต้น้ำ'),
  S('croc_cave_dark', { cam: { z: [1.04, 1.12], f: [960, 700] }, amb: 'amb_cave', sfx: [{ id: 'roar', at: 0.8, vol: 0.4 }],
    actors: [A('chalawan', 960, 1080, 1.3, { eyes: 'angry', mouth: 'grit' })] },
    'บรรพบุรุษจระเข้มีข้อห้ามสำคัญข้อหนึ่ง คือห้ามทำร้ายมนุษย์', 'แต่ชาละวันกลับคิดว่าตัวเองเก่งกว่าใคร และไม่สนใจคำห้ามนั้น'),

  // ================= CH2: THE ABDUCTION =================
  S('card', { rule: ['เหตุร้ายที่ท่าน้ำ', 'ลูกสาวเศรษฐี\nหายไปในแม่น้ำ'], sfx: [{ id: 'page', at: 0 }], hold: 2.0, music: 'm_legend' }),
  S('pier_day', { cam: { z: [1.0, 1.08] }, amb: 'amb_river', sfx: [{ id: 'splash_s', at: 1.5, vol: 0.35 }],
    actors: [A('taphao', 760, 1080, 1.2, { eyes: 'happy', mouth: 'smile' }), A('taphao2', 1080, 1080, 1.15, { flip: true })] },
    'ที่เมืองพิจิตร มีเศรษฐีคนหนึ่ง มีลูกสาวสองคน ชื่อตะเภาทอง กับตะเภาแก้ว', 'วันหนึ่ง สองพี่น้องลงไปเล่นน้ำที่ท่าน้ำหน้าบ้าน'),
  S('pier_day', { cam: { z: [1.06, 1.14], f: [900, 800] }, music: 'm_action', amb: 'amb_river', sfx: [{ id: 'splash', at: 0.4, vol: 0.6 }, { id: 'scream', at: 0.8, vol: 0.4 }],
    props: [CROC(560, 1010, 2.0, { crown: true })], actors: [A('taphao2', 1450, 1080, 1.15, { flip: true, eyes: 'wide', mouth: 'o', sweat: true })] },
    'ทันใดนั้น จระเข้ตัวใหญ่ก็โผล่ขึ้นจากน้ำ แล้วคาบตะเภาทองดำหายลงไป', 'ตะเภาแก้วร้องให้คนช่วย แต่ผิวน้ำก็กลับเงียบสนิท'),
  S('house_day', { cam: { z: [1.0, 1.08] }, amb: 'amb_house', sfx: [{ id: 'gong', at: 0.5, vol: 0.4 }, { id: 'crowd', at: 3.5, vol: 0.4 }],
    actors: [A('setthi', 960, 1080, 1.3, { armR: 'point' }), A('villager', 560, 1080, 1.1), A('villager2', 1360, 1080, 1.1, { flip: true })] },
    'เศรษฐีเสียใจมาก จึงประกาศไปทั่วเมือง', 'ใครปราบจระเข้ได้ และพาลูกสาวกลับมา จะยกลูกสาวให้ พร้อมทรัพย์สมบัติอีกครึ่งหนึ่ง', 'หมอจระเข้หลายคนมาลองดี แต่ไม่มีใครสู้ชาละวันได้เลย'),

  // ================= CH3: KRAI THONG =================
  S('card', { rule: ['ไกรทอง', 'หนุ่มจากนนทบุรี\nกับเทียนระเบิดน้ำ'], sfx: [{ id: 'page', at: 0 }, { id: 'hmm', at: 0.6, vol: 0.4 }], hold: 2.0, music: 'm_legend' }),
  S('interior', { cam: { z: [1.0, 1.08] }, amb: 'amb_house', sfx: [{ id: 'candle', at: 2.2, vol: 0.5 }],
    actors: [A('teacher', 700, 1080, 1.2, { armR: 'point' }), A('kraithong', 1200, 1080, 1.25, { flip: true })],
    props: [P('candle', 950, 1000, 1.4, { depth: 1 })] },
    'ข่าวไปถึงไกรทอง ชายหนุ่มจากเมืองนนทบุรี ที่เรียนวิชาปราบจระเข้มาจากอาจารย์', 'ก่อนออกเดินทาง อาจารย์มอบของวิเศษให้ คือหอกคู่มือ และเทียนระเบิดน้ำ', 'เทียนนี้ เมื่อจุดแล้วดำลงไป น้ำจะแหวกออกเป็นทาง ให้เดินลงไปใต้แม่น้ำได้'),
  S('pier', { cam: { z: [1.0, 1.08] }, amb: 'amb_river', actors: [A('kraithong', 900, 1080, 1.3, { armR: 'point' }), A('setthi', 1300, 1080, 1.2, { flip: true })] },
    'ไกรทองล่องเรือมาถึงพิจิตร แล้วรับอาสาเศรษฐี', 'คนทั้งเมืองมามุงดูที่ริมฝั่ง ว่าชายหนุ่มคนนี้จะทำได้จริงหรือ'),

  // ================= CH4: THE FIGHT =================
  S('card', { rule: ['ศึกใต้แม่น้ำ', 'คนกับพญาจระเข้'], sfx: [{ id: 'page', at: 0 }], hold: 2.0, music: 'm_action' }),
  S('river', { cam: { z: [1.0, 1.1], f: [1100, 800] }, amb: 'amb_river', sfx: [{ id: 'splash', at: 1.0, vol: 0.6 }, { id: 'roar', at: 3.0, vol: 0.4 }, { id: 'cheer', at: 7.0, vol: 0.3 }],
    props: [CROC(1220, 980, 2.0, { crown: true })], actors: [A('kraithong', 560, 1080, 1.3, { eyes: 'fierce', mouth: 'grit' })] },
    'ไกรทองร่ายมนต์เรียกจระเข้ จนชาละวันทนไม่ไหว ต้องโผล่ขึ้นมาสู้', 'ทั้งคู่ต่อสู้กันกลางแม่น้ำ น้ำกระจายไปทั่ว', 'สุดท้ายชาละวันสู้ไม่ได้ จึงหนีกลับลงไปในถ้ำ'),
  S('croc_dive', { cam: { z: [1.0, 1.1], f: [1200, 800] }, music: 'm_dark', amb: 'amb_under', sfx: [{ id: 'bubbles', at: 0.4, vol: 0.5 }, { id: 'candle', at: 2.5, vol: 0.4 }],
    actors: [A('kraithong', [500, 1100], 1000, 1.1, { walk: true })], props: [P('candle', 420, 960, 1.2, { depth: 1 })] },
    'ไกรทองจุดเทียนระเบิดน้ำ แล้วดำตามลงไป', 'น้ำแหวกเป็นทาง พาเขาไปจนถึงปากถ้ำของชาละวัน'),
  S('croc_cave', { cam: { z: [1.0, 1.08], f: [960, 650] }, amb: 'amb_cave', sfx: [{ id: 'magic', at: 0.4, vol: 0.4 }],
    actors: [A('kraithong', 520, 1080, 1.25, { armR: 'point' }), A('taphao', 960, 1080, 1.15, { eyes: 'wide', mouth: 'o' }), A('wimala', 1380, 1080, 1.15, { flip: true, eyes: 'wide', mouth: 'o' })] },
    'ในถ้ำ เขาพบตะเภาทองที่ยังปลอดภัย', 'ชาละวันที่หมดแรงแล้ว ต้องออกมาสู้เป็นครั้งสุดท้าย', 'และในที่สุด ไกรทองก็ปราบพญาจระเข้ได้สำเร็จ'),
  S('pier_day', { cam: { z: [1.0, 1.08] }, music: 'm_warm', amb: 'amb_river', sfx: [{ id: 'cheer', at: 0.3, vol: 0.5 }],
    actors: [A('villager', 400, 1080, 1.05), A('kraithong', 760, 1080, 1.3, { eyes: 'happy', mouth: 'smile' }), A('taphao', 1060, 1080, 1.15, { flip: true, eyes: 'happy', mouth: 'smile' }), A('setthi', 1380, 1080, 1.2, { flip: true, eyes: 'happy', mouth: 'smile' })] },
    'ไกรทองพาตะเภาทองกลับขึ้นฝั่ง ชาวเมืองโห่ร้องกันทั้งเมือง', 'เศรษฐียกทั้งตะเภาทองและตะเภาแก้วให้แต่งงานกับไกรทอง', 'แต่นิทานยังมีภาคต่อ เพราะเรื่องระหว่างไกรทองกับวิมาลา เมียของชาละวัน ยังไม่จบแค่นั้น'),

  // ================= CH5: TWO SIDES =================
  S('card', { rule: ['ใครคือผู้ร้าย?', 'นิทานเรื่องเดียว\nมองได้สองแบบ'], sfx: [{ id: 'page', at: 0 }, { id: 'hmm', at: 0.6, vol: 0.4 }], hold: 2.0, music: 'm_doc' }),
  S('croc_cave_dark', { cam: { z: [1.04, 1.12], f: [960, 700] }, dof: true, amb: 'amb_cave', actors: [A('wimala', 960, 1080, 1.25, { eyes: 'sad', mouth: 'frown' })] },
    'ในแบบที่เล่ากันทั่วไป ชาละวันคือผู้ร้ายที่ทำผิดคำสั่งบรรพบุรุษ และไกรทองคือวีรบุรุษ', 'แต่ก็มีคนมองอีกมุมว่า ชาละวันคือเจ้าถิ่นที่ถูกคนนอกมาปราบ และวิมาลาคือคนที่เสียทุกอย่าง', 'นิทานเรื่องนี้ถูกเล่าต่อกันหลายสำนวน และถูกนำไปทำเป็นบทละคร หนัง และละครทีวีอีกหลายครั้ง แต่ละเวอร์ชันจึงเล่าต่างกันไปบ้าง'),
  S('river', { cam: { z: [1.0, 1.08], f: [1100, 800] }, amb: 'amb_river', props: [CROC(1180, 990, 1.8)], actors: [A('guide', 700, 1080, 1.2, { armR: 'point' })] },
    'แล้วทำไมต้องเป็นจระเข้', 'เพราะในอดีต แม่น้ำน่านและบึงต่าง ๆ แถบพิจิตร เคยมีจระเข้น้ำจืดชุกชุมจริง', guide('จระเข้สายพันธุ์นี้คือจระเข้น้ำจืดสยาม ปัจจุบันในธรรมชาติเหลือน้อยมาก จนอยู่ในสถานะใกล้สูญพันธุ์อย่างยิ่ง')),

  // ================= OUTRO =================
  S('phichit_park', { cam: { z: [1.0, 1.1], f: [1300, 700] }, amb: 'amb_park', sfx: [{ id: 'gong', at: 0.4, vol: 0.3 }],
    actors: [A('guide', 600, 1080, 1.2, { armR: 'point' }), A('kid', 880, 1080, 1.05, { flip: true, eyes: 'wide', mouth: 'o' })] },
    'ทุกวันนี้ ที่จังหวัดพิจิตรยังมีร่องรอยของตำนานนี้ให้เห็น', 'ในอุทยานเมืองเก่าพิจิตร มีจุดที่เรียกกันว่าถ้ำชาละวัน', 'และที่บึงสีไฟ ก็มีรูปปั้นจระเข้ตัวใหญ่ ที่คนมาถ่ายรูปกันไม่ขาดสาย'),
  S('card', { endcard: true, hold: 1.0 },
    'คุณสงสารชาละวัน หรือเชียร์ไกรทอง', 'แล้วเคยไปเห็นรูปปั้นจระเข้ที่พิจิตรหรือยัง คอมเมนต์บอกกันหน่อย'),
  S('black', { hold: 3, sfx: [{ id: 'splash_s', at: 0.3, vol: 0.35 }] }),
];
