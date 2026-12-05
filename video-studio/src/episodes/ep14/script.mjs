// Episode 14: "ปริศนาการหายตัวของจิม ทอมป์สัน" — mystery explainer (non-graphic). Sources: publish/ep14/youtube.md.

export const META = {
  title: 'ปริศนาการหายตัวของ จิม ทอมป์สัน',
  disclaimer: 'เรียบเรียงจากรายงานข่าวและงานเขียนเกี่ยวกับคดีนี้ ทฤษฎีต่าง ๆ ยังไม่มีข้อพิสูจน์',
  endcard: ['คุณคิดว่า', 'เกิดอะไรขึ้นกับจิม ทอมป์สัน?'],
  fps: 30,
};

export const SFX = {
  amb_jungle: { prompt: 'dense highland rainforest, insects, distant birds calling, light wind in tall trees, no music', dur: 22, loop: true },
  amb_garden: { prompt: 'quiet highland garden in the afternoon, birds, gentle cool wind, distant insects, no music', dur: 22, loop: true },
  amb_canal:  { prompt: 'Bangkok canal community in the 1950s, wooden looms clacking, water lapping, distant boat, no music', dur: 22, loop: true },
  amb_room:   { prompt: 'quiet old teak house, ceiling fan, birds outside, calm, no music', dur: 22, loop: true },
  amb_map:    { prompt: 'quiet study room, soft paper rustle, distant clock ticking, calm, no music', dur: 22, loop: true },
  amb_night:  { prompt: 'rainforest at night, crickets, frogs, distant thunder, no music', dur: 22, loop: true },
  loom:       { prompt: 'traditional wooden hand loom weaving, rhythmic clacking', dur: 4 },
  door:       { prompt: 'wooden door opening and closing softly', dur: 2 },
  steps:      { prompt: 'footsteps walking on a gravel path, fading away', dur: 4 },
  dogs:       { prompt: 'search dogs barking in a forest, distant men calling', dur: 4 },
  heli:       { prompt: 'old helicopter flying over a jungle, rotor sound passing', dur: 5 },
  page:       { prompt: 'old paper card flipping onto a wooden table, single soft paper sound', dur: 1.5 },
  type:       { prompt: 'old typewriter typing a few lines and a carriage return bell', dur: 3 },
  hit:        { prompt: 'deep cinematic mystery impact boom with a short reverb tail', dur: 3 },
  title_hit:  { prompt: 'cinematic mystery title hit, low boom with a soft whoosh', dur: 4 },
  clock:      { prompt: 'old clock ticking loudly, tense', dur: 4 },
};

export const MUSIC = {
  m_mystery: 'mysterious investigative documentary underscore, soft pulsing synth, light piano notes, curious and suspenseful, no vocals',
  m_warm:    'warm nostalgic 1950s lounge style music, soft jazz guitar and light percussion, elegant, no vocals',
  m_thai:    'gentle traditional Thai instrumental, khim and soft flute, calm and elegant, no vocals',
  m_tension: 'tense mystery thriller underscore, ticking pulse, low strings, uneasy, no vocals',
  m_sad:     'quiet reflective underscore, soft piano and strings, a little melancholy, no vocals',
};

const A = (id, x, y, s = 1.5, o = {}) => ({ id, x, y, s, ...o });
const S = (loc, spec, ...lines) => ({ loc, ...spec, lines });
const P = (type, x, y, s = 1, o = {}) => ({ type, x, y, s, ...o });
const row = (id, x0, n, step, y, s, o = {}, walk = 0) => Array.from({ length: n }, (_, i) => {
  const x = x0 + i * step, yy = y + (i % 2) * 16;
  return A(id, walk ? [x, x + walk] : x, yy, s, { walk: !!walk, ...o });
});

