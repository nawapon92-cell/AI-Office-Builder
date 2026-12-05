// Episode 11: "ซามูไรแห่งอยุธยา" — Yamada Nagamasa, history explainer (non-graphic). Sources: publish/ep11/youtube.md.

export const META = {
  title: 'ซามูไรแห่งอยุธยา ยามาดะ นางามาซะ',
  disclaimer: 'เรียบเรียงจากงานศึกษาทางประวัติศาสตร์ หลักฐานไทย ญี่ปุ่น และดัตช์ บางส่วนยังเล่าไว้ไม่ตรงกัน',
  endcard: ['ถ้าคุณเป็นยามาดะ', 'จะยอมไปนครศรีธรรมราชไหม?'],
  fps: 30,
};

export const SFX = {
  amb_city:  { prompt: 'busy ancient Asian river city by day, distant market crowd, wooden boats and oars on water, far temple bells, birds, no music', dur: 22, loop: true },
  amb_sea:   { prompt: 'wooden sailing ship at sea, creaking hull, waves, wind in sails, gulls, no music', dur: 22, loop: true },
  amb_hall:  { prompt: 'quiet grand palace hall, soft echo, distant gong, birds outside, calm, no music', dur: 22, loop: true },
  amb_camp:  { prompt: 'military camp outdoors, distant drums, men talking far away, wind, crackling campfires, no music', dur: 22, loop: true },
  amb_war:   { prompt: 'distant battle ambience, far musket shots, war drums, distant shouting, wind, no music', dur: 22, loop: true },
  amb_river: { prompt: 'calm tropical river bank, gentle water lapping, birds, light wind in palms, no music', dur: 22, loop: true },
  amb_night: { prompt: 'quiet tropical night, crickets, distant frogs, soft wind, no music', dur: 22, loop: true },
  amb_fire:  { prompt: 'wooden houses burning in the distance, crackling fire, distant shouting, no music', dur: 22, loop: true },
  amb_map:   { prompt: 'quiet study room, soft paper rustle, distant clock ticking, calm, no music', dur: 22, loop: true },
  katana:    { prompt: 'samurai katana drawn from its wooden sheath, sharp metallic ring', dur: 2 },
  march:     { prompt: 'many soldiers marching on a dirt road, footsteps and clinking gear', dur: 5 },
  musket:    { prompt: 'old matchlock musket volley, several shots, echo', dur: 3 },
  gong:      { prompt: 'large bronze gong struck once, long resonant decay', dur: 4 },
  page:      { prompt: 'old paper card flipping onto a wooden table, single soft paper sound', dur: 1.5 },
  scroll:    { prompt: 'old paper scroll unrolled on a wooden table', dur: 2 },
  hit:       { prompt: 'deep cinematic impact boom with a short reverb tail', dur: 3 },
  epic_hit:  { prompt: 'epic cinematic title hit, deep taiko boom with shakuhachi flute swell', dur: 4 },
  wave:      { prompt: 'big ocean wave crashing against a wooden ship hull', dur: 3 },
};

