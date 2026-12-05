// Episode 31: "กองเรือมหาสมบัติเจิ้งเหอ" — mystery/history explainer.
// Puzzles: true ship size, the "1421 reached America" theory, and why the voyages stopped — each told from both sides. Sources: publish/ep31/youtube.md.

export const META = {
  title: 'ปริศนากองเรือเจิ้งเหอ',
  disclaimer: 'เรียบเรียงจากพงศาวดารหมิง ศิลาจารึก และงานศึกษาสมัยใหม่ ขนาดเรือและบางเหตุการณ์ยังถกเถียงกันอยู่',
  endcard: ['ถ้ากองเรือนี้ไม่หยุด', 'โลกจะเปลี่ยนไปไหม?'],
  fps: 30,
};

export const SFX = {
  amb_sea:   { prompt: 'open ocean, big waves, wind in huge sails, wooden ship creaking, no music', dur: 22, loop: true },
  amb_port:  { prompt: 'busy tropical harbour, gulls, traders shouting, ropes and wooden docks, no music', dur: 22, loop: true },
  amb_court: { prompt: 'large palace hall, soft echo, distant footsteps, silk rustling, very quiet, no music', dur: 22, loop: true },
  amb_map:   { prompt: 'quiet study room, soft paper rustle, distant clock ticking, calm, no music', dur: 22, loop: true },
  horn:      { prompt: 'deep ship horn conch blowing one long note over the sea', dur: 4 },
  drums:     { prompt: 'large ceremonial drums beating in rhythm on a ship deck', dur: 4 },
  creak:     { prompt: 'huge wooden hull creaking under strain, deep groan', dur: 3 },
  crowd:     { prompt: 'crowd at a harbour gasping in amazement, murmuring', dur: 3 },
  fire:      { prompt: 'paper and wood burning, soft crackle', dur: 4 },
  unroll:    { prompt: 'old paper map unrolled on a wooden table', dur: 2 },
  page:      { prompt: 'old paper card flipping onto a wooden table, single soft paper sound', dur: 1.5 },
  hmm:       { prompt: 'curious mysterious short sting, soft chime', dur: 2 },
  title_hit: { prompt: 'epic cinematic title hit, Chinese gong and big drum with a mysterious shimmer', dur: 4 },
};

export const MUSIC = {
  m_epic:    'epic cinematic oriental adventure theme, big drums, erhu and strings, grand voyage, no vocals',
  m_mystery: 'mysterious documentary underscore, soft guzheng plucks, low pads, curiosity, no vocals',
  m_doc:     'neutral documentary underscore, soft pulse, light hand percussion and warm pads, curious and thoughtful, no vocals',
  m_sad:     'reflective melancholic underscore, solo erhu over soft strings, slow, no vocals',
};

const A = (id, x, y, s = 1.5, o = {}) => ({ id, x, y, s, ...o });
const S = (loc, spec, ...lines) => ({ loc, ...spec, lines });
const IO = (lon, lat) => [Math.round((lon - 36) * 21.5), Math.round((38 - lat) * 21.5)];
const route = (pts, o = {}) => ({ type: 'route', pts, depth: 1, ...o });
const onMap = (id, [x, y], o = {}) => A(id, x, y + 8, 0.42, o);
const C = { nanjing: IO(118.8, 32.05), champa: IO(109.2, 13.8), ayutthaya: IO(100.57, 14.35), malacca: IO(102.25, 2.2), calicut: IO(75.78, 11.25), hormuz: IO(56.3, 27.1), mogadishu: IO(45.3, 2.05), malindi: IO(40.1, -3.2) };
const R_1 = [C.nanjing, IO(121, 28), IO(117, 22), IO(110, 16), C.champa, IO(106, 6), C.malacca, IO(97, 5.5), IO(88, 6), IO(80.5, 5.5), IO(77, 7.2), C.calicut];
const R_7 = [C.calicut, IO(68, 18), IO(61, 23), C.hormuz];
const R_AF = [C.calicut, IO(66, 8), IO(55, 6), C.mogadishu, IO(42, -1), C.malindi];
const hist = (t) => ({ t, who: 'hist' });
const author = (t) => ({ t, who: 'author' });

