// Episode 16: "แม่นาคพระโขนง" — legend explainer (non-graphic): the tale, its versions, and what is known about its origin.
// { t, voice: 'yai', who: 'nak' } = Nak's voice.

export const META = {
  title: 'ตำนานแม่นาคพระโขนง',
  disclaimer: 'เรียบเรียงจากตำนานพื้นบ้านและงานเขียนเกี่ยวกับที่มาของเรื่อง แต่ละสำนวนเล่าไว้ไม่เหมือนกัน',
  endcard: ['ถ้าคุณเป็นนายมาก', 'จะหนีไป หรืออยู่กับแม่นาคต่อ?'],
  fps: 30,
};

export const SFX = {
  amb_canal: { prompt: 'quiet Thai canal at dusk long ago, water lapping, frogs, crickets, a distant boat oar, no music', dur: 22, loop: true },
  amb_night: { prompt: 'Thai riverside village at night, crickets, frogs, wind in banana leaves, a distant dog, no music', dur: 22, loop: true },
  amb_camp:  { prompt: 'old military camp outdoors, distant drums, men talking far away, wind, no music', dur: 22, loop: true },
  amb_wat:   { prompt: 'Thai temple grounds in the daytime, birds, soft wind chimes and small bells, distant traffic, calm, no music', dur: 22, loop: true },
  amb_room:  { prompt: 'inside an old wooden Thai house at night, soft creaks, crickets outside, a gentle lullaby hum far away, no music', dur: 22, loop: true },
  lullaby:   { prompt: 'a woman softly humming a Thai lullaby, distant and echoing, eerie', dur: 6 },
  baby:      { prompt: 'a baby crying softly far away at night', dur: 3 },
  drop:      { prompt: 'a small lime dropping through wooden floor planks and rolling on the ground', dur: 2 },
  creak:     { prompt: 'old wooden floor creaking slowly', dur: 2 },
  run:       { prompt: 'a man running fast barefoot on dirt at night, panting', dur: 4 },
  bell:      { prompt: 'single temple bell struck once, long decay', dur: 4 },
  chimes:    { prompt: 'Thai temple wind chimes tinkling in the breeze', dur: 4 },
  page:      { prompt: 'old paper card flipping onto a wooden table, single soft paper sound', dur: 1.5 },
  hit:       { prompt: 'deep cinematic horror impact boom with a short reverb tail', dur: 3 },
  title_hit: { prompt: 'cinematic horror title hit, low boom with whispering reverse swell', dur: 4 },
  march:     { prompt: 'soldiers marching on a dirt road long ago, footsteps and clinking gear', dur: 5 },
};

export const MUSIC = {
  m_mystery: 'slow dark ambient Thai folk horror underscore, low drone, soft distant khim notes, sparse, no vocals',
  m_love:    'gentle romantic Thai traditional melody, soft khim and bamboo flute, tender, no vocals',
  m_tension: 'quiet creeping horror tension underscore, low string drones, occasional wooden knocks, no vocals',
  m_doc:     'neutral documentary underscore, soft pulse, light hand percussion and warm pads, curious, no vocals',
  m_sad:     'mournful Thai flute over soft strings, love and loss, slow, no vocals',
};

const A = (id, x, y, s = 1.5, o = {}) => ({ id, x, y, s, ...o });
const S = (loc, spec, ...lines) => ({ loc, ...spec, lines });
const P = (type, x, y, s = 1, o = {}) => ({ type, x, y, s, ...o });
const nak = (t) => ({ t, voice: 'yai', who: 'nak' });
const mak = (t) => ({ t, who: 'mak' });
const ghostNak = (x, o = {}) => A('nak', x, 1080, 1.3, { op: 0.85, ghost: true, ...o });

