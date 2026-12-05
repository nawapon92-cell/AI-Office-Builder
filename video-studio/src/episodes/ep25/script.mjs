// Episode 25: "ผีไทย 9 ชนิด" — legend explainer. Grandma tells, the narrator explains where each belief comes from.
// Folk beliefs are told as beliefs (not facts); no gore — entrails become glowing strands, nothing is shown being eaten. Sources: publish/ep25/youtube.md.

export const META = {
  title: 'ผีไทย 9 ชนิด ที่คนไทยรู้จัก',
  disclaimer: 'เรียบเรียงจากความเชื่อพื้นบ้านและงานเขียนด้านคติชนวิทยา รายละเอียดแตกต่างกันไปในแต่ละท้องถิ่น',
  endcard: ['ผีตัวไหน', 'ที่คุณกลัวที่สุด?'],
  fps: 30,
};

export const SFX = {
  amb_night: { prompt: 'Thai village at night, crickets and frogs, distant dog barking, soft wind in bamboo, no music', dur: 22, loop: true },
  amb_house: { prompt: 'inside a wooden Thai house at night, crickets outside, oil lamp flickering, wood creaks, no music', dur: 22, loop: true },
  amb_forest:{ prompt: 'deep jungle at night, insects, owls, rustling leaves, eerie silence between sounds, no music', dur: 22, loop: true },
  amb_water: { prompt: 'still river at night, soft water lapping, frogs, distant insects, no music', dur: 22, loop: true },
  amb_wat:   { prompt: 'quiet Thai temple grounds at night, wind chimes far away, crickets, soft breeze, no music', dur: 22, loop: true },
  amb_day:   { prompt: 'Thai village morning, roosters, birds, distant motorbike, warm and calm, no music', dur: 22, loop: true },
  whoosh:    { prompt: 'eerie ghostly whoosh flying past', dur: 2 },
  flap:      { prompt: 'large woven baskets flapping like wings in the air, rhythmic whooshes', dur: 3 },
  creak:     { prompt: 'old wooden door slowly creaking open', dur: 3 },
  hop:       { prompt: 'something hopping on dry leaves in a forest, thud thud thud', dur: 3 },
  koi:       { prompt: 'strange small creature calling softly in the forest, hollow two-note call, eerie', dur: 3 },
  splash:    { prompt: 'something rising slowly out of still water, soft dripping', dur: 3 },
  wail:      { prompt: 'thin high ghostly whistling wail in the distance, sad', dur: 4 },
  chime:     { prompt: 'soft wooden wind chime and a small bell, peaceful', dur: 3 },
  hit:       { prompt: 'deep cinematic horror impact boom with a short reverb tail', dur: 3 },
  page:      { prompt: 'old paper card flipping onto a wooden table, single soft paper sound', dur: 1.5 },
  title_hit: { prompt: 'spooky cinematic title hit, deep boom with eerie bells', dur: 4 },
};

export const MUSIC = {
  m_story:  'spooky but playful storytelling music, plucked strings, soft xylophone, light Thai folk flavour, mysterious, no vocals',
  m_creepy: 'creepy horror underscore, low drones, dissonant soft strings, sparse eerie bells, no vocals',
  m_think:  'curious thoughtful underscore, soft piano and pizzicato, light mystery, no vocals',
  m_warm:   'warm gentle Thai folk melody, soft khim and flute, calm and comforting, no vocals',
};

const A = (id, x, y, s = 1.5, o = {}) => ({ id, x, y, s, ...o });
const S = (loc, spec, ...lines) => ({ loc, ...spec, lines });
const yai = (t) => ({ t, voice: 'yai', who: 'yai' });
const card = (n, name, sub, extra = {}) => S('card', { rule: [`ผีตัวที่ ${n}: ${name}`, sub], sfx: [{ id: 'page', at: 0 }, { id: 'hit', at: 0.5, vol: 0.35 }], hold: 1.8, ...extra });
const scared = (id, x, o = {}) => A(id, x, 1080, 1.15, { eyes: 'wide', mouth: 'o', sweat: true, ...o });