export const SHOTS = [
  // ================= HOOK =================
  S('zh_fleet', { cam: { z: [1.0, 1.1], f: [960, 650] }, music: 'm_epic', amb: 'amb_sea', sfx: [{ id: 'horn', at: 0.6, vol: 0.5 }, { id: 'drums', at: 4.0, vol: 0.4 }] },
    'ปี ค.ศ. 1405 กองเรือขนาดมหึมาออกจากชายฝั่งจีน', 'มีเรือหลายร้อยลำ ลูกเรือเกือบสามหมื่นคน', 'เกือบเก้าสิบปีก่อนที่โคลัมบัสจะออกเรือ ชาวจีนได้ล่องเรือไปถึงแอฟริกาแล้ว', 'แต่ทำไมการเดินทางที่ยิ่งใหญ่ขนาดนี้ จึงหยุดลงอย่างกะทันหัน'),
  S('black', { title: true, hold: 3.5, sfx: [{ id: 'title_hit', at: 0 }] }),

  // ================= CH1: ZHENG HE =================
  S('card', { rule: ['เจิ้งเหอคือใคร?', 'แม่ทัพเรือ\nแห่งราชวงศ์หมิง'], sfx: [{ id: 'page', at: 0 }], hold: 2.0, music: 'm_doc' }),
  S('ming_court', { cam: { z: [1.0, 1.08] }, amb: 'amb_court', actors: [A('zhenghe', 960, 1080, 1.35)] },
    'เจิ้งเหอเกิดในมณฑลยูนนาน ในครอบครัวมุสลิม', 'ตอนเด็กเขาถูกจับตัวไปในสงคราม แล้วเติบโตขึ้นมาในราชสำนัก จนกลายเป็นขุนนางคนสนิทของจักรพรรดิหมิง', 'คนจีนในไทยรู้จักเขาอีกชื่อหนึ่งว่า ซำปอกง'),
  S('map_io', { cam: { z: [1.0, 1.06] }, amb: 'amb_map', sfx: [{ id: 'unroll', at: 0.2, vol: 0.5 }],
    props: [route(R_1, { from: 0.03, to: 0.98, color: '#b23a2a' })], actors: [onMap('zhenghe', C.nanjing)] },
    'ระหว่างปี 1405 ถึง 1433 เจิ้งเหอนำกองเรือออกเดินทางถึงเจ็ดครั้ง', 'แวะจามปา ชวา มะละกา อยุธยา ศรีลังกา ไปจนถึงเมืองกาลิกัตในอินเดีย'),
  S('map_io', { cam: { z: [1.04, 1.12], f: [700, 500] }, amb: 'amb_map',
    props: [route(R_7, { from: 0.03, to: 0.98, color: '#b23a2a' }), route(R_AF, { from: 0.03, to: 0.98, color: '#b23a2a' })], actors: [onMap('zhenghe', C.calicut)] },
    'การเดินทางครั้งหลัง ๆ ไปไกลถึงอ่าวเปอร์เซีย ทะเลแดง และชายฝั่งแอฟริกาตะวันออก', 'กองเรือนำผ้าไหม เครื่องเคลือบ ไปแลกของแปลก ๆ กลับมา', 'รวมถึงยีราฟตัวจริง ที่ทำให้คนในราชสำนักจีนตื่นเต้นกันทั้งวัง'),
  S('zh_port', { cam: { z: [1.0, 1.08], f: [1100, 700] }, amb: 'amb_port', sfx: [{ id: 'crowd', at: 0.8, vol: 0.45 }],
    actors: [A('trader', 520, 1080, 1.15, { armR: 'point' }), A('zhenghe', 1000, 1080, 1.3, { flip: true }), A('sailor', 1300, 1080, 1.1, { flip: true })] },
    'การเดินทางนี้ไม่ได้มุ่งยึดดินแดน', 'แต่เพื่อแสดงอำนาจและความมั่งคั่งของจีน และชวนเมืองต่าง ๆ ให้ส่งทูตมาเจริญสัมพันธไมตรี', 'แม้บางครั้งกองเรือก็ใช้กำลังทหารกับคู่ขัดแย้งตามเมืองท่าบ้างเหมือนกัน'),

  // ================= MYSTERY 1: SHIP SIZE =================
  S('card', { rule: ['ปริศนาที่ 1', 'เรือยาว 120 เมตร\nจริงหรือ?'], sfx: [{ id: 'page', at: 0 }, { id: 'hmm', at: 0.6, vol: 0.4 }], hold: 2.0, music: 'm_mystery' }),
  S('zh_compare', { cam: { z: [1.0, 1.06] }, amb: 'amb_map', sfx: [{ id: 'creak', at: 0.6, vol: 0.4 }] },
    'พงศาวดารราชวงศ์หมิงบันทึกว่า เรือมหาสมบัติลำใหญ่ที่สุด ยาว 44 จั้ง', 'แปลงเป็นหน่วยปัจจุบันได้ราว 120 เมตร ใหญ่กว่าเรือซานตามาเรียของโคลัมบัสหลายเท่า'),
  S('zh_compare', { cam: { z: [1.02, 1.08], f: [800, 560] }, amb: 'amb_map', actors: [A('hist', 200, 1080, 1.2, { armR: 'point' })] },
    'ฝ่ายที่เชื่อ ชี้ว่าที่อู่ต่อเรือเก่าในเมืองหนานจิง เคยขุดพบเสาหางเสือไม้ยาวกว่าสิบเมตร ซึ่งต้องเป็นของเรือที่ใหญ่มาก', hist('แต่ผู้เชี่ยวชาญด้านเรือหลายคนแย้งว่า เรือไม้ที่ยาวขนาดนั้นจะบิดและรั่วในทะเลเปิด'), 'นักวิชาการหลายคนจึงประเมินว่า เรือลำใหญ่จริง ๆ น่าจะยาวราวหกสิบถึงเจ็ดสิบเมตร ซึ่งก็ยังใหญ่มากสำหรับยุคนั้นอยู่ดี'),

  // ================= MYSTERY 2: 1421 =================
  S('card', { rule: ['ปริศนาที่ 2', 'จีนไปถึงอเมริกา\nก่อนโคลัมบัส?'], sfx: [{ id: 'page', at: 0 }, { id: 'hmm', at: 0.6, vol: 0.4 }], hold: 2.0 }),
  S('zh_fleet_dusk', { cam: { z: [1.0, 1.08] }, amb: 'amb_sea', actors: [A('author', 700, 1080, 1.25, { armR: 'point' })] },
    'ปี 2002 มีหนังสือขายดีชื่อ 1421', author('กองเรือของจีนเดินทางรอบโลก และไปถึงทวีปอเมริกาก่อนโคลัมบัสเจ็ดสิบปี'), 'ทฤษฎีนี้ดังไปทั่วโลก และมีคนเชื่อจำนวนมาก'),
  S('zh_fleet_dusk', { cam: { z: [1.04, 1.12], f: [1200, 700] }, amb: 'amb_sea', actors: [A('hist', 1250, 1080, 1.2, { flip: true })] },
    hist('แต่นักประวัติศาสตร์แทบทั้งหมดปฏิเสธทฤษฎีนี้ เพราะไม่มีหลักฐานโบราณคดี หรือบันทึกที่น่าเชื่อถือรองรับเลย'), 'เท่าที่หลักฐานยืนยันได้ กองเรือของเจิ้งเหอไปไกลที่สุดแค่ชายฝั่งแอฟริกาตะวันออก', 'ซึ่งก็ไกลมากแล้ว สำหรับโลกเมื่อหกร้อยปีก่อน'),

  // ================= MYSTERY 3: WHY STOP =================
  S('card', { rule: ['ปริศนาที่ 3', 'ทำไมจีน\nเลิกออกทะเล?'], sfx: [{ id: 'page', at: 0 }, { id: 'hmm', at: 0.6, vol: 0.4 }], hold: 2.0, music: 'm_sad' }),
  S('ming_court', { cam: { z: [1.0, 1.08] }, amb: 'amb_court', actors: [A('official', 760, 1080, 1.25, { armR: 'point' }), A('official', 1200, 1080, 1.2, { flip: true, eyes: 'worried' })] },
    'หลังจักรพรรดิที่สนับสนุนการเดินเรือสิ้นพระชนม์ ราชสำนักก็เปลี่ยนทิศ', 'ขุนนางจำนวนมากมองว่ากองเรือสิ้นเปลืองเงินมหาศาล ขณะที่ชายแดนทางเหนือมีศึกจากพวกมองโกล', 'การเดินทางครั้งที่เจ็ดในปี 1433 จึงกลายเป็นครั้งสุดท้าย และเชื่อกันว่าเจิ้งเหอเสียชีวิตระหว่างเดินทางกลับ'),
  S('ming_fire', { cam: { z: [1.04, 1.12], f: [960, 700] }, dof: true, amb: 'amb_court', sfx: [{ id: 'fire', at: 0.5, vol: 0.4 }] },
    'มีเรื่องเล่าว่า ต่อมาขุนนางคนหนึ่งได้ซ่อนหรือเผาบันทึกการเดินทางของเจิ้งเหอ เพื่อไม่ให้ใครฟื้นการเดินเรือขึ้นมาอีก', 'แต่เรื่องนี้มาจากเอกสารยุคหลัง นักประวัติศาสตร์บางคนเชื่อ บางคนมองว่าเป็นแค่เรื่องเล่า', 'ที่แน่ ๆ คือรายละเอียดหลายอย่างของกองเรือนี้ หายไปจากประวัติศาสตร์จริง ๆ'),
  S('ming_archive', { cam: { z: [1.0, 1.08] }, amb: 'amb_court', actors: [A('hist', 960, 1080, 1.25)] },
    'หลักฐานที่เหลืออยู่ มาจากพงศาวดาร ศิลาจารึกที่เจิ้งเหอสร้างไว้เอง', 'และบันทึกของคนที่ร่วมเดินทาง ซึ่งเล่าถึงเมืองท่าต่าง ๆ รวมถึงอยุธยาด้วย'),

  // ================= OUTRO =================
  S('zh_fleet', { cam: { z: [1.06, 1.16], f: [960, 650] }, music: 'm_epic', amb: 'amb_sea', sfx: [{ id: 'horn', at: 0.4, vol: 0.35 }] },
    'หลายสิบปีต่อมา เรือของโปรตุเกสและสเปนก็เริ่มแล่นข้ามมหาสมุทร และเปลี่ยนโลกไปตลอดกาล', 'คนจำนวนมากยังสงสัยว่า ถ้าวันนั้นจีนไม่หยุดออกทะเล', 'ประวัติศาสตร์โลกจะเป็นแบบไหน'),
  S('card', { endcard: true, hold: 1.0 },
    'คุณคิดว่าเรือของเจิ้งเหอยาวเท่าไหร่กันแน่', 'แล้วถ้าจีนไม่หยุดออกทะเล โลกจะเปลี่ยนไปไหม คอมเมนต์บอกกันหน่อย'),
  S('black', { hold: 3, sfx: [{ id: 'horn', at: 0.3, vol: 0.3 }] }),
];
