// Episode 13: "8 ธันวาคม 2484 วันที่ญี่ปุ่นบุกไทย" — history explainer (non-graphic). Sources: publish/ep13/youtube.md.

export const META = {
  title: '8 ธันวาคม 2484 วันที่ญี่ปุ่นบุกไทย',
  disclaimer: 'เรียบเรียงจากงานศึกษาทางประวัติศาสตร์ ตัวเลขและเวลาบางอย่างแต่ละแหล่งยังบันทึกไว้ไม่ตรงกัน',
  endcard: ['ถ้าคุณเป็นรัฐบาลในวันนั้น', 'จะสู้ต่อ หรือหยุดยิง?'],
  fps: 30,
};

export const SFX = {
  amb_sea:    { prompt: 'dark sea at night, waves on a beach, distant ship engines rumbling offshore, wind, no music', dur: 22, loop: true },
  amb_war:    { prompt: 'distant 1940s battle ambience, far rifle fire and machine guns, distant explosions, wind, no music', dur: 22, loop: true },
  amb_office: { prompt: '1940s government office at night, ceiling fan, clock ticking, distant rain, quiet tense murmurs, no music', dur: 22, loop: true },
  amb_dawn:   { prompt: 'tropical dawn by a river, birds waking, distant gunfire far away, no music', dur: 22, loop: true },
  amb_map:    { prompt: 'quiet study room, soft paper rustle, distant clock ticking, calm, no music', dur: 22, loop: true },
  amb_day:    { prompt: 'calm sunny coastal town, gentle sea, birds, light wind, no music', dur: 22, loop: true },
  phone:      { prompt: 'old 1940s telephone ringing loudly, mechanical bell', dur: 3 },
  boats:      { prompt: 'landing boats engines on water approaching a beach at night, splashing', dur: 5 },
  rifle:      { prompt: 'a few old bolt action rifle shots echoing', dur: 3 },
  mg:         { prompt: 'old machine gun burst, distant, echoing', dur: 3 },
  boom:       { prompt: 'distant artillery explosion, deep rumble', dur: 3 },
  plane:      { prompt: 'old 1940s propeller fighter plane flying overhead', dur: 5 },
  radio:      { prompt: 'old 1940s radio static and tuning noise', dur: 3 },
  march:      { prompt: 'soldiers marching in boots on a road, clinking gear', dur: 5 },
  page:       { prompt: 'old paper card flipping onto a wooden table, single soft paper sound', dur: 1.5 },
  unroll:     { prompt: 'old paper map unrolled on a wooden table', dur: 2 },
  hit:        { prompt: 'deep cinematic impact boom with a short reverb tail', dur: 3 },
  epic_hit:   { prompt: 'epic cinematic title hit, deep boom with brass swell, 1940s war film style', dur: 4 },
  bugle:      { prompt: 'single military bugle call, distant, mournful', dur: 5 },
};

export const MUSIC = {
  m_epic:    'cinematic 1940s war film theme, snare drum march, low brass and strings, tense and serious, no vocals',
  m_tension: 'tense political thriller underscore, ticking pulse, low strings, uneasy, no vocals',
  m_doc:     'neutral documentary underscore, soft pulse, light piano and warm pads, curious and thoughtful, no vocals',
  m_battle:  'intense cinematic battle underscore, driving snare and timpani, urgent strings, no vocals',
  m_sad:     'solemn memorial underscore, slow strings and soft piano, respectful and quiet, no vocals',
};

const A = (id, x, y, s = 1.5, o = {}) => ({ id, x, y, s, ...o });
const S = (loc, spec, ...lines) => ({ loc, ...spec, lines });
const P = (type, x, y, s = 1, o = {}) => ({ type, x, y, s, ...o });
const row = (id, x0, n, step, y, s, o = {}, walk = 0) => Array.from({ length: n }, (_, i) => {
  const x = x0 + i * step, yy = y + (i % 2) * 16;
  return A(id, walk ? [x, x + walk] : x, yy, s, { walk: !!walk, ...o });
});
const GM = (lon, lat) => [Math.round((lon - 93) * 120), Math.round((14.8 - lat) * 120)];
const route = (pts, o = {}) => ({ type: 'route', pts, depth: 1, ...o });
const SEA = [102.6, 8.6];
const arrow = (to, from = [to[0] + 1.5, to[1] + 0.15], o = {}) => route([GM(...from), GM(...to)], { from: 0, to: 1, color: '#b8282a', w: 10, ...o });
const LAND = { bangpu: [100.66, 13.52], prachuap: [99.8, 11.81], chumphon: [99.18, 10.49], surat: [99.33, 9.14], nakhon: [99.96, 8.43], songkhla: [100.6, 7.2], pattani: [101.25, 6.87], kotabharu: [102.24, 6.13] };

