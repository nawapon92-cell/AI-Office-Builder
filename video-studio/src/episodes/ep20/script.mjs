// Episode 20: "บั้งไฟพญานาค ความเชื่อกับวิทยาศาสตร์" — legend explainer, respectful to faith. Sources: publish/ep20/youtube.md.

export const META = {
  title: 'บั้งไฟพญานาค',
  disclaimer: 'เรียบเรียงจากความเชื่อท้องถิ่น รายงานข่าว และคำอธิบายทางวิทยาศาสตร์ ยังไม่มีข้อสรุปที่ยืนยันได้',
  endcard: ['คุณเชื่อว่า', 'บั้งไฟพญานาคคืออะไร?'],
  fps: 30,
};

export const SFX = {
  amb_river:  { prompt: 'wide Mekong river at night, gentle water, crickets, a large calm crowd murmuring softly far away, no music', dur: 22, loop: true },
  amb_quiet:  { prompt: 'riverbank at night, soft water lapping, crickets, very quiet, no music', dur: 22, loop: true },
  amb_day:    { prompt: 'riverbank town by day, birds, distant boats, light wind, people chatting far away, no music', dur: 22, loop: true },
  amb_room:   { prompt: 'quiet study room, soft paper rustle, distant clock ticking, calm, no music', dur: 22, loop: true },
  gasp:       { prompt: 'a large crowd gasping in amazement then cheering softly at night outdoors', dur: 4 },
  whoosh:     { prompt: 'soft gentle whoosh rising upward, magical and airy', dur: 2 },
  bubble:     { prompt: 'bubbles rising up through water and popping at the surface', dur: 3 },
  tv:         { prompt: 'old television news broadcast intro sting and static', dur: 3 },
  murmur:     { prompt: 'crowd of people murmuring and arguing upset', dur: 4 },
  bell:       { prompt: 'single temple bell struck once at night, long decay', dur: 4 },
  page:       { prompt: 'old paper card flipping onto a wooden table, single soft paper sound', dur: 1.5 },
  hmm:        { prompt: 'curious mysterious short sting, soft chime', dur: 2 },
  title_hit:  { prompt: 'mystical cinematic title hit, deep boom with shimmering bells', dur: 4 },
};

export const MUSIC = {
  m_mystic:  'mystical calm Southeast Asian ambient music, soft khaen and gentle bells over warm pads, wonder and reverence, no vocals',
  m_folk:    'gentle Isan folk instrumental, khaen and phin, calm and warm, no vocals',
  m_think:   'curious thoughtful underscore, soft piano and pizzicato, light mystery, no vocals',
  m_tension: 'tense documentary underscore, low pulse and strings, controversy mood, no vocals',
};

const A = (id, x, y, s = 1.5, o = {}) => ({ id, x, y, s, ...o });
const S = (loc, spec, ...lines) => ({ loc, ...spec, lines });
const yai = (t) => ({ t, voice: 'yai', who: 'yai' });

