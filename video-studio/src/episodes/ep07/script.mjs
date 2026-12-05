// Episode 7: "ศึกยุทธหัตถี" — history explainer (non-graphic). Same shot format as ep06.
// The chronicle story is told first, then where Burmese and European sources disagree. Sources: publish/ep07/youtube.md.

export const META = {
  title: 'ศึกยุทธหัตถี',
  disclaimer: 'เรียบเรียงจากพงศาวดารและงานศึกษาทางประวัติศาสตร์ หลักฐานบางส่วนยังเล่าไว้ไม่ตรงกัน',
  endcard: ['ถ้าคุณอยู่ในทัพวันนั้น', 'จะไล่ตามช้างทรงทันไหม?'],
  fps: 30,
};

// ---- sound design library (shared prompts reuse ep06 cached files) ----
export const SFX = {
  amb_city:  { prompt: 'busy ancient Asian river city by day, distant market crowd, wooden boats and oars on water, far temple bells, birds, no music', dur: 22, loop: true },
  amb_hall:  { prompt: 'quiet grand palace hall, soft echo, distant gong, birds outside, calm, no music', dur: 22, loop: true },
  amb_camp:  { prompt: 'large military camp outdoors, distant war drums, men talking far away, horses, wind, crackling campfires, no music', dur: 22, loop: true },
  amb_war:   { prompt: 'distant battle ambience, far cannon booms, war drums, distant shouting armies, wind, no music', dur: 22, loop: true },
  amb_map:   { prompt: 'quiet study room, soft paper rustle, distant clock ticking, calm, no music', dur: 22, loop: true },
  amb_river: { prompt: 'wide river flowing, water lapping on a muddy bank, wind, distant birds, no music', dur: 22, loop: true },
  amb_field: { prompt: 'open dry field at midday, warm wind through grass, cicadas, distant birds, no music', dur: 22, loop: true },
  drums:     { prompt: 'ancient war drums pounding, large army marching, rhythmic and powerful', dur: 6 },
  elephant:  { prompt: 'war elephant trumpeting loudly in the distance', dur: 3 },
  ele_charge:{ prompt: 'two huge war elephants charging, heavy thundering footsteps shaking the ground, loud trumpeting', dur: 5 },
  ele_clash: { prompt: 'two giant elephants colliding head to head, deep heavy thud, tusks clacking, angry trumpet', dur: 3 },
  clang:     { prompt: 'single heavy metal blade striking a metal helmet, sharp clang with ring', dur: 2 },
  swing:     { prompt: 'heavy polearm blade swinging through the air, fast whoosh', dur: 1.5 },
  gunshot:   { prompt: 'single old matchlock musket gunshot across a river, echo', dur: 3 },
  clash:     { prompt: 'swords and spears clashing in a short skirmish, no voices', dur: 3 },
  march:     { prompt: 'many soldiers marching on a dirt road, footsteps and clinking gear', dur: 5 },
  horn:      { prompt: 'ancient war horn blowing one long low note', dur: 4 },
  gong:      { prompt: 'large bronze gong struck once, long resonant decay', dur: 4 },
  water:     { prompt: 'water poured slowly from a metal ewer onto the ground, quiet', dur: 3 },
  unroll:    { prompt: 'old paper map unrolled on a wooden table', dur: 2 },
  page:      { prompt: 'old paper card flipping onto a wooden table, single soft paper sound', dur: 1.5 },
  hit:       { prompt: 'deep cinematic horror impact boom with a short reverb tail', dur: 3 },
  epic_hit:  { prompt: 'epic cinematic title hit, deep taiko boom with brass swell', dur: 4 },
};

export const MUSIC = {
  m_epic:    'epic cinematic historical war theme, Southeast Asian traditional percussion with gongs and big drums, low strings and brass, tense and heroic, no vocals',
  m_court:   'stately calm music inspired by traditional Thai court ensemble, ranat xylophone and soft gongs with gentle strings, elegant, no vocals',
  m_doc:     'neutral documentary underscore, soft pulse, light hand percussion and warm pads, curious and thoughtful, no vocals',
  m_tension: 'tense cinematic war underscore, low string drones, slow steady war drums, ominous and heavy, no vocals',
  m_sad:     'mournful cinematic underscore, solo bamboo flute over soft strings, grief and loss, slow, no vocals',
  m_hope:    'rising hopeful cinematic theme, steady drums and swelling strings with a Southeast Asian melodic flavour, determined and triumphant ending, no vocals',
  m_duel:    'intense cinematic duel music, pounding taiko and Southeast Asian gongs, fast rhythmic strings, rising to a huge climax, no vocals',
};

