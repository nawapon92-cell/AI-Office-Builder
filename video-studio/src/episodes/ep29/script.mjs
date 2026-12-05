// Episode 29: "300 สปาร์ตัน ศึกช่องเขาเทอร์มอพิลี" — war/world history explainer (non-graphic).
// Main account follows Herodotus (Book 7); disputed points (army size, "molon labe", why only 300, who stayed) are told from both sides. Sources: publish/ep29/youtube.md.

export const META = {
  title: '300 สปาร์ตัน ศึกช่องเขาเทอร์มอพิลี',
  disclaimer: 'เรียบเรียงจากบันทึกของเฮโรโดตัสและงานศึกษาสมัยใหม่ ตัวเลขกองทัพและบางเหตุการณ์ยังถกเถียงกันอยู่',
  endcard: ['ถ้าคุณอยู่ที่ช่องเขาวันนั้น', 'จะอยู่หรือจะถอย?'],
  fps: 30,
};

export const SFX = {
  amb_pass:  { prompt: 'narrow coastal mountain pass, sea waves below cliffs, wind, distant gulls, no music', dur: 22, loop: true },
  amb_camp:  { prompt: 'huge ancient army camp, thousands of voices murmuring, horses, clanking metal, no music', dur: 22, loop: true },
  amb_night: { prompt: 'mountain forest at night, crickets, wind in oak trees, twigs cracking under feet, no music', dur: 22, loop: true },
  amb_map:   { prompt: 'quiet study room, soft paper rustle, distant clock ticking, calm, no music', dur: 22, loop: true },
  amb_today: { prompt: 'sunny Greek roadside today, cicadas, cars passing in the distance, no music', dur: 22, loop: true },
  march:     { prompt: 'huge army marching, thousands of footsteps and clinking gear, rumble', dur: 5 },
  shields:   { prompt: 'bronze shields locking together in a line, metallic clang, men shouting once', dur: 3 },
  arrows:    { prompt: 'storm of arrows whooshing overhead and thudding into wooden shields', dur: 4 },
  horn:      { prompt: 'ancient war horn blowing one long low note, echoing between cliffs', dur: 4 },
  crowd:     { prompt: 'crowd of soldiers gasping and murmuring in alarm', dur: 3 },
  laugh:     { prompt: 'group of soldiers laughing briefly, deep voices, echo', dur: 2 },
  steps:     { prompt: 'a few people walking carefully on a dark rocky path, pebbles, breathing', dur: 4 },
  wind:      { prompt: 'lonely wind gust over empty rocks, mournful', dur: 4 },
  unroll:    { prompt: 'old paper map unrolled on a wooden table', dur: 2 },
  page:      { prompt: 'old paper card flipping onto a wooden table, single soft paper sound', dur: 1.5 },
  hmm:       { prompt: 'curious mysterious short sting, soft chime', dur: 2 },
  epic_hit:  { prompt: 'epic cinematic title hit, deep drum boom with bronze clang and brass swell', dur: 4 },
};

export const MUSIC = {
  m_epic:  'epic cinematic ancient war theme, big drums, low brass and strings, heroic and tense, Greek flavour, no vocals',
  m_ancient: 'ancient Greek instrumental, lyre and frame drum with soft strings, stately and mysterious, no vocals',
  m_doc:   'neutral documentary underscore, soft pulse, light hand percussion and warm pads, curious and thoughtful, no vocals',
  m_tense: 'tense dark cinematic underscore, low pulsing strings and soft drum, suspense at night, no vocals',
  m_sad:   'mournful cinematic underscore, solo woodwind over soft strings, loss and reflection, slow, no vocals',
  m_hope:  'rising hopeful orchestral swell, warm brass over strings, no vocals',
};