export const SHOTS = [
  // ================= HOOK =================
  S('mekong_night', { cam: { z: [1.0, 1.08] }, music: 'm_mystic', amb: 'amb_river', sfx: [{ id: 'bell', at: 0.8, vol: 0.35 }] },
    'คืนออกพรรษา ริมแม่น้ำโขง จังหวัดหนองคาย', 'ผู้คนนับหมื่นนั่งเรียงรายตลอดแนวตลิ่ง ทุกคนมองไปที่ผิวน้ำ', 'รอคอยบางอย่างที่เชื่อกันว่า เกิดขึ้นปีละครั้ง'),
  S('mekong_balls', { cam: { z: [1.04, 1.14], f: [900, 420] }, sfx: [{ id: 'whoosh', at: 0.6, vol: 0.5 }, { id: 'gasp', at: 1.4, vol: 0.5 }] },
    'แล้วลูกไฟสีส้มแดง ก็ลอยขึ้นมาจากแม่น้ำ', 'ไม่มีเสียง ไม่มีควัน พุ่งขึ้นฟ้าแล้วหายไป', 'บางคนบอกว่านี่คือพญานาค บางคนบอกว่าเป็นก๊าซ และบางคนบอกว่า เป็นฝีมือมนุษย์'),
  S('black', { title: true, hold: 3.5, sfx: [{ id: 'title_hit', at: 0 }] }),

  // ================= CH1: THE BELIEF =================
  S('card', { rule: ['ความเชื่อ', 'พญานาค\nผู้พิทักษ์แม่น้ำโขง'], sfx: [{ id: 'page', at: 0 }], hold: 2.0, music: 'm_folk' }),
  S('mekong_dusk', { cam: { z: [1.0, 1.06] }, amb: 'amb_quiet', actors: [A('yai', 760, 1060, 1.25), A('boy', 1060, 1080, 1.0, { flip: true })] },
    'คนสองฝั่งโขงเชื่อกันมานานว่า ใต้แม่น้ำสายนี้ มีพญานาคอาศัยอยู่', yai('พญานาคเป็นผู้ปกปักรักษาแม่น้ำ และศรัทธาในพระพุทธศาสนา'),
    'เราจึงเห็นรูปปั้นพญานาค ตามวัดและริมตลิ่งทั่วภาคอีสาน และฝั่งลาว'),
  S('mekong_dusk', { cam: { z: [1.06, 1.14], f: [900, 620] }, actors: [A('yai', 860, 1060, 1.3, { eyes: 'closed', mouth: 'smile' }), A('boy', 1140, 1080, 1.0, { flip: true, eyes: 'happy', mouth: 'smile' })] },
    'ความเชื่อหนึ่งเล่าว่า ในวันออกพรรษา เป็นวันที่พระพุทธเจ้าเสด็จกลับลงมาจากสวรรค์ชั้นดาวดึงส์', yai('พญานาคจึงจุดบั้งไฟขึ้นมาเพื่อบูชา เป็นอย่างนี้ทุกปีมาตั้งแต่สมัยปู่ย่าตายาย'),
    'สำหรับคนจำนวนมาก นี่จึงไม่ใช่แค่ปรากฏการณ์ แต่เป็นเรื่องของศรัทธา'),

  // ================= CH2: THE PHENOMENON =================
  S('card', { rule: ['ปรากฏการณ์', 'ลูกไฟลึกลับ\nกลางแม่น้ำโขง'], sfx: [{ id: 'page', at: 0 }, { id: 'whoosh', at: 0.6, vol: 0.4 }], hold: 2.0, music: 'm_mystic' }),
  S('mekong_balls_empty', { cam: { z: [1.0, 1.1], f: [960, 420] }, amb: 'amb_quiet', sfx: [{ id: 'whoosh', at: 1.2, vol: 0.4 }] },
    'ผู้ที่เคยเห็นเล่าว่า ลูกไฟมีขนาดตั้งแต่เท่าไข่ไก่ ไปจนถึงลูกใหญ่กว่านั้น', 'ลอยขึ้นสูงหลายสิบหรือหลายร้อยเมตร แล้วดับไปเอง', 'จุดที่ขึ้นชื่อที่สุดอยู่ที่อำเภอโพนพิสัย จังหวัดหนองคาย และมักเกิดในช่วงคืนออกพรรษา'),
  S('mekong_day', { cam: { z: [1.0, 1.06] }, amb: 'amb_day', actors: [A('local', 760, 1080, 1.3, { armR: 'wave' }), A('tourist', 1140, 1080, 1.25, { flip: true, eyes: 'happy', mouth: 'smile' })] },
    'ในช่วงหลายสิบปีหลัง ข่าวและภาพยนตร์ทำให้คนทั่วประเทศรู้จักบั้งไฟพญานาค', 'ทุกปี นักท่องเที่ยวจำนวนมากเดินทางมาที่หนองคาย', 'จนกลายเป็นเทศกาลใหญ่ ที่สร้างรายได้ให้คนในพื้นที่'),

  // ================= CH3: THE 2002 CONTROVERSY =================
  S('card', { rule: ['พ.ศ. 2545', 'สารคดีทีวี\nที่สร้างดราม่าทั้งประเทศ'], sfx: [{ id: 'page', at: 0 }, { id: 'tv', at: 0.6, vol: 0.4 }], hold: 2.2, music: 'm_tension' }),
  S('mekong_night', { cam: { z: [1.0, 1.08] }, amb: 'amb_river', sfx: [{ id: 'tv', at: 0.4, vol: 0.35 }], actors: [A('reporter', 960, 1060, 1.3, { armR: 'point' })] },
    'ในปี 2545 รายการโทรทัศน์รายการหนึ่ง นำเสนอภาพที่อ้างว่า ลูกไฟเกิดจากการยิงกระสุนส่องวิถีจากอีกฝั่งของแม่น้ำ', 'ข่าวนี้สร้างความไม่พอใจให้คนในพื้นที่อย่างมาก', 'เพราะสำหรับหลายคน นี่คือการลบหลู่สิ่งที่พวกเขาศรัทธา'),
  S('mekong_dusk', { cam: { z: [1.06, 1.12] }, amb: 'amb_quiet', sfx: [{ id: 'murmur', at: 0.6, vol: 0.4 }], actors: [A('local', 760, 1080, 1.3, { eyes: 'angry', mouth: 'frown' }), A('yai', 1100, 1060, 1.25, { flip: true, eyes: 'sad', mouth: 'flat' })] },
    'ปีเดียวกันนั้นเอง ภาพยนตร์เรื่อง สิบห้าค่ำเดือนสิบเอ็ด ก็ออกฉาย', 'หนังเล่าเรื่องบั้งไฟพญานาคได้อย่างสนุก และตั้งคำถามระหว่างศรัทธากับความจริง', 'ทำให้คนทั้งประเทศหันมาสนใจเรื่องนี้มากกว่าที่เคย'),

  // ================= CH4: SCIENCE =================
  S('card', { rule: ['วิทยาศาสตร์ว่าอย่างไร', 'สามทฤษฎีหลัก'], sfx: [{ id: 'page', at: 0 }, { id: 'hmm', at: 0.6, vol: 0.4 }], hold: 2.0, music: 'm_think' }),
  S('gov_room', { cam: { z: [1.0, 1.06] }, amb: 'amb_room', sfx: [{ id: 'bubble', at: 1.6, vol: 0.4 }], actors: [A('scientist', 960, 1080, 1.3, { armR: 'point' })] },
    'ทฤษฎีแรก คือก๊าซจากใต้ท้องน้ำ', 'นักวิทยาศาสตร์บางส่วนเสนอว่า การเน่าเปื่อยของสิ่งต่าง ๆ ในโคลนท้องแม่น้ำ อาจสร้างก๊าซอย่างมีเทนและฟอสฟีน ที่ลุกติดไฟได้เอง', 'แต่ก็มีคนแย้งว่า ฟองก๊าซจากธรรมชาติ ไม่น่าจะลุกเป็นลูกไฟแล้วพุ่งขึ้นได้สูงขนาดนั้น'),
  S('gov_room', { cam: { z: [1.06, 1.12], f: [960, 620] }, amb: 'amb_room', actors: [A('scientist', 960, 1080, 1.3, { eyes: 'happy' })] },
    'ทฤษฎีที่สอง คือฝีมือมนุษย์ เช่นการยิงพลุหรือกระสุนส่องวิถีจากที่ไกล ๆ', 'ในปี 2566 นักวิชาการไทยคนหนึ่ง วิเคราะห์ภาพถ่ายแล้วเสนอแนวคิดนี้อีกครั้ง ส่วนทางการลาวเคยปฏิเสธว่าไม่มีการยิงแบบนั้น', 'ทฤษฎีที่สาม เสนอว่าอาจเป็นปรากฏการณ์ทางไฟฟ้าแบบพลาสมา แต่ก็ยังไม่มีใครพิสูจน์ได้'),

  // ================= OUTRO =================
  S('mekong_balls', { cam: { z: [1.0, 1.1] }, music: 'm_mystic', amb: 'amb_river', sfx: [{ id: 'gasp', at: 1.0, vol: 0.4 }] },
    'จนถึงวันนี้ ยังไม่มีคำอธิบายไหนที่พิสูจน์ได้ครบทุกข้อ', 'แต่ทุกคืนออกพรรษา ผู้คนก็ยังมานั่งรอริมโขงเหมือนเดิม', 'บางคนมาเพราะศรัทธา บางคนมาเพราะอยากรู้ และบางคนมาเพื่อได้อยู่กับครอบครัวในคืนสำคัญ'),
  S('mekong_dusk', { cam: { z: [1.06, 1.14], f: [900, 620] }, actors: [A('yai', 860, 1060, 1.3, { eyes: 'happy', mouth: 'smile' }), A('boy', 1140, 1080, 1.0, { flip: true, eyes: 'happy', mouth: 'smile' })] },
    yai('จะเป็นอะไรก็ช่างเถอะหลาน'), yai('ขอแค่เรามานั่งดูด้วยกันแบบนี้ทุกปีก็พอแล้ว')),
  S('card', { endcard: true, hold: 1.0 },
    'แล้วคุณล่ะ เชื่อว่าบั้งไฟพญานาคคืออะไร', 'พญานาค ก๊าซธรรมชาติ หรือฝีมือมนุษย์ คอมเมนต์บอกกันหน่อย'),
  S('black', { hold: 3, sfx: [{ id: 'bell', at: 0.4, vol: 0.4 }] }),
];