// ---- helpers ----
const A = (id, x, y, s = 1.5, o = {}) => ({ id, x, y, s, ...o });
const S = (loc, spec, ...lines) => ({ loc, ...spec, lines });
const P = (type, x, y, s = 1, o = {}) => ({ type, x, y, s, ...o });
const row = (id, x0, n, step, y, s, o = {}, walk = 0) => Array.from({ length: n }, (_, i) => {
  const x = x0 + i * step, yy = y + (i % 2) * 16;
  return A(id, walk ? [x, x + walk] : x, yy, s, { walk: !!walk, ...o });
});
const G = (lon, lat) => [Math.round((lon - 91.5) * 100), Math.round((22.6 - lat) * 100)];
const C = { ayutthaya: G(100.57, 14.35), pegu: G(96.48, 17.33), threepagodas: G(98.4, 15.3), kanchanaburi: G(99.53, 14.0), nongsarai: G(99.9, 14.75), kraeng: G(97.2, 16.1) };
const route = (pts, o = {}) => ({ type: 'route', pts, depth: 1, ...o });
const R_INVADE = [C.pegu, G(97.3, 16.6), G(97.9, 15.9), C.threepagodas, G(99.0, 14.6), C.kanchanaburi, G(99.7, 14.5), C.nongsarai];
const R_THAI = [C.ayutthaya, G(100.3, 14.5), C.nongsarai];
const R_KRAENG = [C.ayutthaya, G(99.8, 14.8), C.threepagodas, G(97.9, 15.9), C.kraeng];
const onMap = (id, [x, y], o = {}) => A(id, x, y + 8, 0.42, o);
// war elephant + rider (rider is drawn on the neck, the elephant body covers the legs)
const RED = '#b8282a', GREEN = '#2e6a4a';
const ELE = (x, y, s, o = {}) => P('elephant', x, y, s, { depth: 1, ...o });
const RIDE = (id, x, y, s, flip = false, o = {}) => {
  const k = flip ? -1 : 1, off = (v) => v + 75 * s * k;
  return A(id, Array.isArray(x) ? x.map(off) : off(x), y - 215 * s, 0.82 * s, { ride: true, walk: Array.isArray(x), flip, ...o });
};
// Naresuan on Chaiyanuphap (left, facing right) and Mingyi Swa on his elephant (right, facing left)
const duel = (xl, xr, y = 1010, s = 1.0, ol = {}, or = {}) => ({
  props: [ELE(xl, y, s, { color: RED }), ELE(xr, y, s, { color: GREEN, flip: true })],
  actors: [RIDE('naresuan', xl, y, s, false, ol), RIDE('swa', xr, y, s, true, or)],
});