export const SHOTS = [
  // ================= HOOK =================
  S('house_night', { cam: { z: [1.0, 1.08] }, music: 'm_mystery', amb: 'amb_night', sfx: [{ id: 'lullaby', at: 0.8, vol: 0.4 }], actors: [ghostNak(1100, { eyes: 'closed' })] },
    'ริมคลองพระโขนง มีเรือนไม้หลังหนึ่ง', 'ทุกคืน จะมีเสียงผู้หญิงร้องเพลงกล่อมลูกดังออกมา', 'ทั้งที่คนทั้งคุ้ง รู้กันดีว่าเจ้าของเสียงนั้น ตายไปแล้ว'),
  S('wat', { cam: { z: [1.06, 1.14] }, amb: 'amb_wat', sfx: [{ id: 'chimes', at: 1.0, vol: 0.5 }], actors: [A('pilgrim', 1300, 1080, 1.25, { flip: true })] },
    'วันนี้ ศาลของเธอมีคนไปกราบไหว้ไม่ขาดสาย', 'แต่เรื่องของแม่นาคพระโขนง ผีที่คนไทยรู้จักมากที่สุด', 'มาจากไหน และมีเค้าความจริงอยู่แค่ไหน'),
  S('black', { title: true, hold: 3.5, sfx: [{ id: 'title_hit', at: 0 }] }),

  // ================= CH1: THE TALE =================
  S('card', { rule: ['ตำนานฉบับที่คนรู้จัก', 'นางนาก กับ นายมาก\nแห่งบางพระโขนง'], sfx: [{ id: 'page', at: 0 }], hold: 2.0, music: 'm_love' }),
  S('house_dusk', { cam: { z: [1.0, 1.06] }, amb: 'amb_canal', actors: [A('mak', 760, 1080, 1.3), A('nak', 1120, 1080, 1.3, { flip: true })] },
    'ตามเรื่องเล่า นางนากกับนายมาก เป็นสามีภรรยาที่รักกันมาก', 'ทั้งคู่ปลูกเรือนอยู่ริมคลองพระโขนง ใช้ชีวิตเรียบง่าย', 'จนกระทั่งนางนากตั้งท้องลูกคนแรก'),
  S('camp', { cam: { z: [1.0, 1.08] }, amb: 'amb_camp', sfx: [{ id: 'march', at: 0.4, vol: 0.5 }], props: [P('tent', 500, 740, 0.6, { depth: 0.85 })], actors: [A('makSol', 960, 1080, 1.3, { eyes: 'worried' })] },
    'แต่แล้ว นายมากก็ถูกเกณฑ์ไปเป็นทหาร ต้องจากบ้านไปไกล', 'ก่อนไป เขาสัญญากับนางนากว่า จะรีบกลับมาให้ทันเห็นหน้าลูก', 'บางสำนวนเล่าว่าเขาไปราชการทัพ บางสำนวนเล่าว่าไปเข้าเวรรับราชการตามธรรมเนียมสมัยก่อน'),
  S('house_night', { cam: { z: [1.06, 1.0] }, music: 'm_sad', amb: 'amb_night', sfx: [{ id: 'baby', at: 1.4, vol: 0.4 }] },
    'ระหว่างที่นายมากไม่อยู่ นางนากเจ็บท้องคลอด', 'แต่การคลอดครั้งนั้นไม่ราบรื่น', 'นางนากและลูกในท้องเสียชีวิตทั้งคู่'),

  // ================= CH2: THE RETURN =================
  S('road_dusk', { cam: { z: [1.0, 1.06] }, music: 'm_tension', amb: 'amb_night', actors: [A('mak', [300, 900], 1080, 1.3, { walk: true, eyes: 'happy' })] },
    'หลายเดือนต่อมา นายมากเดินทางกลับบ้าน', 'ระหว่างทาง ชาวบ้านที่เจอเขาต่างพากันหลบหน้า', 'บางคนพยายามจะบอกอะไรบางอย่าง แต่ก็พูดไม่ออก'),
  S('house_night', { cam: { z: [1.0, 1.08] }, amb: 'amb_room', sfx: [{ id: 'lullaby', at: 2.2, vol: 0.3 }], actors: [A('mak', 760, 1080, 1.3, { eyes: 'happy', mouth: 'smile' }), ghostNak(1120, { flip: true })] },
    'พอถึงบ้าน นางนากก็ออกมารอรับ อุ้มลูกน้อยไว้ในอ้อมแขน', nak('พี่มาก กลับมาแล้วเหรอ'), mak('พี่กลับมาแล้ว ต่อไปนี้จะไม่ไปไหนอีกแล้ว'),
    'นายมากดีใจมาก ไม่ได้สังเกตเลยว่า บ้านทั้งหลังเย็นยะเยือกผิดปกติ'),
  S('house_dusk', { cam: { z: [1.0, 1.06] }, amb: 'amb_canal', actors: [A('mak', 1300, 1080, 1.3, { flip: true }), A('villager', 600, 1080, 1.2, { eyes: 'worried' }), A('villager2', 860, 1080, 1.15, { eyes: 'worried' })] },
    'ชาวบ้านหลายคนพยายามเตือนนายมาก ว่าเมียของเขาตายไปแล้ว', 'แต่นายมากไม่เชื่อ เพราะเขาเห็นกับตาว่านางนากยังอยู่ดี', 'ส่วนใครที่ไปพูดเรื่องนี้ ตกกลางคืนก็มักถูกหลอกจนขวัญหาย'),

  // ================= CH3: THE LIME =================
  S('card', { rule: ['ฉากที่ทุกคนจำได้', 'มะนาวที่ตกลงไป\nใต้ถุนบ้าน'], sfx: [{ id: 'page', at: 0 }, { id: 'drop', at: 1.0, vol: 0.5 }], hold: 2.2, music: 'm_tension' }),
  S('house_night', { cam: { z: [1.0, 1.1], f: [1100, 640] }, amb: 'amb_room', sfx: [{ id: 'drop', at: 0.8, vol: 0.6 }, { id: 'creak', at: 3.0, vol: 0.5 }], actors: [ghostNak(1100, { eyes: 'dot' })] },
    'วันหนึ่ง นางนากกำลังตำน้ำพริกอยู่บนเรือน', 'มะนาวลูกหนึ่งหล่นลอดร่องพื้นกระดาน ลงไปใต้ถุนบ้าน', 'นางนากไม่ได้เดินลงไปเก็บ แต่ยื่นมือลอดพื้นลงไป ยาวลงไปจนถึงพื้นดิน'),
  S('house_night', { cam: { z: [1.1, 1.2], f: [700, 600] }, dof: true, sfx: [{ id: 'hit', at: 0.6, vol: 0.7 }, { id: 'run', at: 3.2, vol: 0.6 }], actors: [A('mak', 700, 1080, 1.3, { eyes: 'wide', mouth: 'o', sweat: true })] },
    'นายมากแอบเห็นเข้าพอดี', 'เขาจึงรู้ความจริงว่า เมียที่อยู่ด้วยกันมาตลอด ไม่ใช่คนอีกแล้ว', 'คืนนั้นนายมากแกล้งทำเป็นลงไปทำธุระใต้ถุนบ้าน แล้ววิ่งหนีออกไปสุดชีวิต'),
  S('yard_night', { cam: { z: [1.0, 1.08] }, amb: 'amb_night', sfx: [{ id: 'run', at: 0.3, vol: 0.6 }], actors: [A('mak', [1700, 900], 1080, 1.3, { walk: true, flip: true, eyes: 'wide', sweat: true }), ghostNak(300, { op: 0.5 })] },
    'นางนากตามมาติด ๆ', nak('พี่มาก จะไปไหน อย่าทิ้งนากไป'),
    'นายมากวิ่งไปหลบในวัด เพราะเชื่อกันว่าผีเข้าไปในเขตวัดไม่ได้'),

  // ================= CH4: ENDINGS =================
  S('wat_night', { cam: { z: [1.0, 1.08] }, music: 'm_sad', amb: 'amb_night', sfx: [{ id: 'bell', at: 1.0, vol: 0.5 }], actors: [ghostNak(400, { eyes: 'sad', mouth: 'frown' })] },
    'ตอนจบของตำนาน แต่ละสำนวนเล่าไว้ไม่เหมือนกัน', 'สำนวนที่รู้จักกันมาก เล่าว่ามีผู้มีวิชาจับวิญญาณของนางนากใส่หม้อ แล้วถ่วงน้ำไว้', 'แต่ภายหลังก็มีคนเก็บหม้อขึ้นมาเปิดออกโดยไม่รู้ตัว'),
  S('wat_night', { cam: { z: [1.08, 1.16], f: [600, 600] }, dof: true, actors: [ghostNak(520, { eyes: 'closed', mouth: 'flat' })] },
    'อีกสำนวนหนึ่งเล่าว่า มีพระเกจิชื่อดังมาเทศนาจนนางนากยอมไปผุดไปเกิด', 'และขอให้วิญญาณของนางได้อยู่ในความดูแลของวัด', 'ตอนจบแบบนี้ ทำให้เรื่องผีที่น่ากลัว กลายเป็นเรื่องความรักที่น่าเห็นใจ'),

  // ================= CH5: ORIGINS =================
  S('card', { rule: ['แล้วเรื่องนี้มาจากไหน', 'ตำนาน เรื่องเล่า\nหรือเรื่องจริง?'], sfx: [{ id: 'page', at: 0 }], hold: 2.2, music: 'm_doc' }),
  S('river_dusk', { cam: { z: [1.0, 1.06] }, amb: 'amb_canal' },
    'เรื่องแม่นาคเป็นเรื่องเล่าปากต่อปากในย่านพระโขนงมานาน', 'หลักฐานการแสดงที่เก่าที่สุดที่มีบันทึกไว้ คือละครร้องเรื่อง อีนากพระโขนง ที่เล่นในปี 2455', 'หลังจากนั้น เรื่องนี้ก็ถูกทำเป็นละคร ภาพยนตร์ และเพลง อีกหลายสิบเวอร์ชัน'),
  S('house_dusk', { cam: { z: [1.06, 1.0] }, amb: 'amb_canal', actors: [A('villager2', 960, 1080, 1.25, { eyes: 'determined' })] },
    'นักค้นคว้าบางคนเชื่อว่า นางนากอาจเป็นผู้หญิงที่มีตัวตนจริง ซึ่งเสียชีวิตตอนคลอดลูก', 'แต่เรื่องผีหลอกนั้น เป็นสิ่งที่ถูกเล่าเติมแต่งเพิ่มขึ้นมาทีหลัง', 'แม้แต่ชื่อสามีของนางนาก ในแต่ละสำนวนก็ยังเรียกไม่ตรงกัน'),
  S('house_night', { cam: { z: [1.0, 1.06] }, amb: 'amb_night' },
    'นักวิชาการบางคนมองว่า ตำนานนี้สะท้อนความกลัวของคนสมัยก่อน', 'การคลอดลูกเป็นเรื่องเสี่ยงชีวิตมาก และผู้ชายหลายคนต้องจากบ้านไปทำงานรับใช้ทางราชการนาน ๆ', 'ความรักที่ไม่อยากพรากจากกัน จึงกลายมาเป็นเรื่องผีที่คนจดจำไม่รู้ลืม'),

  // ================= OUTRO =================
  S('wat', { cam: { z: [1.0, 1.1] }, music: 'm_love', amb: 'amb_wat', sfx: [{ id: 'chimes', at: 0.6, vol: 0.5 }], actors: [A('pilgrim', 1300, 1080, 1.25, { flip: true, eyes: 'closed' })] },
    'ปัจจุบัน ศาลแม่นาคตั้งอยู่ในวัดมหาบุศย์ ย่านพระโขนง', 'คนนิยมนำชุดไทยและของเล่นเด็กไปถวาย', 'บางคนไปขอพรเรื่องความรัก บางคนไปขอให้จับใบดำตอนเกณฑ์ทหาร'),
  S('wat', { cam: { z: [1.1, 1.2], f: [500, 600] }, dof: true },
    'ไม่ว่าแม่นาคจะมีตัวตนจริงหรือไม่', 'เรื่องของผู้หญิงที่รอสามีกลับบ้าน จนแม้ตายไปแล้วก็ยังไม่ยอมจากไป', 'ก็ยังเป็นตำนานที่คนไทยเล่าต่อกันมา มากกว่าร้อยปี'),
  S('card', { endcard: true, hold: 1.0 },
    'ถ้าคุณเป็นนายมาก รู้ความจริงแล้ว จะหนีไป หรืออยู่กับแม่นาคต่อ', 'คอมเมนต์บอกกันได้เลย'),
  S('black', { hold: 3, sfx: [{ id: 'bell', at: 0.4, vol: 0.5 }] }),
];
