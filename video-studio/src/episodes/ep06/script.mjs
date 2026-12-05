// Episode 6: "เสียกรุงศรีอยุธยาครั้งที่ 2" — history explainer (non-graphic), first episode of the multi-genre format.
// Same shot format as ep01–ep05: S(location, spec, ...lines). Narration is the default; disputed points are marked as such.
// Facts follow Thai and English secondary sources listed in publish/ep06/youtube.md.

export const META = {
  title: 'เสียกรุงศรีอยุธยาครั้งที่ 2',
  disclaimer: 'เรียบเรียงจากหลักฐานประวัติศาสตร์ บางรายละเอียดนักประวัติศาสตร์ยังเห็นต่างกัน',
  endcard: ['ถ้าคุณอยู่ในกรุงศรีฯ ปี 2310', 'คุณจะสู้ หรือจะตีฝ่าออกไป?'],
  fps: 30,
};

// ---- sound design library (ElevenLabs Sound Effects). Shared prompts reuse earlier cached files. ----
export const SFX = {
  amb_city:  { prompt: 'busy ancient Asian river city by day, distant market crowd, wooden boats and oars on water, far temple bells, birds, no music', dur: 22, loop: true },
  amb_hall:  { prompt: 'quiet grand palace hall, soft echo, distant gong, birds outside, calm, no music', dur: 22, loop: true },
  amb_camp:  { prompt: 'large military camp outdoors, distant war drums, men talking far away, horses, wind, crackling campfires, no music', dur: 22, loop: true },
  amb_war:   { prompt: 'distant battle ambience, far cannon booms, war drums, distant shouting armies, wind, no music', dur: 22, loop: true },
  amb_fire:  { prompt: 'huge city fire at night far away, roaring flames, crackling wood, wind, no voices, no music', dur: 22, loop: true },
  amb_rain:  { prompt: 'heavy monsoon rain on flooded fields and cloth tents, distant thunder, no music', dur: 22, loop: true },
  amb_sea:   { prompt: 'calm sea waves on a beach, wooden ship creaking, wind in sails, gulls, no music', dur: 22, loop: true },
  amb_map:   { prompt: 'quiet study room, soft paper rustle, distant clock ticking, calm, no music', dur: 22, loop: true },
  drums:     { prompt: 'ancient war drums pounding, large army marching, rhythmic and powerful', dur: 6 },
  cannon:    { prompt: 'old bronze cannon firing, deep boom with long echo', dur: 3 },
  elephant:  { prompt: 'war elephant trumpeting loudly in the distance', dur: 3 },
  clash:     { prompt: 'swords and spears clashing in a short skirmish, no voices', dur: 3 },
  march:     { prompt: 'many soldiers marching on a dirt road, footsteps and clinking gear', dur: 5 },
  horn:      { prompt: 'ancient war horn blowing one long low note', dur: 4 },
  gong:      { prompt: 'large bronze gong struck once, long resonant decay', dur: 4 },
  crowd:     { prompt: 'crowd of people murmuring anxiously in a city square', dur: 5 },
  oars:      { prompt: 'many oars rowing wooden war boats through water', dur: 4 },
  collapse:  { prompt: 'large wooden building collapsing in fire far away, crackling, rumble', dur: 4 },
  unroll:    { prompt: 'old paper map unrolled on a wooden table', dur: 2 },
  whoosh:    { prompt: 'fast cinematic whoosh transition', dur: 1.5 },
  page:      { prompt: 'old paper card flipping onto a wooden table, single soft paper sound', dur: 1.5 },
  hit:       { prompt: 'deep cinematic horror impact boom with a short reverb tail', dur: 3 },
  epic_hit:  { prompt: 'epic cinematic title hit, deep taiko boom with brass swell', dur: 4 },
};

// ---- music cues (ElevenLabs Music); length is filled in from the timeline ----
export const MUSIC = {
  m_epic:    'epic cinematic historical war theme, Southeast Asian traditional percussion with gongs and big drums, low strings and brass, tense and heroic, no vocals',
  m_court:   'stately calm music inspired by traditional Thai court ensemble, ranat xylophone and soft gongs with gentle strings, elegant, no vocals',
  m_doc:     'neutral documentary underscore, soft pulse, light hand percussion and warm pads, curious and thoughtful, no vocals',
  m_tension: 'tense cinematic war underscore, low string drones, slow steady war drums, ominous and heavy, no vocals',
  m_sad:     'mournful cinematic underscore, solo bamboo flute over soft strings, grief and loss, slow, no vocals',
  m_hope:    'rising hopeful cinematic theme, steady drums and swelling strings with a Southeast Asian melodic flavour, determined and triumphant ending, no vocals',
};

