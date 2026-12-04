// Episode 5: "กฎ 7 ข้อ ของหอพักบนดอย" — fictional Thai folk-horror story (non-graphic).
// Same shot format as ep01–ep04: S(location, spec, ...lines). A line can be a string (narrator),
// { t, who } to animate that actor's mouth, or { t, voice: 'yai' } for the eerie female voice.

export const META = {
  title: 'กฎ 7 ข้อ ของหอพักบนดอย',
  disclaimer: 'เรื่องนี้เป็นเรื่องแต่ง ตัวละคร สถานที่ และโรงเรียนไม่มีอยู่จริง',
  endcard: ['ถ้าเป็นคุณ', 'จะตอบว่าจำได้ หรือจำไม่ได้?'],
  fps: 30,
};

// ---- sound design library (ElevenLabs Sound Effects). Shared prompts reuse earlier cached files. ----
export const SFX = {
  amb_mount:  { prompt: 'cool mountain afternoon, wind through pine trees, distant birds, very calm, no music', dur: 22, loop: true },
  amb_dorm:   { prompt: 'quiet old wooden dormitory at night, faint buzzing fluorescent tube, soft wind against windows, distant crickets, no music', dur: 22, loop: true },
  amb_fog:    { prompt: 'thick mountain fog at night, muffled low wind, dripping water, eerie silence, no music', dur: 22, loop: true },
  amb_dawn:   { prompt: 'countryside at dawn, birds waking up, distant rooster, calm, no music', dur: 20, loop: true },
  bell:       { prompt: 'old school hand bell ringing in a hallway, three times', dur: 3 },
  switch:     { prompt: 'old light switch clicked off in a quiet room', dur: 1 },
  steps:      { prompt: 'slow soft footsteps walking on an old wooden floor in a hallway outside a door, creaking boards', dur: 5 },
  knock:      { prompt: 'three polite knocks on a wooden dormitory door at night', dur: 2.5 },
  sob:        { prompt: 'faint muffled sobbing of a girl behind a closed bathroom stall door, echoing tiles, eerie', dur: 5 },
  drip:       { prompt: 'single water drops falling from a tap into a sink in an empty tiled bathroom', dur: 4 },
  tap_glass:  { prompt: 'fingers tapping slowly on a window glass three times, then a hand pressed on the glass', dur: 3 },
  latch:      { prompt: 'old metal window latch rattling as someone tries to open it from outside', dur: 3 },
  creak_bed:  { prompt: 'old metal bunk bed creaking as someone turns over', dur: 2 },
  bus:        { prompt: 'old bus engine idling and pulling away on a mountain road', dur: 5 },
  whisper:    { prompt: 'faint breathy unintelligible whisper very close behind the listener, eerie', dur: 3 },
  hit:        { prompt: 'deep cinematic horror impact boom with a short reverb tail', dur: 3 },
  riser:      { prompt: 'slow tense horror riser, dissonant strings swelling, ends abruptly', dur: 5 },
  page:       { prompt: 'old paper card flipping onto a wooden table, single soft paper sound', dur: 1.5 },
  title_hit:  { prompt: 'cinematic horror title hit, low boom with whispering reverse swell', dur: 4 },
  chimes:     { prompt: 'small brass temple bells tinkling in a sudden gust of night wind', dur: 4 },
};

// ---- music cues (ElevenLabs Music); length is filled in from the timeline ----
export const MUSIC = {
  m_mystery: 'slow dark ambient horror underscore, low drone, soft distant bell tones, rural night mood, sparse and quiet, no drums, no vocals',
  m_warm:    'gentle nostalgic underscore, soft acoustic guitar and light piano, cool misty mountain morning, slow tempo, no vocals',
  m_tension: 'quiet creeping horror tension underscore, low string drones, occasional wooden knocks and dissonant swells, no vocals',
  m_climax:  'intense but restrained horror climax underscore, pulsing low strings, heartbeat drum and wind textures, rising tension, no vocals',
  m_sad:     'tender melancholic piano and soft music box, bittersweet farewell, slow, with an unsettling low note at the very end, no vocals',
};

// ---- helpers ----
const A = (id, x, y, s = 1.5, o = {}) => ({ id, x, y, s, ...o });
const close = (id, o = {}) => A(id, 960, 1200, 2.7, o);
const S = (loc, spec, ...lines) => ({ loc, ...spec, lines });
const scared = (o = {}) => ({ eyes: 'wide', mouth: 'flat', ...o });
const shadow = (x, y, s, o = {}) => ({ type: 'shadow', x, y, s, op: 0.9, depth: 0.7, ...o });
const nam = (t) => ({ t, voice: 'yai', who: 'nam' });
const ghostVoice = (t) => ({ t, voice: 'yai' });
// dorm room positions: Prae on the lower bunk, Nam on the top bunk (left bed)
const praeBed = (o = {}) => A('prae', 360, 790, 1.1, o);
const namTop = (o = {}) => A('nam', 330, 500, 0.95, o);
const namFloor = (x, o = {}) => A('nam', x, 1010, 1.2, o);