export const SHOTS = [
  // ================= HOOK =================
  S('beach_night', { cam: { z: [1.0, 1.1] }, music: 'm_tension', amb: 'amb_sea', sfx: [{ id: 'boats', at: 1.0, vol: 0.6 }] },
    'ก่อนรุ่งสางของวันที่ 8 ธันวาคม 2484', 'เรือลำเลียงพลหลายสิบลำ ค่อย ๆ โผล่ออกมาจากความมืด นอกชายฝั่งภาคใต้ของไทย'),
  S('beach_dawn', { cam: { z: [1.06, 1.16] }, music: 'm_battle', amb: 'amb_war', sfx: [{ id: 'rifle', at: 0.8, vol: 0.5 }, { id: 'mg', at: 2.6, vol: 0.4 }],
    actors: [...row('tsol', 260, 3, 200, 1060, 1.1), ...row('jsol', 1260, 3, 200, 1060, 1.1, { flip: true })] },
    'ทหาร ตำรวจ และแม้แต่นักเรียนวัยรุ่น ต้องออกไปสู้กับกองทัพญี่ปุ่น', 'แต่เพียงไม่กี่ชั่วโมงต่อมา รัฐบาลกลับสั่งให้หยุดยิง', 'เกิดอะไรขึ้นในวันนั้น และทำไมประเทศไทยต้องตัดสินใจแบบนั้น'),
  S('black', { title: true, hold: 3.5, sfx: [{ id: 'epic_hit', at: 0 }] }),

  // ================= CH1: BACKGROUND =================
  S('card', { rule: ['ปลายปี 2484', 'สงครามโลกครั้งที่ 2\nกำลังลามมาถึงเอเชีย'], sfx: [{ id: 'page', at: 0 }, { id: 'radio', at: 0.6, vol: 0.4 }], hold: 2.0, music: 'm_doc' }),
  S('map_gulf', { cam: { z: [1.0, 1.06] }, amb: 'amb_map', sfx: [{ id: 'unroll', at: 0 }] },
    'ตอนนั้น ญี่ปุ่นทำสงครามในจีนมาหลายปี และกำลังขาดแคลนน้ำมันกับยางพารา', 'เป้าหมายต่อไปของญี่ปุ่น คือมลายูและสิงคโปร์ของอังกฤษ และพม่า', 'แต่ทางที่สะดวกที่สุดที่จะไปถึงที่นั่น ต้องผ่านแผ่นดินไทย'),
  S('gov_room', { cam: { z: [1.0, 1.06] }, amb: 'amb_office', actors: [A('phibun', 960, 1060, 1.35), A('minister', 520, 1080, 1.2), A('minister', 1400, 1080, 1.2, { flip: true })] },
    'ไทยในตอนนั้นมีนายกรัฐมนตรีคือ จอมพล ป. พิบูลสงคราม', 'รัฐบาลไทยประกาศวางตัวเป็นกลาง และเตรียมกองทัพไว้ป้องกันประเทศ', 'แต่ประเทศเล็ก ๆ ที่อยู่ระหว่างมหาอำนาจ จะเป็นกลางได้นานแค่ไหน'),

  // ================= CH2: THE NIGHT OF 7 DEC =================
  S('card', { rule: ['คืนวันที่ 7 ธันวาคม', 'ทูตญี่ปุ่นขอเข้าพบ\nขอให้ทหารญี่ปุ่นเดินทัพผ่านไทย'], sfx: [{ id: 'page', at: 0 }, { id: 'phone', at: 0.8, vol: 0.5 }], hold: 2.4, music: 'm_tension' }),
  S('gov_room', { cam: { z: [1.0, 1.08] }, amb: 'amb_office', sfx: [{ id: 'phone', at: 0.4, vol: 0.4 }], actors: [A('envoy', 700, 1070, 1.3, { armR: 'point' }), A('minister', 1200, 1080, 1.25, { flip: true, eyes: 'worried' }), A('minister', 1480, 1080, 1.2, { flip: true, eyes: 'worried' })] },
    'ดึกคืนนั้น ทูตญี่ปุ่นเข้ามายื่นคำขอต่อรัฐบาลไทย', 'ขอให้กองทัพญี่ปุ่นเดินทัพผ่านประเทศไทย', 'แต่นายกรัฐมนตรีไม่ได้อยู่ในกรุงเทพ เพราะเดินทางไปตรวจราชการที่ชายแดนด้านตะวันออก'),
  S('gov_room', { cam: { z: [1.08, 1.16], f: [1200, 600] }, actors: [A('minister', 1200, 1080, 1.25, { flip: true, eyes: 'worried', sweat: true }), A('minister', 1480, 1080, 1.2, { flip: true, eyes: 'worried' })] },
    'คณะรัฐมนตรีที่เหลืออยู่ ไม่กล้าตัดสินใจเรื่องใหญ่ขนาดนี้แทน', 'ทุกคนรอให้นายกฯ เดินทางกลับมา', 'แต่ระหว่างที่ยังรออยู่นั้น กองเรือญี่ปุ่นก็แล่นมาถึงชายฝั่งไทยแล้ว'),

  // ================= CH3: THE LANDINGS =================
  S('map_gulf', { cam: { z: [1.0, 1.05] }, music: 'm_epic', amb: 'amb_map', sfx: [{ id: 'boom', at: 1.0, vol: 0.4 }],
    props: [arrow(LAND.songkhla), arrow(LAND.pattani), arrow(LAND.nakhon), arrow(LAND.surat), arrow(LAND.chumphon), arrow(LAND.prachuap), arrow(LAND.bangpu, [101.6, 12.2]), arrow(LAND.kotabharu, [103.6, 7.0], { color: '#5a4a8a' })] },
    'เช้ามืดวันที่ 8 ธันวาคม ญี่ปุ่นยกพลขึ้นบกพร้อมกันหลายจุด', 'ทั้งสงขลา ปัตตานี นครศรีธรรมราช สุราษฎร์ธานี ชุมพร ประจวบคีรีขันธ์ และบางปูใกล้กรุงเทพ', 'คืนเดียวกันนั้น ญี่ปุ่นยังบุกมลายูของอังกฤษ และโจมตีเพิร์ลฮาร์เบอร์ของสหรัฐอเมริกาด้วย'),
  S('beach_dawn', { cam: { z: [1.0, 1.08] }, amb: 'amb_war', sfx: [{ id: 'rifle', at: 0.6, vol: 0.5 }, { id: 'boom', at: 3.0, vol: 0.4 }],
    actors: [...row('jsol', 1000, 4, 200, 1060, 1.05, { flip: true }), A('jofficer', 1800, 1080, 1.2, { flip: true, armR: 'point' })] },
    'ทหารไทยในพื้นที่ไม่ได้รับคำสั่งอะไรจากรัฐบาลเลย', 'เมื่อมีกองทัพต่างชาติบุกขึ้นฝั่ง ทุกหน่วยจึงทำตามหน้าที่', 'คือสู้เพื่อป้องกันประเทศ'),

  // ================= CH4: PRACHUAP =================
  S('card', { rule: ['ประจวบคีรีขันธ์', 'กองบิน 5\nบนอ่าวมะนาว'], sfx: [{ id: 'page', at: 0 }, { id: 'plane', at: 0.6, vol: 0.4 }], hold: 2.0, music: 'm_battle' }),
  S('airbase', { cam: { z: [1.0, 1.08] }, amb: 'amb_war', sfx: [{ id: 'mg', at: 0.8, vol: 0.5 }, { id: 'rifle', at: 3.2, vol: 0.5 }],
    actors: [...row('airman', 300, 3, 220, 1070, 1.15), A('airman', 960, 1090, 1.3, { armR: 'point', mouth: 'shout' })] },
    'ที่ประจวบคีรีขันธ์ ทหารญี่ปุ่นขึ้นบกที่อ่าวมะนาว ซึ่งเป็นที่ตั้งของกองบิน 5', 'ทหารอากาศ ตำรวจ และชาวบ้านจำนวนหนึ่ง จับปืนออกมาต่อสู้', 'ทั้งที่มีกำลังน้อยกว่ามาก แต่ก็ยันไม่ให้ญี่ปุ่นยึดกองบินได้'),
  S('airbase', { cam: { z: [1.08, 1.16], f: [900, 620] }, actors: [A('airman', 760, 1080, 1.3, { eyes: 'worried' }), A('airman', 1120, 1080, 1.25, { flip: true, eyes: 'determined' })] },
    'การสู้รบที่ประจวบ ยืดเยื้อไปจนถึงวันรุ่งขึ้น', 'เพราะสายโทรศัพท์ถูกตัด คำสั่งหยุดยิงจากกรุงเทพจึงมาถึงช้า', 'หลายแหล่งบันทึกว่า ทหารอากาศที่นี่วางอาวุธ ในตอนเที่ยงของวันที่ 9 ธันวาคม'),

  // ================= CH5: CHUMPHON =================
  S('card', { rule: ['ชุมพร', 'ยุวชนทหาร\nที่สะพานท่านางสังข์'], sfx: [{ id: 'page', at: 0 }, { id: 'march', at: 0.6, vol: 0.4 }], hold: 2.0 }),
  S('bridge', { cam: { z: [1.0, 1.08] }, amb: 'amb_dawn', sfx: [{ id: 'rifle', at: 2.0, vol: 0.5 }],
    actors: [...row('cadet', 300, 4, 200, 1070, 1.1), A('captain', 1200, 1080, 1.3, { flip: true, armR: 'point' })] },
    'ที่ชุมพร คนที่ออกไปรบมีทั้งทหาร ตำรวจ และยุวชนทหาร', 'ยุวชนทหารคือนักเรียนวัยรุ่น ที่ได้รับการฝึกวิชาทหารที่โรงเรียน', 'หลายคนอายุเพียงสิบห้าสิบหกปี'),
  S('bridge', { cam: { z: [1.08, 1.16], f: [800, 640] }, music: 'm_sad', actors: [A('cadet', 760, 1080, 1.3, { eyes: 'worried', mouth: 'flat' }), A('cadet', 1100, 1080, 1.25, { flip: true, eyes: 'sad', mouth: 'frown' })] },
    'ยุวชนทหารตั้งแนวต้านทหารญี่ปุ่นอยู่บริเวณสะพานท่านางสังข์', 'ในการสู้รบครั้งนั้น ผู้บังคับกองร้อยและยุวชนทหารบางคนเสียชีวิต', 'พวกเขาต้านไว้ จนได้รับคำสั่งให้หยุดยิงในเวลาต่อมา'),

  // ================= CH6: THE CEASEFIRE =================
  S('card', { rule: ['สายวันที่ 8 ธันวาคม', 'รัฐบาลตัดสินใจ\nหยุดยิง'], sfx: [{ id: 'page', at: 0 }, { id: 'phone', at: 0.6, vol: 0.5 }], hold: 2.2, music: 'm_tension' }),
  S('gov_room', { cam: { z: [1.0, 1.08] }, amb: 'amb_office', actors: [A('phibun', 960, 1060, 1.35, { eyes: 'worried' }), A('minister', 520, 1080, 1.2), A('minister', 1400, 1080, 1.2, { flip: true })] },
    'เช้าวันที่ 8 นายกรัฐมนตรีเดินทางกลับถึงกรุงเทพ และประชุมคณะรัฐมนตรีทันที', 'ในเวลานั้น ญี่ปุ่นขึ้นบกได้หลายจุดแล้ว ส่วนอังกฤษก็ไม่สามารถส่งกำลังมาช่วยไทยได้', 'รัฐบาลจึงตัดสินใจสั่งหยุดยิง และยอมให้ทหารญี่ปุ่นเดินทัพผ่านประเทศไทย'),
  S('beach_dawn', { cam: { z: [1.06, 1.0] }, amb: 'amb_dawn', actors: [A('tsol', 760, 1070, 1.2, { eyes: 'sad', mouth: 'frown', armR: 'down', weapon: '' }), A('tsol', 1100, 1070, 1.15, { flip: true, eyes: 'sad', mouth: 'flat', armR: 'down', weapon: '' })] },
    'การสู้รบส่วนใหญ่จบลงภายในไม่กี่ชั่วโมง', 'มีผู้เสียชีวิตทั้งฝ่ายไทยและฝ่ายญี่ปุ่น ทั้งทหาร ตำรวจ ยุวชนทหาร และพลเรือน', 'ส่วนตัวเลขที่แน่นอน แต่ละแหล่งยังบันทึกไว้ไม่ตรงกัน'),

  // ================= CH7: AFTER =================
  S('map_gulf', { cam: { z: [1.0, 1.06] }, music: 'm_doc', amb: 'amb_map' },
    'ไม่กี่สัปดาห์ต่อมา ไทยลงนามเป็นพันธมิตรกับญี่ปุ่น', 'และในเดือนมกราคม 2485 รัฐบาลไทยก็ประกาศสงครามกับอังกฤษและสหรัฐอเมริกา', 'ทหารญี่ปุ่นตั้งฐานทัพอยู่ในไทย ใช้เป็นทางผ่านไปรบในพม่าและมลายู'),
  S('gov_room', { cam: { z: [1.0, 1.06] }, amb: 'amb_office', actors: [A('minister', 960, 1070, 1.3, { armR: 'point' })] },
    'แต่คนไทยอีกกลุ่มหนึ่ง ไม่ยอมรับการเข้าข้างญี่ปุ่น', 'ทูตไทยที่สหรัฐอเมริกา ไม่ยอมยื่นคำประกาศสงครามต่อรัฐบาลอเมริกัน', 'และมีการตั้งขบวนการเสรีไทย ทั้งในต่างประเทศและในประเทศ เพื่อต่อต้านญี่ปุ่นอย่างลับ ๆ'),
  S('card', { rule: ['ตัดสินใจถูกหรือผิด?', 'นักประวัติศาสตร์\nยังมองเรื่องนี้ต่างกัน'], sfx: [{ id: 'page', at: 0 }], hold: 2.4 }),
  S('gov_room', { cam: { z: [1.06, 1.0] }, amb: 'amb_office' },
    'บางคนมองว่า การหยุดยิงช่วยให้ประเทศไม่ถูกทำลาย และไม่ถูกญี่ปุ่นยึดครองแบบประเทศเพื่อนบ้าน', 'บางคนมองว่า การเข้าเป็นพันธมิตรกับญี่ปุ่น ทำให้ไทยเกือบต้องตกเป็นฝ่ายแพ้สงคราม', 'หลังสงคราม ไทยรอดจากการถูกปฏิบัติเหมือนประเทศผู้แพ้ ส่วนหนึ่งเพราะบทบาทของขบวนการเสรีไทย'),

  // ================= OUTRO =================
  S('memorial', { cam: { z: [1.0, 1.1] }, music: 'm_sad', amb: 'amb_day', sfx: [{ id: 'bugle', at: 1.0, vol: 0.4 }] },
    'ทุกวันที่ 8 ธันวาคม ที่กองบิน 5 จังหวัดประจวบคีรีขันธ์ จะมีพิธีรำลึกถึงวีรชนที่เสียชีวิตในวันนั้น', 'ส่วนที่ชุมพร ก็มีอนุสาวรีย์ยุวชนทหาร อยู่ใกล้สะพานท่านางสังข์', 'เรื่องราวในวันนั้น อาจกินเวลาแค่ไม่กี่ชั่วโมง แต่เปลี่ยนเส้นทางของประเทศไทยไปตลอดสงคราม'),
  S('memorial', { cam: { z: [1.1, 1.2], f: [960, 420] }, dof: true },
    'มันทำให้เห็นว่า ประเทศเล็ก ๆ ที่อยู่ท่ามกลางมหาอำนาจ', 'บางครั้งก็ต้องเลือกระหว่างทางที่ยากทั้งสองทาง'),
  S('card', { endcard: true, hold: 1.0 },
    'ถ้าคุณเป็นรัฐบาลในวันนั้น จะสั่งให้สู้ต่อ หรือสั่งหยุดยิง', 'คอมเมนต์บอกกันได้เลย'),
  S('black', { hold: 3, sfx: [{ id: 'bugle', at: 0.4, vol: 0.5 }] }),
];