// ---- helpers ----
const A = (id, x, y, s = 1.5, o = {}) => ({ id, x, y, s, ...o });
const S = (loc, spec, ...lines) => ({ loc, ...spec, lines });
const P = (type, x, y, s = 1, o = {}) => ({ type, x, y, s, ...o });
// a row of soldiers; `walk` gives each a march from x to x+dx
const row = (id, x0, n, step, y, s, o = {}, walk = 0) => Array.from({ length: n }, (_, i) => {
  const x = x0 + i * step, yy = y + (i % 2) * 16;
  return A(id, walk ? [x, x + walk] : x, yy, s, { walk: !!walk, ...o });
});
// map coordinates (match GEO in locations.mjs): x = (lon-91.5)*100, y = (22.6-lat)*100
const G = (lon, lat) => [Math.round((lon - 91.5) * 100), Math.round((22.6 - lat) * 100)];
const C = { ava: G(95.97, 21.85), chiangmai: G(98.98, 18.79), sukhothai: G(99.8, 17.0), phitsanulok: G(100.26, 16.82), ayutthaya: G(100.57, 14.35),
  bangrachan: G(100.3, 14.9), tavoy: G(98.2, 14.08), martaban: G(97.6, 16.5), kanchanaburi: G(99.53, 14.0), rayong: G(101.28, 12.68), chanthaburi: G(102.1, 12.6), thonburi: G(100.49, 13.73) };
const route = (pts, o = {}) => ({ type: 'route', pts, depth: 1, ...o });
const R_SOUTH = [C.ava, G(95.6, 19.6), G(96.6, 17.6), C.martaban, G(97.9, 15.2), C.tavoy, C.kanchanaburi, C.ayutthaya];
const R_NORTH = [C.ava, G(97.6, 21.4), C.chiangmai, C.sukhothai, C.phitsanulok, G(100.15, 15.6), C.ayutthaya];
const R_TAK = [C.ayutthaya, G(101.0, 13.9), G(101.2, 13.2), C.rayong, C.chanthaburi];
const R_SEA = [C.chanthaburi, G(101.6, 12.2), G(100.9, 12.4), G(100.5, 13.2), C.thonburi, C.ayutthaya];
const onMap = (id, [x, y], o = {}) => A(id, x, y + 8, 0.42, o);