const A = (id, x, y, s = 1.5, o = {}) => ({ id, x, y, s, ...o });
const S = (loc, spec, ...lines) => ({ loc, ...spec, lines });
const P = (type, x, y, s = 1, o = {}) => ({ type, x, y, s, ...o });
const row = (ids, x0, n, step, y, s, o = {}, walk = 0) => Array.from({ length: n }, (_, i) => {
  const x = x0 + i * step, yy = y + (i % 2) * 14;
  return A(Array.isArray(ids) ? ids[i % ids.length] : ids, walk ? [x, x + walk] : x, yy, s, { walk: !!walk, ...o });
});
const GR = (lon, lat) => [Math.round((lon - 19) * 175), Math.round((42 - lat) * 154)];
const route = (pts, o = {}) => ({ type: 'route', pts, depth: 1, ...o });
const onMap = (id, [x, y], o = {}) => A(id, x, y + 8, 0.42, o);
const C = { sardis: GR(28.04, 38.49), hellespont: GR(26.4, 40.2), thermo: GR(22.53, 38.8), athens: GR(23.73, 37.98), sparta: GR(22.43, 37.07), salamis: GR(23.48, 37.9) };
const R_INV = [C.sardis, GR(27.2, 39.6), C.hellespont, GR(25.0, 40.9), GR(23.0, 40.6), GR(22.4, 39.6), C.thermo];
const R_SPARTA = [C.sparta, GR(22.4, 37.7), GR(22.9, 38.0), GR(22.9, 38.5), C.thermo];
const R_ATHENS = [C.thermo, GR(23.0, 38.5), GR(23.5, 38.3), C.athens];
const hist = (t) => ({ t, who: 'hist' });
const leo = (t) => ({ t, who: 'leonidas' });