export const SHOTS = [
  // ================= HOOK =================
  S('battle_tree', { cam: { z: [1.0, 1.1] }, music: 'm_epic', amb: 'amb_war', sfx: [{ id: 'ele_charge', at: 0.5, vol: 0.6 }], ...duel([200, 640], [1750, 1300]) },
    'ปี 2135 ที่ทุ่งหนองสาหร่าย แขวงเมืองสุพรรณบุรี', 'ช้างศึกสองเชือกพุ่งเข้าหากันกลางสนามรบ', 'บนคอช้างฝั่งหนึ่ง คือสมเด็จพระนเรศวร อีกฝั่งหนึ่ง คือพระมหาอุปราชาแห่งหงสาวดี'),
  S('battle_tree', { cam: { z: [1.12, 1.2], f: [960, 640] }, sfx: [{ id: 'ele_clash', at: 0.6 }], ...duel(640, 1300, 1010, 1.0, { armR: 'wave' }, { armR: 'wave' }) },
    'การชนช้างตัวต่อตัวของผู้นำสองฝ่าย คือสิ่งที่เรียกว่า ยุทธหัตถี', 'ศึกครั้งนี้ ทำให้กรุงศรีอยุธยาว่างเว้นจากทัพใหญ่ของพม่า ไปนานกว่าร้อยห้าสิบปี', 'แต่รู้ไหมว่า หลักฐานฝั่งพม่า เล่าเรื่องนี้ไว้ไม่เหมือนกันเลย'),
  S('black', { title: true, hold: 3.5, sfx: [{ id: 'epic_hit', at: 0 }] }),

  // ================= CH1: THE HOSTAGE PRINCE =================
  S('card', { rule: ['ปี 2112', 'เสียกรุงศรีอยุธยาครั้งที่ 1'], sfx: [{ id: 'page', at: 0 }], hold: 2.0, music: 'm_doc' }),
  S('ayutthaya_siege', { cam: { z: [1.0, 1.08] }, amb: 'amb_city', actors: [A('woman', 700, 1060, 1.2), A('bsol', 1200, 1060, 1.2, { flip: true })] },
    'เรื่องนี้ต้องย้อนกลับไปก่อนหน้านั้นราวยี่สิบปี', 'ปี 2112 กรุงศรีอยุธยาเสียให้แก่พระเจ้าบุเรงนอง กษัตริย์ผู้ยิ่งใหญ่ของหงสาวดี', 'อยุธยาต้องตกเป็นเมืองประเทศราชของพม่าอยู่สิบห้าปี'),
  S('throne_ava', { cam: { z: [1.0, 1.08] }, music: 'm_court', amb: 'amb_hall', actors: [A('bayin', 960, 1060, 1.4), A('kid', 560, 1100, 1.0)] },
    'ก่อนหน้านั้น สมเด็จพระนเรศวร ซึ่งยังเป็นเด็ก', 'ต้องเสด็จไปประทับอยู่ที่หงสาวดีหลายปี ในฐานะองค์ประกัน', 'ที่นั่น พระองค์ได้เห็นทั้งความยิ่งใหญ่ และวิธีการรบของทัพพม่าอย่างใกล้ชิด'),
  S('ayutthaya', { cam: { z: [1.06, 1.0] }, actors: [A('naresuan', 960, 1080, 1.35, { weapon: '', armR: 'down' })] },
    'เมื่อเติบโตขึ้น พระองค์ได้เสด็จกลับมา', 'และได้รับมอบหมายให้ดูแลเมืองพิษณุโลก ทางเหนือของอาณาจักร', 'ช่วงนั้นเอง พระองค์เริ่มฝึกทหาร และสะสมกำลังอย่างเงียบ ๆ'),

  // ================= CH2: INDEPENDENCE =================
  S('card', { rule: ['ปี 2127', 'ประกาศอิสรภาพ ที่เมืองแครง'], sfx: [{ id: 'page', at: 0 }, { id: 'gong', at: 0.6, vol: 0.5 }], hold: 2.2, music: 'm_tension' }),
  S('map_west', { cam: { z: [1.0, 1.08] }, amb: 'amb_map', sfx: [{ id: 'unroll', at: 0 }], actors: [onMap('naresuan', C.kraeng, { weapon: '' })], props: [route(R_KRAENG, { from: 0.05, to: 0.85, color: '#2a7a4a' })] },
    'หลังพระเจ้าบุเรงนองสวรรคต พระเจ้านันทบุเรงขึ้นครองหงสาวดีแทน', 'ปี 2127 ทางหงสาวดีให้อยุธยายกทัพไปช่วยรบ พระนเรศวรนำทัพไปถึงเมืองแครง', 'ตามพงศาวดาร พระองค์ทรงหลั่งน้ำลงบนแผ่นดิน ประกาศว่าอยุธยาจะไม่ขึ้นกับหงสาวดีอีกต่อไป'),
  S('river', { cam: { z: [1.0, 1.1] }, amb: 'amb_river', sfx: [{ id: 'gunshot', at: 3.0, vol: 0.6 }],
    actors: [A('naresuan', 520, 1060, 1.3, { weapon: 'musket', eyes: 'fierce' }), ...row('tsol', 120, 2, 160, 1040, 1.0), A('surakamma', 1640, 505, 0.45, { flip: true }), ...row('bsol', 1440, 2, 80, 500, 0.4, { flip: true })] },
    'ระหว่างถอยทัพกลับ ทัพหงสาวดีไล่ตามมาถึงแม่น้ำสะโตง', 'พงศาวดารเล่าว่า พระนเรศวรทรงใช้ปืนยาว ยิงข้ามแม่น้ำ ถูกสุรกำมา แม่ทัพหน้าของพม่าเสียชีวิตบนคอช้าง', 'ทัพพม่าเสียขวัญ จนต้องหยุดไล่ตาม'),

  // ================= CH3: THE WARS =================
  S('battle_smoke', { cam: { z: [1.0, 1.08] }, music: 'm_epic', amb: 'amb_war', sfx: [{ id: 'drums', at: 0.4, vol: 0.5 }, { id: 'clash', at: 2.4, vol: 0.5 }],
    actors: [...row('tsol', -160, 4, 160, 1000, 0.95, {}, 420), A('tflag', [-300, 140], 980, 1.0, { walk: true }), ...row('bsol', 1300, 4, 170, 1000, 0.95, { flip: true })] },
    'หลังจากนั้น หงสาวดีส่งทัพมาตีอยุธยาอีกหลายครั้ง', 'ทั้งจากทางเหนือ และทางตะวันตก', 'แต่ทุกครั้ง ทัพอยุธยาก็ต้านไว้ได้'),
  S('throne_ava', { cam: { z: [1.0, 1.1] }, music: 'm_tension', sfx: [{ id: 'gong', at: 0.4, vol: 0.5 }], amb: 'amb_hall', actors: [A('nanda', 960, 1060, 1.4, { vein: true, armR: 'point' }), A('swa', 480, 1100, 1.3, { weapon: '', armR: 'down' })] },
    'ปลายปี 2135 พระเจ้านันทบุเรง ส่งพระราชโอรส คือพระมหาอุปราชา', 'ให้เป็นแม่ทัพใหญ่ ยกมาตีอยุธยาอีกครั้ง', 'ครั้งนี้ ทัพหงสาวดีตั้งใจจะเอาชนะให้ได้'),
  S('map_west', { cam: { z: [1.0, 1.12], f: [820, 700] }, amb: 'amb_map', sfx: [{ id: 'march', at: 0.4, vol: 0.5 }],
    actors: [onMap('swa', C.kanchanaburi, { flip: true }), onMap('naresuan', C.nongsarai)], props: [route(R_INVADE, { from: 0.05, to: 0.8 }), route(R_THAI, { from: 0.4, to: 0.9, color: '#2a7a4a' })] },
    'ทัพพม่าเข้ามาทางด่านเจดีย์สามองค์ ผ่านเมืองกาญจนบุรี', 'ฝั่งอยุธยา พระนเรศวรและพระเอกาทศรถ พระอนุชา ยกทัพออกไปรับ', 'ทั้งสองทัพมาเจอกันที่ทุ่งหนองสาหร่าย ใกล้เมืองสุพรรณบุรี'),

  S('card', { rule: ['ยุทธหัตถี', 'การชนช้างตัวต่อตัว\nระหว่างผู้นำของสองฝ่าย'], sfx: [{ id: 'page', at: 0 }, { id: 'elephant', at: 0.8, vol: 0.5 }], hold: 2.2 }),
  S('battle', { cam: { z: [1.0, 1.08] }, amb: 'amb_field', props: [ELE(700, 1010, 1.0, { color: RED })], actors: [RIDE('tsol', 700, 1010, 1.0), A('tsol', 1200, 1040, 1.0, { flip: true }), A('tsol', 1400, 1050, 1.0, { flip: true })] },
    'ในสมัยนั้น ช้างศึกเปรียบเหมือนรถถังของกองทัพ', 'ผู้นำทัพจะนั่งบนคอช้าง ถืออาวุธยาวที่เรียกว่าของ้าว', 'การชนะกันในยุทธหัตถี ต้องอาศัยทั้งฝีมือของคนบนคอช้าง และกำลังของช้างที่ต้องงัดอีกฝ่ายให้เสียหลัก', 'ยุทธหัตถีจึงถือเป็นเกียรติสูงสุดของนักรบ เพราะต้องเอาชีวิตเข้าแลกต่อหน้าทหารทั้งสองฝ่าย'),
  // ================= CH4: NONG SARAI =================
  S('card', { rule: ['ปี 2135', 'ทุ่งหนองสาหร่าย'], sfx: [{ id: 'page', at: 0 }, { id: 'horn', at: 0.6, vol: 0.5 }], hold: 2.2, music: 'm_duel' }),
  S('battle_smoke', { cam: { z: [1.0, 1.08] }, amb: 'amb_war', sfx: [{ id: 'elephant', at: 0.3, vol: 0.6 }, { id: 'ele_charge', at: 1.6, vol: 0.6 }],
    actors: [...row('bsol', 1100, 5, 170, 960, 0.85, { flip: true, eyes: 'wide', mouth: 'o' }), RIDE('naresuan', [-200, 700], 1040, 1.0), RIDE('ekathot', [-560, 340], 1060, 0.95)],
    props: [ELE([-200, 700], 1040, 1.0, { color: RED }), ELE([-560, 340], 1060, 0.95, { color: '#2a4a7a' })] },
    'ตามพงศาวดาร ช้างทรงของทั้งสองพระองค์กำลังตกมัน', 'คือช่วงที่ช้างเพศผู้ดุร้าย และพุ่งไปข้างหน้าไม่ยอมหยุด', 'ช้างทั้งสองพาพระองค์บุกฝ่าเข้าไปกลางทัพพม่า'),
  S('battle_smoke', { cam: { z: [1.06, 1.0] }, sfx: [{ id: 'hit', at: 2.6, vol: 0.4 }],
    actors: [...row('bsol', 200, 7, 260, 980, 0.85, { flip: true }), RIDE('naresuan', 800, 1050, 1.0, false, { eyes: 'worried' }), RIDE('ekathot', 1150, 1070, 0.95, false, { eyes: 'worried' })],
    props: [ELE(800, 1050, 1.0, { color: RED }), ELE(1150, 1070, 0.95, { color: '#2a4a7a' })] },
    'ทหารฝ่ายไทยตามไปไม่ทัน', 'มีเพียงไม่กี่คนที่ไล่ตามช้างทรงเข้าไปได้', 'พระนเรศวรและพระเอกาทศรถ จึงตกอยู่ท่ามกลางข้าศึกนับหมื่น'),

  // ================= CH5: THE DUEL =================
  S('battle_tree', { cam: { z: [1.0, 1.08], f: [1400, 700] }, music: 'm_tension', amb: 'amb_field',
    props: [ELE(1450, 1000, 0.95, { color: GREEN, flip: true })], actors: [RIDE('swa', 1450, 1000, 0.95, true, { weapon: '', armR: 'down' }), ...row('bsol', 1100, 2, 140, 1000, 0.85, { flip: true })] },
    'ท่ามกลางฝุ่นควัน พระนเรศวรทอดพระเนตรเห็นช้างศึกเชือกหนึ่ง', 'ยืนอยู่ใต้ร่มไม้ มีฉัตรกั้น', 'บนคอช้างเชือกนั้น คือพระมหาอุปราชา แม่ทัพใหญ่ของหงสาวดี'),
  S('battle_tree', { cam: { z: [1.0, 1.06] }, ...duel(560, 1450, 1010, 1.0, { armR: 'point', weapon: '' }) },
    'พงศาวดารบันทึกว่า พระนเรศวรตรัสเชิญพระมหาอุปราชา', 'ให้ออกมากระทำยุทธหัตถีด้วยกัน เพื่อเป็นเกียรติยศไว้ในแผ่นดิน', 'เพราะต่อไปภายหน้า จะไม่มีกษัตริย์องค์ใด ได้ชนช้างกันแบบนี้อีกแล้ว'),
  S('battle_tree', { cam: { z: [1.0, 1.12] }, sfx: [{ id: 'ele_charge', at: 0.3, vol: 0.7 }, { id: 'ele_clash', at: 3.0 }], ...duel([300, 680], [1650, 1260]) },
    'พระมหาอุปราชาทรงไสช้างออกมารับคำท้า', 'ช้างทั้งสองเชือกพุ่งเข้าชนกันอย่างแรง', 'ช้างของพระมหาอุปราชาได้เปรียบ ดันช้างทรงของพระนเรศวรจนเบนไป'),
  S('battle_tree', { cam: { z: [1.14, 1.22], f: [900, 600] }, sfx: [{ id: 'swing', at: 0.4 }, { id: 'clang', at: 0.9 }], ...duel(660, 1260, 1010, 1.0, { eyes: 'wide' }, { armR: 'wave' }) },
    'พระมหาอุปราชาฟันของ้าวลงมา', 'ถูกพระมาลาของพระนเรศวร จนขาดไปเป็นแนว', 'ต่อมาพระมาลาองค์นี้ จึงได้ชื่อว่า พระมาลาเบี่ยง'),
  S('card', { rule: ['พระมาลาเบี่ยง', 'พระมาลาที่ถูกฟัน\nแต่พระนเรศวรปลอดภัย'], sfx: [{ id: 'page', at: 0 }], hold: 2.0 }),
  S('battle_tree', { cam: { z: [1.06, 1.16], f: [960, 620] }, music: 'm_duel', sfx: [{ id: 'ele_clash', at: 0.4 }, { id: 'swing', at: 2.4 }, { id: 'hit', at: 2.8, vol: 0.6 }],
    ...duel(700, 1220, 1010, 1.0, { eyes: 'fierce', mouth: 'grit', armR: 'wave' }, { eyes: 'wide' }) },
    'จังหวะนั้น ช้างทรงของพระนเรศวรได้ล่าง', 'คือได้มุมต่ำกว่า แล้วงัดช้างของฝ่ายตรงข้ามจนหัวเชิดขึ้น', 'พระนเรศวรทรงฟันพระแสงของ้าว ถูกพระอังสะของพระมหาอุปราชา'),
  S('battle_tree', { cam: { z: [1.1, 1.0] }, music: 'm_sad', sfx: [{ id: 'gong', at: 1.0, vol: 0.5 }], ...duel(680, 1260, 1010, 1.0, { weapon: '', armR: 'down' }, { eyes: 'closed', mouth: 'flat', weapon: '', armR: 'down' }) },
    'พระมหาอุปราชาสิ้นพระชนม์อยู่บนคอช้าง', 'ช้างทรงของพระนเรศวร ได้รับชื่อในเวลาต่อมาว่า เจ้าพระยาไชยานุภาพ', 'และพระแสงของ้าวเล่มนั้น ได้ชื่อว่า เจ้าพระยาแสนพลพ่าย'),
  S('battle_smoke', { cam: { z: [1.0, 1.08] }, sfx: [{ id: 'ele_clash', at: 0.6 }],
    props: [ELE(620, 1010, 0.95, { color: '#2a4a7a' }), ELE(1300, 1010, 0.95, { color: '#5a3a6a', flip: true })], actors: [RIDE('ekathot', 620, 1010, 0.95, false, { armR: 'wave' }), RIDE('chaparo', 1300, 1010, 0.95, true)] },
    'ในเวลาเดียวกัน พระเอกาทศรถก็ทรงชนช้างกับเจ้าเมืองจาปะโร', 'และได้รับชัยชนะเช่นกัน', 'เมื่อแม่ทัพใหญ่สิ้นพระชนม์ ทัพหงสาวดีก็แตกพ่าย ถอยกลับไป'),

  // ================= CH6: WHAT OTHER SOURCES SAY =================
  S('card', { rule: ['อีกมุมหนึ่งของหลักฐาน', 'พงศาวดารไทย พม่า และบันทึกชาวต่างชาติ\nเล่าไว้ไม่ตรงกัน'], sfx: [{ id: 'page', at: 0 }], hold: 2.4, music: 'm_doc' }),
  S('throne_ava', { cam: { z: [1.0, 1.06] }, amb: 'amb_hall', actors: [A('bgun', 760, 1080, 1.2), A('bgun', 1160, 1080, 1.2, { flip: true })] },
    'เรื่องที่เล่ามาทั้งหมด มาจากพงศาวดารฝั่งไทย', 'แต่พงศาวดารฝั่งพม่า เล่าว่าทั้งสองฝ่ายชนช้างกันจริง', 'แต่พระมหาอุปราชาสิ้นพระชนม์ เพราะถูกยิงด้วยปืน ไม่ใช่ถูกฟัน'),
  S('map_west', { cam: { z: [1.0, 1.06] }, amb: 'amb_map', props: [route(R_INVADE, { from: 0, to: 0.01 }), route(R_THAI, { from: 0, to: 0.01, color: '#2a7a4a' })] },
    'บันทึกของชาวยุโรปบางฉบับ ก็ไม่ได้เล่าถึงการท้ารบตัวต่อตัวแบบในพงศาวดารไทย', 'แม้แต่วันที่ของศึกครั้งนี้ หลักฐานไทยกับพม่าก็ยังห่างกันราวสิบวัน', 'นักประวัติศาสตร์จึงยังถกเถียงกันว่า รายละเอียดจริงเป็นแบบไหน'),
  S('ruins', { cam: { z: [1.0, 1.08] } },
    'แต่สิ่งที่ทุกหลักฐานตรงกัน คือพระมหาอุปราชาสิ้นพระชนม์ในศึกครั้งนี้', 'และทัพหงสาวดีต้องถอยกลับไป', 'ชัยชนะที่หนองสาหร่าย จึงเป็นจุดเปลี่ยนสำคัญของอยุธยาอย่างแท้จริง'),

  // ================= CH7: AFTERMATH =================
  S('throne_siam', { cam: { z: [1.0, 1.08] }, music: 'm_court', amb: 'amb_hall', actors: [A('naresuan', 960, 1060, 1.4, { weapon: '', armR: 'down', eyes: 'angry', mouth: 'frown' }), ...row('tsol', 200, 2, 220, 1100, 1.0, { eyes: 'sad', mouth: 'frown', weapon: '', armR: 'down' })] },
    'หลังศึก พระนเรศวรกริ้วเหล่าแม่ทัพนายกอง ที่ตามช้างทรงไม่ทัน', 'ตามพงศาวดาร โทษของพวกเขาคือประหารชีวิต', 'แต่สมเด็จพระพนรัตน์ วัดป่าแก้ว ได้ทูลขอพระราชทานอภัยโทษไว้'),
  S('map_west', { cam: { z: [1.0, 1.08] }, amb: 'amb_map', sfx: [{ id: 'march', at: 0.4, vol: 0.5 }] },
    'แม่ทัพเหล่านั้นจึงได้รับโอกาสแก้ตัว', 'ด้วยการยกทัพไปตีเมืองทวาย และเมืองตะนาวศรี', 'และหลังจากนั้นไม่นาน อยุธยาก็กลายเป็นฝ่ายรุกบ้าง'),
  S('ayutthaya', { cam: { z: [1.0, 1.08] }, music: 'm_hope', amb: 'amb_city', actors: [A('woman', 700, 1060, 1.2, { eyes: 'happy', mouth: 'smile' })] },
    'นับจากศึกยุทธหัตถี ทัพใหญ่ของพม่าไม่ได้ยกมาถึงกรุงศรีอยุธยาอีกเลย นานกว่าร้อยห้าสิบปี', 'จนถึงศึกอลองพญาในปี 2303', 'ซึ่งเป็นจุดเริ่มต้นของเรื่องเสียกรุงครั้งที่สอง ที่เราเล่าไปในคลิปก่อน'),

  // ================= OUTRO =================
  S('donchedi', { cam: { z: [1.0, 1.1] }, amb: 'amb_field' },
    'ปัจจุบัน ที่อำเภอดอนเจดีย์ จังหวัดสุพรรณบุรี มีพระเจดีย์ยุทธหัตถีตั้งอยู่', 'สมเด็จฯ กรมพระยาดำรงราชานุภาพ ทรงสันนิษฐานว่าตรงนี้คือสนามรบในวันนั้น', 'แม้บางท่านจะเสนอว่าสนามรบจริง อาจอยู่ที่อื่นก็ตาม'),
  S('donchedi', { cam: { z: [1.1, 1.2], f: [960, 520] }, dof: true },
    'และทุกวันที่ 18 มกราคม ซึ่งคำนวณมาจากวันที่ในพงศาวดาร', 'ก็ถูกกำหนดให้เป็นวันกองทัพไทย', 'เพื่อระลึกถึงชัยชนะที่ทุ่งหนองสาหร่าย เมื่อกว่าสี่ร้อยปีก่อน'),
  S('card', { endcard: true, hold: 1.0, music: 'm_hope' },
    'ถ้าคุณเป็นทหารในทัพวันนั้น คิดว่าจะไล่ตามช้างทรงทันไหม', 'แล้วอยากให้เล่าศึกไหนต่อ คอมเมนต์บอกกันได้เลย'),
  S('black', { hold: 3, sfx: [{ id: 'gong', at: 0.4, vol: 0.6 }] }),
];