export const SHOTS = [
  // ================= HOOK =================
  S('ayutthaya_fire', { cam: { z: [1.0, 1.1] }, music: 'm_epic', amb: 'amb_fire', props: [P('fire', 300, 640, 1.2, { depth: 0.55 }), P('fire', 1200, 600, 1.4, { depth: 0.55 }), P('fire', 1700, 650, 1.0, { depth: 0.55 })] },
    'คืนวันที่ 7 เมษายน ปี 2310', 'กรุงศรีอยุธยา ราชธานีที่ยืนยงมาสี่ร้อยสิบเจ็ดปี', 'ถูกกองทัพพม่าตีแตก และเปลวไฟก็ลุกท่วมทั้งเมือง'),
  S('camp_night', { cam: { z: [1.0, 1.08] }, actors: row('bsol', 200, 6, 300, 1000, 1.1, { op: 0.9 }), props: [P('tent', 1600, 780, 0.8, { depth: 0.85 }), P('fire', 960, 900, 0.9, { depth: 0.85 })] },
    'หลายคนจำได้แค่ว่า กรุงแตกในคืนนั้น', 'แต่ความจริงแล้ว ศึกครั้งนี้ไม่ได้จบในคืนเดียว', 'มันคือการล้อมเมืองที่ยาวนานถึงสิบสี่เดือน'),
  S('map', { cam: { z: [1.0, 1.06] }, amb: 'amb_map', sfx: [{ id: 'unroll', at: 0 }, { id: 'drums', at: 1.5, vol: 0.5 }],
    props: [route(R_SOUTH, { from: 0.05, to: 0.8 }), route(R_NORTH, { from: 0.15, to: 0.9, color: '#d9622a' })] },
    'กองทัพพม่ามาจากสองทิศ หนีบเข้าหากรุงศรีฯ พร้อมกัน', 'ทำไมเมืองที่มีทั้งแม่น้ำล้อมรอบ และกำแพงหนาขนาดนี้ ถึงต้านไว้ไม่ได้', 'คลิปนี้จะเล่าให้จบในคลิปเดียว'),
  S('black', { title: true, hold: 3.5, sfx: [{ id: 'epic_hit', at: 0 }] }),

  // ================= CH1: THE CITY =================
  S('ayutthaya', { cam: { z: [1.0, 1.08] }, music: 'm_court', amb: 'amb_city', props: [P('boat', 500, 820, 0.8, { depth: 0.85 }), P('junk', 1500, 760, 0.6, { depth: 0.85 })] },
    'ย้อนกลับไปก่อนหน้านั้น กรุงศรีอยุธยาเป็นหนึ่งในเมืองที่ใหญ่ที่สุดในภูมิภาค', 'ตัวเมืองตั้งอยู่บนเกาะ ที่มีแม่น้ำสามสายไหลมาล้อมไว้', 'ทั้งแม่น้ำเจ้าพระยา แม่น้ำลพบุรี และแม่น้ำป่าสัก'),
  S('ayutthaya', { cam: { z: [1.08, 1.0], f: [960, 520] }, actors: [A('woman', 520, 1060, 1.2, { eyes: 'happy', mouth: 'smile' }), A('kid', 700, 1080, 0.9, { eyes: 'happy', mouth: 'smile' })], props: [P('junk', 1450, 770, 0.7, { depth: 0.85 })] },
    'เรือสินค้าจากจีน ญี่ปุ่น เปอร์เซีย และยุโรป แล่นเข้ามาค้าขายไม่ขาดสาย', 'ชาวต่างชาติที่มาเห็น ต่างบันทึกว่าเมืองนี้มั่งคั่ง และเต็มไปด้วยวัดวาอาราม'),
  S('map', { cam: { z: [1.0, 1.12], f: [907, 760] }, sfx: [{ id: 'page', at: 0.3 }], actors: [onMap('tsol', C.ayutthaya)] },
    'จุดแข็งที่สุดของกรุงศรีฯ คือน้ำ', 'ทุกปีพอถึงหน้าน้ำ ราวเดือนกันยายนถึงพฤศจิกายน', 'ทุ่งรอบกรุงจะกลายเป็นทะเลน้ำจืด ทัพข้าศึกตั้งค่ายอยู่ไม่ได้ ต้องถอยกลับไปเอง'),
  S('ayutthaya_siege', { cam: { z: [1.0, 1.06] }, props: [P('cannon', 1500, 1020, 1.0)] },
    'ฝ่ายอยุธยาจึงมักใช้ยุทธศาสตร์ตั้งรับในเมือง', 'ปิดประตู ขึ้นปืนใหญ่บนกำแพง แล้วรอให้น้ำมาช่วยไล่ศัตรู', 'วิธีนี้ได้ผลมาหลายร้อยปี แต่ไม่ใช่ครั้งนี้'),

  // ================= CH2: THE FIRST WARNING (1759–1760) =================
  S('card', { rule: ['ปี 2303', 'ศึกพระเจ้าอลองพญา\nสัญญาณเตือนก่อนเสียกรุง'], sfx: [{ id: 'page', at: 0 }], hold: 2.2, music: 'm_doc' }),
  S('battle', { cam: { z: [1.0, 1.08] }, amb: 'amb_war', sfx: [{ id: 'march', at: 0.5, vol: 0.6 }],
    actors: [...row('bsol', -200, 5, 160, 1010, 1.05, {}, 420), A('bflag', [-260, 160], 980, 1.1, { walk: true })] },
    'เจ็ดปีก่อนเสียกรุง พระเจ้าอลองพญา ผู้ตั้งราชวงศ์คองบองของพม่า', 'ยกทัพมาตีถึงชานพระนครศรีอยุธยา', 'แต่ล้อมได้ไม่นาน พระองค์ก็ประชวรหนัก ต้องถอยทัพกลับ และสวรรคตระหว่างทาง'),
  S('throne_siam', { cam: { z: [1.0, 1.06] }, amb: 'amb_hall', music: 'm_court', actors: [A('ekkathat', 760, 1060, 1.35), A('uthumphon', 1180, 1060, 1.3, { flip: true })] },
    'ในเวลานั้น ราชสำนักอยุธยาเองก็ไม่ได้อยู่ในช่วงที่มั่นคงนัก', 'สมเด็จพระเจ้าอุทุมพรเพิ่งสละราชสมบัติ และออกผนวช', 'สมเด็จพระเจ้าเอกทัศ พระเชษฐา จึงขึ้นครองราชย์แทน'),
  S('throne_siam', { cam: { z: [1.06, 1.0] }, actors: [A('ekkathat', 760, 1060, 1.35, { eyes: 'sad' }), A('uthumphon', 1180, 1060, 1.3, { flip: true })] },
    'ตอนศึกอลองพญา พระเจ้าอุทุมพรเคยลาผนวชออกมาช่วยบัญชาการรบชั่วคราว', 'แล้วก็กลับไปผนวชใหม่อีกครั้งหลังศึกจบ', 'พงศาวดารรุ่นหลังมักตำหนิว่าราชสำนักแตกแยก แต่นักประวัติศาสตร์ยุคใหม่หลายคนก็มองว่า เรื่องนี้ซับซ้อนกว่านั้น'),

  // ================= CH3: HSINBYUSHIN =================
  S('throne_ava', { cam: { z: [1.0, 1.08] }, music: 'm_tension', sfx: [{ id: 'gong', at: 0.3, vol: 0.6 }], actors: [A('mangra', 960, 1060, 1.45)] },
    'ทางฝั่งพม่า โอรสของพระเจ้าอลองพญาองค์หนึ่ง ได้ขึ้นครองราชย์ในปี 2306', 'คนไทยรู้จักพระองค์ในพระนามว่า พระเจ้ามังระ', 'เป้าหมายของพระองค์ชัดเจนมาก คือทำสิ่งที่พระราชบิดายังทำไม่สำเร็จ'),
  S('throne_ava', { cam: { z: [1.08, 1.16], f: [960, 700] }, actors: [A('mangra', 960, 1060, 1.45, { vein: true, armR: 'point' }), A('nawrahta', 420, 1110, 1.3), A('thihapate', 1500, 1110, 1.3, { flip: true })] },
    'พระเจ้ามังระไม่ได้ส่งทัพมาก้อนเดียวแบบครั้งก่อน', 'แต่วางแผนใหม่ทั้งหมด ด้วยแม่ทัพฝีมือดีสองคน', 'มังมหานรธา คุมทัพใต้ และเนเมียวสีหบดี คุมทัพเหนือ'),
  S('card', { rule: ['ปี 2307', 'พม่าแบ่งทัพเป็นสองสาย\nเหนือ และ ใต้'], sfx: [{ id: 'page', at: 0 }, { id: 'drums', at: 0.8, vol: 0.4 }], hold: 2.2 }),

  // ================= CH4: THE PINCER =================
  S('map', { cam: { z: [1.0, 1.06] }, music: 'm_epic', amb: 'amb_map', sfx: [{ id: 'drums', at: 0.4, vol: 0.5 }],
    actors: [onMap('thihapate', C.chiangmai, { flip: true })], props: [route(R_NORTH, { from: 0.05, to: 0.95, color: '#d9622a' })] },
    'ทัพเหนือของเนเมียวสีหบดี ยกลงมาทางล้านนาก่อน', 'ใช้เวลาปราบหัวเมืองทางเหนือ และเกณฑ์ไพร่พลกับเสบียงไปตลอดทาง', 'แล้วค่อย ๆ เคลื่อนลงมาตามลำน้ำ ผ่านสุโขทัย และพิษณุโลก'),
  S('map', { cam: { z: [1.0, 1.06] }, sfx: [{ id: 'march', at: 0.4, vol: 0.5 }],
    actors: [onMap('nawrahta', C.tavoy)], props: [route(R_NORTH, { from: 0, to: 0.01, color: '#d9622a' }), route(R_SOUTH, { from: 0.05, to: 0.95 })] },
    'ส่วนทัพใต้ของมังมหานรธา ราวสองหมื่นคน', 'ออกจากกรุงอังวะช่วงปลายปี 2307 ลงมาทางเมาะตะมะ และทวาย', 'แล้วตัดข้ามเทือกเขาตะนาวศรี เข้ามาทางกาญจนบุรี'),
  S('map', { cam: { z: [1.0, 1.15], f: [880, 780] }, sfx: [{ id: 'hit', at: 2.2, vol: 0.4 }],
    actors: [onMap('nawrahta', C.kanchanaburi), onMap('thihapate', C.phitsanulok, { flip: true })], props: [route(R_NORTH, { from: 0, to: 0.01, color: '#d9622a' }), route(R_SOUTH, { from: 0, to: 0.01 })] },
    'ทั้งสองทัพมีจุดหมายเดียวกัน คือมาบรรจบกันที่กรุงศรีอยุธยา', 'นักประวัติศาสตร์บางท่าน เปรียบแผนนี้ว่าเป็นยุทธการคีมหนีบ', 'บีบเข้ามาจากทั้งสองด้าน จนอยุธยาไม่มีทางส่งทัพไปช่วยหัวเมืองไหนได้เลย'),
  S('battle_smoke', { cam: { z: [1.0, 1.08] }, amb: 'amb_war', sfx: [{ id: 'cannon', at: 0.8, vol: 0.5 }, { id: 'clash', at: 2.6, vol: 0.5 }],
    actors: [...row('bsol', 1100, 4, 200, 1010, 1.05, { flip: true }), A('bflag', 1850, 990, 1.1, { flip: true }), ...row('tsol', 120, 3, 220, 1010, 1.05, { eyes: 'worried' })] },
    'หัวเมืองรายทางพยายามต้านไว้', 'บางเมืองสู้ บางเมืองยอมแพ้ เพราะรู้ว่าไม่มีกำลังพอ', 'ทหารที่ส่งออกไปสกัดจากกรุงศรีฯ ก็พ่ายกลับมาหลายครั้ง'),

  // ================= CH5: BANG RACHAN =================
  S('bangrachan', { cam: { z: [1.0, 1.08] }, music: 'm_doc', amb: 'amb_camp', actors: [A('villager', 640, 1060, 1.3), A('villager', 960, 1080, 1.4, { eyes: 'fierce' }), A('villager', 1280, 1060, 1.3, { flip: true })] },
    'ในช่วงนี้เอง มีเรื่องเล่าที่คนไทยรู้จักกันดี คือชาวบ้านบางระจัน', 'ชาวบ้านจากเมืองสิงห์บุรี และหมู่บ้านใกล้เคียง รวมตัวกันตั้งค่าย', 'แล้วต่อสู้กับทัพพม่าที่ผ่านมาทางนั้นหลายครั้ง'),
  S('bangrachan_fire', { cam: { z: [1.06, 1.0] }, amb: 'amb_fire', props: [P('fire', 400, 820, 1.0, { depth: 0.75 }), P('fire', 1500, 800, 1.1, { depth: 0.75 })], actors: [A('villager', 960, 1080, 1.4, { eyes: 'sad', mouth: 'frown' })] },
    'ตามพงศาวดาร ค่ายบางระจันยืนหยัดได้ราวห้าเดือน ก่อนจะถูกตีแตก', 'แต่ต้องบอกไว้ตรงนี้ว่า นักประวัติศาสตร์หลายคนยังถกเถียงกัน', 'ว่ารายละเอียดเรื่องบางระจันจริงแค่ไหน เพราะหลักฐานฝั่งพม่าแทบไม่ได้พูดถึงเลย'),

  // ================= CH6: THE SIEGE =================
  S('card', { rule: ['ต้นปี 2309', 'ทัพพม่าทั้งสองสาย\nมาบรรจบกันที่กรุงศรีอยุธยา'], sfx: [{ id: 'page', at: 0 }, { id: 'horn', at: 0.8, vol: 0.5 }], hold: 2.2, music: 'm_tension' }),
  S('camp', { cam: { z: [1.0, 1.08] }, amb: 'amb_camp', props: [P('tent', 400, 760, 0.7, { depth: 0.85 }), P('tent', 900, 700, 0.55, { depth: 0.85 }), P('banner', 1150, 760, 0.8, { depth: 0.85, color: '#d9a531' })],
    actors: [A('nawrahta', 640, 1060, 1.35, { armR: 'point' }), A('thihapate', 1000, 1060, 1.35, { flip: true })] },
    'พอถึงต้นปี 2309 ทัพเหนือและทัพใต้ก็มาพบกันที่ชานพระนคร', 'แล้วเริ่มตั้งค่ายล้อมกรุงศรีอยุธยาไว้รอบด้าน', 'บันทึกฝั่งไทยระบุว่า ค่ายพม่ารอบกรุงมีมากถึงยี่สิบเจ็ดค่าย'),
  S('card', { rule: ['27 ค่าย', 'ล้อมรอบกรุงศรีอยุธยา\nนานราว 14 เดือน'], sfx: [{ id: 'page', at: 0 }, { id: 'hit', at: 0.4, vol: 0.5 }], hold: 2.4 }),
  S('ayutthaya_siege', { cam: { z: [1.0, 1.1] }, amb: 'amb_war', sfx: [{ id: 'cannon', at: 0.6, vol: 0.5 }, { id: 'cannon', at: 3.2, vol: 0.4 }], props: [P('cannon', 300, 1020, 1.0), P('cannon', 1600, 1040, 1.0, { flip: true })] },
    'ฝ่ายอยุธยาก็ทำแบบที่เคยทำมาตลอด', 'ปิดเมือง ยิงปืนใหญ่จากกำแพง และรอให้หน้าน้ำมาถึง', 'ทุกคนเชื่อว่า พอน้ำหลาก พม่าก็ต้องถอยเหมือนทุกครั้ง'),
  S('camp_flood', { cam: { z: [1.0, 1.08] }, amb: 'amb_rain', sfx: [{ id: 'hit', at: 3.5, vol: 0.5 }], props: [P('tent', 500, 640, 0.6, { depth: 0.85 }), P('boat', 1100, 820, 0.7, { depth: 0.85 })] },
    'แต่ปีนั้น พม่าไม่ถอย', 'พวกเขาย้ายค่ายขึ้นไปบนที่ดอน ทำเรือรบ และเตรียมเสบียงไว้รอข้ามหน้าน้ำ', 'บางค่ายถึงขั้นทำนาปลูกข้าวกินเองระหว่างล้อมเมือง'),
  S('camp_flood', { cam: { z: [1.08, 1.0] }, music: 'm_sad' },
    'เมื่อน้ำลดลง วงล้อมก็ยังอยู่ที่เดิม', 'ในกำแพงเมือง ข้าวปลาอาหารเริ่มขาดแคลน', 'ผู้คนที่หนีภัยสงครามจากหัวเมือง ต่างเข้ามาอัดแน่นอยู่ในกรุง'),
  S('ayutthaya_siege', { cam: { z: [1.0, 1.06] }, amb: 'amb_city', sfx: [{ id: 'crowd', at: 0.5, vol: 0.5 }], actors: [A('woman', 640, 1060, 1.25), A('kid', 820, 1090, 0.95, { eyes: 'worried' }), A('villager', 1240, 1060, 1.25, { eyes: 'worried', mouth: 'flat', flip: true })] },
    'ฝ่ายอยุธยาส่งทัพออกไปตีค่ายพม่าหลายครั้ง แต่ก็ไม่สำเร็จ', 'ทางราชสำนักเคยส่งทูตไปเจรจาขอเลิกรบด้วย ตามบันทึกบางฉบับ', 'แต่ฝั่งพม่าไม่รับ เพราะเป้าหมายของพวกเขาคือตัวกรุงศรีอยุธยาเท่านั้น'),

  // ================= CH7: PHRAYA TAK BREAKS OUT =================
  S('card', { rule: ['ต้นปี 2310', 'พระยาตาก\nตีฝ่าวงล้อมออกไปทางตะวันออก'], sfx: [{ id: 'page', at: 0 }, { id: 'drums', at: 0.6, vol: 0.4 }], hold: 2.2, music: 'm_epic' }),
  S('battle_dusk', { cam: { z: [1.0, 1.1] }, amb: 'amb_war', sfx: [{ id: 'horn', at: 0.4, vol: 0.5 }, { id: 'clash', at: 2.4, vol: 0.5 }],
    actors: [...row('tsol', -160, 4, 150, 980, 0.95, {}, 460), A('tflag', [-300, 160], 960, 1.0, { walk: true }), A('tak', [260, 720], 1090, 1.35, { walk: true })] },
    'ระหว่างการล้อมเมือง มีขุนนางคนหนึ่งชื่อพระยาตาก', 'ท่านเห็นว่าถ้าอยู่ในกรุงต่อไป ก็มีแต่จะรอวันแตก', 'ช่วงต้นปี 2310 พระยาตากจึงพาทหารราวห้าร้อยคน ตีฝ่าวงล้อมพม่าออกไปทางทิศตะวันออก'),
  S('map_east', { cam: { z: [1.05, 1.18], f: [980, 900] }, amb: 'amb_map', sfx: [{ id: 'march', at: 0.4, vol: 0.5 }], actors: [onMap('tak', C.rayong)],
    props: [route(R_TAK, { from: 0.05, to: 0.85, color: '#2a7a4a' })] },
    'ทัพเล็ก ๆ นี้สู้ไปตลอดทาง ผ่านหัวเมืองชายทะเลตะวันออก', 'จนไปตั้งหลักได้ที่ระยอง แล้วก็จันทบุรี', 'ตอนนั้น ยังไม่มีใครรู้ว่าทัพห้าร้อยคนนี้ จะเปลี่ยนประวัติศาสตร์ไทยไปทั้งหมด'),

  // ================= CH8: THE FALL =================
  S('camp_night', { cam: { z: [1.0, 1.08] }, music: 'm_tension', amb: 'amb_camp', props: [P('fire', 700, 900, 0.8, { depth: 0.85 }), P('tent', 1400, 760, 0.7, { depth: 0.85 })], actors: [A('thihapate', 1000, 1070, 1.35, { eyes: 'fierce' })] },
    'เดือนมีนาคม ปี 2310 ในค่ายพม่าเกิดเหตุไม่คาดคิด', 'มังมหานรธา แม่ทัพใหญ่ฝ่ายใต้ ล้มป่วยและเสียชีวิตลง', 'เนเมียวสีหบดี จึงขึ้นมาคุมทัพทั้งหมดแต่เพียงผู้เดียว'),
  S('ayutthaya_siege', { cam: { z: [1.0, 1.12], f: [960, 560] }, sfx: [{ id: 'cannon', at: 0.6, vol: 0.5 }, { id: 'hit', at: 3.6, vol: 0.5 }] },
    'ช่วงสุดท้ายของการล้อม ทหารพม่าก่อป้อมสูงขึ้นประชิดกำแพงเมือง', 'แล้วขุดอุโมงค์เข้าไปใต้ฐานกำแพง ก่อนจะสุมไฟเผาจนกำแพงทรุดลง', 'กำแพงที่เคยปกป้องเมืองมาหลายร้อยปี เริ่มพังลงทีละส่วน'),
  S('card', { rule: ['7 เมษายน 2310', 'กรุงศรีอยุธยาแตก'], sfx: [{ id: 'page', at: 0 }, { id: 'epic_hit', at: 0.4, vol: 0.7 }], hold: 2.6 }),
  S('ayutthaya_fire', { cam: { z: [1.0, 1.1] }, music: 'm_sad', amb: 'amb_fire', sfx: [{ id: 'collapse', at: 2.0, vol: 0.5 }],
    props: [P('fire', 300, 640, 1.2, { depth: 0.55 }), P('fire', 960, 600, 1.5, { depth: 0.55 }), P('fire', 1650, 640, 1.1, { depth: 0.55 })] },
    'ในคืนวันที่ 7 เมษายน 2310 ทัพพม่าบุกเข้าเมืองได้สำเร็จ', 'คำให้การชาวกรุงเก่า บันทึกว่าพม่าเข้าเมืองได้ทางด้านตะวันออก', 'ไฟลุกลามไปทั่วพระนคร ทั้งวัง วัด และบ้านเรือน'),
  S('ayutthaya_fire', { cam: { z: [1.1, 1.18], f: [960, 520] }, dof: true, props: [P('fire', 960, 600, 1.6, { depth: 0.55 })] },
    'ทรัพย์สินมีค่า หนังสือ และเอกสารจำนวนมาก ถูกเผาทำลายไปในคืนนั้น', 'นี่คือเหตุผลหนึ่งที่ทำให้หลักฐานสมัยอยุธยาหลงเหลือมาถึงวันนี้น้อยมาก', 'และทำให้เรื่องราวหลายตอน ยังเป็นปริศนามาจนถึงทุกวันนี้'),

  // ================= CH9: AFTERMATH =================
  S('battle_dusk', { cam: { z: [1.0, 1.06] }, amb: 'amb_war', sfx: [{ id: 'march', at: 0.5, vol: 0.4 }],
    actors: [...row('bsol', 900, 4, 220, 1020, 1.0, { flip: true, eyes: 'flat', mouth: 'flat' }, 500), ...row('villager', 600, 4, 220, 1060, 1.0, { flip: true, eyes: 'sad', mouth: 'frown', weapon: '', armR: 'down' }, 500)] },
    'หลังกรุงแตก ผู้คนจำนวนมากถูกกวาดต้อนไปพม่า', 'บางแหล่งระบุว่ามีราวสามหมื่นคน แต่ตัวเลขนี้ยังไม่แน่นอน', 'ในจำนวนนั้นรวมถึงพระเจ้าอุทุมพร และพระบรมวงศานุวงศ์อีกหลายพระองค์'),
  S('throne_siam', { cam: { z: [1.0, 1.08] }, music: 'm_sad', amb: 'amb_hall', actors: [A('ekkathat', 960, 1060, 1.35, { eyes: 'sad' })] },
    'ส่วนสมเด็จพระเจ้าเอกทัศ เสด็จสวรรคตไม่นานหลังกรุงแตก', 'เรื่องราวช่วงสุดท้ายของพระองค์ แต่ละหลักฐานเล่าไว้ไม่ตรงกัน', 'สิ้นสุดราชธานีที่ยืนยงมาสี่ร้อยสิบเจ็ดปี'),
  S('camp', { cam: { z: [1.0, 1.06] }, music: 'm_doc', amb: 'amb_camp', props: [P('tent', 700, 720, 0.6, { depth: 0.85 })], actors: [A('bsol', 1100, 1060, 1.2), A('bsol', 1350, 1070, 1.2, { flip: true })] },
    'แต่พม่าไม่ได้อยู่ยึดกรุงศรีฯ นานนัก', 'เพราะในเวลาเดียวกัน พม่ากำลังทำสงครามใหญ่อีกด้าน กับจักรวรรดิจีนของราชวงศ์ชิง', 'ทัพหลักจึงต้องรีบถอนกลับ ทิ้งกองกำลังส่วนหนึ่งไว้ที่ค่ายโพธิ์สามต้น'),

  // ================= CH10: THE RECOVERY =================
  S('card', { rule: ['เพียง 7 เดือนต่อมา', 'การกอบกู้เริ่มต้นขึ้น'], sfx: [{ id: 'page', at: 0 }, { id: 'drums', at: 0.6, vol: 0.4 }], hold: 2.2, music: 'm_hope' }),
  S('coast', { cam: { z: [1.0, 1.08] }, amb: 'amb_sea', sfx: [{ id: 'oars', at: 0.6, vol: 0.5 }], props: [P('junk', 500, 760, 0.8, { depth: 0.8 }), P('junk', 1000, 700, 0.6, { depth: 0.8 }), P('junk', 1450, 740, 0.7, { depth: 0.8 })],
    actors: [A('tak', 960, 1110, 1.45, { armR: 'point' }), A('tflag', 1300, 1110, 1.2, { flip: true })] },
    'ที่จันทบุรี พระยาตากรวบรวมผู้คน ต่อเรือ และสะสมกำลังอยู่หลายเดือน', 'จนช่วงเดือนตุลาคม ปี 2310 ก็มีทหารราวห้าพันคน', 'แล้วยกทัพเรือออกจากจันทบุรี มุ่งกลับไปทางกรุงศรีฯ'),
  S('map_east', { cam: { z: [1.05, 1.15], f: [960, 920] }, amb: 'amb_map', sfx: [{ id: 'oars', at: 0.4, vol: 0.5 }], actors: [onMap('tak', C.thonburi)],
    props: [route(R_SEA, { from: 0.05, to: 0.85, color: '#2a7a4a', dash: true })] },
    'ทัพเรือแล่นเลียบอ่าวไทย เข้าปากแม่น้ำเจ้าพระยา', 'ตีเมืองธนบุรีคืนได้ก่อน', 'แล้วรุกต่อขึ้นไปจนถึงค่ายโพธิ์สามต้น ที่ทัพพม่าตั้งอยู่'),
  S('battle_smoke', { cam: { z: [1.0, 1.1] }, music: 'm_epic', amb: 'amb_war', sfx: [{ id: 'drums', at: 0.2, vol: 0.5 }, { id: 'elephant', at: 1.6, vol: 0.5 }, { id: 'clash', at: 3.0, vol: 0.5 }],
    actors: [...row('tsol', -200, 4, 150, 980, 0.95, {}, 480), A('tflag', [-320, 140], 960, 1.0, { walk: true }), ...row('bsol', 1340, 3, 190, 990, 0.95, { flip: true, eyes: 'wide', mouth: 'o', sweat: true }), A('tak', [180, 680], 1090, 1.35, { walk: true })] },
    'เดือนพฤศจิกายน ปี 2310 ทัพของพระยาตาก ตีค่ายโพธิ์สามต้นแตก', 'ใช้เวลาไม่ถึงแปดเดือน นับจากวันที่กรุงศรีฯ แตก', 'ผู้คนที่หลบซ่อนอยู่ตามป่าและหัวเมือง เริ่มกลับมารวมตัวกันอีกครั้ง'),
  S('throne_siam', { cam: { z: [1.0, 1.08] }, music: 'm_court', amb: 'amb_hall', sfx: [{ id: 'gong', at: 0.4, vol: 0.5 }], actors: [A('tak', 960, 1060, 1.45, { eyes: 'determined', mouth: 'flat', weapon: '', armR: 'down' })] },
    'พระยาตากเห็นว่ากรุงศรีอยุธยาเสียหายหนักเกินกว่าจะฟื้นฟู', 'จึงตั้งราชธานีใหม่ที่ธนบุรี ใกล้ทะเล และป้องกันได้ง่ายกว่า', 'วันที่ 28 ธันวาคม 2310 ท่านปราบดาภิเษกขึ้นเป็นพระเจ้าแผ่นดิน ที่คนไทยรู้จักในพระนาม สมเด็จพระเจ้าตากสินมหาราช'),

  // ================= CH11: WHY DID AYUTTHAYA FALL? =================
  S('map', { cam: { z: [1.0, 1.06] }, music: 'm_doc', amb: 'amb_map', props: [route(R_SOUTH, { from: 0, to: 0.3 }), route(R_NORTH, { from: 0, to: 0.3, color: '#d9622a' })] },
    'แล้วทำไมกรุงศรีอยุธยาถึงแพ้ในครั้งนี้', 'นักประวัติศาสตร์ไม่ได้ชี้ไปที่สาเหตุเดียว แต่มักสรุปไว้คล้าย ๆ กันสามข้อ'),
  S('card', { rule: ['ข้อที่ 1', 'พม่าเปลี่ยนวิธีรบ\nล้อมยาวข้ามหน้าน้ำ ไม่ถอยกลับ'], sfx: [{ id: 'page', at: 0 }], hold: 2.0 }),
  S('camp_flood', { cam: { z: [1.0, 1.06] }, amb: 'amb_rain' },
    'ข้อแรก พม่าเรียนรู้จากความล้มเหลวครั้งก่อน', 'พวกเขามาพร้อมแผนที่จะอยู่ยาว ทำให้ยุทธศาสตร์รอน้ำของอยุธยาใช้ไม่ได้อีกต่อไป'),
  S('card', { rule: ['ข้อที่ 2', 'ทัพคีมหนีบสองทาง\nตัดกำลังหัวเมืองก่อนถึงกรุง'], sfx: [{ id: 'page', at: 0 }], hold: 2.0 }),
  S('map', { cam: { z: [1.0, 1.1], f: [880, 700] }, amb: 'amb_map', props: [route(R_SOUTH, { from: 0, to: 0.6 }), route(R_NORTH, { from: 0, to: 0.6, color: '#d9622a' })] },
    'ข้อสอง การยกมาสองทาง ทำให้พม่ายึดหัวเมืองและเกณฑ์คนได้ระหว่างทาง', 'ขณะที่อยุธยาไม่สามารถรวมกำลังจากหัวเมืองมาช่วยได้เลย'),
  S('card', { rule: ['ข้อที่ 3', 'ปัญหาภายในของอยุธยาเอง'], sfx: [{ id: 'page', at: 0 }], hold: 2.0 }),
  S('throne_siam', { cam: { z: [1.0, 1.06] }, amb: 'amb_hall', actors: [A('ekkathat', 960, 1060, 1.35)] },
    'ข้อสาม หลายงานวิจัยชี้ว่า ระบบควบคุมกำลังคนของอยุธยาอ่อนแอลงมาก่อนสงครามแล้ว', 'ขุนนางแย่งชิงอำนาจกันมาหลายรัชกาล และผู้คนจำนวนมากหลบหนีการเกณฑ์', 'ไม่ใช่ความผิดของคนใดคนหนึ่ง แต่เป็นปัญหาที่สะสมมานาน'),

  // ================= OUTRO =================
  S('ruins', { cam: { z: [1.0, 1.1] }, music: 'm_sad', amb: 'amb_city' },
    'ทุกวันนี้ ซากวัดและเจดีย์อิฐสีแดงในอยุธยา ยังตั้งอยู่ให้เราได้เห็น', 'ในปี 2534 นครประวัติศาสตร์พระนครศรีอยุธยา ได้รับการขึ้นทะเบียนเป็นมรดกโลก'),
  S('ruins', { cam: { z: [1.1, 1.2], f: [960, 560] }, dof: true },
    'การเสียกรุงครั้งที่สอง ไม่ใช่แค่เรื่องของการแพ้สงคราม', 'แต่คือจุดเปลี่ยนที่ทำให้เกิดกรุงธนบุรี และกรุงรัตนโกสินทร์ในเวลาต่อมา', 'และเป็นบทเรียนว่า ต่อให้มีกำแพงแข็งแกร่งแค่ไหน ถ้าข้างในอ่อนแอ ก็ต้านไว้ไม่ได้'),
  S('card', { endcard: true, hold: 1.0, music: 'm_hope' },
    'ถ้าคุณเป็นคนในกรุงศรีอยุธยา ในวันที่ถูกล้อม', 'คุณจะอยู่สู้ในเมือง หรือจะตีฝ่าออกไปเหมือนพระยาตาก', 'คอมเมนต์บอกกันหน่อยนะ แล้วอยากให้เล่าศึกไหนต่อ ก็บอกได้เลย'),
  S('black', { hold: 3, sfx: [{ id: 'gong', at: 0.4, vol: 0.6 }] }),
];
