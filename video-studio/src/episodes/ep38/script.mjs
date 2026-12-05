// Episode 38: "ทำไมคนไทยเรียกคนต่างชาติว่า ฝรั่ง" — odd-facts / word-origin explainer. Sources: publish/ep38/youtube.md.

export const META = {
  title: 'ทำไมคนไทยเรียกคนต่างชาติว่า ฝรั่ง',
  disclaimer: 'เรียบเรียงจากงานด้านนิรุกติศาสตร์และประวัติศาสตร์การค้า ที่มาของคำบางคำยังมีคำอธิบายมากกว่าหนึ่งแบบ',
  endcard: ['ฝรั่งที่คุณนึกถึงก่อน', 'คือคน หรือผลไม้?'],
  fps: 30,
};

export const SFX = {
  amb_market:{ prompt: 'busy Thai fruit market, vendors calling, plastic bags rustling, motorbikes, no music', dur: 22, loop: true },
  amb_port:  { prompt: 'busy old tropical harbour, gulls, traders shouting in many languages, ropes and wooden docks, no music', dur: 22, loop: true },
  amb_map:   { prompt: 'quiet study room, soft paper rustle, distant clock ticking, calm, no music', dur: 22, loop: true },
  amb_city:  { prompt: 'old riverside city, boats paddling, temple bells far away, birds, no music', dur: 22, loop: true },
  crunch:    { prompt: 'biting a crunchy guava, crisp crunch', dur: 2 },
  confused:  { prompt: 'cartoon confused sound, short boing with a question tone', dur: 2 },
  ding:      { prompt: 'bright cheerful ding, idea moment', dur: 2 },
  unroll:    { prompt: 'old paper map unrolled on a wooden table', dur: 2 },
  page:      { prompt: 'old paper card flipping onto a wooden table, single soft paper sound', dur: 1.5 },
  title_hit: { prompt: 'playful cinematic title hit, bright marimba and a crunchy bite', dur: 4 },
};

export const MUSIC = {
  m_fun:   'playful light documentary music, pizzicato strings and marimba, curious and fun, no vocals',
  m_old:   'gentle traditional Thai instrumental with a hint of Persian santur, trade and travel, calm, no vocals',
  m_think: 'curious thoughtful underscore, soft piano and pizzicato, light mystery, no vocals',
  m_warm:  'warm upbeat acoustic music, light ukulele and claps, happy ending, no vocals',
};

const A = (id, x, y, s = 1.5, o = {}) => ({ id, x, y, s, ...o });
const S = (loc, spec, ...lines) => ({ loc, ...spec, lines });
const IO = (lon, lat) => [Math.round((lon - 36) * 21.5), Math.round((38 - lat) * 21.5)];
const route = (pts, o = {}) => ({ type: 'route', pts, depth: 1, ...o });
const onMap = (id, [x, y], o = {}) => A(id, x, y + 8, 0.42, o);
const R_PERSIA = [IO(56.3, 27.1), IO(61, 23), IO(68, 18), IO(75.78, 11.25), IO(80.5, 5.5), IO(88, 6), IO(97, 7.5), IO(98.4, 8.5), IO(100.57, 14.35)];
const john = (t) => ({ t, who: 'john' });
const nok = (t) => ({ t, who: 'nok' });
const ling = (t) => ({ t, who: 'ling' });

