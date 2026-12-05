// Episode 39: "เจงกีสข่าน จากเด็กถูกทิ้ง สู่จักรวรรดิใหญ่ที่สุด" — war/world history explainer (non-graphic).
// Main account follows The Secret History of the Mongols and modern histories; disputed points (death toll, descendants study, legacy) are told from both sides. Sources: publish/ep39/youtube.md.

export const META = {
  title: 'เจงกีสข่าน จากเด็กถูกทิ้ง สู่จักรวรรดิ',
  disclaimer: 'เรียบเรียงจากพงศาวดารลับของมองโกลและงานศึกษาสมัยใหม่ ตัวเลขและบางเหตุการณ์ยังถกเถียงกันอยู่',
  endcard: ['เจงกีสข่าน คือผู้รวมชาติ', 'หรือผู้พิชิตที่น่ากลัว?'],
  fps: 30,
};

export const SFX = {
  amb_steppe:{ prompt: 'vast windy grassland steppe, wind through grass, distant horses neighing, no music', dur: 22, loop: true },
  amb_camp:  { prompt: 'large nomad camp, horses, crowd murmur, flags flapping in wind, fire crackle, no music', dur: 22, loop: true },
  amb_winter:{ prompt: 'cold winter wind on open plain, snow blowing, very bleak, no music', dur: 22, loop: true },
  amb_map:   { prompt: 'quiet study room, soft paper rustle, distant clock ticking, calm, no music', dur: 22, loop: true },
  gallop:    { prompt: 'many horses galloping across grassland, passing by, no music', dur: 5 },
  horn:      { prompt: 'deep long war horn blown once over open plain, echo', dur: 4 },
  drums:     { prompt: 'large war drums beating steadily, building, no music', dur: 5 },
  cheer:     { prompt: 'large crowd of warriors cheering together once, outdoors', dur: 3 },
  unroll:    { prompt: 'old paper map unrolled on a wooden table', dur: 2 },
  hmm:       { prompt: 'soft thoughtful low tone, curious moment', dur: 2 },
  page:      { prompt: 'old paper card flipping onto a wooden table, single soft paper sound', dur: 1.5 },
  title_hit: { prompt: 'epic cinematic title hit, deep war drum and horn with wind', dur: 4 },
};

export const MUSIC = {
  m_epic:  'epic cinematic music with throat singing style drone, horsehead fiddle and big drums, no vocals',
  m_sad:   'sad lonely music, solo horsehead fiddle over wind, slow, no vocals',
  m_rise:  'rising heroic music, galloping rhythm, strings and drums, determined, no vocals',
  m_think: 'calm reflective documentary underscore, soft strings and plucked lute, no vocals',
};

const A = (id, x, y, s = 1.5, o = {}) => ({ id, x, y, s, ...o });
const S = (loc, spec, ...lines) => ({ loc, ...spec, lines });
const hist = (t) => ({ t, who: 'hist' });
const tem = (t) => ({ t, who: 'temujin' });