export const MUSIC = {
  m_epic:    'epic cinematic historical theme mixing Japanese taiko and shakuhachi with Southeast Asian gongs, low strings and brass, heroic, no vocals',
  m_court:   'stately calm music inspired by traditional Thai court ensemble, ranat xylophone and soft gongs with gentle strings, elegant, no vocals',
  m_japan:   'calm traditional Japanese music, koto and shakuhachi, gentle and nostalgic, no vocals',
  m_doc:     'neutral documentary underscore, soft pulse, light hand percussion and warm pads, curious and thoughtful, no vocals',
  m_tension: 'tense cinematic political intrigue underscore, low string drones, slow taiko pulses, ominous, no vocals',
  m_sad:     'mournful cinematic underscore, solo shakuhachi flute over soft strings, loss and exile, slow, no vocals',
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
  S('ayutthaya', { cam: { z: [1.0, 1.1] }, music: 'm_epic', amb: 'amb_city', sfx: [{ id: 'katana', at: 1.2, vol: 0.6 }], props: [P('junk', 1500, 760, 0.7, { depth: 0.85 })],
    actors: [A('yamada', 960, 1080, 1.5, { eyes: 'determined' }), ...row('jsol', 380, 2, 220, 1060, 1.1), ...row('jsol', 1340, 2, 220, 1060, 1.1, { flip: true })] },
    'เมื่อราวสี่ร้อยปีก่อน ในกรุงศรีอยุธยา', 'มีซามูไรชาวญี่ปุ่นคนหนึ่ง ไต่เต้าจากคนธรรมดา จนได้เป็นขุนนางชั้นออกญา', 'และได้เป็นเจ้าเมืองนครศรีธรรมราช'),
  S('ayutthaya', { cam: { z: [1.12, 1.2], f: [960, 620] }, sfx: [{ id: 'hit', at: 2.4, vol: 0.5 }], actors: [A('yamada', 960, 1080, 1.5, { eyes: 'worried', mouth: 'flat' })] },
    'แต่ชีวิตของเขากลับจบลงอย่างปริศนา', 'และหลังจากนั้นไม่นาน หมู่บ้านญี่ปุ่นในอยุธยาก็ถูกทำลาย', 'เขาคือ ยามาดะ นางามาซะ หรือที่คนไทยรู้จักในชื่อ ออกญาเสนาภิมุข'),
  S('black', { title: true, hold: 3.5, sfx: [{ id: 'epic_hit', at: 0 }] }),

  // ================= CH1: LEAVING JAPAN =================
  S('card', { rule: ['ญี่ปุ่น ต้นทศวรรษ 2150', 'ยุคที่ซามูไรจำนวนมาก\nไม่มีนายให้รับใช้'], sfx: [{ id: 'page', at: 0 }], hold: 2.0, music: 'm_japan' }),
  S('river', { cam: { z: [1.0, 1.08] }, amb: 'amb_river', actors: [A('yamadaY', 760, 1070, 1.35), A('jtrader', 1180, 1070, 1.25, { flip: true })] },
    'ช่วงนั้น ญี่ปุ่นเพิ่งผ่านสงครามกลางเมืองครั้งใหญ่', 'ซามูไรจำนวนมากที่อยู่ฝ่ายแพ้ กลายเป็นโรนิน หรือซามูไรที่ไม่มีนาย', 'หลายคนจึงตัดสินใจลงเรือออกไปแสวงโชคในต่างแดน'),
  S('river', { cam: { z: [1.06, 1.0] }, actors: [A('yamadaY', 960, 1070, 1.4, { eyes: 'determined', mouth: 'flat' })] },
    'ยามาดะเกิดที่แคว้นซุรุงะ ในจังหวัดชิซุโอกะปัจจุบัน', 'มีบันทึกว่าเขาเคยทำงานเป็นคนหามเสลี่ยงให้ขุนนางท้องถิ่น', 'ก่อนจะตัดสินใจทิ้งชีวิตเดิม แล้วออกเดินทางไปทางใต้'),
  S('coast', { cam: { z: [1.0, 1.1] }, amb: 'amb_sea', sfx: [{ id: 'wave', at: 1.0, vol: 0.5 }], props: [P('junk', [1900, 1300], 760, 0.8, { depth: 0.85 })] },
    'สมัยนั้น ญี่ปุ่นมีเรือสินค้าที่ได้รับอนุญาตจากรัฐบาลโชกุน เรียกว่าเรือตราแดง', 'เรือเหล่านี้แล่นไปค้าขายทั่วเอเชียตะวันออกเฉียงใต้', 'ราวปี 2155 ยามาดะก็เดินทางมาถึงกรุงศรีอยุธยา'),

  // ================= CH2: BAN YIPUN =================
  S('ayutthaya', { cam: { z: [1.0, 1.08] }, music: 'm_court', amb: 'amb_city', props: [P('boat', 500, 820, 0.8, { depth: 0.85 }), P('junk', 1500, 760, 0.6, { depth: 0.85 })] },
    'อยุธยาในตอนนั้น เป็นเมืองท่าการค้านานาชาติ', 'มีทั้งพ่อค้าจีน ฮอลันดา โปรตุเกส เปอร์เซีย และญี่ปุ่น', 'แต่ละชาติจะได้รับพระราชทานที่ดินให้ตั้งชุมชนของตัวเอง'),
  S('river', { cam: { z: [1.0, 1.06] }, amb: 'amb_river', props: [P('boat', 1450, 840, 0.8, { depth: 0.85 })],
    actors: [A('jtrader', 520, 1070, 1.2), A('jwoman', 760, 1080, 1.1), A('woman', 1060, 1080, 1.15, { flip: true }), A('dutch', 1300, 1070, 1.2, { flip: true })] },
    'ชุมชนญี่ปุ่นตั้งอยู่ทางใต้ของเกาะเมือง ริมแม่น้ำเจ้าพระยา', 'ช่วงที่คึกคักที่สุด เชื่อกันว่ามีชาวญี่ปุ่นอาศัยอยู่ราวหนึ่งพันคนขึ้นไป', 'ส่วนหนึ่งเป็นพ่อค้า ส่วนหนึ่งเป็นอดีตซามูไร และบางส่วนเป็นชาวคริสต์ที่หนีการกวาดล้างในญี่ปุ่น'),
  S('river', { cam: { z: [1.06, 1.12], f: [900, 640] }, props: [P('bag', 700, 1000, 0.9, { depth: 0.9 }), P('bag', 820, 1010, 0.8, { depth: 0.9 })], actors: [A('jtrader', 1080, 1070, 1.3, { armR: 'point' })] },
    'สินค้าที่ญี่ปุ่นต้องการมากที่สุดจากอยุธยา คือหนังกวาง และไม้ฝาง', 'หนังกวางถูกนำไปทำเกราะและอุปกรณ์ของซามูไร', 'ส่วนไม้ฝางใช้ทำสีย้อมผ้า เป็นสินค้าที่ทำกำไรได้มาก'),

  // ================= CH3: RISE =================
  S('card', { rule: ['กรมอาสาญี่ปุ่น', 'ทหารอาสาชาวญี่ปุ่น\nที่รับราชการให้อยุธยา'], sfx: [{ id: 'page', at: 0 }, { id: 'katana', at: 0.6, vol: 0.4 }], hold: 2.2, music: 'm_epic' }),
  S('battle', { cam: { z: [1.0, 1.08] }, amb: 'amb_war', sfx: [{ id: 'march', at: 0.3, vol: 0.5 }, { id: 'musket', at: 2.4, vol: 0.4 }],
    actors: [...row('jsol', -400, 4, 170, 1050, 1.0, {}, 600), A('yamada', [-100, 620], 1070, 1.3, { walk: true, armR: 'hold' })] },
    'ยามาดะเริ่มจากการค้าขาย ก่อนจะสมัครเข้าเป็นทหารอาสา', 'ทหารญี่ปุ่นขึ้นชื่อเรื่องฝีมือดาบและความกล้า', 'ราชสำนักอยุธยาจึงตั้งกรมอาสาญี่ปุ่นขึ้นมา ใช้ทั้งในศึกสงคราม และเป็นทหารรักษาพระองค์'),
  S('throne_siam', { cam: { z: [1.0, 1.08] }, music: 'm_court', amb: 'amb_hall', actors: [A('songtham', 960, 1040, 1.35), A('yamada', 560, 1100, 1.25, { eyes: 'closed', mouth: 'flat', weapon: '' }), A('noble', 1380, 1100, 1.2, { flip: true })] },
    'ในรัชสมัยสมเด็จพระเจ้าทรงธรรม ยามาดะไต่เต้าขึ้นมาเรื่อย ๆ', 'จนได้เป็นหัวหน้าชุมชนญี่ปุ่น และได้บรรดาศักดิ์เป็น ออกญาเสนาภิมุข', 'เขายังช่วยติดต่อเรื่องการค้าและพระราชสาสน์ ระหว่างอยุธยากับญี่ปุ่นด้วย'),
  S('coast', { cam: { z: [1.0, 1.08] }, amb: 'amb_sea', props: [P('junk', 1300, 760, 0.8, { depth: 0.85 })], actors: [A('yamada', 600, 1080, 1.3, { armR: 'point' })] },
    'มีเรื่องเล่าว่า ยามาดะส่งภาพวาดเรือรบของเขา กลับไปถวายศาลเจ้าในบ้านเกิด', 'เพื่อแสดงให้คนที่บ้านรู้ว่า เขาประสบความสำเร็จในต่างแดนแล้ว', 'จากคนหามเสลี่ยง สู่ขุนนางของอาณาจักรที่ร่ำรวยที่สุดแห่งหนึ่งในภูมิภาค'),

  // ================= CH4: SUCCESSION =================
  S('card', { rule: ['ปี 2171', 'สมเด็จพระเจ้าทรงธรรม\nเสด็จสวรรคต'], sfx: [{ id: 'page', at: 0 }, { id: 'gong', at: 0.6, vol: 0.5 }], hold: 2.0, music: 'm_tension' }),
  S('throne_siam', { cam: { z: [1.0, 1.06] }, amb: 'amb_hall', actors: [A('worawong', 1240, 1080, 1.35, { flip: true }), A('yamada', 680, 1090, 1.3, { eyes: 'worried', mouth: 'flat', weapon: '' })] },
    'หลังสมเด็จพระเจ้าทรงธรรมสวรรคต ราชสำนักก็เกิดการแย่งชิงอำนาจ', 'ขุนนางที่มีอำนาจมากที่สุดในตอนนั้น คือออกญาศรีวรวงศ์', 'ส่วนยามาดะกับกองทหารญี่ปุ่นนับร้อยคน ก็เป็นกำลังสำคัญที่ใคร ๆ ต้องเกรงใจ'),
  S('throne_siam', { cam: { z: [1.06, 1.14], f: [1100, 600] }, actors: [A('worawong', 1240, 1080, 1.35, { flip: true, eyes: 'determined', armR: 'point' }), A('yamada', 680, 1090, 1.3, { eyes: 'worried', mouth: 'frown', weapon: '' })] },
    'ตามบันทึกของพ่อค้าชาวดัตช์ ยามาดะสนับสนุนให้พระราชโอรสของพระเจ้าทรงธรรมได้ขึ้นครองราชย์', 'แต่ภายหลังพระองค์ก็ถูกโค่นอำนาจลง', 'แล้วยามาดะก็ได้รับคำสั่ง ให้ไปเป็นเจ้าเมืองนครศรีธรรมราช ที่อยู่ห่างไกลออกไปทางใต้'),
  S('card', { rule: ['เลื่อนตำแหน่ง หรือ เนรเทศ?', 'เจ้าเมืองนครศรีธรรมราช\nตำแหน่งใหญ่ ที่อยู่ไกลจากเมืองหลวง'], sfx: [{ id: 'page', at: 0 }], hold: 2.4 }),
  S('ayutthaya', { cam: { z: [1.0, 1.06] }, amb: 'amb_city' },
    'นักประวัติศาสตร์หลายคนมองว่า นี่คือการย้ายยามาดะให้ออกไปจากเมืองหลวง', 'เพราะตราบใดที่ทหารญี่ปุ่นยังอยู่ในอยุธยา ก็ยากที่ใครจะยึดอำนาจได้เต็มที่', 'ยามาดะจึงพาทหารคนสนิทส่วนหนึ่ง ล่องเรือลงใต้ไป'),

  // ================= CH5: THE SOUTH =================
  S('camp', { cam: { z: [1.0, 1.08] }, music: 'm_epic', amb: 'amb_camp', props: [P('tent', 500, 740, 0.6, { depth: 0.85 }), P('banner', 1150, 760, 0.8, { depth: 0.85, color: '#efe9dc' })], actors: [A('yamada', 960, 1070, 1.35, { armR: 'point' }), ...row('jsol', 1300, 3, 170, 1060, 1.0, { flip: true })] },
    'ที่นครศรีธรรมราช ยามาดะต้องรับมือกับความวุ่นวายในหัวเมืองทางใต้', 'รวมถึงศึกกับเมืองปัตตานี', 'ในการรบครั้งหนึ่ง ยามาดะได้รับบาดเจ็บที่ขา'),
  S('camp_night', { cam: { z: [1.0, 1.1] }, music: 'm_tension', amb: 'amb_night', sfx: [{ id: 'hit', at: 3.6, vol: 0.6 }], props: [P('fire', 1300, 900, 0.8, { depth: 0.85 })], actors: [A('yamada', 860, 1080, 1.35, { eyes: 'closed', mouth: 'frown', weapon: '', armR: 'down' })] },
    'ตามบันทึกของชาวดัตช์ ระหว่างพักรักษาตัว มีคนนำยามาใส่แผลมาให้', 'แต่ยานั้นมีพิษ', 'ปี 2173 ยามาดะ นางามาซะ ก็เสียชีวิตลงที่นครศรีธรรมราช ด้วยวัยราวสี่สิบปี'),
  S('ayutthaya_fire', { cam: { z: [1.0, 1.08] }, music: 'm_sad', amb: 'amb_fire', props: [P('fire', 400, 640, 1.0, { depth: 0.55 }), P('fire', 1500, 620, 1.2, { depth: 0.55 })] },
    'ในปีเดียวกัน ออกญาศรีวรวงศ์ได้ขึ้นครองราชย์ เป็นสมเด็จพระเจ้าปราสาททอง', 'หลายแหล่งเล่าว่า หมู่บ้านญี่ปุ่นในอยุธยาถูกกองทัพเข้าโจมตี และถูกเผา', 'ชาวญี่ปุ่นจำนวนมากหนีไปอยู่กัมพูชา'),
  S('river_dusk', { cam: { z: [1.06, 1.0] }, amb: 'amb_river', props: [P('boat', 960, 860, 0.8, { depth: 0.85 })] },
    'แต่เรื่องยังไม่จบแค่นั้น ไม่กี่ปีต่อมา ชาวญี่ปุ่นก็ได้รับอนุญาตให้กลับมาตั้งชุมชนใหม่', 'เพียงแต่ไม่นานหลังจากนั้น ญี่ปุ่นก็ปิดประเทศ ห้ามคนญี่ปุ่นเดินทางออกนอกประเทศ', 'ชุมชนญี่ปุ่นในอยุธยาจึงค่อย ๆ เล็กลง จนกลมกลืนไปกับคนท้องถิ่นในที่สุด'),

  // ================= CH6: EVIDENCE =================
  S('card', { rule: ['อีกมุมหนึ่งของหลักฐาน', 'พงศาวดารไทย\nแทบไม่เอ่ยถึงยามาดะเลย'], sfx: [{ id: 'page', at: 0 }], hold: 2.4, music: 'm_doc' }),
  S('throne_ava', { cam: { z: [1.0, 1.06] }, amb: 'amb_map', sfx: [{ id: 'scroll', at: 0.3 }], actors: [A('dutch', 960, 1080, 1.35, { armR: 'point' })] },
    'เรื่องราวของยามาดะส่วนใหญ่ มาจากบันทึกของพ่อค้าชาวดัตช์ที่อยู่ในอยุธยาช่วงนั้น', 'และจากเอกสารฝั่งญี่ปุ่น', 'ส่วนพงศาวดารไทยกล่าวถึงเรื่องนี้น้อยมาก จนบางคนตั้งคำถามว่า บทบาทของเขาใหญ่จริงแค่ไหน'),
  S('coast_dusk', { cam: { z: [1.0, 1.08] }, amb: 'amb_sea', props: [P('junk', 1400, 760, 0.7, { depth: 0.85 })] },
    'ในญี่ปุ่นยุคหลัง เรื่องของยามาดะถูกเล่าใหม่หลายครั้ง', 'บางยุคเขาถูกยกย่องเป็นวีรบุรุษ จนเรื่องเล่าบางส่วนเกินจริงไปจากหลักฐาน', 'การศึกษาเรื่องของยามาดะ จึงต้องแยกให้ออกว่า ส่วนไหนคือหลักฐาน และส่วนไหนคือตำนานที่เติมเข้ามาทีหลัง'),

  // ================= OUTRO =================
  S('ruins', { cam: { z: [1.0, 1.1] }, music: 'm_japan', amb: 'amb_river' },
    'ปัจจุบัน บริเวณที่เคยเป็นหมู่บ้านญี่ปุ่นในพระนครศรีอยุธยา', 'มีอนุสรณ์สถาน และอาคารนิทรรศการเล่าเรื่องความสัมพันธ์ไทยกับญี่ปุ่น', 'ใครแวะไปอยุธยา ลองไปเดินดูได้'),
  S('river_dusk', { cam: { z: [1.1, 1.2], f: [960, 560] }, dof: true },
    'เรื่องของยามาดะทำให้เห็นว่า อยุธยาเคยเป็นเมืองที่ผู้คนจากหลายชาติมาอยู่ร่วมกัน', 'และบางครั้ง คนต่างชาติก็เข้ามามีบทบาทในราชสำนัก', 'จนถูกดึงเข้าไปพัวพันกับเกมอำนาจ โดยไม่มีทางถอยกลับ'),
  S('card', { endcard: true, hold: 1.0 },
    'ถ้าคุณเป็นยามาดะ แล้วได้รับคำสั่งให้ไปเป็นเจ้าเมืองที่อยู่ไกลจากเมืองหลวง จะยอมไปไหม', 'คอมเมนต์บอกกันได้เลย'),
  S('black', { hold: 3, sfx: [{ id: 'gong', at: 0.4, vol: 0.6 }] }),
];