export const SHOTS = [
  // ================= HOOK =================
  S('market', { cam: { z: [1.0, 1.08] }, music: 'm_fun', amb: 'amb_market', sfx: [{ id: 'confused', at: 4.0, vol: 0.5 }],
    actors: [A('nok', 700, 1080, 1.2, { armR: 'point' }), A('john', 1200, 1080, 1.25, { flip: true, eyes: 'wide', mouth: 'o' })] },
    'จอห์น นักท่องเที่ยวชาวอังกฤษ เดินผ่านแผงผลไม้', nok('ฝรั่งไหมจ๊ะ ฝรั่ง หวาน ๆ กรอบ ๆ'), john('ผมเหรอ ผมไม่ขายตัวนะครับ'), 'คำว่าฝรั่ง ในภาษาไทยหมายถึงทั้งคนต่างชาติผิวขาว และผลไม้สีเขียวลูกนี้'),
  S('tt_guava', { cam: { z: [1.0, 1.08] }, amb: 'amb_market', sfx: [{ id: 'crunch', at: 1.0, vol: 0.5 }] },
    'แล้วคำนี้มาจากไหน คนมาก่อน หรือผลไม้มาก่อน'),
  S('black', { title: true, hold: 3.5, sfx: [{ id: 'title_hit', at: 0 }] }),

  // ================= CH1: PERSIAN ROOTS =================
  S('card', { rule: ['ฝรั่ง มาจากไหน?', 'เดินทางไกล\nจากยุโรปถึงอยุธยา'], sfx: [{ id: 'page', at: 0 }], hold: 2.0, music: 'm_old' }),
  S('med', { cam: { z: [1.0, 1.06] }, amb: 'amb_map', sfx: [{ id: 'unroll', at: 0.2, vol: 0.4 }] },
    'ย้อนไปเกือบพันปีก่อน ในยุคสงครามครูเสด', 'ชาวอาหรับและชาวเปอร์เซียเรียกชาวยุโรปตะวันตกว่า ฟรังก์ ตามชื่อชนเผ่าแฟรงก์ ที่เป็นต้นกำเนิดของฝรั่งเศส', 'ต่อมาคำนี้กลายเป็นคำเรียกคนยุโรปทั้งหมด ในภาษาเปอร์เซียออกเสียงว่า ฟะรังกี'),
  S('map_io', { cam: { z: [1.0, 1.08], f: [1000, 500] }, amb: 'amb_map',
    props: [route(R_PERSIA, { from: 0.03, to: 0.98, color: '#2a6a8a' })], actors: [onMap('persian', IO(56.3, 27.1))] },
    'พ่อค้าชาวเปอร์เซียล่องเรือมาค้าขายถึงอินเดียและอุษาคเนย์ มาจนถึงอยุธยา', 'ในอยุธยามีชุมชนชาวเปอร์เซียที่มีบทบาทสำคัญด้านการค้า', 'คำว่าฟะรังกี จึงติดปากคนไทย และกลายเป็นคำว่า ฝรั่ง'),
  S('zh_port', { cam: { z: [1.0, 1.08], f: [1000, 700] }, amb: 'amb_port',
    actors: [A('persian', 500, 1080, 1.15, { armR: 'point' }), A('porto', 900, 1080, 1.2, { flip: true, eyes: 'happy' })] },
    'พอชาวโปรตุเกสเดินเรือมาถึงอยุธยา ในช่วงห้าร้อยกว่าปีก่อน', 'พวกเขาจึงถูกเรียกว่าฝรั่ง ตามคำที่ใช้กันอยู่แล้ว', 'ไม่ได้มีแค่ไทย ในเขมรเรียกว่าบารัง ในมาเลย์เรียกว่าเฟอริงกี และในอินเดียเรียกว่าฟิรังกี ซึ่งมาจากรากเดียวกันทั้งหมด'),

  // ================= CH2: THE FRUIT =================
  S('card', { rule: ['แล้วผลไม้ล่ะ?', 'ผลไม้ที่ฝรั่ง\nเอามาปลูก'], sfx: [{ id: 'page', at: 0 }, { id: 'ding', at: 0.6, vol: 0.4 }], hold: 2.0, music: 'm_fun' }),
  S('tt_guava', { cam: { z: [1.04, 1.12] }, amb: 'amb_market', sfx: [{ id: 'crunch', at: 2.0, vol: 0.4 }] },
    'ผลไม้ที่เราเรียกว่าฝรั่ง ภาษาอังกฤษคือกวาวา มีถิ่นกำเนิดในอเมริกากลางและอเมริกาใต้', 'ชาวโปรตุเกสและสเปนนำมันข้ามมหาสมุทรมาปลูกในเอเชีย', 'คนไทยจึงเรียกผลไม้นี้ว่า ฝรั่ง เพราะเป็นของที่ฝรั่งเอามา'),
  S('market', { cam: { z: [1.04, 1.12], f: [900, 700] }, amb: 'amb_market', actors: [A('ling', 900, 1080, 1.25, { armR: 'point' })] },
    'ของที่มาจากต่างแดนหลายอย่าง ก็ถูกตั้งชื่อแบบเดียวกัน', ling('เช่น มันฝรั่ง หน่อไม้ฝรั่ง ผักชีฝรั่ง ล้วนเป็นพืชที่มากับชาวต่างชาติ'), 'คำตอบจึงชัดเจนว่า คนมาก่อน แล้วผลไม้ได้ชื่อตามคน'),

  // ================= CH3: OTHER THEORIES =================
  S('card', { rule: ['ทฤษฎีที่ไม่ถูกต้อง', 'มาจากฝรั่งเศส\nจริงไหม?'], sfx: [{ id: 'page', at: 0 }], hold: 2.0, music: 'm_think' }),
  S('ayutthaya', { cam: { z: [1.0, 1.08] }, amb: 'amb_city', actors: [A('ling', 1400, 1080, 1.2, { flip: true })] },
    'บางคนเชื่อว่า ฝรั่งย่อมาจากคำว่า ฝรั่งเศส หรือ ฟร็องเซ ในภาษาฝรั่งเศส', 'แต่ชาวฝรั่งเศสเพิ่งมาถึงอยุธยาหลังโปรตุเกสกว่าร้อยปี ขณะที่คำว่าฝรั่งใช้กันมาก่อนแล้ว', ling('ที่ถูกคือกลับกัน ชื่อประเทศฝรั่งเศส มาจากคำว่าฝรั่ง ผสมกับเสียงท้ายของคำว่าฟร็องเซ')),

  // ================= CH4: TODAY =================
  S('card', { rule: ['ทุกวันนี้', 'คำล้อ หรือ\nคำธรรมดา?'], sfx: [{ id: 'page', at: 0 }], hold: 2.0, music: 'm_think' }),
  S('noodle_street', { cam: { z: [1.0, 1.08] }, amb: 'amb_market', actors: [A('john', 760, 1080, 1.25, { armR: 'point' }), A('ling', 1180, 1080, 1.2, { flip: true })] },
    'คนไทยส่วนใหญ่ใช้คำว่าฝรั่งแบบไม่ได้คิดอะไร เป็นคำเรียกทั่วไป', 'แต่ชาวต่างชาติบางคนรู้สึกว่า มันเหมือนถูกเหมารวมจากสีผิว', 'นักภาษาศาสตร์มองว่า ความหมายของคำขึ้นอยู่กับน้ำเสียงและบริบทที่ใช้ มากกว่าตัวคำเอง'),
  S('market', { cam: { z: [1.04, 1.12], f: [960, 700] }, music: 'm_warm', amb: 'amb_market', sfx: [{ id: 'crunch', at: 2.5, vol: 0.5 }],
    actors: [A('nok', 700, 1080, 1.2, { eyes: 'happy', mouth: 'smile' }), A('john', 1200, 1080, 1.25, { flip: true, eyes: 'happy', mouth: 'smile' })] },
    'จอห์นได้ฟังที่มาแล้วหัวเราะ ก่อนซื้อฝรั่งไปหนึ่งถุง พร้อมพริกเกลือ', john('ฝรั่งกินฝรั่ง ฟังดูแปลกดีนะ'), 'คำเล็ก ๆ คำเดียว แต่บอกเรื่องราวการเดินทางของคนและการค้าข้ามโลกมาหลายร้อยปี'),
  S('card', { endcard: true, hold: 1.0 },
    'ฝรั่งที่คุณนึกถึงก่อน คือคน หรือผลไม้', 'แล้วคุณรู้จักคำไหนอีกที่มีคำว่าฝรั่งอยู่ คอมเมนต์บอกกันหน่อย'),
  S('black', { hold: 3, sfx: [{ id: 'crunch', at: 0.3, vol: 0.35 }] }),
];
