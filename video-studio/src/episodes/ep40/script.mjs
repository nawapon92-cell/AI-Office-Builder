// Episode 40: "ตำนานเกาะหนู เกาะแมว" — Songkhla folk legend. Versions differ; told as folklore. Sources: publish/ep40/youtube.md.

export const META = {
  title: 'ตำนานเกาะหนู เกาะแมว',
  disclaimer: 'เรียบเรียงจากนิทานพื้นบ้านสงขลา ซึ่งมีหลายสำนวน รายละเอียดแต่ละฉบับอาจต่างกัน',
  endcard: ['บ้านคุณมีตำนาน', 'ของภูเขาหรือเกาะไหม?'],
  fps: 30,
};

export const SFX = {
  amb_beach: { prompt: 'calm tropical beach, gentle waves on white sand, casuarina trees in wind, distant gulls, no music', dur: 22, loop: true },
  amb_ship:  { prompt: 'wooden sailing ship at sea, creaking timber, ropes, waves against hull, wind in sails, no music', dur: 22, loop: true },
  amb_night: { prompt: 'open sea at night, dark waves, wind, lonely and tense, no music', dur: 22, loop: true },
  meow:      { prompt: 'single cute cat meow', dur: 1.5 },
  bark:      { prompt: 'single friendly dog bark', dur: 1.5 },
  squeak:    { prompt: 'small mouse squeak, twice', dur: 1.5 },
  sparkle:   { prompt: 'magical shimmering sparkle, bright chime', dur: 2.5 },
  splash:    { prompt: 'small animals jumping into the sea, splashes', dur: 2.5 },
  plop:      { prompt: 'small object dropping into water, single plop then bubbles', dur: 2 },
  shatter:   { prompt: 'magical crystal shattering into sparkling dust, soft and wondrous', dur: 3 },
  page:      { prompt: 'old paper card flipping onto a wooden table, single soft paper sound', dur: 1.5 },
  title_hit: { prompt: 'warm storybook title hit, ocean wave swell with a magical chime', dur: 4 },
};

export const MUSIC = {
  m_tale:  'gentle storybook music, plucked strings and soft flute, southern Thai folk flavour, warm, no vocals',
  m_sea:   'adventurous sea voyage music, light strings and percussion, rolling rhythm, no vocals',
  m_tense: 'tense night music, low strings and soft drums, suspense, no vocals',
  m_warm:  'warm upbeat acoustic music, light ukulele and claps, happy ending, no vocals',
};

const A = (id, x, y, s = 1.5, o = {}) => ({ id, x, y, s, ...o });
const P = (type, x, y, s = 1, o = {}) => ({ type, x, y, s, ...o });
const S = (loc, spec, ...lines) => ({ loc, ...spec, lines });
const ta = (t) => ({ t, who: 'ta' });
const nong = (t) => ({ t, who: 'nong' });