export const SHOTS = [
  // ================= HOOK =================
  S('house_night', { cam: { z: [1.0, 1.08] }, music: 'm_story', amb: 'amb_house', actors: [A('yai', 700, 1080, 1.35), A('boy', 1100, 1080, 1.1, { flip: true }), A('girl', 1340, 1080, 1.1, { flip: true })] },
    'คืนนี้ไฟดับทั้งหมู่บ้าน ยายเลยจุดตะเกียงแล้วเรียกหลาน ๆ มานั่งล้อมวง', yai('เอ้า คืนนี้ยายจะเล่าเรื่องผีให้ฟัง'), yai('แต่ฟังแล้วห้ามร้องไห้นะ')),
  S('house_night', { cam: { z: [1.06, 1.14], f: [900, 760] }, amb: 'amb_house', sfx: [{ id: 'creak', at: 2.5, vol: 0.4 }], actors: [A('yai', 700, 1080, 1.35, { eyes: 'closed' }), scared('boy', 1100, { flip: true }), scared('girl', 1340, { flip: true })] },
    'ผีไทยมีมากมายหลายชนิด แต่ละภาคก็มีผีประจำถิ่นของตัวเอง', 'วันนี้เราจะไปรู้จักผีไทย 9 ตัว ที่คนไทยเกือบทุกคนเคยได้ยินชื่อ', 'และดูกันว่า ความเชื่อเหล่านี้ แฝงบทเรียนอะไรเอาไว้'),
  S('black', { title: true, hold: 3.5, sfx: [{ id: 'title_hit', at: 0 }] }),

  // ================= 1 KRASUE =================
  card(1, 'กระสือ', 'ผีหัวลอย\nที่มีแสงเรืองตามมา', { music: 'm_creepy' }),
  S('g_krasue', { cam: { z: [1.0, 1.08], f: [1200, 600] }, amb: 'amb_night', sfx: [{ id: 'whoosh', at: 0.8, vol: 0.5 }], actors: [scared('villager', 420)] },
    'กระสือ คือผีผู้หญิงที่ตอนกลางวันดูเป็นคนธรรมดา', 'แต่พอตกดึก จะถอดหัวลอยออกไป พร้อมอวัยวะห้อยลงมา และมีแสงเรือง ๆ', 'ความเชื่อเรื่องผีหัวลอยแบบนี้ ไม่ได้มีแค่ในไทย แต่ยังมีในลาว กัมพูชา และมาเลเซียด้วย'),
  S('g_krasue', { cam: { z: [1.08, 1.14], f: [1000, 700] }, amb: 'amb_night', actors: [A('yai', 520, 1080, 1.25, { armR: 'point' })] },
    yai('สมัยก่อน ถ้าลืมเก็บผ้าตากไว้นอกบ้านตอนกลางคืน'), yai('คนแก่จะบอกว่า กระสือจะมาเช็ดปากกับผ้า'), 'จะจริงหรือไม่ก็ตาม ความเชื่อนี้ก็ทำให้คนเก็บผ้าเข้าบ้านก่อนค่ำทุกวัน'),

  // ================= 2 KRAHANG =================
  card(2, 'กระหัง', 'ผีผู้ชาย\nใช้กระด้งเป็นปีก'),
  S('g_krahang', { cam: { z: [1.0, 1.08], f: [1200, 560] }, amb: 'amb_night', sfx: [{ id: 'flap', at: 0.6, vol: 0.5 }], actors: [scared('villager2', 400)] },
    'ถ้ากระสือเป็นผีผู้หญิง กระหังก็มักถูกเล่าคู่กันในฐานะผีผู้ชาย', 'กระหังใช้กระด้งฝัดข้าวสองใบเป็นปีก และขี่สากตำข้าวบินไปในยามค่ำคืน', 'หลายตำนานเล่าว่า กระหังไม่ได้เกิดจากคนตาย แต่เป็นคนเป็นที่เรียนวิชาอาคมแล้วทำผิดครู'),

  // ================= 3 PHI POP =================
  card(3, 'ผีปอบ', 'ผีที่เข้าสิงคนเป็น'),
  S('g_pop', { cam: { z: [1.0, 1.08], f: [1200, 700] }, amb: 'amb_night', sfx: [{ id: 'creak', at: 0.4, vol: 0.4 }, { id: 'hit', at: 2.8, vol: 0.3 }], actors: [scared('boy', 520), scared('girl', 760)] },
    'ผีปอบเป็นผีที่คนในภาคอีสานและภาคเหนือรู้จักกันดี', 'เชื่อกันว่าปอบจะเข้าสิงอยู่ในร่างคน และชอบกินของดิบ', 'เมื่อมีคนในหมู่บ้านล้มป่วยแบบหาสาเหตุไม่ได้ สมัยก่อนบางครั้งก็มีคนโทษว่าเป็นเพราะปอบ'),
  S('g_pop', { cam: { z: [1.08, 1.14], f: [900, 760] }, amb: 'amb_night', music: 'm_think', actors: [A('arch', 640, 1080, 1.3, { armR: 'point' })] },
    'นักวิชาการด้านคติชนวิทยาชี้ว่า ความเชื่อเรื่องปอบ เคยถูกใช้อธิบายโรคภัยที่ยุคนั้นยังไม่เข้าใจ', 'และบางครั้งก็ทำให้คนที่ถูกกล่าวหาว่าเป็นปอบ ถูกรังเกียจหรือขับออกจากหมู่บ้าน', 'นี่จึงเป็นอีกด้านของเรื่องผี ที่ไม่ได้น่ากลัวแค่ในนิทาน'),

  // ================= 4 PHI PHONG =================
  card(4, 'ผีโพง', 'แสงไฟลึกลับ\nในป่ายามค่ำ', { music: 'm_creepy' }),
  S('g_phong', { cam: { z: [1.0, 1.08], f: [1300, 700] }, amb: 'amb_forest', actors: [scared('hunter', 520)] },
    'ผีโพงเป็นผีในความเชื่อทางภาคเหนือ ทางอีสานบางแห่งเรียกว่าผีโป่ง', 'ตอนกลางวันเป็นคนธรรมดา แต่ตอนกลางคืนจะออกหากินของคาว และมีแสงเรืองออกมาจากใบหน้า', 'บางตำราเล่าว่า ผีโพงเกิดจากการเลี้ยงว่านชนิดหนึ่ง ที่เรียกว่าว่านผีโพง'),

  // ================= 5 NANG TAKHIAN =================
  card(5, 'นางตะเคียน', 'ผีสาวที่สิงอยู่\nในต้นตะเคียน', { music: 'm_story' }),
  S('g_takhian', { cam: { z: [1.0, 1.08], f: [1200, 640] }, amb: 'amb_night', sfx: [{ id: 'chime', at: 0.8, vol: 0.3 }], actors: [A('villager2', 520, 1080, 1.15, { eyes: 'closed', mouth: 'flat' })] },
    'ต้นตะเคียนเป็นไม้ใหญ่ เนื้อไม้แข็ง คนไทยเชื่อกันว่ามักมีผีผู้หญิงสิงอยู่ เรียกว่านางตะเคียน', 'หลายคนนำผ้าสามสีไปผูกที่ต้น พร้อมของไหว้ เพื่อขอโชคลาภ', 'คนโบราณจึงไม่ค่อยนิยมโค่นต้นตะเคียนใหญ่ หรือเอาไม้ตะเคียนมาปลูกบ้าน'),

  // ================= 6 PHI PHRAI =================
  card(6, 'ผีพรายน้ำ', 'ผีที่อยู่ใต้แม่น้ำ', { music: 'm_creepy' }),
  S('g_phrai', { cam: { z: [1.0, 1.08], f: [1100, 700] }, amb: 'amb_water', sfx: [{ id: 'splash', at: 0.6, vol: 0.5 }] },
    'ผีพรายน้ำ คือผีที่เชื่อกันว่าอาศัยอยู่ในแม่น้ำ คลอง หรือบึงลึก', 'คนเฒ่าคนแก่เล่าว่า มันจะคอยดึงขาคนที่ลงเล่นน้ำ ให้จมลงไป', yai('เพราะฉะนั้น ห้ามลงเล่นน้ำตอนค่ำคนเดียวเด็ดขาด')),
  S('house_night', { cam: { z: [1.04, 1.1], f: [960, 760] }, amb: 'amb_house', music: 'm_think', actors: [A('yai', 700, 1080, 1.35, { armR: 'point' }), A('boy', 1100, 1080, 1.1, { flip: true, eyes: 'worried' }), A('girl', 1340, 1080, 1.1, { flip: true, eyes: 'worried' })] },
    'ถ้ามองอีกมุม คำเตือนเรื่องผีพรายช่วยปกป้องเด็ก ๆ จากอันตรายที่มีอยู่จริง', 'เพราะการจมน้ำ เป็นสาเหตุการเสียชีวิตอันดับต้น ๆ ของเด็กไทยมาโดยตลอด', 'ผีในนิทานจึงทำหน้าที่เหมือนป้ายเตือน ที่คนรุ่นก่อนส่งต่อมาให้'),

  // ================= 7 KONG KOI =================
  card(7, 'ผีกองกอย', 'ผีป่าขาเดียว', { music: 'm_story' }),
  S('g_kongkoi', { cam: { z: [1.0, 1.08], f: [1200, 800] }, amb: 'amb_forest', sfx: [{ id: 'hop', at: 0.5, vol: 0.5 }, { id: 'koi', at: 2.6, vol: 0.5 }], actors: [scared('hunter', 480)] },
    'ผีกองกอยเป็นผีป่า ที่พรานป่าในสมัยก่อนพูดถึงกันมาก', 'ว่ากันว่ามีขาเดียว กระโดดไปมา และส่งเสียงร้อง กองกอย กองกอย', 'ความเชื่อนี้สอนคนเข้าป่าว่า อย่าเดินป่าคนเดียว และอย่าประมาทกับป่าลึกตอนกลางคืน'),

  // ================= 8 PRET =================
  card(8, 'เปรต', 'ตัวสูงเท่าต้นตาล\nปากเท่ารูเข็ม', { music: 'm_creepy' }),
  S('g_pret', { cam: { z: [1.0, 1.06], f: [1200, 500] }, amb: 'amb_wat', sfx: [{ id: 'wail', at: 0.8, vol: 0.45 }], actors: [scared('boy', 520), scared('girl', 760)] },
    'เปรตเป็นผีในคติทางพุทธศาสนา ตัวสูงเท่าต้นตาล ผอมแห้ง แต่ปากเล็กเท่ารูเข็ม', 'จึงกินอะไรไม่อิ่มสักที และส่งเสียงร้องหวีดหวิวในยามค่ำ', 'คติเรื่องเปรตสอนว่า การกระทำไม่ดี ย่อมมีผลตามมา', 'และเป็นที่มาของประเพณีทำบุญอุทิศส่วนกุศลให้ผู้ล่วงลับ อย่างงานบุญเดือนสิบ'),

  // ================= 9 PHI BAN PHI RUEAN =================
  card(9, 'ผีบ้านผีเรือน', 'ผีที่ไม่ได้น่ากลัว\nแต่คอยปกป้องลูกหลาน', { music: 'm_warm' }),
  S('g_shrine', { cam: { z: [1.0, 1.08] }, amb: 'amb_day', sfx: [{ id: 'chime', at: 0.6, vol: 0.4 }], actors: [A('yai', 700, 1080, 1.3, { eyes: 'closed', mouth: 'smile' }), A('boy', 1000, 1080, 1.05, { eyes: 'happy', mouth: 'smile' })] },
    'ผีตัวสุดท้าย ไม่ใช่ผีน่ากลัว แต่คือผีบรรพบุรุษ หรือผีปู่ย่าตายาย', 'คนไทยหลายบ้านตั้งศาลตายายไว้ และบอกกล่าวทุกครั้งที่มีเรื่องสำคัญในครอบครัว', 'ความเชื่อนี้ทำให้คนรุ่นหลัง ยังระลึกถึงคนรุ่นก่อนอยู่เสมอ'),

  // ================= OUTRO =================
  S('house_night', { cam: { z: [1.06, 1.16], f: [960, 760] }, dof: true, music: 'm_warm', amb: 'amb_house', actors: [A('yai', 700, 1080, 1.35, { eyes: 'happy', mouth: 'smile' }), A('boy', 1100, 1080, 1.1, { flip: true, eyes: 'closed', mouth: 'smile' }), A('girl', 1340, 1080, 1.1, { flip: true, eyes: 'closed', mouth: 'smile' })] },
    'เรื่องผีไทย ไม่ได้มีไว้แค่หลอกให้กลัว', 'หลายเรื่องคือคำเตือน คือคำสอน และคือวิธีที่คนรุ่นก่อนใช้อธิบายสิ่งที่ยังไม่เข้าใจ', yai('เอาล่ะ เข้านอนได้แล้ว'), yai('แต่อย่าลืมเก็บผ้าเข้าบ้านด้วยนะ')),
  S('card', { endcard: true, hold: 1.0 },
    'ผีไทยตัวไหน ที่คุณกลัวที่สุดตอนเด็ก', 'หรือบ้านคุณมีผีประจำถิ่นตัวไหนอีก คอมเมนต์บอกกันหน่อย'),
  S('black', { hold: 3, sfx: [{ id: 'wail', at: 0.3, vol: 0.3 }] }),
];