export const SHOTS = [
  // ================= HOOK =================
  S('cottage', { cam: { z: [1.0, 1.08] }, music: 'm_mystery', amb: 'amb_garden', sfx: [{ id: 'door', at: 1.4, vol: 0.5 }, { id: 'steps', at: 3.0, vol: 0.5 }],
    actors: [A('jim', [960, 1700], 1080, 1.3, { walk: true })] },
    'บ่ายวันอาทิตย์ที่ 26 มีนาคม 1967 ที่ที่ราบสูงคาเมรอนในมาเลเซีย', 'ชายชาวอเมริกันวัยหกสิบปีคนหนึ่ง เดินออกจากบ้านพักตากอากาศหลังหนึ่ง', 'แล้วก็ไม่มีใครได้เห็นเขาอีกเลย'),
  S('forest', { cam: { z: [1.06, 1.16] }, amb: 'amb_jungle', sfx: [{ id: 'dogs', at: 1.0, vol: 0.5 }, { id: 'heli', at: 3.6, vol: 0.4 }], actors: [...row('soldier', 300, 3, 220, 1070, 1.1), A('tracker', 1300, 1080, 1.2, { flip: true, armR: 'point' })] },
    'มีคนออกค้นหาเขาหลายร้อยคน ทั้งตำรวจ ทหาร คนนำทางในป่า สุนัขดมกลิ่น และเฮลิคอปเตอร์', 'แต่ตลอดหลายสัปดาห์ ไม่มีใครพบร่องรอยของเขาแม้แต่ชิ้นเดียว', 'เขาคือ จิม ทอมป์สัน ชายที่คนไทยรู้จักในชื่อ ราชาผ้าไหมไทย'),
  S('black', { title: true, hold: 3.5, sfx: [{ id: 'title_hit', at: 0 }] }),

  // ================= CH1: WHO =================
  S('card', { rule: ['จิม ทอมป์สัน', 'สถาปนิกชาวอเมริกัน\nที่กลายเป็นราชาผ้าไหมไทย'], sfx: [{ id: 'page', at: 0 }, { id: 'type', at: 0.6, vol: 0.4 }], hold: 2.0, music: 'm_warm' }),
  S('river_dusk', { cam: { z: [1.0, 1.06] }, amb: 'amb_canal', actors: [A('jimYoung', 960, 1080, 1.35)] },
    'จิม ทอมป์สัน เกิดที่สหรัฐอเมริกาในปี 1906 เดิมเขาเป็นสถาปนิก', 'ช่วงสงครามโลกครั้งที่สอง เขาเข้าร่วมหน่วยข่าวกรอง โอเอสเอส ของอเมริกา', 'และถูกส่งมาที่กรุงเทพ ตอนสงครามเพิ่งจบลงในปี 1945'),
  S('river', { cam: { z: [1.06, 1.0] }, amb: 'amb_canal', actors: [A('jimYoung', 960, 1080, 1.35, { eyes: 'happy', mouth: 'smile', hat: '' })] },
    'พอปลดประจำการ จิมตัดสินใจไม่กลับอเมริกา', 'เขาหลงรักเมืองไทย ทั้งผู้คน ศิลปะ และวิถีชีวิตริมคลอง', 'และกำลังมองหาอะไรสักอย่าง ที่จะทำให้เขาได้อยู่ที่นี่ต่อไป'),

  // ================= CH2: SILK =================
  S('silk_canal', { cam: { z: [1.0, 1.08] }, music: 'm_thai', amb: 'amb_canal', sfx: [{ id: 'loom', at: 0.6, vol: 0.5 }], actors: [A('weaver', 560, 1070, 1.2), A('weaver2', 1360, 1070, 1.2, { flip: true })] },
    'ตอนนั้น ผ้าไหมทอมือของไทยกำลังจะหายไป เพราะคนหันไปใช้ผ้าจากโรงงานกันหมด', 'แต่ที่ชุมชนบ้านครัว ริมคลองแสนแสบ ยังมีครอบครัวช่างทอผ้าไหมหลงเหลืออยู่', 'จิมเห็นผ้าไหมสีสดของที่นี่ แล้วเชื่อว่ามันขายได้ทั่วโลก'),
  S('silk_canal', { cam: { z: [1.06, 1.14], f: [960, 620] }, actors: [A('jim', 960, 1080, 1.3, { armR: 'point' }), A('weaver', 600, 1070, 1.15), A('weaver2', 1320, 1070, 1.15, { flip: true })] },
    'เขาหอบผ้าไหมไปนิวยอร์ก จนนิตยสารแฟชั่นชื่อดังนำไปลงหน้าหนังสือ', 'ในปี 1948 เขาก่อตั้งบริษัทผ้าไหมไทย ร่วมกับหุ้นส่วนชาวไทยและชาวต่างชาติ', 'ผ้าไหมไทยกลายเป็นสินค้าที่คนทั่วโลกรู้จัก และช่างทอหลายร้อยครอบครัวมีรายได้ดีขึ้น'),
  S('room', { cam: { z: [1.0, 1.08] }, amb: 'amb_room', actors: [A('jim', 760, 1080, 1.3, { eyes: 'happy' })] },
    'จิมยังสะสมของเก่าและศิลปะเอเชียไว้มากมาย', 'เขาซื้อเรือนไทยไม้สักหลายหลัง มาประกอบเป็นบ้านริมคลองในกรุงเทพ', 'บ้านหลังนั้นกลายเป็นที่ที่คนดังจากทั่วโลกแวะมาเยี่ยม'),

  // ================= CH3: THE TRIP =================
  S('card', { rule: ['มีนาคม 1967', 'วันหยุดอีสเตอร์\nที่ที่ราบสูงคาเมรอน มาเลเซีย'], sfx: [{ id: 'page', at: 0 }], hold: 2.0, music: 'm_mystery' }),
  S('cottage', { cam: { z: [1.0, 1.06] }, amb: 'amb_garden', actors: [A('jim', 700, 1080, 1.3), A('host', 1100, 1080, 1.25, { flip: true, eyes: 'happy', mouth: 'smile' }), A('friend', 1380, 1080, 1.2, { flip: true, eyes: 'happy', mouth: 'smile' })] },
    'ช่วงวันหยุดอีสเตอร์ปี 1967 จิมไปพักผ่อนกับเพื่อน ๆ ที่ที่ราบสูงคาเมรอน', 'พวกเขาพักที่บ้านพักตากอากาศหลังหนึ่ง ชื่อ มูนไลต์ คอทเทจ', 'ที่นี่อากาศเย็น ล้อมรอบด้วยป่าดิบบนภูเขา'),
  S('cottage', { cam: { z: [1.06, 1.14], f: [900, 620] }, sfx: [{ id: 'door', at: 2.0, vol: 0.5 }, { id: 'steps', at: 3.2, vol: 0.5 }], actors: [A('jim', [900, 1500], 1080, 1.3, { walk: true })] },
    'หลังกินข้าวเที่ยง เพื่อน ๆ เข้าไปงีบพักผ่อนในห้อง', 'ช่วงบ่าย มีคนได้ยินเสียงฝีเท้าบนระเบียง แล้วเงียบไป', 'เชื่อกันว่านั่นคือตอนที่จิมเดินออกไปเดินเล่นคนเดียว'),
  S('cottage_dusk', { cam: { z: [1.0, 1.08] }, music: 'm_tension', amb: 'amb_night', sfx: [{ id: 'clock', at: 0.4, vol: 0.4 }], actors: [A('host', 760, 1080, 1.25, { eyes: 'worried' }), A('friend', 1100, 1080, 1.2, { flip: true, eyes: 'worried' })] },
    'จนตกเย็น จิมก็ยังไม่กลับมา', 'ที่แปลกคือ บางบันทึกเล่าว่าเขาไม่ได้เอาของใช้ประจำตัวบางอย่างติดตัวไปด้วย', 'เหมือนคนที่ตั้งใจจะออกไปแค่ไม่นาน'),

  // ================= CH4: THE SEARCH =================
  S('forest', { cam: { z: [1.0, 1.08] }, amb: 'amb_jungle', sfx: [{ id: 'dogs', at: 0.6, vol: 0.5 }], actors: [A('police', 760, 1080, 1.25, { armR: 'point' }), ...row('soldier', 1100, 3, 200, 1070, 1.05, { flip: true })] },
    'วันต่อมา การค้นหาครั้งใหญ่ก็เริ่มขึ้น', 'ทั้งตำรวจ ทหาร และชาวพื้นเมืองที่รู้จักป่าแถบนี้ดีที่สุด เดินค้นทุกทางเดิน', 'มีทั้งสุนัขดมกลิ่น และเฮลิคอปเตอร์บินสำรวจจากบนฟ้า'),
  S('forest_dusk', { cam: { z: [1.06, 1.14] }, amb: 'amb_jungle', sfx: [{ id: 'heli', at: 0.6, vol: 0.4 }], actors: [A('tracker', 960, 1080, 1.25, { eyes: 'worried', mouth: 'frown' })] },
    'ข่าวการหายตัวของราชาผ้าไหม ดังไปทั่วโลก', 'มีทั้งนักสืบ หมอดู และร่างทรง เดินทางมาช่วยหา', 'แต่ไม่มีใครพบอะไรเลย ไม่มีเสื้อผ้า ไม่มีรองเท้า ไม่มีแม้แต่รอยเท้า'),
  S('card', { rule: ['เรื่องแปลกที่ตามมา', 'ไม่กี่เดือนต่อมา\nพี่สาวของจิมถูกฆาตกรรมที่อเมริกา'], sfx: [{ id: 'page', at: 0 }, { id: 'hit', at: 0.6, vol: 0.5 }], hold: 2.6 }),
  S('room', { cam: { z: [1.0, 1.08] }, amb: 'amb_room' },
    'ในปีเดียวกันนั้นเอง มีรายงานว่าพี่สาวของจิมถูกฆาตกรรมที่บ้านของเธอในสหรัฐอเมริกา', 'คดีนั้นก็ไม่เคยถูกคลี่คลายเช่นกัน', 'ไม่มีใครพิสูจน์ได้ว่าสองเรื่องนี้เกี่ยวข้องกัน แต่มันก็ทำให้ปริศนานี้ยิ่งน่าสงสัยมากขึ้น'),

  // ================= CH5: THEORIES =================
  S('card', { rule: ['ทฤษฎีที่ 1', 'หลงป่า หรือเกิดอุบัติเหตุ'], sfx: [{ id: 'page', at: 0 }], hold: 1.8, music: 'm_mystery' }),
  S('forest', { cam: { z: [1.0, 1.06] }, amb: 'amb_jungle' },
    'ทฤษฎีที่เรียบง่ายที่สุด คือเขาหลงป่า พลัดตกหุบเขา หรือถูกสัตว์ป่าทำร้าย', 'แต่จิมเคยผ่านการฝึกเอาตัวรอดในป่ามาตั้งแต่สมัยสงคราม', 'และการค้นหาครั้งใหญ่ขนาดนั้น ก็ไม่พบแม้แต่ร่องรอยเดียว'),
  S('card', { rule: ['ทฤษฎีที่ 2', 'ถูกรถชน แล้วมีคนซ่อนเรื่องไว้'], sfx: [{ id: 'page', at: 0 }], hold: 1.8 }),
  S('cottage_dusk', { cam: { z: [1.0, 1.06] }, amb: 'amb_night' },
    'บางคนเชื่อว่า เขาอาจเดินออกไปที่ถนน แล้วถูกรถชนโดยอุบัติเหตุ', 'คนขับตกใจ จึงนำร่างไปซ่อนไว้ ไม่ให้ใครรู้', 'ทฤษฎีนี้อธิบายได้ว่าทำไมไม่มีใครพบอะไรในป่า แต่ก็ไม่มีหลักฐานยืนยัน'),
  S('card', { rule: ['ทฤษฎีที่ 3', 'ถูกลักพาตัว\nเพราะเรื่องการเมืองและสายลับ'], sfx: [{ id: 'page', at: 0 }], hold: 2.0 }),
  S('forest_dusk', { cam: { z: [1.0, 1.08] }, amb: 'amb_night' },
    'ช่วงนั้นเป็นยุคสงครามเย็น และป่าแถบนั้นเคยมีกลุ่มคอมมิวนิสต์มาลายาเคลื่อนไหวอยู่', 'บางคนเชื่อว่าจิมยังมีความเกี่ยวข้องกับหน่วยข่าวกรอง และถูกลักพาตัวไป', 'ในปี 2017 มีสารคดีเรื่องหนึ่งอ้างว่า เขาถูกกลุ่มคอมมิวนิสต์สังหาร แต่ข้ออ้างนี้ก็ยังถูกถกเถียงอยู่'),
  S('card', { rule: ['ทฤษฎีที่ 4', 'เขาตั้งใจหายตัวไปเอง'], sfx: [{ id: 'page', at: 0 }], hold: 1.8 }),
  S('room_night', { cam: { z: [1.0, 1.06] }, amb: 'amb_room' },
    'ทฤษฎีสุดท้าย คือจิมอาจวางแผนหายตัวไปเอง เพื่อเริ่มชีวิตใหม่ที่ไหนสักแห่ง', 'แต่คนใกล้ชิดหลายคนไม่เชื่อ', 'เพราะเขาไม่ได้ถอนเงิน ไม่ได้จัดการธุรกิจ และไม่เคยมีใครพบเขาที่ไหนอีกเลย'),

  // ================= OUTRO =================
  S('room', { cam: { z: [1.0, 1.1] }, music: 'm_sad', amb: 'amb_room' },
    'หลายปีต่อมา ศาลประกาศให้จิม ทอมป์สัน เป็นบุคคลที่ถือว่าเสียชีวิตแล้วตามกฎหมาย', 'ปัจจุบัน บ้านไม้สักของเขาริมคลองในกรุงเทพ เปิดเป็นพิพิธภัณฑ์ ให้คนเข้าชมได้', 'ส่วนชื่อจิม ทอมป์สัน ก็ยังเป็นแบรนด์ผ้าไหมที่คนทั่วโลกรู้จัก'),
  S('cottage', { cam: { z: [1.1, 1.2], f: [960, 520] }, dof: true, amb: 'amb_garden' },
    'กว่าห้าสิบปีผ่านไป ปริศนานี้ก็ยังไม่มีคำตอบ', 'ชายที่ทำให้ผ้าไหมไทยดังไปทั่วโลก', 'เดินออกจากบ้านพักในบ่ายวันหนึ่ง แล้วหายไปตลอดกาล'),
  S('card', { endcard: true, hold: 1.0 },
    'คุณคิดว่าเกิดอะไรขึ้นกับจิม ทอมป์สัน เลือกทฤษฎีที่คุณเชื่อมากที่สุด', 'แล้วคอมเมนต์บอกกันหน่อย'),
  S('black', { hold: 3, sfx: [{ id: 'clock', at: 0.4, vol: 0.4 }] }),
];