export const SHOTS = [
  // ================= HOOK =================
  S('steppe_camp', { cam: { z: [1.0, 1.08] }, music: 'm_epic', amb: 'amb_camp', sfx: [{ id: 'horn', at: 0.4, vol: 0.5 }, { id: 'cheer', at: 3.0, vol: 0.4 }], actors: [A('rider', 520, 1080, 1.15), A('khan', 960, 1080, 1.35, { armR: 'wave' }), A('rider2', 1400, 1080, 1.15, { flip: true })] },
    'ปีหนึ่งพันสองร้อยหก บนทุ่งหญ้ากว้างใหญ่ของมองโกเลีย หัวหน้าเผ่านับร้อยมารวมตัวกัน', 'พวกเขายกชายคนหนึ่งขึ้นเป็นผู้นำสูงสุด และให้นามว่า เจงกีสข่าน', 'แต่เมื่อสามสิบปีก่อน ชายคนนี้เป็นแค่เด็กที่ถูกเผ่าของตัวเองทิ้งไว้กลางทุ่ง ให้อดตาย'),
  S('black', { title: true, hold: 3.5, sfx: [{ id: 'title_hit', at: 0 }] }),

  // ================= CH1: ABANDONED =================
  S('card', { rule: ['เด็กที่ถูกทิ้ง', 'เตมูจิน'], sfx: [{ id: 'page', at: 0 }], hold: 2.0, music: 'm_sad' }),
  S('steppe', { cam: { z: [1.0, 1.08] }, amb: 'amb_steppe', actors: [A('hoelun', 760, 1080, 1.25), A('temujin', 1080, 1080, 1.0, { eyes: 'worried' })] },
    'เด็กคนนั้นชื่อ เตมูจิน เกิดราวปีหนึ่งพันหนึ่งร้อยหกสิบสอง ปีที่แน่นอนยังถกเถียงกันอยู่', 'พ่อของเขาเป็นหัวหน้าเผ่าเล็ก ๆ แต่ตอนเตมูจินอายุราวเก้าขวบ พ่อเสียชีวิตหลังกินอาหารที่ศัตรูยื่นให้', 'คนในเผ่าไม่อยากทำตามแม่หม้ายกับลูกเล็ก ๆ จึงพากันย้ายค่ายหนีไป ทิ้งครอบครัวนี้ไว้ข้างหลัง'),
  S('steppe_winter', { cam: { z: [1.04, 1.12], f: [960, 700] }, amb: 'amb_winter', actors: [A('hoelun', 800, 1080, 1.2, { eyes: 'determined' }), A('temujin', 1100, 1080, 1.05, { eyes: 'determined', mouth: 'grit' })] },
    'แม่ของเขา ชื่อโฮเอลุน ไม่ยอมแพ้ เธอพาลูก ๆ เก็บผลไม้ป่า ขุดราก และจับปลาประทังชีวิต', 'ฤดูหนาวบนทุ่งหญ้ามองโกเลีย หนาวจนอุณหภูมิติดลบหลายสิบองศา', 'ช่วงนั้นเตมูจินยังเคยถูกจับเป็นเชลย แต่ก็หาทางหนีออกมาได้'),
  S('steppe_dusk', { cam: { z: [1.06, 1.14], f: [960, 700] }, dof: true, amb: 'amb_steppe', actors: [A('temujin', 960, 1080, 1.25, { eyes: 'determined' })] },
    'ความลำบากในวัยเด็ก สอนบทเรียนสำคัญให้เขา', tem('ความภักดีของคนในเผ่า เชื่อไม่ได้ ถ้ามันขึ้นอยู่กับสายเลือดอย่างเดียว'), 'และความคิดนี้เอง ที่จะเปลี่ยนโลกในอีกหลายสิบปีต่อมา'),

  // ================= CH2: UNIFY =================
  S('card', { rule: ['รวมเผ่า', 'เพื่อนรัก ที่กลายเป็นคู่แข่ง'], sfx: [{ id: 'page', at: 0 }], hold: 2.0, music: 'm_rise' }),
  S('steppe', { cam: { z: [1.0, 1.08] }, amb: 'amb_steppe', sfx: [{ id: 'gallop', at: 0.6, vol: 0.4 }], actors: [A('temujin', 700, 1080, 1.25), A('borte', 1000, 1080, 1.15), A('jamukha', 1350, 1080, 1.25, { flip: true })] },
    'เมื่อโตขึ้น เตมูจินแต่งงานกับบอร์เต หญิงที่ถูกหมั้นหมายไว้ตั้งแต่เด็ก', 'เขาหาพันธมิตร ทั้งหัวหน้าเผ่าใหญ่ที่เคยเป็นเพื่อนของพ่อ และจามูคา เพื่อนรักที่สาบานเป็นพี่น้องกันตั้งแต่เด็ก', 'แต่เมื่อทั้งคู่มีอำนาจมากขึ้น เพื่อนรักก็กลายเป็นคู่แข่งชิงความเป็นใหญ่ในทุ่งหญ้า'),
  S('steppe_camp', { cam: { z: [1.04, 1.12], f: [960, 650] }, amb: 'amb_camp', sfx: [{ id: 'drums', at: 0.4, vol: 0.4 }], actors: [A('khan', 800, 1080, 1.3, { armR: 'point' }), A('rider', 1250, 1080, 1.15, { flip: true })] },
    'สิ่งที่ทำให้เตมูจินต่างจากผู้นำคนอื่น คือเขาเลื่อนตำแหน่งคนจากฝีมือและความภักดี ไม่ใช่จากตระกูล', 'คนเลี้ยงแกะธรรมดา ก็ขึ้นเป็นแม่ทัพได้ถ้ามีความสามารถ', 'และเมื่อเอาชนะเผ่าไหนได้ เขามักรับคนของเผ่านั้นเข้ามาเป็นพวก แทนที่จะปล่อยให้เป็นศัตรูต่อไป'),
  S('eurasia_1', { cam: { z: [1.0, 1.06] }, amb: 'amb_map', sfx: [{ id: 'unroll', at: 0.2, vol: 0.5 }] },
    'ในปีหนึ่งพันสองร้อยหก หลังสู้รบมาเกือบยี่สิบปี เผ่าต่าง ๆ บนทุ่งหญ้าก็รวมกันเป็นหนึ่งเดียว', 'ที่ประชุมใหญ่ของหัวหน้าเผ่า ยกเขาเป็นเจงกีสข่าน ความหมายของนามนี้ยังตีความกันหลายแบบ เช่น ผู้นำที่ยิ่งใหญ่ หรือผู้ปกครองดั่งมหาสมุทร'),

  // ================= CH3: HOW THEY WON =================
  S('card', { rule: ['ทำไมชนะ?', 'ม้า ระบบ และข่าวสาร'], sfx: [{ id: 'page', at: 0 }], hold: 2.0, music: 'm_rise' }),
  S('steppe', { cam: { z: [1.06, 1.16], f: [960, 650] }, amb: 'amb_steppe', sfx: [{ id: 'gallop', at: 0.3, vol: 0.5 }], actors: [A('rider', 600, 1080, 1.2), A('rider2', 900, 1080, 1.2), A('hist', 1400, 1080, 1.2, { flip: true, armR: 'point' })] },
    'กองทัพมองโกลเป็นทหารม้าเกือบทั้งหมด ทหารแต่ละคนพาม้าสำรองไปด้วยหลายตัว จึงเดินทางได้เร็วมาก', 'กองทัพจัดเป็นหน่วยสิบ ร้อย พัน และหมื่นคน สั่งการได้เป็นระบบ', hist('เขายังตั้งระบบสถานีม้าเร็วส่งข่าว ที่ทำให้ข่าวสารเดินทางข้ามแผ่นดินได้ไวกว่าใครในยุคนั้น')),
  S('eurasia_2', { cam: { z: [1.0, 1.08] }, amb: 'amb_map', sfx: [{ id: 'gallop', at: 0.4, vol: 0.4 }, { id: 'drums', at: 0.4, vol: 0.3 }] },
    'จากนั้นทัพมองโกลก็ขยายออกไป ทั้งอาณาจักรทางเหนือของจีน และดินแดนในเอเชียกลาง', 'ศึกที่โด่งดังที่สุด คือการบุกจักรวรรดิควาริซึม ในเอเชียกลาง', 'หลังเจ้าเมืองที่นั่นสั่งฆ่าคาราวานพ่อค้าและทูตที่เจงกีสข่านส่งไป'),
  S('steppe_dusk', { cam: { z: [1.04, 1.12], f: [960, 700] }, amb: 'amb_steppe', actors: [A('merchant', 760, 1080, 1.15, { eyes: 'worried' }), A('hist', 1300, 1080, 1.2, { flip: true })] },
    'ตรงนี้คือจุดที่นักประวัติศาสตร์มองต่างกันมาก', hist('ฝั่งหนึ่งชี้ว่าสงครามของมองโกลทำให้คนล้มตายนับล้าน หลายเมืองไม่เคยฟื้นกลับมาอีกเลย'), hist('อีกฝั่งชี้ว่าตัวเลขในบันทึกยุคนั้นน่าจะเกินจริง และหลังสงคราม เส้นทางการค้าข้ามเอเชียกลับปลอดภัยขึ้น'), 'ทั้งสองอย่างอาจจริงพร้อมกันก็ได้'),

  // ================= CH4: LEGACY =================
  S('card', { rule: ['สิ่งที่ทิ้งไว้', 'และปริศนาที่ยังไม่มีคำตอบ'], sfx: [{ id: 'page', at: 0 }], hold: 2.0, music: 'm_think' }),
  S('steppe_winter', { cam: { z: [1.04, 1.12], f: [960, 700] }, dof: true, amb: 'amb_winter', actors: [A('rider', 960, 1080, 1.2, { eyes: 'closed', mouth: 'flat' })] },
    'ปีหนึ่งพันสองร้อยยี่สิบเจ็ด เจงกีสข่านเสียชีวิตระหว่างการศึก สาเหตุการตายยังไม่มีใครรู้แน่ชัด', 'เขาถูกฝังอย่างลับ ๆ และจนถึงวันนี้ ก็ยังไม่มีใครพบหลุมศพของเขา'),
  S('eurasia_3', { cam: { z: [1.0, 1.08] }, amb: 'amb_map', sfx: [{ id: 'unroll', at: 0.2, vol: 0.4 }] },
    'แต่ลูกหลานของเขาขยายจักรวรรดิต่อไป จนกลายเป็นจักรวรรดิที่มีดินแดนต่อเนื่องกันใหญ่ที่สุดในประวัติศาสตร์', 'จากเกาหลีไปจนถึงยุโรปตะวันออก', 'มีงานศึกษาทางพันธุกรรมเมื่อปีสองพันสาม ที่เสนอว่าผู้ชายจำนวนมากในเอเชียอาจสืบเชื้อสายจากเขา แต่หลายงานต่อมาก็แย้งว่ายังสรุปแบบนั้นไม่ได้'),
  S('steppe', { cam: { z: [1.0, 1.08] }, music: 'm_think', amb: 'amb_steppe', actors: [A('tourist', 760, 1080, 1.2, { eyes: 'happy', mouth: 'smile' }), A('hist', 1250, 1080, 1.2, { flip: true })] },
    'ทุกวันนี้ ในมองโกเลีย เจงกีสข่านคือวีรบุรุษผู้สร้างชาติ ชื่อของเขาอยู่ทั้งบนธนบัตรและสนามบิน', hist('แต่ในหลายประเทศที่ถูกบุก เขาถูกจดจำในฐานะผู้รุกรานที่น่ากลัว'), 'คนคนเดียว จึงถูกจำได้ในสองภาพที่ต่างกันสุดขั้ว'),

  // ================= OUTRO =================
  S('steppe_dusk', { cam: { z: [1.06, 1.16], f: [960, 600] }, dof: true, amb: 'amb_steppe', sfx: [{ id: 'gallop', at: 0.6, vol: 0.3 }] },
    'จากเด็กที่ถูกทิ้งไว้กลางทุ่งหญ้า', 'สู่ชายที่ทำให้แผนที่โลกเปลี่ยนไปตลอดกาล', 'เรื่องของเจงกีสข่าน ยังถูกเล่าและถกเถียงกันมาเกือบแปดร้อยปี'),
  S('card', { endcard: true, hold: 1.0 },
    'สำหรับคุณ เจงกีสข่านคือผู้รวมชาติ หรือผู้พิชิตที่น่ากลัว', 'คอมเมนต์บอกกันหน่อย'),
  S('black', { hold: 3, sfx: [{ id: 'horn', at: 0.3, vol: 0.35 }] }),
];