export const SHOTS = [
  // ================= HOOK =================
  S('thermo_dusk', { cam: { z: [1.0, 1.1], f: [1100, 700] }, music: 'm_epic', amb: 'amb_pass', sfx: [{ id: 'shields', at: 2.0, vol: 0.5 }],
    actors: [...row(['spartan', 'spartan2'], 520, 5, 150, 1060, 1.05, { flip: false }), A('leonidas', 1340, 1080, 1.25, { flip: true })] },
    'ปี 480 ก่อนคริสตกาล ทหารกลุ่มเล็ก ๆ ยืนขวางช่องเขาแคบ ๆ ริมทะเลในกรีซ', 'อีกฝั่งหนึ่ง คือกองทัพที่ใหญ่ที่สุดที่โลกยุคนั้นเคยเห็น', 'นี่คือเรื่องของ 300 สปาร์ตัน แต่เรื่องจริง ไม่ได้มีแค่ 300 คนอย่างที่หนังเล่า'),
  S('black', { title: true, hold: 3.5, sfx: [{ id: 'epic_hit', at: 0 }] }),

  // ================= CH1: THE INVASION =================
  S('card', { rule: ['ศึกนี้เริ่มจากอะไร?', 'จักรวรรดิเปอร์เซีย\nปะทะ นครรัฐกรีก'], sfx: [{ id: 'page', at: 0 }], hold: 2.0, music: 'm_ancient' }),
  S('greece', { cam: { z: [1.0, 1.06] }, amb: 'amb_map', sfx: [{ id: 'unroll', at: 0.2, vol: 0.5 }],
    actors: [onMap('xerxes', C.sardis, { flip: true }), onMap('greek', C.athens), onMap('spartan', C.sparta)] },
    'ยุคนั้น เปอร์เซียคือจักรวรรดิที่ใหญ่ที่สุดในโลก แผ่จากอินเดียไปจนถึงอียิปต์', 'ส่วนกรีกไม่ได้เป็นประเทศเดียว แต่เป็นนครรัฐเล็ก ๆ หลายร้อยเมือง ที่ทะเลาะกันเองบ่อย ๆ', 'สิบปีก่อน เปอร์เซียเคยบุกมาแล้ว แต่แพ้ที่ทุ่งมาราธอน'),
  S('persian_camp', { cam: { z: [1.0, 1.1], f: [1300, 700] }, amb: 'amb_camp', sfx: [{ id: 'march', at: 0.5, vol: 0.5 }],
    actors: [A('xerxes', 1500, 1060, 1.25, { flip: true }), ...row(['persian', 'persian2'], 300, 6, 160, 1070, 1.0)] },
    'คราวนี้ จักรพรรดิเซอร์ซีส ยกทัพมาเองด้วยกองทัพมหาศาล', 'เฮโรโดตัส นักประวัติศาสตร์กรีกที่เขียนเรื่องนี้ไว้ บอกว่ามีทหารกว่าสองล้านคน', 'แต่นักวิชาการปัจจุบันส่วนใหญ่ เชื่อว่าน่าจะอยู่ราวหนึ่งแสน ถึงสามแสนคน ซึ่งก็ยังมากมายมหาศาลอยู่ดี'),
  S('greece_route', { cam: { z: [1.0, 1.08] }, amb: 'amb_map', sfx: [{ id: 'march', at: 0.4, vol: 0.4 }],
    props: [route(R_INV, { from: 0.03, to: 0.98, color: '#6a3a8a' }), route(R_SPARTA, { from: 0.03, to: 0.98, color: '#b23a2a' })], actors: [onMap('xerxes', C.hellespont, { flip: true }), onMap('leonidas', C.thermo)] },
    'ทัพเปอร์เซียข้ามช่องแคบเฮลเลสปอนต์ แล้วเดินลงใต้เลียบชายฝั่ง', 'ทางเดียวที่ทัพใหญ่จะผ่านลงไปได้ คือช่องเขาแคบ ๆ ชื่อเทอร์มอพิลี', 'ชาวกรีกจึงตัดสินใจไปยันไว้ที่นั่น โดยมีเลโอนิดัส ผู้นำของสปาร์ตา คุมทัพ'),

  // ================= CH2: WHY ONLY 300 =================
  S('card', { rule: ['ทำไมมาแค่ 300?', 'และพวกเขา\nไม่ได้มาลำพัง'], sfx: [{ id: 'page', at: 0 }, { id: 'hmm', at: 0.6, vol: 0.4 }], hold: 2.0, music: 'm_doc' }),
  S('thermo', { cam: { z: [1.0, 1.08], f: [900, 700] }, amb: 'amb_pass',
    actors: [A('leonidas', 700, 1080, 1.25), A('spartan', 960, 1070, 1.1, { flip: true }), A('spartan2', 1150, 1080, 1.1, { flip: true })] },
    'ตอนนั้นสปาร์ตากำลังมีเทศกาลทางศาสนาสำคัญ ตามธรรมเนียมห้ามยกทัพใหญ่ออกไปรบ', 'เลโอนิดัสจึงนำทหารชั้นยอดมาก่อนเพียง 300 คน เป็นกองหน้า', 'เฮโรโดตัสเล่าว่า เขาเลือกเฉพาะคนที่มีลูกชายแล้ว เผื่อว่าจะไม่ได้กลับบ้าน'),
  S('thermo_wall', { cam: { z: [1.0, 1.06] }, amb: 'amb_pass', sfx: [{ id: 'shields', at: 1.6, vol: 0.4 }],
    actors: [...row(['spartan', 'greek', 'spartan2', 'greek'], 360, 8, 170, 1060, 1.0)] },
    'แต่ที่ช่องเขา ไม่ได้มีแค่ชาวสปาร์ตา ยังมีทหารจากนครรัฐอื่นมาสมทบอีกหลายพันคน', 'รวมแล้วฝั่งกรีกมีราวเจ็ดพันคน', 'พวกเขาซ่อมกำแพงหินเก่าที่ขวางช่องเขาไว้ แล้วตั้งแนวรอ'),
  S('thermo', { cam: { z: [1.06, 1.16], f: [1100, 600] }, dof: true, amb: 'amb_pass', sfx: [{ id: 'hmm', at: 0.4, vol: 0.35 }], actors: [A('hist', 1400, 1080, 1.2, { flip: true, armR: 'point' })] },
    'ทำไมต้องที่นี่ เพราะสมัยนั้น ทะเลอยู่ชิดหน้าผามาก ช่องทางเดินบางจุดกว้างไม่กี่สิบเมตร', 'ทัพใหญ่แค่ไหนก็ต้องเข้ามาทีละไม่กี่แถว จำนวนคนจึงเอาชนะไม่ได้ง่าย ๆ', hist('แต่วันนี้ตะกอนดินทับถมจนชายฝั่งถอยออกไปหลายกิโลเมตร ช่องเขาแคบ ๆ แบบนั้นเลยไม่เหลือให้เห็นแล้ว')),

  // ================= CH3: THE STANDOFF =================
  S('card', { rule: ['สี่วันแห่งการรอ', 'ก่อนการต่อสู้\nจะเริ่มขึ้น'], sfx: [{ id: 'page', at: 0 }], hold: 2.0, music: 'm_ancient' }),
  S('thermo', { cam: { z: [1.0, 1.08], f: [1100, 700] }, amb: 'amb_pass', sfx: [{ id: 'laugh', at: 6.5, vol: 0.35 }],
    actors: [A('envoy', 1450, 1080, 1.15, { flip: true, armR: 'point' }), A('leonidas', 900, 1080, 1.25, { mouth: 'smile' })] },
    'เซอร์ซีสตั้งทัพรอนานถึงสี่วัน เพราะเชื่อว่าพวกกรีกจะเห็นกองทัพแล้วหนีไปเอง', 'มีเรื่องเล่าว่าเขาส่งทูตมาสั่งให้วางอาวุธ แล้วเลโอนิดัสตอบว่า', leo('มาเอาไปเองสิ'), 'แต่ประโยคนี้มาจากงานเขียนของพลูทาร์ก ซึ่งเขียนหลังเหตุการณ์ราวหกร้อยปี จึงอาจเป็นเรื่องเล่าที่แต่งเติมภายหลัง'),
  S('thermo_wall', { cam: { z: [1.0, 1.08] }, amb: 'amb_pass', sfx: [{ id: 'arrows', at: 0.5, vol: 0.5 }, { id: 'laugh', at: 5.0, vol: 0.35 }],
    actors: [...row(['spartan', 'spartan2'], 500, 5, 170, 1060, 1.05, { eyes: 'happy', mouth: 'smile' })] },
    'ยังมีอีกเรื่องที่เฮโรโดตัสเล่าไว้ มีคนขู่ว่าลูกธนูของเปอร์เซียมากจนบังดวงอาทิตย์ได้', 'ทหารสปาร์ตาคนหนึ่งชื่อดีเนเคส ตอบกลับว่า ดีสิ จะได้รบกันในร่ม'),
  S('thermo_wall', { cam: { z: [1.0, 1.1], f: [960, 700] }, music: 'm_epic', amb: 'amb_pass', sfx: [{ id: 'horn', at: 0.3, vol: 0.5 }, { id: 'shields', at: 2.5, vol: 0.55 }],
    actors: [...row(['spartan', 'greek', 'spartan2'], 260, 5, 140, 1060, 1.0), ...row(['persian', 'persian2'], 1220, 4, 170, 1070, 1.0, { flip: true })] },
    'วันที่ห้า การสู้รบก็เริ่มขึ้น', 'ทหารกรีกตั้งแถวเรียงโล่ชิดกันเป็นกำแพง ผลัดกันออกมายันทีละกลุ่ม', 'ตลอดสองวัน ทัพเปอร์เซียบุกเข้ามาซ้ำแล้วซ้ำเล่า แม้แต่หน่วยทหารชั้นยอดที่เรียกว่า อมตะ ก็ฝ่าแนวนี้ไปไม่ได้'),
  S('persian_camp_dusk', { cam: { z: [1.04, 1.12], f: [1500, 800] }, amb: 'amb_camp', sfx: [{ id: 'crowd', at: 0.6, vol: 0.4 }], actors: [A('xerxes', 1500, 1060, 1.3, { flip: true, eyes: 'angry', mouth: 'grit' })] },
    'เซอร์ซีสเริ่มกังวล ทัพที่ใหญ่ที่สุดในโลก กำลังติดอยู่หน้าช่องเขาแคบ ๆ แห่งเดียว'),

  // ================= CH4: THE BETRAYAL =================
  S('card', { rule: ['ทางลับบนภูเขา', 'ชายคนเดียว\nที่เปลี่ยนผลของศึก'], sfx: [{ id: 'page', at: 0 }, { id: 'hmm', at: 0.6, vol: 0.4 }], hold: 2.0, music: 'm_tense' }),
  S('persian_camp_dusk', { cam: { z: [1.04, 1.12], f: [1300, 800] }, amb: 'amb_camp', actors: [A('ephialtes', 1150, 1080, 1.15, { armR: 'point' }), A('xerxes', 1500, 1060, 1.3, { flip: true, eyes: 'smug' })] },
    'แล้วก็มีชาวกรีกท้องถิ่นคนหนึ่ง ชื่อเอฟิอัลทีส มาหาเซอร์ซีส', 'เขาบอกว่ามีทางเดินเล็ก ๆ อ้อมข้ามภูเขา ไปโผล่ด้านหลังของทัพกรีกได้', 'เฮโรโดตัสบอกว่าเขาหวังรางวัล และชื่อของเขากลายเป็นคำที่แปลว่า คนทรยศ ในภาษากรีกมาจนถึงทุกวันนี้'),
  S('thermo_night', { cam: { z: [1.0, 1.08], f: [700, 700] }, music: 'm_tense', amb: 'amb_night', sfx: [{ id: 'steps', at: 0.5, vol: 0.5 }],
    actors: [A('ephialtes', [700, 1100], 1070, 1.05, { walk: true }), ...row(['persian', 'persian2'], 200, 3, 150, 1070, 1.0, {}, 400)] },
    'คืนนั้น หน่วยอมตะเดินตามเขาขึ้นเขาไปในความมืด', 'ทางนั้นมีทหารกรีกเฝ้าอยู่จริง แต่เมื่อถูกโจมตีตอนรุ่งสาง พวกเขาถอยขึ้นไปตั้งรับบนเนิน แล้วปล่อยให้ทางว่าง'),

  // ================= CH5: THE LAST STAND =================
  S('card', { rule: ['วันสุดท้าย', 'ใครถอย\nและใครอยู่'], sfx: [{ id: 'page', at: 0 }], hold: 2.0, music: 'm_sad' }),
  S('thermo', { cam: { z: [1.0, 1.08], f: [900, 700] }, amb: 'amb_pass',
    actors: [A('leonidas', 760, 1080, 1.25, { armR: 'point' }), ...row(['greek', 'greek'], 1100, 4, 170, 1070, 1.0, { flip: true, walk: true }, 500)] },
    'เช้าวันที่เจ็ด ข่าวมาถึงว่าทัพกรีกกำลังจะถูกล้อม', 'เลโอนิดัสสั่งให้ทหารส่วนใหญ่ถอยกลับไป เพื่อรักษากำลังไว้สู้ศึกต่อ', 'แต่ตัวเขากับทหารสปาร์ตา เลือกที่จะอยู่ยันไว้'),
  S('thermo_wall', { cam: { z: [1.0, 1.06] }, amb: 'amb_pass', actors: [...row(['spartan', 'greek', 'spartan2', 'greek'], 360, 8, 170, 1060, 1.0)] },
    'ส่วนที่มักถูกลืม คือมีทหารจากเมืองเทสเพียอีกราวเจ็ดร้อยคน ที่ขออยู่ต่อด้วยความสมัครใจ', 'และทหารจากธีบส์อีกราวสี่ร้อยคน ซึ่งเฮโรโดตัสบอกว่าถูกบังคับให้อยู่', 'นักประวัติศาสตร์ยังเถียงกันว่า เลโอนิดัสอยู่เพื่อเสียสละ หรือเพื่อถ่วงเวลาให้ทัพที่ถอยหนีทัน'),
  S('thermo_dusk', { cam: { z: [1.04, 1.14], f: [960, 600] }, dof: true, amb: 'amb_pass', sfx: [{ id: 'horn', at: 0.4, vol: 0.4 }, { id: 'wind', at: 4.5, vol: 0.5 }],
    props: [P('banner', 760, 1000, 1.1, { color: '#b23a2a', depth: 1 })] },
    'การต่อสู้ครั้งสุดท้ายจบลงในวันนั้น ทหารที่อยู่ต่อแทบทั้งหมดไม่ได้กลับบ้าน', 'ทัพเปอร์เซียผ่านช่องเขาไปได้ในที่สุด'),

  // ================= CH6: AFTERMATH =================
  S('card', { rule: ['แพ้ แต่ไม่สูญเปล่า?', 'สิ่งที่เกิดขึ้น\nหลังช่องเขาแตก'], sfx: [{ id: 'page', at: 0 }], hold: 2.0, music: 'm_doc' }),
  S('greece_end', { cam: { z: [1.0, 1.08] }, amb: 'amb_map', sfx: [{ id: 'unroll', at: 0.2, vol: 0.4 }],
    props: [route(R_ATHENS, { from: 0.03, to: 0.98, color: '#6a3a8a' })], actors: [onMap('xerxes', C.athens, { flip: true }), onMap('greek', C.salamis)] },
    'ทัพเปอร์เซียเดินต่อลงไปยึดเอเธนส์ ซึ่งชาวเมืองอพยพหนีไปก่อนแล้ว', 'แต่ไม่กี่สัปดาห์ต่อมา กองเรือกรีกชนะกองเรือเปอร์เซียที่ช่องแคบซาลามิส', 'และปีต่อมา ทัพกรีกก็ชนะบนบกที่พลาเทีย เปอร์เซียไม่กลับมาบุกกรีซแบบนี้อีกเลย'),
  S('thermo', { cam: { z: [1.06, 1.14], f: [1100, 700] }, amb: 'amb_pass', actors: [A('hist', 1300, 1080, 1.2, { flip: true })] },
    'บางคนบอกว่าเทอร์มอพิลีช่วยถ่วงเวลาให้กองเรือกรีกเตรียมตัว', 'บางคนบอกว่าในทางการทหาร มันคือความพ่ายแพ้ ที่ถูกเล่าจนกลายเป็นตำนาน', hist('แต่ไม่ว่าจะมองแบบไหน มันกลายเป็นสัญลักษณ์ของความกล้าหาญที่คนพูดถึงมาสองพันห้าร้อยปี')),

  // ================= OUTRO =================
  S('thermo_today', { cam: { z: [1.0, 1.1], f: [1330, 600] }, music: 'm_hope', amb: 'amb_today', actors: [A('tourist', 900, 1080, 1.2, { eyes: 'wide', mouth: 'o' })] },
    'ทุกวันนี้ ที่เทอร์มอพิลีมีอนุสาวรีย์ของเลโอนิดัสตั้งอยู่ริมถนน', 'และมีจารึกถ้อยคำของกวีซิโมนิดีส ที่แปลได้ประมาณว่า', 'ผู้ผ่านทาง โปรดไปบอกชาวสปาร์ตาว่า พวกเราอยู่ที่นี่ ตามคำสั่งของบ้านเมือง'),
  S('card', { endcard: true, hold: 1.0 },
    'ถ้าคุณอยู่ที่ช่องเขาวันนั้น จะอยู่หรือจะถอย', 'แล้วคิดว่าเทอร์มอพิลีคือชัยชนะ หรือความพ่ายแพ้ คอมเมนต์บอกกันหน่อย'),
  S('black', { hold: 3, sfx: [{ id: 'wind', at: 0.3, vol: 0.35 }] }),
];