export const SHOTS = [
  // ================= HOOK =================
  S('school_night', { cam: { z: [1.0, 1.08] }, music: 'm_mystery', amb: 'amb_fog' },
    'โรงเรียนประจำบนดอยหลายแห่ง มีหอพักไม้เก่า ๆ ที่สร้างมาตั้งแต่สมัยรุ่นพ่อแม่ของเรา', 'และหลังประตูห้องนอนของบางหอ จะมีกระดาษกฎแผ่นหนึ่ง แปะอยู่มาหลายสิบปี'),
  S('door_gap', { cam: { z: [1.0, 1.1], f: [960, 840] }, sfx: [{ id: 'steps', at: 0.8, vol: 0.6 }] },
    'นักเรียนรุ่นใหม่ส่วนใหญ่คิดว่า มันเป็นแค่กฎหลอกเด็ก ให้เข้านอนตรงเวลา'),
  S('dorm_sleeper', { cam: { z: [1.05, 1.15], f: [1640, 700] }, sfx: [{ id: 'riser', at: 1.0 }] },
    'แต่คนที่เคยนอนหอนั้นมาจริง ๆ จะรู้ว่า ทุกข้อในกระดาษ', 'มีคนเคยจ่ายราคาไปแล้วทั้งนั้น'),
  S('black', {}, 'เรื่องนี้ เกิดขึ้นกับแพร ในเทอมแรกที่เธอย้ายไปเรียนโรงเรียนประจำบนดอย'),
  S('black', { title: true, hold: 3.5, sfx: [{ id: 'title_hit', at: 0 }] }),

  // ================= ARRIVAL =================
  S('school_day', { cam: { z: [1.0, 1.06], p: [-30, 0] }, actors: [A('dad', 700, 990, 1.3, { eyes: 'happy', mouth: 'smile' }), A('prae', 960, 990, 1.3, { eyes: 'sad', mouth: 'flat' })], music: 'm_warm', amb: 'amb_mount' },
    'พ่อของแพรถูกย้ายไปทำงานที่ด่านชายแดน', 'แพรจึงต้องย้ายมาเรียนที่โรงเรียนประจำบนดอยสูง ห่างจากบ้านเกือบสามชั่วโมง'),
  S('school_day', { cam: { z: [1.0, 1.1], f: [960, 450] }, dof: true },
    'หอพักหญิงเป็นอาคารไม้สองชั้น อยู่ชายป่าสน', 'ตอนบ่ายสามโมง หมอกก็เริ่มลอยลงมาจากยอดเขาแล้ว'),
  S('school_day', { cam: { z: [1.0, 1.05] }, actors: [A('kru', 600, 990, 1.3, { eyes: 'dot', mouth: 'flat' }), A('prae', 960, 990, 1.3, { eyes: 'dot', mouth: 'flat' }), A('dad', 1300, 990, 1.3, { eyes: 'happy', mouth: 'smile', armR: 'wave' })], sfx: [{ id: 'bell', at: 0.8, vol: 0.5 }] },
    'ครูพรรณ ครูแม่บ้านประจำหอ มารับแพรที่หน้าหอ', 'ครูพรรณอายุราวห้าสิบกว่า พูดน้อย ยิ้มยาก แต่ตาใจดี', 'พ่อกอดแพรแน่น ๆ แล้วขับรถลงเขาไปก่อนฟ้ามืด'),

  // ================= THE ROOM =================
  S('dorm', { cam: { z: [1.0, 1.06] }, actors: [A('kru', 1500, 1010, 1.25, { eyes: 'dot', mouth: 'flat' }), A('prae', 900, 1010, 1.25, { eyes: 'dot', mouth: 'flat' })], music: 'm_mystery', amb: 'amb_dorm' },
    'ห้องของแพรอยู่ชั้นสอง ห้องสุดท้ายของทางเดิน', 'ในห้องมีเตียงสองชั้นสองชุด แต่เด็กหอส่วนใหญ่ย้ายไปอาคารใหม่กันหมดแล้ว', 'ครูบอกว่าเทอมนี้ แพรจะได้นอนห้องนี้คนเดียว'),
  S('dorm', { cam: { z: [1.0, 1.1], f: [1200, 500] }, dof: true },
    'ที่หลังประตูห้อง มีกระดาษเหลือง ๆ แปะอยู่แผ่นหนึ่ง เทปกาวกรอบจนแทบจะหลุด', 'ครูพรรณเอานิ้วกดเทปให้แนบสนิท แล้วพูดเสียงเรียบ ๆ'),
  S('dorm', { cam: { z: [1.0, 1.12], f: [1500, 560] }, actors: [close('kru', { x: 1500, eyes: 'worried', mouth: 'flat' })], dof: true },
    { t: 'อ่านให้จำทุกข้อนะแพร ไม่ต้องถามว่าทำไม', who: 'kru' }, { t: 'ครูอยู่หอนี้มาตั้งแต่ครูยังเป็นนักเรียน ครูรู้ว่ามันได้ผล', who: 'kru' }),

  // ================= THE RULES =================
  S('card', { rule: [1, 'ปิดไฟนอนสามทุ่มตรง\nถ้าเห็นแสงไฟลอดใต้ประตูตอนดึก ห้ามเปิดดู'], sfx: [{ id: 'page', at: 0 }, { id: 'switch', at: 1.4, vol: 0.5 }], hold: 2.2 },
    'กฎข้อแรก ปิดไฟนอนตอนสามทุ่มตรง', 'หลังจากนั้น ถ้าเห็นแสงไฟลอดเข้ามาใต้ประตู ห้ามลุกไปเปิดดูเด็ดขาด'),
  S('card', { rule: [2, 'ห้องน้ำปลายทางเดิน\nห้ามเข้าห้องสุดท้าย ถ้าประตูปิดอยู่ ห้ามเคาะ'], sfx: [{ id: 'page', at: 0 }, { id: 'drip', at: 1.2, vol: 0.5 }], hold: 2.2 },
    'ข้อสอง ห้องน้ำรวมที่ปลายทางเดิน ห้ามเข้าห้องสุดท้าย', 'และถ้าประตูห้องนั้นปิดอยู่ ห้ามเคาะ ห้ามถามว่ามีใครอยู่ข้างใน'),
  S('card', { rule: [3, 'ครูจะไม่เคาะประตูห้องหลังเที่ยงคืน\nถ้ามีเสียงครูเรียก ห้ามเปิด'], sfx: [{ id: 'page', at: 0 }, { id: 'knock', at: 1.2, vol: 0.5 }], hold: 2.2 },
    'ข้อสาม ครูจะไม่มาเคาะประตูห้องหลังเที่ยงคืน ไม่ว่าจะมีเรื่องอะไร', 'ถ้าได้ยินเสียงครูเรียกให้เปิดประตู ห้ามเปิด'),
  S('card', { rule: [4, 'ถ้าตื่นมาตอนดึก แล้วเห็นคนนอนอยู่บนเตียงว่าง\nห้ามปลุก ให้หลับตาลงเหมือนเดิม'], sfx: [{ id: 'page', at: 0 }, { id: 'creak_bed', at: 1.2, vol: 0.5 }], hold: 2.4 },
    'ข้อสี่ ถ้าตื่นขึ้นมากลางดึก แล้วเห็นใครนอนอยู่บนเตียงที่ไม่มีเจ้าของ', 'ห้ามปลุก ห้ามจ้องมอง ให้หลับตาลงเหมือนเดิม'),
  S('card', { rule: [5, 'หลังเที่ยงคืน\nห้ามส่องกระจกในห้องน้ำ'], sfx: [{ id: 'page', at: 0 }], hold: 2.2 },
    'ข้อห้า หลังเที่ยงคืน ห้ามมองกระจกในห้องน้ำ', 'ถ้าจำเป็นต้องเข้าห้องน้ำ ให้ก้มหน้าไว้ตลอด'),
  S('card', { rule: [6, 'คืนที่หมอกลง ห้ามเปิดหน้าต่าง\nต่อให้มีเสียงคนร้องขอให้ช่วยอยู่ข้างนอก'], sfx: [{ id: 'page', at: 0 }, { id: 'tap_glass', at: 1.2, vol: 0.4 }], hold: 2.4 },
    'ข้อหก คืนไหนที่หมอกลงหนา ห้ามเปิดหน้าต่าง', 'ต่อให้ได้ยินเสียงคนร้องขอให้ช่วยอยู่ข้างนอกก็ตาม'),
  S('card', { rule: [7, 'ถ้ามีใครในห้องถามว่า จำเราได้ไหม\nให้ตอบว่า จำไม่ได้ เท่านั้น'], sfx: [{ id: 'page', at: 0 }, { id: 'hit', at: 0.3, vol: 0.6 }], hold: 2.8 },
    'และข้อสุดท้าย ถ้ามีใครในห้องถามคุณว่า จำเราได้ไหม', 'ให้ตอบว่า จำไม่ได้ เท่านั้น', 'ไม่ว่าคุณจะจำเขาได้หรือไม่ก็ตาม'),

  S('dorm', { cam: { z: [1.0, 1.06] }, actors: [A('prae', 900, 1010, 1.25, { eyes: 'worried', mouth: 'flat' })] },
    'แพรอ่านข้อสุดท้ายซ้ำสองรอบ', 'ห้องนี้มีเธออยู่คนเดียว แล้วจะมีใครมาถามว่าจำได้ไหม'),
  S('dorm', { cam: { z: [1.0, 1.05] }, actors: [namFloor(1500, { eyes: 'happy', mouth: 'smile', armR: 'wave' }), A('prae', 900, 1010, 1.25, { eyes: 'wide', mouth: 'o' })], sfx: [{ id: 'creak_bed', at: 0.3, vol: 0.4 }] },
    'คืนนั้นตอนสองทุ่มครึ่ง มีเด็กผู้หญิงผมสั้นคนหนึ่งเปิดประตูเข้ามา ถือหมอนกับผ้าห่มมาด้วย', nam('เราชื่อน้ำนะ ห้องเราหลังคารั่ว ครูเลยให้ย้ายมาอยู่ห้องนี้ด้วยกัน')),
  S('dorm', { cam: { z: [1.0, 1.1], f: [340, 560] }, actors: [namTop({ eyes: 'happy', mouth: 'smile' }), praeBed({ eyes: 'happy', mouth: 'smile' })], dof: true },
    'น้ำเลือกเตียงชั้นบน เหนือเตียงของแพร', 'เธอคุยเก่ง ตลกกว่าที่หน้าตาบอก และรู้เรื่องหอนี้ทุกซอกทุกมุม', 'แพรนอนหลับคืนแรกได้สบายกว่าที่คิด เพราะไม่ต้องอยู่คนเดียว'),

  // ================= RULE 1: LIGHT UNDER THE DOOR =================
  S('dorm_dark', { cam: { z: [1.0, 1.06] }, actors: [praeBed({ eyes: 'closed', mouth: 'flat' }), namTop({ eyes: 'closed', mouth: 'flat' })], music: 'm_tension', sfx: [{ id: 'switch', at: 0.3 }] },
    'คืนที่สาม แพรสะดุ้งตื่นตอนตีสอง', 'ห้องมืดสนิท มีแค่แสงจันทร์สีฟ้าจาง ๆ ลอดหน้าต่างเข้ามา'),
  S('door_gap', { cam: { z: [1.0, 1.08], f: [960, 840] }, sfx: [{ id: 'steps', at: 0.5 }] },
    'แต่ที่ใต้ประตูห้อง มีแสงไฟสีเหลืองนวลลอดเข้ามาเป็นเส้นตรง', 'เหมือนมีใครเปิดไฟทางเดินทิ้งไว้ ทั้งที่ไฟทางเดินดับหมดตั้งแต่สามทุ่ม'),
  S('door_feet', { cam: { z: [1.05, 1.14], f: [960, 840] }, sfx: [{ id: 'hit', at: 0.6, vol: 0.4 }] },
    'แล้วเงาดำสองก้อนก็ขยับเข้ามาบังแสงนั้น', 'เป็นเงาเท้าของใครบางคน ที่มายืนนิ่งอยู่หน้าประตูห้องเธอ'),
  S('dorm_dark', { cam: { z: [1.05, 1.12], f: [360, 600] }, actors: [praeBed(scared()), namTop({ eyes: 'closed', mouth: 'flat' })], dof: true },
    'แพรค่อย ๆ ยันตัวลุกขึ้น มือหนึ่งเอื้อมไปทางประตู เธออยากรู้ว่าใครมายืนตรงนั้น', 'แล้วเสียงกระซิบของน้ำก็ดังลงมาจากเตียงชั้นบน', nam('ข้อหนึ่งนะแพร นอนลงเถอะ')),
  S('door_gap', { cam: { z: [1.08, 1.0], f: [960, 840] } },
    'แพรล้มตัวลงนอน ดึงผ้าห่มคลุมหัว', 'ไม่รู้ว่าผ่านไปนานแค่ไหน แสงใต้ประตูก็ค่อย ๆ หรี่ลง แล้วดับไปเอง', 'เช้ามา บนพื้นทางเดินหน้าห้องเธอ มีรอยเท้าเปียก ๆ คู่หนึ่ง ที่เดินมาจากห้องน้ำ'),

  // ================= RULE 3: THE TEACHER'S VOICE =================
  S('dorm_dark', { cam: { z: [1.0, 1.06] }, actors: [praeBed({ eyes: 'closed', mouth: 'flat' }), namTop({ eyes: 'dot', mouth: 'flat' })], sfx: [{ id: 'knock', at: 1.4 }] },
    'คืนที่ห้า ตีหนึ่งสิบห้านาที', 'มีเสียงเคาะประตูดังขึ้นสามครั้ง เบา ๆ สุภาพ'),
  S('door_gap', { cam: { z: [1.0, 1.08], f: [960, 600] } },
    ghostVoice('แพร ครูเอง เปิดประตูหน่อยลูก'), ghostVoice('พ่อโทรมาที่ห้องครู บอกว่ามีเรื่องด่วนอยากคุยกับแพร')),
  S('dorm_dark', { cam: { z: [1.05, 1.12], f: [500, 600] }, actors: [praeBed({ eyes: 'wide', mouth: 'open' }), namTop({ eyes: 'determined', mouth: 'flat', armR: 'point' })], dof: true },
    'แพรลุกพรวด เธอเป็นห่วงพ่อที่อยู่ด่านชายแดน', 'น้ำยื่นมือลงมาคว้าไหล่เธอไว้', nam('ครูพรรณไม่เคยเคาะประตูหลังเที่ยงคืน ไม่เคยเลยสักครั้ง')),
  S('door_gap', { cam: { z: [1.04, 1.12], f: [960, 600] }, sfx: [{ id: 'knock', at: 0.4 }, { id: 'knock', at: 2.0 }, { id: 'riser', at: 3.0, vol: 0.6 }] },
    'เสียงเคาะดังขึ้นอีก คราวนี้เร็วขึ้น แรงขึ้น', ghostVoice('แพร เปิดประตูเถอะ ครูรู้ว่าแพรยังไม่หลับ'), 'แล้วจู่ ๆ ทุกอย่างก็เงียบลง'),
  S('corridor', { cam: { z: [1.0, 1.06] }, actors: [A('kru', 1100, 1000, 1.3, { eyes: 'worried', mouth: 'flat' }), A('prae', 820, 1000, 1.3, { eyes: 'worried', mouth: 'flat' })], music: 'm_mystery', amb: 'amb_dorm' },
    'เช้าวันต่อมา แพรถามครูพรรณว่าพ่อโทรมาเมื่อคืนหรือเปล่า', { t: 'ไม่มีใครโทรมานะ ครูเข้านอนตั้งแต่สี่ทุ่ม', who: 'kru' }, 'ครูมองหน้าแพรนิ่ง ๆ แล้วถามว่า แพรไม่ได้เปิดประตูใช่ไหม'),

  // ================= RULE 4: THE EMPTY BED =================
  S('dorm_sleeper', { cam: { z: [1.0, 1.06] }, actors: [praeBed({ eyes: 'dot', mouth: 'flat' }), namTop({ eyes: 'closed', mouth: 'flat' })], music: 'm_tension', sfx: [{ id: 'creak_bed', at: 1.2 }] },
    'คืนที่เจ็ด แพรตื่นขึ้นมาเพราะเสียงเตียงเหล็กดังเอี๊ยด', 'เตียงฝั่งตรงข้ามที่ว่างมาตลอด ตอนนี้มีคนนอนอยู่'),
  S('dorm_sleeper', { cam: { z: [1.05, 1.18], f: [1520, 780] }, dof: true },
    'ผ้าห่มสีเทาคลุมร่างใครบางคนไว้ทั้งตัว', 'มีแค่ผมยาวสีดำสนิท ห้อยลงมาจากขอบเตียงจนเกือบถึงพื้น', 'และผมเส้นนั้น กำลังขยับช้า ๆ ทั้งที่ในห้องไม่มีลมสักนิด'),
  S('dorm_sleeper', { cam: { z: [1.06, 1.12], f: [360, 760] }, actors: [praeBed({ eyes: 'closed', mouth: 'wavy' })], dof: true, sfx: [{ id: 'whisper', at: 1.6, vol: 0.6 }] },
    'แพรนึกถึงข้อสี่ เธอบังคับตัวเองให้หลับตาลง หายใจให้ช้าที่สุด', 'ได้ยินเสียงผ้าห่มเลื่อน ได้ยินเสียงเท้าเปล่าแตะพื้นไม้', 'แล้วก็รู้สึกถึงใครบางคน มายืนก้มมองเธออยู่ข้างเตียง'),
  S('dorm_day', { cam: { z: [1.0, 1.06] }, actors: [A('prae', 1300, 1010, 1.25, { eyes: 'worried', mouth: 'flat' })], music: 'm_mystery', amb: 'amb_mount' },
    'พอเช้า เตียงฝั่งตรงข้ามก็ว่างเปล่า ไม่มีแม้แต่ผ้าปู', 'แต่ฟูกเก่า ๆ บนเตียงนั้นเย็นเฉียบ และเปียกชื้นเป็นรูปคนนอน'),

  // ================= RULES 2 + 5: THE BATHROOM =================
  S('corridor_dark', { cam: { z: [1.0, 1.08] }, actors: [A('prae', [960, 960], 1060, 1.2, { eyes: 'worried', mouth: 'flat', walk: true })], music: 'm_tension', amb: 'amb_dorm' },
    'คืนที่เก้า แพรปวดท้องหนักตอนเที่ยงคืนครึ่ง', 'เธอเลยต้องเดินไปห้องน้ำรวมปลายทางเดิน คนเดียว', 'หลอดไฟทางเดินติด ๆ ดับ ๆ อยู่หลอดเดียว'),
  S('bathroom', { cam: { z: [1.0, 1.06] }, actors: [A('prae', 1000, 1050, 1.25, { eyes: 'dot', mouth: 'flat' })], sfx: [{ id: 'drip', at: 0.6 }] },
    'ห้องน้ำมีสี่ห้อง ประตูสามห้องแรกเปิดอ้าอยู่', 'แต่ห้องสุดท้าย ประตูปิดสนิท'),
  S('bathroom', { cam: { z: [1.05, 1.14], f: [1300, 500] }, dof: true, sfx: [{ id: 'sob', at: 0.6 }] },
    'จากข้างในห้องนั้น มีเสียงสะอื้นเบา ๆ ของเด็กผู้หญิงดังออกมา', 'แพรเกือบจะถามออกไปแล้วว่า เป็นอะไรหรือเปล่า', 'แต่เธอจำข้อสองได้ ห้ามเคาะ ห้ามถาม'),
  S('bathroom', { cam: { z: [1.05, 1.12], f: [340, 420] }, actors: [A('prae', 360, 1050, 1.25, { eyes: 'closed', mouth: 'flat' })], sfx: [{ id: 'whisper', at: 2.0, vol: 0.7 }] },
    'แพรรีบล้างมือที่อ่าง ก้มหน้าลงตามข้อห้า ไม่เงยขึ้นมองกระจกเลย', 'แต่จากหางตา เธอเห็นเงาของตัวเองในกระจกชัดเจน', 'เงาในกระจกไม่ได้ก้มหน้าเหมือนเธอ มันกำลังเงยหน้าจ้องเธออยู่'),
  S('corridor_dark', { cam: { z: [1.05, 1.0] }, actors: [A('prae', [960, 960], 1060, 1.3, { eyes: 'closed', mouth: 'flat', walk: true })], sfx: [{ id: 'sob', at: 0.8, vol: 0.5 }] },
    'แพรเดินกลับห้องโดยไม่หันหลัง', 'เสียงสะอื้นจากห้องน้ำค่อย ๆ เปลี่ยนเป็นเสียงหัวเราะ ที่ดังตามหลังมาจนถึงประตูห้อง'),
  S('dorm_dark', { cam: { z: [1.0, 1.08], f: [360, 600] }, actors: [praeBed({ eyes: 'sad', mouth: 'flat' }), namTop({ eyes: 'happy', mouth: 'smile', armL: 'hold' })], dof: true, music: 'm_mystery' },
    'น้ำยังไม่หลับ เธอยื่นมือลงมาจับมือแพรไว้', nam('เก่งมากเลยแพร เราเคยไม่เก่งแบบนี้'), 'มือของน้ำเย็นเฉียบ แต่แพรก็ไม่ปล่อย จนหลับไป'),

  // ================= RULE 6: THE FOG =================
  S('school_night', { cam: { z: [1.0, 1.1], f: [960, 500] }, music: 'm_tension', amb: 'amb_fog' },
    'คืนที่สิบสาม หมอกลงหนักที่สุดตั้งแต่แพรขึ้นมาอยู่บนดอย', 'หนาจนมองไม่เห็นต้นสนที่อยู่ห่างออกไปแค่สามเมตร'),
  S('window_fog', { cam: { z: [1.0, 1.06] }, sfx: [{ id: 'tap_glass', at: 1.0 }] },
    'ราวตีสาม มีเสียงเคาะกระจกหน้าต่างดังขึ้นเบา ๆ', 'ห้องของแพรอยู่ชั้นสอง สูงจากพื้นเกือบห้าเมตร'),
  S('window_who', { cam: { z: [1.0, 1.08] }, sfx: [{ id: 'riser', at: 0.6, vol: 0.6 }] },
    'ข้างนอกในหมอกขาวทึบ มีเงาของเด็กผู้หญิงคนหนึ่ง เอามือแนบกระจกไว้', ghostVoice('แพร เปิดหน้าต่างให้หน่อย ข้างนอกหนาวมาก'), ghostVoice('เราหลงอยู่ในหมอกตั้งนาน ช่วยเราหน่อยนะ')),
  S('dorm_fog', { cam: { z: [1.05, 1.12], f: [830, 500] }, actors: [A('prae', 700, 1010, 1.3, scared()), namFloor(960, { eyes: 'determined', mouth: 'flat', armL: 'hold', armR: 'hold' })], sfx: [{ id: 'latch', at: 1.0 }] },
    'กลอนหน้าต่างเริ่มสั่นกึก ๆ เหมือนมีคนพยายามงัดจากข้างนอก', 'น้ำกระโดดลงจากเตียง เอาตัวพิงหน้าต่างไว้ แล้วกดกลอนไว้ด้วยสองมือ', nam('อย่าฟังนะแพร เสียงนั้นเคยหลอกเรามาแล้วครั้งหนึ่ง')),
  S('window_who', { cam: { z: [1.08, 1.0] }, lightsOff: { at: 3.0 }, sfx: [{ id: 'hit', at: 2.8, vol: 0.5 }] },
    'เงาข้างนอกนิ่งไปนาน', 'แล้วมันก็ค่อย ๆ ถอยกลับเข้าไปในหมอก ช้า ๆ จนหายไป'),
  S('dorm_dark', { cam: { z: [1.0, 1.08], f: [700, 600] }, actors: [A('prae', 700, 1010, 1.3, { eyes: 'worried', mouth: 'flat' }), namFloor(960, { eyes: 'sad', mouth: 'flat' })], amb: 'amb_dorm' },
    'แพรถามน้ำว่า ที่บอกว่าเคยโดนหลอก หมายความว่ายังไง', 'น้ำยิ้มเศร้า ๆ แล้วตอบแค่ว่า', nam('ไว้วันสุดท้ายของเทอม เราจะเล่าให้ฟังนะ')),

  // ================= THE OLD PHOTO =================
  S('corridor', { cam: { z: [1.0, 1.06] }, actors: [A('prae', 960, 1000, 1.3, { eyes: 'dot', mouth: 'flat' })], music: 'm_mystery', amb: 'amb_mount' },
    'วันศุกร์ก่อนปิดเทอม แพรช่วยครูพรรณเก็บของในห้องเก็บของท้ายหอ', 'เธอเจอรูปถ่ายรุ่นเก่ากรอบหนึ่ง ฝุ่นจับหนา'),
  S('card', { rule: ['รูปถ่ายนักเรียนหอพักหญิง ปี ๒๕๓๒', 'แถวหน้า คนที่สองจากซ้าย ผมสั้น ยิ้มกว้าง\nคือน้ำ ไม่ผิดตัวแน่นอน'], sfx: [{ id: 'page', at: 0 }, { id: 'hit', at: 1.4, vol: 0.5 }], hold: 2.6 },
    'มันเป็นรูปนักเรียนหอพักหญิง เมื่อสามสิบกว่าปีก่อน', 'แถวหน้า คนที่สองจากซ้าย เด็กผู้หญิงผมสั้น ยิ้มกว้าง', 'คือน้ำ ไม่ผิดตัวแน่นอน'),
  S('corridor', { cam: { z: [1.0, 1.1], f: [1150, 600] }, actors: [close('kru', { x: 1150, eyes: 'sad', mouth: 'flat' })], dof: true, music: 'm_sad' },
    'ครูพรรณเห็นแพรถือรูปนั้นอยู่ ครูนั่งลงช้า ๆ', { t: 'น้ำเป็นรูมเมทของครูเอง ตอนครูอายุเท่าแพร', who: 'kru' }, { t: 'คืนหนึ่งหมอกลงหนัก มีเสียงเรียกที่หน้าต่าง น้ำเปิดออกไปดู แล้วก็ไม่มีใครเห็นน้ำอีกเลย', who: 'kru' }),
  S('corridor', { cam: { z: [1.0, 1.1], f: [1150, 600] }, actors: [close('kru', { x: 1150, eyes: 'closed', mouth: 'flat' })], dof: true },
    { t: 'หลังจากนั้น น้ำกลับมาหาครูทุกคืน มาถามว่า จำเราได้ไหม', who: 'kru' }, { t: 'ครูตอบว่าจำได้ ทุกคืน เพราะครูคิดถึงเพื่อน', who: 'kru' }, { t: 'ครูไม่รู้เลยว่ายิ่งมีคนจำ น้ำก็ยิ่งไปไหนไม่ได้', who: 'kru' }),
  S('corridor', { cam: { z: [1.0, 1.06] }, actors: [A('kru', 1150, 1000, 1.3, { eyes: 'sad', mouth: 'flat' }), A('prae', 820, 1000, 1.3, { eyes: 'sad', mouth: 'flat' })] },
    'ครูพรรณคือคนที่เขียนกฎข้อเจ็ดเอง ด้วยลายมือของครู', 'ครูหวังมาตลอดสามสิบปีว่า สักวัน จะมีเด็กสักคนตอบน้ำในแบบที่ครูไม่เคยกล้าตอบ'),

  // ================= RULE 7: THE LAST NIGHT =================
  S('dorm_dark', { cam: { z: [1.0, 1.06] }, actors: [praeBed({ eyes: 'sad', mouth: 'flat' }), namTop({ eyes: 'happy', mouth: 'smile' })], music: 'm_sad', amb: 'amb_dorm' },
    'คืนสุดท้ายของเทอม แพรนอนไม่หลับ', 'ตีสามตรง เตียงชั้นบนก็ส่งเสียงเอี๊ยดเบา ๆ', 'น้ำชะโงกหน้าลงมามองเธอ ยิ้มเหมือนทุกคืน'),
  S('dorm_dark', { cam: { z: [1.05, 1.14], f: [340, 560] }, actors: [namTop({ eyes: 'happy', mouth: 'smile' })], dof: true },
    nam('แพร ขอบใจนะที่เป็นเพื่อนกับเรามาตั้งเทอมหนึ่ง'), nam('แพรจำเราได้ไหม')),
  S('dorm_dark', { cam: { z: [1.06, 1.14], f: [360, 760] }, actors: [praeBed({ eyes: 'sad', mouth: 'wavy' })], dof: true },
    'แพรจำได้ทุกอย่าง', 'เสียงหัวเราะของน้ำ มือเย็น ๆ ที่จับมือเธอคืนที่เก้า และหลังที่พิงหน้าต่างไว้ในคืนที่หมอกลง', 'น้ำตาของแพรไหลลงหมอน'),
  S('dorm_dark', { cam: { z: [1.0, 1.08], f: [360, 600] }, actors: [praeBed({ eyes: 'closed', mouth: 'open' }), namTop({ eyes: 'happy', mouth: 'smile' })], dof: true },
    'แต่เธอก็ตอบไปตามกระดาษแผ่นนั้น', { t: 'จำไม่ได้', who: 'prae' }),
  S('dorm_dark', { cam: { z: [1.08, 1.0], f: [340, 560] }, actors: [namTop({ eyes: 'happy', mouth: 'smile', op: 0.55, ghost: true })], sfx: [{ id: 'chimes', at: 1.0, vol: 0.5 }] },
    'น้ำยิ้มกว้างที่สุดเท่าที่แพรเคยเห็น', nam('ดีแล้ว ขอบใจนะแพร'), 'แล้วร่างของน้ำก็ค่อย ๆ จางหายไป เหมือนหมอกที่โดนแดดเช้า'),

  // ================= MORNING =================
  S('dorm_day', { cam: { z: [1.0, 1.06] }, actors: [A('prae', 700, 1010, 1.25, { eyes: 'sad', mouth: 'smile' })], music: 'm_warm', amb: 'amb_mount' },
    'เช้าวันนั้น เตียงชั้นบนเหลือแค่ฟูกเก่า ๆ ไม่มีหมอน ไม่มีผ้าห่ม', 'ฝุ่นจับหนาเป็นชั้น เหมือนไม่มีใครนอนมาหลายสิบปี'),
  S('school_day', { cam: { z: [1.0, 1.06] }, actors: [A('kru', 700, 990, 1.3, { eyes: 'happy', mouth: 'smile' }), A('prae', 960, 990, 1.3, { eyes: 'happy', mouth: 'smile' }), A('dad', 1300, 990, 1.3, { eyes: 'happy', mouth: 'smile', armR: 'wave' })], sfx: [{ id: 'bus', at: 2.5, vol: 0.4 }] },
    'พ่อขึ้นมารับแพรกลับบ้านช่วงปิดเทอม', 'ก่อนขึ้นรถ ครูพรรณกอดแพรไว้นาน', { t: 'เมื่อคืนครูฝันเห็นน้ำ น้ำโบกมือลาครูแล้ว', who: 'kru' }, 'เป็นครั้งแรกที่แพรเห็นครูพรรณยิ้มกว้างแบบนั้น'),

  // ================= TWIST =================
  S('dorm_sleeper', { cam: { z: [1.0, 1.08] }, music: 'm_tension', amb: 'amb_dorm', sfx: [{ id: 'creak_bed', at: 1.0 }] },
    'แต่ในห้องสุดท้ายของชั้นสอง ที่ตอนนี้ไม่มีใครพักแล้ว', 'เตียงฝั่งตรงข้าม ยังมีใครบางคนนอนห่มผ้าสีเทาอยู่ เหมือนเดิม'),
  S('dorm_sleeper', { cam: { z: [1.06, 1.18], f: [1520, 780] }, dof: true, sfx: [{ id: 'whisper', at: 1.4 }] },
    'ตลอดเทอมที่ผ่านมา น้ำไม่ได้แค่มานอนเป็นเพื่อนแพร', 'น้ำคอยเฝ้าแพร จากสิ่งที่นอนอยู่บนเตียงฝั่งนั้น', 'และตอนนี้ ไม่มีน้ำคอยเฝ้าใครอีกแล้ว'),
  S('door_gap', { cam: { z: [1.0, 1.1], f: [960, 840] }, sfx: [{ id: 'steps', at: 0.6, vol: 0.6 }, { id: 'hit', at: 3.0, vol: 0.5 }] },
    'เปิดเทอมหน้า หอพักหญิงจะมีเด็กใหม่ย้ายเข้ามาอีกสามคน', 'และครูพรรณ ก็เพิ่งแปะกระดาษกฎแผ่นใหม่ ไว้หลังประตูห้องนั้น'),
  S('window_fog', { cam: { z: [1.0, 1.1] } },
    'ถ้าคุณเคยนอนหอพักเก่า ๆ แล้วมีเพื่อนร่วมห้องที่ใจดีเกินไป', 'ลองถามครูประจำหอดูสักครั้งนะ ว่าเขาเป็นนักเรียนรุ่นไหน'),

  // ================= OUTRO =================
  S('card', { endcard: true, hold: 1.0 },
    'แล้วถ้าเป็นคุณ จะตอบน้ำว่าจำได้ หรือจำไม่ได้', 'กฎข้อไหนที่คุณคิดว่าทำตามยากที่สุด คอมเมนต์บอกกันหน่อยนะ', 'ส่วนคืนนี้ ถ้าเห็นแสงไฟลอดใต้ประตูห้องตอนดึก', 'นอนต่อไปเถอะ ไม่ต้องลุกไปดู'),
  S('black', { hold: 3, sfx: [{ id: 'knock', at: 0.5, vol: 0.6 }] }),
];