export const SHOTS = [
  // ================= HOOK =================
  S('sk_bay_dusk', { cam: { z: [1.0, 1.08] }, music: 'm_tale', amb: 'amb_beach', actors: [A('ta', 700, 1080, 1.25), A('nong', 1050, 1080, 1.05, { flip: true })] },
    'ริมหาดสมิหลา จังหวัดสงขลา ตอนพระอาทิตย์ใกล้ตก น้องเมย์ชี้ไปที่เกาะสองเกาะกลางทะเล', nong('ตา ทำไมเกาะนั้นชื่อเกาะหนู แล้วอีกเกาะชื่อเกาะแมวล่ะ'), ta('เพราะเมื่อนานมาแล้ว มันเคยเป็นหนูกับแมวจริง ๆ น่ะสิ')),
  S('black', { title: true, hold: 3.5, sfx: [{ id: 'title_hit', at: 0 }] }),

  // ================= CH1: THE SHIP =================
  S('card', { rule: ['เรือของพ่อค้าจีน', 'และลูกแก้ววิเศษ'], sfx: [{ id: 'page', at: 0 }], hold: 2.0, music: 'm_sea' }),
  S('sk_deck', { cam: { z: [1.0, 1.08] }, amb: 'amb_ship', sfx: [{ id: 'bark', at: 1.0, vol: 0.4 }, { id: 'meow', at: 2.2, vol: 0.4 }, { id: 'squeak', at: 3.4, vol: 0.4 }],
    props: [P('dog', 820, 930, 2.2), P('kitty', 1140, 930, 2.0), P('rat', 1400, 930, 1.9)], actors: [A('merchant', 380, 1080, 1.25)] },
    'ตาเล่าว่า สมัยก่อน มีพ่อค้าชาวจีนคนหนึ่ง แล่นเรือสำเภามาค้าขายที่เมืองสงขลา', 'บนเรือ เขาเลี้ยงสัตว์ไว้สามตัว คือหมา แมว และหนู', 'ส่วนของรักของหวงที่สุดของพ่อค้า คือลูกแก้ววิเศษลูกหนึ่ง'),
  S('sk_deck', { cam: { z: [1.08, 1.2], f: [700, 760] }, dof: true, amb: 'amb_ship', sfx: [{ id: 'sparkle', at: 0.4, vol: 0.5 }],
    props: [P('orb', 640, 900, 2.0)], actors: [A('merchant', 1000, 1080, 1.3, { flip: true, eyes: 'happy' })] },
    'บางฉบับเล่าว่า ใครถือลูกแก้วนี้ไว้ จะลอยน้ำได้ ไม่มีวันจมน้ำตาย', 'พ่อค้าจึงเก็บมันไว้อย่างดี ไม่ยอมให้ใครแตะต้อง'),
  S('sk_deck', { cam: { z: [1.04, 1.12], f: [960, 820] }, amb: 'amb_ship', music: 'm_tense',
    props: [P('dog', 620, 930, 2.2, { flip: true }), P('kitty', 980, 930, 2.0, { flip: true }), P('rat', 1300, 930, 1.9, { flip: true })] },
    'แต่เรือลอยอยู่กลางทะเลนานหลายเดือน สัตว์ทั้งสามคิดถึงแผ่นดิน และอยากขึ้นฝั่งเต็มที', 'พวกมันมองเห็นฝั่งสงขลาอยู่ไม่ไกล แต่ก็ว่ายไปไม่ถึงแน่ ถ้าไม่มีตัวช่วย', 'แล้วหนูก็นึกขึ้นได้ ถึงลูกแก้วของพ่อค้า'),

  // ================= CH2: THE ESCAPE =================
  S('card', { rule: ['คืนที่หนีลงทะเล', 'หนูคาบลูกแก้ว'], sfx: [{ id: 'page', at: 0 }], hold: 2.0, music: 'm_tense' }),
  S('sk_swim', { cam: { z: [1.0, 1.06] }, amb: 'amb_night', sfx: [{ id: 'splash', at: 0.6, vol: 0.5 }],
    props: [P('rat', [500, 1200], 760, 2.0, { orb: true }), P('kitty', [200, 880], 780, 1.9), P('dog', [-160, 520], 800, 2.0)] },
    'คืนนั้น หนูแอบคาบลูกแก้ววิเศษมาไว้ในปาก แล้วทั้งสามตัวก็กระโดดลงทะเล', 'หนูคาบแก้วลอยนำหน้า แมวเกาะตามไปติด ๆ ส่วนหมาว่ายตามหลังมา'),
  S('sk_swim', { cam: { z: [1.06, 1.16], f: [1000, 820] }, dof: true, amb: 'amb_night', sfx: [{ id: 'meow', at: 0.8, vol: 0.4 }, { id: 'squeak', at: 1.6, vol: 0.4 }, { id: 'plop', at: 4.6, vol: 0.6 }],
    props: [P('rat', 1120, 780, 2.2, { orb: true, flip: true }), P('kitty', 780, 800, 2.1)] },
    'ใกล้จะถึงฝั่งแล้ว แต่แมวอยากได้ลูกแก้วมาไว้เอง หนูก็ไม่ยอมปล่อย', 'สองตัวยื้อแย่งกันกลางทะเล จนลูกแก้ววิเศษหลุดจากปาก จมหายลงไปในน้ำ'),
  S('sk_swim', { cam: { z: [1.0, 1.08], f: [960, 620] }, amb: 'amb_night', music: 'm_tale', sfx: [{ id: 'shatter', at: 0.6, vol: 0.5 }] },
    'เมื่อไม่มีลูกแก้ว หนูกับแมวก็หมดแรง ว่ายต่อไม่ไหว และจมหายไปในทะเล', 'ตาเล่าว่า ร่างของทั้งสองกลายเป็นเกาะสองเกาะ ตัวเล็กคือเกาะหนู ตัวใหญ่คือเกาะแมว', 'ส่วนลูกแก้ววิเศษ แตกละเอียดกลายเป็นเม็ดทรายขาว ๆ คนจึงเรียกชายหาดนี้ว่า หาดทรายแก้ว'),
  S('sk_bay', { cam: { z: [1.04, 1.12], f: [500, 760] }, amb: 'amb_beach', sfx: [{ id: 'bark', at: 0.6, vol: 0.3 }], props: [P('dog', [100, 560], 960, 2.2, { stop: true })] },
    'หมาตัวที่ว่ายตามมา พยายามจนขึ้นฝั่งได้ แต่ก็หมดแรงและนอนตายอยู่ริมหาด', 'บางฉบับเล่าว่า ร่างของมันกลายเป็นเนินเขาบนฝั่ง ซึ่งบางคนชี้ว่าคือเขาตังกวน', 'แต่บางสำนวน ก็ชี้ไปที่เขาลูกอื่น ขึ้นอยู่กับว่าใครเป็นคนเล่า'),

  // ================= CH3: WHY THIS STORY =================
  S('card', { rule: ['ทำไมต้องหมา แมว หนู?', 'นิทานแบบนี้มีทั่วโลก'], sfx: [{ id: 'page', at: 0 }], hold: 2.0, music: 'm_tale' }),
  S('sk_bay', { cam: { z: [1.0, 1.08] }, amb: 'amb_beach', actors: [A('guide', 640, 1080, 1.2, { armR: 'point' }), A('tourist', 1250, 1080, 1.2, { flip: true })] },
    'นักคติชนวิทยาสังเกตว่า นิทานที่หมา แมว และหนูแย่งของวิเศษกัน พบได้ในหลายวัฒนธรรมทั่วเอเชียและยุโรป', 'บางเรื่องเป็นแหวนวิเศษ บางเรื่องเป็นอัญมณี และมักจบด้วยการอธิบายว่า ทำไมหมา แมว และหนูถึงเป็นศัตรูกัน', 'ที่สงขลา นิทานแบบนี้ถูกผูกเข้ากับเกาะและชายหาดที่ทุกคนเห็นอยู่ทุกวัน'),
  S('sk_bay', { cam: { z: [1.06, 1.16], f: [960, 620] }, dof: true, amb: 'amb_beach', actors: [A('guide', 400, 1080, 1.2)] },
    'นิทานอธิบายที่มาของภูมิประเทศแบบนี้ ช่วยให้คนจำชื่อสถานที่ได้ง่าย และเล่าต่อจากรุ่นสู่รุ่น', 'ส่วนความจริงทางธรณีวิทยา เกาะทั้งสองเป็นเกาะหินที่อยู่ในทะเลมานานกว่ามนุษย์จะมาตั้งชื่อเสียอีก'),

  // ================= TODAY =================
  S('sk_bay_today', { cam: { z: [1.0, 1.08] }, music: 'm_warm', amb: 'amb_beach', actors: [A('tourist', 700, 1080, 1.2, { eyes: 'happy', mouth: 'smile', armR: 'point' }), A('guide', 1000, 1080, 1.15)] },
    'ทุกวันนี้ ที่ชายหาดสมิหลา มีรูปปั้นแมวและหนูตั้งอยู่ หันหน้าไปทางเกาะ', 'เป็นจุดถ่ายรูปที่นักท่องเที่ยวต้องแวะ คู่กับรูปปั้นนางเงือกที่โด่งดัง'),
  S('sk_bay_dusk', { cam: { z: [1.04, 1.12], f: [960, 700] }, amb: 'amb_beach', actors: [A('ta', 700, 1080, 1.25, { eyes: 'happy' }), A('nong', 1050, 1080, 1.05, { flip: true, eyes: 'happy', mouth: 'smile' })] },
    nong('แล้วลูกแก้วยังอยู่ไหมตา'), ta('ก็อยู่ใต้เท้าหนูนั่นไง ทรายขาว ๆ ทั้งหาดเลย'), 'น้องเมย์ก้มลงกำทรายขึ้นมา แล้วหัวเราะเสียงดัง'),

  // ================= OUTRO =================
  S('sk_bay_dusk', { cam: { z: [1.06, 1.16], f: [1000, 600] }, dof: true, amb: 'amb_beach' },
    'จะจริงหรือไม่ ไม่สำคัญเท่ากับว่า', 'ทุกครั้งที่คนสงขลามองออกไปที่ทะเล', 'พวกเขาเห็นหนูกับแมวสองตัว ที่ยังลอยคออยู่ตรงนั้นมาหลายร้อยปี'),
  S('card', { endcard: true, hold: 1.0 },
    'บ้านคุณมีตำนานของภูเขา หรือเกาะไหม', 'คอมเมนต์เล่าให้ฟังหน่อย'),
  S('black', { hold: 3, sfx: [{ id: 'sparkle', at: 0.3, vol: 0.35 }] }),
];
