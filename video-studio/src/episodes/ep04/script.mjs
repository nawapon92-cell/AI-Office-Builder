// Episode 4: "กฎ 7 ข้อ ของตลาดนัดตอนตีสาม" — fictional Thai folk-horror story (non-graphic).
// Same shot format as ep01–ep03: S(location, spec, ...lines). A line can be a string (narrator),
// { t, who } to animate that actor's mouth, or { t, voice: 'yai' } for the eerie female voice.

export const META = {
  title: 'กฎ 7 ข้อ ของตลาดนัดตอนตีสาม',
  disclaimer: 'เรื่องนี้เป็นเรื่องแต่ง ตัวละคร สถานที่ และตลาดไม่มีอยู่จริง',
  endcard: ['ถ้าเป็นคุณ', 'จะรอดออกจากตลาดได้ไหม?'],
  fps: 30,
};

// ---- sound design library (ElevenLabs Sound Effects). Shared prompts reuse earlier cached files. ----
export const SFX = {
  amb_road:   { prompt: 'interior of an old car driving on a countryside road, steady engine hum and road noise, windows slightly open', dur: 15, loop: true },
  amb_night:  { prompt: 'empty countryside road at night, crickets, frogs in rice fields, light wind, no music', dur: 22, loop: true },
  amb_market: { prompt: 'eerie quiet night market in an open field, soft creaking of hanging paper lanterns, faint unintelligible murmurs far away, crickets, light wind, no music', dur: 22, loop: true },
  amb_wind:   { prompt: 'strong night wind blowing through trees and an open wooden pavilion, leaves rustling, eerie, no music', dur: 20, loop: true },
  amb_dawn:   { prompt: 'countryside at dawn, birds waking up, distant rooster, calm, no music', dur: 20, loop: true },
  car_stop:   { prompt: 'old car slowing down on gravel and engine turning off', dur: 4 },
  car_fail:   { prompt: 'old car engine cranking and failing to start twice, clicking, at night', dur: 4 },
  car_start:  { prompt: 'old car engine cranking then roaring to life and driving away quickly on gravel', dur: 4 },
  door:       { prompt: 'two car doors opening and closing at night', dur: 2.5 },
  coin_drop:  { prompt: 'a single small coin dropped on a tiled floor, rolling briefly', dur: 2 },
  leaves:     { prompt: 'a handful of dry leaves and dirt falling onto the ground, soft rustle', dur: 2 },
  phone:      { prompt: 'an old-fashioned mobile phone ringtone, simple melody, heard from a distance in the dark, muffled', dur: 4 },
  steps:      { prompt: 'slow heavy footsteps on a dirt path following close behind, matching pace, eerie, no music', dur: 6 },
  murmur:     { prompt: 'many faint overlapping whispers in the dark, unintelligible, slowly surrounding the listener', dur: 5 },
  creak:      { prompt: 'paper lanterns swaying and creaking on a rope in the wind', dur: 4 },
  tick:       { prompt: 'a wristwatch ticking then stopping abruptly', dur: 3 },
  whisper:    { prompt: 'faint breathy unintelligible whisper very close behind the listener, eerie', dur: 3 },
  hit:        { prompt: 'deep cinematic horror impact boom with a short reverb tail', dur: 3 },
  riser:      { prompt: 'slow tense horror riser, dissonant strings swelling, ends abruptly', dur: 5 },
  page:       { prompt: 'old paper card flipping onto a wooden table, single soft paper sound', dur: 1.5 },
  title_hit:  { prompt: 'cinematic horror title hit, low boom with whispering reverse swell', dur: 4 },
  rooster:    { prompt: 'a rooster crowing at dawn from a nearby village, single crow', dur: 4 },
  chimes:     { prompt: 'small brass temple bells tinkling in a sudden gust of night wind', dur: 4 },
};

// ---- music cues (ElevenLabs Music); length is filled in from the timeline ----
export const MUSIC = {
  m_mystery: 'slow dark ambient horror underscore, low drone, soft distant bell tones, rural night mood, sparse and quiet, no drums, no vocals',
  m_drive:   'calm late night driving underscore, soft synth pads and slow muted guitar, slightly lonely, sparse, no vocals',
  m_market:  'eerie slow Thai folk underscore, detuned wooden xylophone (ranat) and soft gong, hypnotic and a little wrong, quiet, no vocals',
  m_tension: 'quiet creeping horror tension underscore, low string drones, occasional wooden knocks and dissonant swells, no vocals',
  m_climax:  'intense but restrained horror climax underscore, pulsing low strings, heartbeat drum and wind textures, rising tension, no vocals',
  m_dawn:    'tender relieved ambient piano at dawn, warm pads, calm, with an unsettling low note at the very end, no vocals',
};

// ---- helpers ----
const A = (id, x, y, s = 1.5, o = {}) => ({ id, x, y, s, ...o });
const close = (id, o = {}) => A(id, 960, 1200, 2.7, o);
const S = (loc, spec, ...lines) => ({ loc, ...spec, lines });
const scared = (o = {}) => ({ eyes: 'wide', mouth: 'flat', ...o });
const shadow = (x, y, s, o = {}) => ({ type: 'shadow', x, y, s, op: 0.9, depth: 0.7, ...o });
const car = (o = {}) => ({ type: 'car', x: 1450, y: 930, s: 1.05, depth: 0.9, ...o });
const lantern = (x, y, s = 1.6, o = {}) => ({ type: 'lantern', x, y, s, depth: 0.95, ...o });
const vendor = (id, o = {}) => A(id, 960, 960, 1.7, o); // behind a stall table
const cust = (id, x, o = {}) => A(id, x, 1190, 1.8, { fg: true, ...o }); // customer in front of a stall table
const XS = [420, 700, 960, 1220, 1500];
const five = (y, s, over = {}, order = ['oat', 'jay', 'boss', 'prae', 'ton'], xs = XS) =>
  order.map((id, i) => A(id, xs[i], y, s, { eyes: 'dot', mouth: 'flat', ...(over[id] || {}) }));
const yai = (t, who) => ({ t, voice: 'yai', who });

export const SHOTS = [
  // ================= HOOK =================
  S('road_lanterns', { cam: { z: [1.0, 1.08] }, music: 'm_mystery', amb: 'amb_night' },
    'ถ้าคุณเคยขับรถผ่านทุ่งนาโล่ง ๆ ตอนตีสาม ในคืนที่ไม่มีพระจันทร์', 'แล้วเห็นแสงตะเกียงสีส้ม เรียงกันเป็นแถวอยู่กลางทุ่ง'),
  S('gate', { cam: { z: [1.0, 1.1], f: [960, 400] }, sfx: [{ id: 'creak', at: 0.6, vol: 0.6 }] },
    'คนแก่บางคนจะบอกคุณว่า นั่นคือตลาดนัดคืนเดือนมืด', 'ตลาดที่เปิดแค่คืนเดียวในแต่ละเดือน และไม่ได้เปิดไว้ขายของให้คนเป็น'),
  S('market_dark', { cam: { z: [1.05, 1.15] }, props: [shadow(1300, 900, 0.7, { op: 0.6 })], sfx: [{ id: 'riser', at: 1.0 }] },
    'ถ้าคุณหลงเข้าไป และอยากกลับออกมาให้ได้', 'คุณต้องทำตามกฎเจ็ดข้อ ให้ครบทุกข้อ'),
  S('black', {}, 'เรื่องนี้ เกิดขึ้นกับบอส และเพื่อนอีกสี่คน ในคืนที่พวกเขาหลงทางกลับบ้าน'),
  S('black', { title: true, hold: 3.5, sfx: [{ id: 'title_hit', at: 0 }] }),

  // ================= THE DRIVE =================
  S('road_night', { cam: { z: [1.0, 1.06], p: [0, 0] }, props: [{ type: 'car', x: [-300, 2200], y: 930, s: 1.05 }], music: 'm_drive', amb: 'amb_road' },
    'คืนนั้น ทั้งห้าคนขับรถกลับจากงานบวชลูกพี่ลูกน้องของโอ๊ต ที่ต่างจังหวัด', 'บอสเป็นคนขับ เพราะเป็นคนเดียวที่ไม่ได้ดื่ม'),
  S('road_night', { cam: { z: [1.0, 1.06], p: [0, 0] }, props: [{ type: 'car', x: [2200, -300], y: 930, s: 1.05, flip: true }] },
    'แอปนำทางบอกให้เลี้ยวเข้าทางลัด เป็นถนนลูกรังเส้นเล็ก ตัดผ่านทุ่งนา', 'บอกว่าอีกแค่สิบห้านาที ก็จะถึงทางหลวง'),
  S('road_night', { cam: { z: [1.0, 1.1], f: [1450, 500] }, props: [{ type: 'car', x: [-300, 1300], y: 930, s: 1.05, stop: true }], dof: true },
    'แต่ขับไปเกือบชั่วโมง ทางหลวงก็ยังไม่โผล่มา', 'แล้วบอสก็เห็นต้นจามจุรีใหญ่ ต้นเดิม ที่เขาขับผ่านมาแล้วสองรอบ'),
  S('road_night', { cam: { z: [1.0, 1.05] }, props: [car({ x: 1250 })], actors: [A('boss', 560, 960, 1.3, scared()), A('jay', 820, 960, 1.3, { eyes: 'smug', mouth: 'smile' })], sfx: [{ id: 'car_stop', at: 0.3 }, { id: 'door', at: 2.4, vol: 0.6 }] },
    { t: 'ต้นเดิมจริง ๆ ว่ะ กูจำผ้าแดงที่ผูกโคนต้นได้', who: 'boss' }, 'เจหัวเราะ บอกว่าต้นจามจุรีมันก็หน้าตาเหมือนกันทุกต้นนั่นแหละ'),
  S('road_night', { cam: { z: [1.0, 1.08], f: [700, 560] }, props: [car({ x: 1250 })], actors: [A('prae', 560, 960, 1.3, { eyes: 'worried', mouth: 'flat' }), A('ton', 820, 960, 1.3, { eyes: 'worried', mouth: 'flat' })] },
    'แพรยกโทรศัพท์ขึ้นมาดู สัญญาณหายไปหมดแล้ว', 'นาฬิกาบนจอบอกเวลา ตีสองห้าสิบห้า', 'ส่วนไฟเตือนน้ำมันบนหน้าปัดรถ ก็เพิ่งกะพริบขึ้นมาพอดี'),
  S('road_night', { cam: { z: [1.0, 1.05] }, actors: [A('oat', 1300, 960, 1.4, { eyes: 'determined', mouth: 'flat', armR: 'point' })], props: [car({ x: 1700 })] },
    'ตอนนั้นเอง โอ๊ตก็ชี้ออกไปกลางทุ่ง', { t: 'เฮ้ย ตรงนั้นมีไฟ มีคนอยู่ด้วย', who: 'oat' }),

  // ================= THE LANTERNS =================
  S('road_lanterns', { cam: { z: [1.0, 1.12], f: [650, 600] }, dof: true, music: 'm_mystery', amb: 'amb_night' },
    'ห่างออกไปไม่ถึงร้อยเมตร มีแสงตะเกียงสีส้มเรียงเป็นแถวยาว', 'เหมือนตลาดนัดตอนกลางคืน ทั้งที่ตอนนี้ตีสามแล้ว และรอบ ๆ ไม่มีบ้านคนเลยสักหลัง'),
  S('road_lanterns', { cam: { z: [1.0, 1.06] }, actors: five(960, 1.25, { jay: { eyes: 'smug', mouth: 'smile' }, boss: { eyes: 'worried' }, prae: { eyes: 'worried' } }) },
    { t: 'ไปถามทางกันเถอะ เผื่อมีน้ำมันขวดขายด้วย', who: 'jay' }, 'แพรดึงแขนเสื้อบอสไว้ แล้วกระซิบว่าคืนนี้ไม่มีพระจันทร์เลย', 'แต่สุดท้าย ทั้งห้าคนก็เดินลงไปตามคันนา'),

  // ================= THE GATE =================
  S('gate', { cam: { z: [1.0, 1.06] }, actors: [A('gate', 1560, 980, 1.3, { eyes: 'closed', mouth: 'smile' }), ...five(1000, 1.15, { boss: scared() }, ['oat', 'jay', 'boss', 'prae', 'ton'], [300, 520, 740, 960, 1180])], sfx: [{ id: 'creak', at: 0.5, vol: 0.5 }] },
    'ทางเข้าตลาดเป็นซุ้มไม้ไผ่เก่า ๆ แขวนตะเกียงกระดาษสีแดงไว้ห้าดวง', 'ข้างซุ้มมียายแก่คนหนึ่งนั่งอยู่บนเสื่อ ตาหลับ แต่ยิ้มเหมือนรู้ว่าพวกเขากำลังมา'),
  S('gate', { cam: { z: [1.0, 1.12], f: [1560, 560] }, actors: [A('gate', 1560, 980, 1.3, { eyes: 'closed', mouth: 'smile' })], dof: true },
    yai('หลงทางมาล่ะสิ คืนเดือนมืดทีไร ก็มีคนหลงมาทุกที', 'gate'), yai('ในตลาดนี้ ไม่มีใครขายน้ำมันหรอกลูก แต่ท้ายตลาดมีลุงขายตะเกียง เขารู้ทางออก', 'gate')),
  S('gate', { cam: { z: [1.05, 1.12], f: [1400, 600] }, actors: [A('gate', 1560, 980, 1.3, { eyes: 'closed', mouth: 'smile', armL: 'point' }), A('boss', 1250, 990, 1.3, { eyes: 'worried', mouth: 'flat', armR: 'hold' })] },
    'ยายยื่นใบตองแห้งพับครึ่งให้บอส ข้างในมีลายมือเขียนด้วยถ่าน', yai('อ่านให้ดี แล้วทำตามให้ครบ ถ้าจะกลับบ้านก็ต้องออกไปให้ทันก่อนไก่ขัน', 'gate')),

  // ================= THE RULES =================
  S('card', { rule: [1, 'ห้ามจ่ายด้วยเหรียญหรือแบงก์\nแลกได้ด้วยของที่ติดตัวมาเท่านั้น'], sfx: [{ id: 'page', at: 0 }, { id: 'coin_drop', at: 1.4, vol: 0.4 }], hold: 2.2 },
    'กฎข้อแรก ห้ามจ่ายด้วยเงิน ไม่ว่าจะเหรียญหรือแบงก์', 'ของในตลาดนี้ แลกได้ด้วยของที่ติดตัวมาเท่านั้น'),
  S('card', { rule: [2, 'ห้ามบอกชื่อจริงกับใครในตลาด\nถ้ามีคนถาม ให้ตอบว่า คนผ่านทาง'], sfx: [{ id: 'page', at: 0 }], hold: 2.2 },
    'ข้อสอง ห้ามบอกชื่อจริงของตัวเองกับใครในตลาด', 'ถ้ามีคนถามชื่อ ให้ตอบว่า คนผ่านทาง เท่านั้น'),
  S('card', { rule: [3, 'ห้ามกินหรือดื่มอะไรในตลาด\nต่อให้เขายื่นให้ชิมฟรีก็ห้าม'], sfx: [{ id: 'page', at: 0 }], hold: 2.2 },
    'ข้อสาม ห้ามกินหรือดื่มอะไรในตลาดเด็ดขาด', 'ต่อให้แม่ค้ายื่นให้ชิมฟรี และกลิ่นหอมแค่ไหนก็ตาม'),
  S('card', { rule: [4, 'เดินเฉพาะทางที่มีตะเกียงแขวน\nร้านไหนไม่มีตะเกียง ห้ามเข้าไป'], sfx: [{ id: 'page', at: 0 }, { id: 'creak', at: 1.2, vol: 0.4 }], hold: 2.2 },
    'ข้อสี่ ให้เดินเฉพาะทางที่มีตะเกียงแขวนอยู่', 'ร้านไหนไม่มีตะเกียง ห้ามเข้าไป ต่อให้ได้ยินเสียงคนรู้จักเรียกอยู่ข้างในก็ตาม'),
  S('card', { rule: [5, 'ถ้าเพื่อนหายไป ห้ามตะโกนเรียกชื่อ\nให้กลับไปรอที่ต้นไม้ใหญ่กลางตลาด'], sfx: [{ id: 'page', at: 0 }, { id: 'murmur', at: 1.2, vol: 0.4 }], hold: 2.4 },
    'ข้อห้า ถ้าเพื่อนคนไหนหายไปจากกลุ่ม ห้ามตะโกนเรียกชื่อเขาเด็ดขาด', 'ให้กลับไปรอที่ต้นไม้ใหญ่กลางตลาด แล้วเขาจะเดินกลับมาเอง'),
  S('card', { rule: [6, 'ถ้ามีเสียงเดินตามหลังมาเงียบ ๆ\nห้ามเดินเร็วขึ้น และห้ามวิ่ง'], sfx: [{ id: 'page', at: 0 }, { id: 'steps', at: 1.0, vol: 0.4 }], hold: 2.2 },
    'ข้อหก ถ้าได้ยินเสียงฝีเท้าเดินตามหลังมาเงียบ ๆ', 'ห้ามเดินเร็วขึ้น และห้ามวิ่ง ให้เดินช้า ๆ ต่อไปเหมือนไม่ได้ยิน'),
  S('card', { rule: [7, 'ออกให้ทันก่อนไก่ขัน ทางเดิมที่เข้ามา\nและห้ามหันกลับไปมองตลาด'], sfx: [{ id: 'page', at: 0 }, { id: 'hit', at: 0.3, vol: 0.6 }], hold: 2.8 },
    'และข้อสุดท้าย ต้องออกจากตลาดให้ทันก่อนไก่ขัน ทางเดียวกับที่เข้ามา', 'และห้ามหันกลับไปมองตลาด จนกว่าจะพ้นเขตตลาดไปแล้ว'),

  S('gate', { cam: { z: [1.0, 1.06] }, actors: five(1000, 1.2, { jay: { eyes: 'smug', mouth: 'open' }, boss: scared(), prae: { eyes: 'worried' } }, ['oat', 'jay', 'boss', 'prae', 'ton'], [520, 740, 960, 1180, 1400]) },
    { t: 'ตลาดนัดชาวบ้านธรรมดาป่ะวะ เขาคงทำเป็นเรื่องเล่าหลอกนักท่องเที่ยว', who: 'jay' }, 'แต่พอบอสหันกลับไปจะถามยายอีกครั้ง', 'เสื่อข้างซุ้มก็ว่างเปล่า ไม่มีใครนั่งอยู่ตรงนั้นแล้ว'),

  // ================= INTO THE MARKET =================
  S('market', { cam: { z: [1.0, 1.08] }, actors: five(1010, 1.15, { boss: scared(), jay: { eyes: 'dot', mouth: 'flat' } }, ['oat', 'jay', 'boss', 'prae', 'ton'], [620, 790, 960, 1130, 1300]), music: 'm_market', amb: 'amb_market' },
    'ข้างในตลาดเงียบกว่าที่คิด', 'แม่ค้าพ่อค้าทุกคนสวมงอบ ก้มหน้าอยู่หลังแผง ไม่มีใครตะโกนเรียกลูกค้า ไม่มีใครต่อราคา', 'มีแค่เสียงตะเกียงกระดาษ แกว่งเอี๊ยดอ๊าดอยู่เหนือหัว'),
  S('market', { cam: { z: [1.0, 1.12], f: [400, 560] }, dof: true },
    'ของที่วางขายก็แปลก', 'มีทั้งหวีไม้เก่า ๆ รูปถ่ายขาวดำของคนที่ไม่มีใครรู้จัก รองเท้าแตะข้างเดียว', 'และนาฬิกาอีกหลายสิบเรือน'),
  S('stall_odd', { cam: { z: [1.0, 1.1], f: [960, 760] }, dof: true, sfx: [{ id: 'tick', at: 1.5, vol: 0.6 }] },
    'ต้นสังเกตเห็นก่อนใคร', 'นาฬิกาทุกเรือนบนแผง หยุดเดินที่เวลาเดียวกันหมด คือตีสามตรง'),

  // ================= RULE 1: COINS =================
  S('stall_odd', { cam: { z: [1.0, 1.06] }, actors: [cust('jay', 520, { eyes: 'smug', mouth: 'smile', armR: 'hold' })] },
    'เจหยิบไฟแช็กทองเหลืองอันเล็กขึ้นมาจากแผงหนึ่ง', { t: 'อันนี้สวยดีว่ะ เท่าไหร่ครับ', who: 'jay' }, 'แล้วเขาก็ล้วงเหรียญสิบบาทออกมาจากกระเป๋ากางเกง'),
  S('stall_odd', { cam: { z: [1.05, 1.12], f: [600, 700] }, actors: [cust('jay', 520, { eyes: 'wide', mouth: 'o' }), cust('prae', 1300, { eyes: 'wide', mouth: 'open', armL: 'point' })], sfx: [{ id: 'coin_drop', at: 1.2 }] },
    'แพรตบมือเจทันที เหรียญหลุดมือร่วงลงพื้น', 'เสียงเหรียญกลิ้งดังก้องไปทั้งตลาด'),
  S('market', { cam: { z: [1.08, 1.0] }, props: [shadow(560, 760, 0.45, { op: 0.75 }), shadow(1360, 760, 0.45, { op: 0.75 })], sfx: [{ id: 'hit', at: 0.4, vol: 0.5 }], music: 'm_tension' },
    'แล้วทั้งตลาดก็เงียบกริบ', 'คนขายทุกแผง เงยหน้าขึ้นจากใต้งอบพร้อมกัน แล้วหันมามองที่เจคนเดียว'),
  S('stall_odd', { cam: { z: [1.0, 1.06] }, actors: [cust('jay', 520, scared()), cust('prae', 1300, scared())] },
    'เจรีบวางไฟแช็กคืนที่เดิม แล้วก้มเก็บเหรียญใส่กระเป๋า มือสั่นไปหมด', 'ไม่กี่วินาทีต่อมา ทุกคนในตลาดก็ก้มหน้าลงไปเหมือนเดิม ราวกับไม่มีอะไรเกิดขึ้น', 'แต่ไม่มีใครในกลุ่มกล้าพูดอีกเลยว่า นี่เป็นแค่ตลาดธรรมดา'),

  // ================= RULE 2: NAMES =================
  S('stall_odd', { cam: { z: [1.0, 1.06] }, actors: [vendor('girl', { eyes: 'happy', mouth: 'smile' }), cust('prae', 1500, { eyes: 'dot', mouth: 'flat' })], music: 'm_market' },
    'เดินต่อไปอีกนิด มีแผงหนึ่งที่คนขายไม่ได้สวมงอบ', 'เป็นผู้หญิงสาวผมยาว หน้าตาสะสวย ยิ้มหวานให้แพรอย่างเป็นมิตร'),
  S('stall_odd', { cam: { z: [1.0, 1.12], f: [960, 560] }, actors: [vendor('girl', { eyes: 'happy', mouth: 'smile' })], dof: true },
    yai('น้องสวยจัง หน้าคุ้น ๆ นะจ๊ะ', 'girl'), yai('น้องชื่ออะไรเหรอจ๊ะ', 'girl')),
  S('stall_odd', { cam: { z: [1.05, 1.12], f: [1500, 600] }, actors: [cust('prae', 1500, { eyes: 'dot', mouth: 'open' })], dof: true },
    'แพรเกือบตอบไปแล้ว คำว่า แพ หลุดออกจากปากมาครึ่งคำ', 'แต่เธอนึกถึงใบตองในมือบอสได้ทัน', { t: 'คนผ่านทางค่ะ', who: 'prae' }),
  S('stall_odd', { cam: { z: [1.08, 1.18], f: [960, 520] }, actors: [vendor('girl', { eyes: 'wide', mouth: 'smile', ghost: true, op: 0.9 })], sfx: [{ id: 'whisper', at: 0.4, vol: 0.7 }] },
    'รอยยิ้มของผู้หญิงคนนั้นยังอยู่ แต่ตาของเธอไม่กะพริบอีกเลย', yai('คนผ่านทางทุกคน ก็เคยมีชื่อทั้งนั้นแหละจ้ะ', 'girl'), yai('เดี๋ยวพี่ก็รู้เอง', 'girl')),

  // ================= RULE 3: THE FREE SNACK =================
  S('stall_food', { cam: { z: [1.0, 1.06] }, actors: [vendor('khanom', { eyes: 'happy', mouth: 'smile' }), cust('oat', 1520, { eyes: 'happy', mouth: 'smile' })] },
    'กลิ่นหอมของกะทิกับแป้งไหม้นิด ๆ ลอยมาจากแผงขนมครก', 'โอ๊ตหยุดเดินทันที เพราะมันเป็นกลิ่นเดียวกับขนมครกที่ยายของเขาเคยทำให้กินทุกเช้าวันอาทิตย์'),
  S('stall_food', { cam: { z: [1.0, 1.1], f: [960, 560] }, actors: [vendor('khanom', { eyes: 'happy', mouth: 'smile', armR: 'hold' })], dof: true },
    'ยายคนขายตักขนมครกใส่กระทงใบตอง แล้วยื่นมาให้', yai('ชิมก่อนสิหลาน ยายให้ฟรี ไม่ต้องแลกอะไรทั้งนั้น', 'khanom')),
  S('stall_food', { cam: { z: [1.05, 1.12], f: [1400, 640] }, actors: [cust('oat', 1520, { eyes: 'closed', mouth: 'open', armL: 'point' })] },
    'โอ๊ตยื่นมือไปรับเหมือนโดนสะกด', 'กลิ่นนั้นทำให้เขาคิดถึงยายจนลืมทุกอย่างบนใบตองไปหมด'),
  S('stall_food', { cam: { z: [1.0, 1.06] }, actors: [cust('ton', 1150, { eyes: 'determined', mouth: 'open', armR: 'point' }), cust('oat', 1520, scared())], sfx: [{ id: 'leaves', at: 1.0 }] },
    'ต้นปัดกระทงในมือโอ๊ตทิ้งก่อนที่มันจะถึงปาก', 'กระทงตกลงพื้น แล้วขนมครกที่หกออกมา ก็ไม่ใช่ขนมครกอีกต่อไป', 'มันเป็นแค่ใบไม้แห้ง กับก้อนดินเปียก ๆ ที่ยังมีไอร้อนลอยขึ้นมา'),
  S('stall_food', { cam: { z: [1.08, 1.16], f: [960, 560] }, actors: [vendor('khanom', { eyes: 'closed', mouth: 'smile' })], dof: true },
    'ยายคนขายไม่ได้โกรธเลย แค่ยิ้มแล้วตักขนมกระทงใหม่วางรอไว้', yai('ไม่เป็นไรจ้ะ วันหลังค่อยมาใหม่ ยายรอได้', 'khanom')),

  // ================= RULE 4 + 5: JAY GOES MISSING =================
  S('market_dark', { cam: { z: [1.0, 1.06] }, actors: five(1010, 1.15, { boss: scared(), oat: { eyes: 'sad' } }, ['oat', 'jay', 'boss', 'prae', 'ton'], [620, 790, 960, 1130, 1300]), music: 'm_tension', amb: 'amb_wind' },
    'ยิ่งเดินลึกเข้าไป ตะเกียงก็ยิ่งห่างกันขึ้นเรื่อย ๆ', 'จนบางช่วงของทางเดิน มืดสนิทเป็นหย่อม ๆ'),
  S('dark_stall', { cam: { z: [1.0, 1.1], f: [960, 560] }, sfx: [{ id: 'phone', at: 0.8, vol: 0.7 }] },
    'ตรงหัวมุมทางเดิน มีแผงหนึ่งที่ไม่มีตะเกียงแขวนอยู่เลย', 'และจากในความมืดของแผงนั้น ก็มีเสียงริงโทนโทรศัพท์ดังขึ้น', 'เป็นริงโทนเพลงเก่า ที่เจตั้งไว้สำหรับเบอร์ของแม่เขาคนเดียว'),
  S('dark_stall', { cam: { z: [1.0, 1.05] }, actors: [A('jay', [1300, 980], 1060, 1.3, { eyes: 'closed', mouth: 'flat', walk: true, flip: true })] },
    'เจหยุดเดิน ทั้งที่โทรศัพท์ในกระเป๋าเขาไม่มีสัญญาณมาตั้งแต่บนถนน', 'บอสหันไปพูดกับแพรแค่ไม่กี่วินาที'),
  S('market_dark', { cam: { z: [1.0, 1.06] }, actors: five(1010, 1.15, { boss: scared(), oat: scared(), prae: scared(), ton: scared() }, ['oat', 'boss', 'prae', 'ton'], [700, 900, 1100, 1300]), sfx: [{ id: 'hit', at: 0.6, vol: 0.5 }] },
    'พอหันกลับมาอีกที เจก็หายไปแล้ว'),
  S('market_dark', { cam: { z: [1.08, 1.16], f: [900, 600] }, actors: [close('boss', { eyes: 'wide', mouth: 'open' })], dof: true },
    'บอสสูดหายใจเข้าเต็มปอด เตรียมจะตะโกนเรียกชื่อเพื่อน', 'เจ', 'คำนั้นยังไม่ทันหลุดออกจากปาก แพรก็เอามือปิดปากเขาไว้แน่น'),
  S('market_dark', { cam: { z: [1.0, 1.08] }, props: [shadow(420, 800, 0.5, { op: 0.5, eyes: false }), shadow(1500, 800, 0.5, { op: 0.5, eyes: false })], actors: [A('prae', 860, 1010, 1.3, { eyes: 'wide', mouth: 'flat', armR: 'point' }), A('boss', 1060, 1010, 1.3, scared())], sfx: [{ id: 'murmur', at: 0.6 }] },
    'แล้วทั้งคู่ก็ได้ยินเสียงกระซิบแผ่ว ๆ ดังขึ้นรอบตัว จากทุกแผงในตลาด', 'เหมือนคนเป็นร้อยกำลังกลั้นหายใจ รอฟังอะไรบางอย่างอยู่', 'รอฟังชื่อ'),

  S('big_tree', { cam: { z: [1.0, 1.06] }, actors: [A('oat', 620, 1030, 1.3, scared()), A('boss', 860, 1030, 1.3, scared()), A('prae', 1080, 1030, 1.3, { eyes: 'worried', mouth: 'flat' }), A('ton', 1300, 1030, 1.3, { eyes: 'worried', mouth: 'flat' })], amb: 'amb_market' },
    'ทั้งสี่คนทำตามกฎข้อห้า', 'เดินกลับไปที่ต้นจามจุรียักษ์กลางตลาด ต้นที่มีผ้าสามสีผูกไว้รอบโคน แล้วยืนรอ', 'ไม่มีใครพูดอะไรเลย'),
  S('big_tree', { cam: { z: [1.0, 1.1], f: [960, 400] }, dof: true },
    'หนึ่งนาที ห้านาที สิบนาที', 'บอสเริ่มคิดว่ากฎข้อนี้อาจจะผิด และเพื่อนของเขาอาจจะไม่กลับมาอีกแล้ว'),
  S('big_tree', { cam: { z: [1.0, 1.06] }, actors: [A('jay', [1800, 1400], 1030, 1.3, { eyes: 'closed', mouth: 'flat', walk: true, flip: true }), A('boss', 860, 1030, 1.3, { eyes: 'wide', mouth: 'o' }), A('prae', 1080, 1030, 1.3, scared())], sfx: [{ id: 'riser', at: 0.5, vol: 0.6 }] },
    'จนกระทั่งมีเงาคนเดินออกมาจากความมืด ช้า ๆ', 'มันคือเจ ตาเหม่อลอย โทรศัพท์ยังกำอยู่ในมือ'),
  S('big_tree', { cam: { z: [1.0, 1.1], f: [1400, 600] }, actors: [close('jay', { eyes: 'sad', mouth: 'flat', x: 1400 })], dof: true },
    { t: 'ข้างในนั้นมีคนนั่งอยู่เต็มเลย ทุกคนหันหน้าเข้าผนัง', who: 'jay' }, { t: 'แล้วมีคนหนึ่งหันมาถามกูว่า ชื่ออะไร', who: 'jay' }, { t: 'ถ้าตอนนั้นมีใครตะโกนเรียกชื่อกู กูคงขานรับไปแล้ว', who: 'jay' }),
  S('big_tree', { cam: { z: [1.0, 1.06] }, actors: five(1030, 1.2, { jay: { eyes: 'sad' }, boss: { eyes: 'sad' } }, ['oat', 'jay', 'boss', 'prae', 'ton'], [520, 740, 960, 1180, 1400]) },
    'เจเปิดโทรศัพท์ให้ทุกคนดู', 'ในประวัติการโทร ไม่มีสายเรียกเข้าจากแม่เลยสักสาย', 'และนาฬิกาบนจอ ยังค้างอยู่ที่ตีสามตรง'),

  // ================= RULE 6: FOOTSTEPS =================
  S('market_dark', { cam: { z: [1.0, 1.06], p: [0, 0] }, actors: five(1010, 1.1, { boss: scared() }, ['oat', 'jay', 'boss', 'prae', 'ton'], [520, 690, 860, 1030, 1200]), music: 'm_climax', sfx: [{ id: 'steps', at: 1.4, vol: 0.8 }] },
    'ทั้งห้าคนรีบเดินต่อไปยังท้ายตลาด เพื่อหาลุงขายตะเกียง', 'แล้วบอสก็ได้ยินเสียงฝีเท้าหนัก ๆ ดังขึ้นข้างหลัง'),
  S('market_dark', { cam: { z: [1.0, 1.08] }, props: [shadow(1650, 960, 1.0, { op: 0.85 })], actors: five(1010, 1.1, { boss: scared(), ton: scared() }, ['oat', 'jay', 'boss', 'prae', 'ton'], [320, 490, 660, 830, 1000]), sfx: [{ id: 'steps', at: 0.4 }] },
    'มันเดินตามมาจังหวะเดียวกับพวกเขาเป๊ะ', 'พวกเขาก้าว มันก้าว พวกเขาหยุด มันหยุด', 'เงาของมันยาวจนทาบมาถึงเท้าของบอส'),
  S('market_dark', { cam: { z: [1.05, 1.12], f: [1000, 600] }, actors: [A('ton', 960, 1010, 1.5, scared()), A('oat', 760, 1010, 1.5, { eyes: 'determined', mouth: 'open', armR: 'hold' })], dof: true },
    'ต้นเริ่มก้าวยาวขึ้น ทำท่าจะวิ่ง', 'โอ๊ตคว้าแขนเขาไว้ แล้วกระซิบเสียงสั่น', { t: 'ข้อหก ห้ามวิ่ง', who: 'oat' }),
  S('market_dark', { cam: { z: [1.08, 1.16] }, props: [shadow(1250, 980, 1.1, { op: 0.9 })], actors: [A('boss', 900, 1010, 1.5, { eyes: 'closed', mouth: 'wavy' })], sfx: [{ id: 'whisper', at: 0.8 }] },
    'ทั้งห้าคนเดินช้า ๆ ต่อไป ทีละก้าว ทีละก้าว', 'บอสรู้สึกถึงลมหายใจเย็น ๆ รดต้นคอ ใกล้จนได้ยินเสียงฟืดฟาด', 'เขากัดฟันไว้แน่น แล้วเดินต่อไปช้า ๆ ทั้งที่ขาแทบจะไม่มีแรง'),
  S('lantern_shop', { cam: { z: [1.06, 1.0] }, actors: [vendor('lung', { eyes: 'closed', mouth: 'smile' })], sfx: [{ id: 'chimes', at: 0.6, vol: 0.5 }] },
    'จนกระทั่งแสงตะเกียงหลายร้อยดวง สาดเข้ามาเต็มตา', 'พวกเขามาถึงร้านสุดท้ายของตลาดแล้ว', 'และเสียงฝีเท้าข้างหลัง ก็หยุดอยู่ตรงขอบแสงพอดี ไม่ตามเข้ามาอีก'),

  // ================= THE LANTERN SELLER =================
  S('lantern_shop', { cam: { z: [1.0, 1.1], f: [960, 560] }, actors: [vendor('lung', { eyes: 'closed', mouth: 'smile' })], dof: true, music: 'm_mystery' },
    'ลุงแก่ใส่หมวกสานนั่งอยู่หลังแผง หลับตาเหมือนยายที่ซุ้มประตู', 'ลุงพูดขึ้นมาก่อนที่ใครจะทันได้ถาม', { t: 'หลงมาห้าคน ยังครบห้าคนอยู่ เก่งมาก', who: 'lung' }),
  S('lantern_shop', { cam: { z: [1.0, 1.06] }, actors: [vendor('lung', { eyes: 'closed', mouth: 'smile', x: 1300 }), cust('boss', 560, { eyes: 'worried', mouth: 'flat' })] },
    { t: 'ตลาดนี้ไม่ได้ขายของให้คน ขายให้คนที่ยังไปไม่ถึงที่ของตัวเอง', who: 'lung' }, { t: 'คนเป็นที่หลงเข้ามา ถ้าอยากออก ต้องมีตะเกียงนำทาง', who: 'lung' }, { t: 'แต่ตะเกียงของข้า ต้องแลกด้วยของที่มีค่ากับตัวเองจริง ๆ', who: 'lung' }),
  S('lantern_shop', { cam: { z: [1.05, 1.12], f: [560, 700] }, actors: [cust('boss', 560, { eyes: 'sad', mouth: 'flat', armR: 'hold' })], dof: true, sfx: [{ id: 'tick', at: 1.6, vol: 0.7 }] },
    'บอสก้มมองข้อมือตัวเอง', 'นาฬิกาเรือนเก่าที่พ่อให้เป็นของขวัญวันเรียนจบ เป็นของชิ้นเดียวที่เขาไม่เคยถอดออกเลย', 'เขาถอดมันวางลงบนแผง'),
  S('lantern_shop', { cam: { z: [1.0, 1.08], f: [1300, 560] }, actors: [vendor('lung', { eyes: 'happy', mouth: 'smile', x: 1300, armR: 'hold' })], props: [lantern(1180, 900, 2.2)] },
    'ลุงยื่นตะเกียงกระดาษสีแดงดวงเล็กให้บอส', { t: 'ถือไว้ให้สว่างตลอดทาง เดินกลับทางเดิม ไปที่ประตู', who: 'lung' }, { t: 'จำไว้ ห้ามหันกลับมามอง จนกว่าจะพ้นเขตตลาด', who: 'lung' }),

  // ================= RULE 7: THE WAY OUT =================
  S('market', { cam: { z: [1.0, 1.08] }, props: [lantern(1010, 900, 1.6)], actors: five(1010, 1.15, { boss: { eyes: 'determined', mouth: 'flat' } }, ['oat', 'jay', 'boss', 'prae', 'ton'], [620, 790, 960, 1130, 1300]), music: 'm_tension', amb: 'amb_market' },
    'ทั้งห้าคนเดินย้อนกลับไปตามทางเดิม บอสถือตะเกียงนำหน้า', 'ตลอดทาง แม่ค้าทุกแผงเงยหน้าขึ้นมองตามพวกเขา แต่ไม่มีใครขยับออกจากแผง'),
  S('market', { cam: { z: [1.05, 1.12], f: [960, 500] }, lightsOff: { at: 3.0 }, sfx: [{ id: 'murmur', at: 0.6, vol: 0.8 }, { id: 'hit', at: 3.0, vol: 0.4 }] },
    'แล้วเสียงข้างหลังก็เริ่มเรียก', yai('คนผ่านทาง อยู่ต่ออีกหน่อยสิ'), yai('ขนมครกยังร้อนอยู่เลยนะหลาน'), 'ตะเกียงข้างหลังพวกเขา เริ่มดับลงทีละดวง ทีละดวง'),
  S('gate', { cam: { z: [1.0, 1.08] }, props: [lantern(1010, 900, 1.6)], actors: five(1000, 1.15, { boss: { eyes: 'determined' }, oat: scared({ eyes: 'sad' }) }, ['oat', 'jay', 'boss', 'prae', 'ton'], [620, 790, 960, 1130, 1300]), sfx: [{ id: 'whisper', at: 1.4 }] },
    'พอถึงซุ้มประตู ก็มีเสียงหนึ่งดังขึ้นข้างหลังโอ๊ต ชัดกว่าเสียงอื่นทั้งหมด', yai('หลานรัก หันมาหายายหน่อยสิ'), 'โอ๊ตชะงัก ไหล่ของเขาเริ่มหมุนตามเสียงนั้น'),
  S('gate', { cam: { z: [1.05, 1.12], f: [760, 600] }, props: [lantern(1010, 900, 1.6)], actors: [A('oat', 760, 1000, 1.4, { eyes: 'closed', mouth: 'flat' }), A('ton', 1000, 1000, 1.4, { eyes: 'determined', mouth: 'open', armL: 'point' })], dof: true },
    'ต้นจับหัวไหล่เพื่อนแล้วดันให้หันกลับไปข้างหน้า', { t: 'ไม่ใช่ยายมึง ยายมึงไปดีแล้ว อย่าหัน', who: 'ton' }, 'โอ๊ตหลับตาแน่น แล้วก้าวพ้นซุ้มประตูออกไป'),
  S('road_night', { cam: { z: [1.0, 1.06] }, props: [car({ x: 1250 })], actors: [A('boss', 640, 960, 1.3, { eyes: 'determined', mouth: 'flat' })], amb: 'amb_wind', sfx: [{ id: 'door', at: 0.4 }, { id: 'car_fail', at: 2.2 }] },
    'ทั้งห้าคนวิ่งข้ามคันนาไปถึงรถ บอสบิดกุญแจ', 'เครื่องยนต์ครางแล้วดับ ครั้งที่หนึ่ง ครั้งที่สอง'),
  S('road_night', { cam: { z: [1.05, 1.12], f: [1250, 700] }, props: [car({ x: 1250 })], dof: true, sfx: [{ id: 'rooster', at: 0.8 }, { id: 'car_start', at: 2.8 }] },
    'แล้วเสียงไก่ขันตัวแรกก็ดังขึ้นจากที่ไหนสักแห่ง', 'เครื่องยนต์ติดพอดี'),
  S('road_night', { cam: { z: [1.0, 1.06] }, props: [{ type: 'car', x: [1250, 2400], y: 930, s: 1.05 }] },
    { t: 'บอส ออกรถเลย เร็ว!', who: 'oat' }, 'โอ๊ตตะโกนลั่นรถ', 'บอสเหยียบคันเร่งจนสุด'),
  S('mirror', { cam: { z: [1.0, 1.1], f: [960, 260] }, sfx: [{ id: 'riser', at: 1.0 }] },
    'และในวินาทีนั้น ด้วยความเคยชิน', 'บอสเหลือบตามองกระจกมองหลัง', 'ตะเกียงทุกดวงในตลาดสว่างขึ้นมาอีกครั้ง และที่ซุ้มประตู มีใครบางคนยืนโบกมือให้เขา'),

  // ================= DAWN =================
  S('store_dawn', { cam: { z: [1.0, 1.06], p: [-30, 0] }, props: [car({ x: 1550, y: 950 })], actors: [A('jay', 600, 960, 1.25, { eyes: 'happy', mouth: 'smile' }), A('prae', 860, 960, 1.25, { eyes: 'dot', mouth: 'smile' })], music: 'm_dawn', amb: 'amb_dawn' },
    'ยี่สิบนาทีต่อมา พวกเขาก็ออกมาถึงทางหลวง แล้วจอดรถที่ปั๊มน้ำมันแห่งแรกที่เจอ', 'สัญญาณโทรศัพท์กลับมาครบทุกเครื่อง', 'เจเดินเข้าร้านไปซื้อกาแฟ แล้วจ่ายด้วยเหรียญสิบบาทเหรียญเดิม หัวเราะทั้งที่มือยังสั่น'),
  S('store_dawn', { cam: { z: [1.0, 1.08] }, props: [car({ x: 1550, y: 950 })], actors: [A('oat', 520, 960, 1.25, { eyes: 'sad', mouth: 'smile' }), A('ton', 780, 960, 1.25, { eyes: 'happy', mouth: 'smile' }), A('boss', 1100, 960, 1.25, { eyes: 'closed', mouth: 'smile' })] },
    'ไม่มีใครพูดถึงตลาดนั้นอีก', 'โอ๊ตบอกแค่ว่า กลับไปเขาจะไปไหว้ยายที่วัดสักหน่อย', 'บอสยืนพิงรถ หายใจได้เต็มปอดเป็นครั้งแรกตั้งแต่ตีสาม'),

  // ================= TWIST =================
  S('watch', { cam: { z: [1.0, 1.12], f: [970, 810] }, music: 'm_tension', sfx: [{ id: 'hit', at: 2.2, vol: 0.5 }] },
    'จนกระทั่งเขายกมือขึ้นมาขยี้ตา', 'นาฬิกาของพ่อ ที่เขาวางแลกตะเกียงไว้บนแผง', 'กลับมาอยู่บนข้อมือของเขาอีกครั้ง หยุดเดินที่ตีสามตรง'),
  S('road_night', { cam: { z: [1.0, 1.1], f: [1250, 700] }, props: [car({ x: 1250 }), lantern(1250, 830, 1.2, { depth: 0.95 })], dof: true },
    'บอสเปิดประตูหลังรถ', 'บนเบาะหลัง มีตะเกียงกระดาษสีแดงดวงเล็กวางอยู่', 'ที่หูหิ้วมีใบตองแห้งผูกไว้ เขียนด้วยลายมือถ่านแบบเดียวกับใบกฎ'),
  S('card', { rule: ['ใบตองที่ผูกกับตะเกียง', 'ขอบใจที่แวะมานะ คุณบอส\nเดือนมืดหน้า ตลาดเปิดรอ'], sfx: [{ id: 'page', at: 0 }, { id: 'whisper', at: 1.6, vol: 0.6 }], hold: 2.6 },
    'ขอบใจที่แวะมานะ คุณบอส', 'เดือนมืดหน้า ตลาดเปิดรอ'),
  S('market_dark', { cam: { z: [1.0, 1.1] }, props: [shadow(960, 900, 0.8, { op: 0.6 })] },
    'บอสนึกย้อนไปถึงตอนที่อยู่ในรถ', 'โอ๊ตตะโกนเรียกชื่อเขาดังลั่น ตอนที่รถยังจอดอยู่ข้างตลาด', 'และเขาเองก็หันไปมองตลาดผ่านกระจกมองหลัง ก่อนจะพ้นเขตตลาด'),
  S('black', { sfx: [{ id: 'tick', at: 0.6, vol: 0.6 }] },
    'อีกยี่สิบเก้าวัน จะเป็นคืนเดือนมืดครั้งต่อไป', 'และตั้งแต่เช้าวันนั้น ไม่ว่าบอสจะขับรถไปที่ไหน', 'แอปนำทางก็จะขึ้นเส้นทางลัดเส้นเดิม ทุกครั้ง'),
  S('road_lanterns', { cam: { z: [1.0, 1.1] } },
    'ถ้าคืนไหนคุณขับรถผ่านทุ่งนา แล้วเห็นแสงตะเกียงสีส้มเรียงเป็นแถว', 'อย่าจอด', 'และถ้ามีใครถามชื่อคุณ ตอบไปว่า คนผ่านทาง'),

  // ================= OUTRO =================
  S('card', { endcard: true, hold: 1.0 },
    'แล้วถ้าเป็นคุณ จะรอดออกจากตลาดได้ไหม', 'กฎข้อไหนที่คุณคิดว่าทำตามยากที่สุด คอมเมนต์บอกกันหน่อยนะ', 'ส่วนคืนนี้ ถ้ามีคนแปลกหน้าถามชื่อคุณตอนดึก', 'ลองคิดดูก่อนนะ ว่าเขาอยากรู้ไปทำไม'),
  S('black', { hold: 3, sfx: [{ id: 'creak', at: 0.3, vol: 0.6 }] }),
];
