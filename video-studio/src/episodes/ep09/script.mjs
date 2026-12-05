// Episode 9: "กฎ 7 ข้อ ของรถไฟเที่ยวสุดท้าย" — fictional Thai horror story (non-graphic), back to the rules series.
// Same shot format as ep01–ep05. { t, voice: 'yai', who } is the old vendor / mother voice; { t, who } animates with the narrator voice.

export const META = {
  title: 'กฎ 7 ข้อ ของรถไฟเที่ยวสุดท้าย',
  disclaimer: 'เรื่องนี้เป็นเรื่องแต่ง ตัวละคร สถานี และขบวนรถไม่มีอยู่จริง',
  endcard: ['ถ้าเป็นคุณ', 'จะหันไปมองเสียงที่เรียกชื่อไหม?'],
  fps: 30,
};

export const SFX = {
  amb_station: { prompt: 'quiet rural train station at night, crickets, distant dog, buzzing platform lamp, no music', dur: 22, loop: true },
  amb_train:   { prompt: 'inside an old train carriage at night, steady rhythmic clack of wheels on rails, rattling windows, ceiling fans, no music', dur: 22, loop: true },
  amb_stop:    { prompt: 'old train standing still at a silent station at night, engine idling low, faint wind, no music', dur: 22, loop: true },
  amb_fog:     { prompt: 'thick fog at night, muffled low wind, dripping water, eerie silence, no music', dur: 22, loop: true },
  amb_dawn:    { prompt: 'train station at dawn, birds waking up, distant rooster, a vendor setting up, calm, no music', dur: 20, loop: true },
  horn:        { prompt: 'old diesel train horn far away at night, long and lonely', dur: 4 },
  brakes:      { prompt: 'old train slowing down with long screeching brakes and a hiss of air', dur: 5 },
  depart:      { prompt: 'old train starting to move, couplings clanking, wheels slowly beginning to clack', dur: 5 },
  punch:       { prompt: 'conductor punching a paper ticket with a metal ticket punch, single click', dur: 1 },
  steps:       { prompt: 'slow footsteps walking down the aisle of a train carriage', dur: 5 },
  lights_off:  { prompt: 'electric hum suddenly cutting out, lights switching off in a train carriage', dur: 2 },
  window_tap:  { prompt: 'fingers tapping slowly on a train window glass three times', dur: 3 },
  paper:       { prompt: 'crumpled paper bag of snacks rustling', dur: 2 },
  whisper:     { prompt: 'faint breathy unintelligible whisper very close behind the listener, eerie', dur: 3 },
  hit:         { prompt: 'deep cinematic horror impact boom with a short reverb tail', dur: 3 },
  riser:       { prompt: 'slow tense horror riser, dissonant strings swelling, ends abruptly', dur: 5 },
  page:        { prompt: 'old paper card flipping onto a wooden table, single soft paper sound', dur: 1.5 },
  title_hit:   { prompt: 'cinematic horror title hit, low boom with whispering reverse swell', dur: 4 },
  bell:        { prompt: 'small station hand bell ringing twice', dur: 2 },
};

export const MUSIC = {
  m_mystery: 'slow dark ambient horror underscore, low drone, soft distant bell tones, rural night mood, sparse and quiet, no drums, no vocals',
  m_warm:    'gentle nostalgic underscore, soft acoustic guitar and light piano, slow tempo, no vocals',
  m_tension: 'quiet creeping horror tension underscore, low string drones, occasional wooden knocks and dissonant swells, no vocals',
  m_climax:  'intense but restrained horror climax underscore, pulsing low strings, heartbeat drum and wind textures, rising tension, no vocals',
  m_sad:     'tender melancholic piano and soft music box, bittersweet farewell, slow, with an unsettling low note at the very end, no vocals',
};

// ---- helpers ----
const A = (id, x, y, s = 1.5, o = {}) => ({ id, x, y, s, ...o });
const S = (loc, spec, ...lines) => ({ loc, ...spec, lines });
const P = (type, x, y, s = 1, o = {}) => ({ type, x, y, s, ...o });
const pa = (t) => ({ t, voice: 'yai', who: 'pa' });
const mom = (t) => ({ t, voice: 'yai', who: 'mom' });
const ton = (t) => ({ t, who: 'ton' });
const cond = (t) => ({ t, who: 'cond' });
const scared = (o = {}) => ({ eyes: 'wide', mouth: 'flat', ...o });
const shadow = (x, y, s, o = {}) => ({ type: 'shadow', x, y, s, op: 0.9, depth: 0.7, ...o });
// carriage seats: Ton by the third window, passengers on other benches (y = floor)
const tonSeat = (o = {}) => A('ton', 960, 1000, 1.3, o);
const ghostP = (id, x, o = {}) => A(id, x, 1000, 1.25, { op: 0.8, ghost: true, ...o });

export const SHOTS = [
  // ================= HOOK =================
  S('ghost_station_train', { cam: { z: [1.0, 1.08] }, music: 'm_mystery', amb: 'amb_fog', sfx: [{ id: 'horn', at: 0.8, vol: 0.5 }] },
    'ทางรถไฟสายเหนือ มีสถานีเล็ก ๆ หลายแห่งที่เลิกใช้ไปนานแล้ว', 'บางสถานีไม่มีแม้แต่ป้ายชื่อ และไม่มีอยู่ในตารางเดินรถฉบับไหนเลย'),
  S('carriage', { cam: { z: [1.08, 1.0] }, amb: 'amb_train', actors: [ghostP('lung', 420), ghostP('girl', 1500, { flip: true })] },
    'แต่คนที่เคยนั่งรถไฟขบวนดึกบางคน', 'เล่าว่ารถไฟเคยจอดที่สถานีแบบนั้น', 'และมีผู้โดยสารหลายคน ลุกขึ้นเดินลงไป โดยไม่เคยกลับขึ้นมาอีกเลย'),
  S('black', {}, 'เรื่องนี้เกิดขึ้นกับต้น ในคืนที่เขาตกรถไฟขบวนสุดท้ายกลับบ้าน'),
  S('black', { title: true, hold: 3.5, sfx: [{ id: 'title_hit', at: 0 }] }),

  // ================= CH1: MISSED TRAIN =================
  S('platform', { cam: { z: [1.0, 1.06] }, music: 'm_warm', amb: 'amb_station', actors: [A('ton', [300, 900], 1080, 1.4, { walk: true, eyes: 'worried' })] },
    'ต้นเป็นนักศึกษาปีสอง เรียนอยู่ที่กรุงเทพ', 'คืนนั้นเขาได้ข่าวว่าแม่ไม่สบาย จึงรีบเก็บกระเป๋าจะกลับบ้านที่ลำปาง', 'แต่รถติดจนมาถึงสถานีชุมทางตอนเกือบเที่ยงคืน'),
  S('platform', { cam: { z: [1.06, 1.12], f: [900, 780] }, actors: [A('ton', 900, 1080, 1.4, { eyes: 'sad', mouth: 'frown' })] },
    'ขบวนสุดท้ายของคืนนั้น เพิ่งออกไปเมื่อสิบนาทีก่อน', ton('ไม่ทันแล้ว ต้องรอถึงเช้าเลยเหรอ'),
    'ต้นนั่งลงบนม้านั่งตัวเก่า มองรางรถไฟที่ว่างเปล่า'),
  S('platform', { cam: { z: [1.0, 1.06] }, sfx: [{ id: 'paper', at: 0.4, vol: 0.5 }], actors: [A('ton', 700, 1080, 1.4, scared()), A('pa', 1150, 1080, 1.3, { flip: true })] },
    'ตอนนั้นเอง มีป้าแม่ค้าคนหนึ่ง หาบตะกร้าข้าวเหนียวเดินมาหา', pa('จะไปเหนือใช่ไหมหลาน'), ton('ครับป้า แต่รถเที่ยวสุดท้ายออกไปแล้ว'),
    pa('ยังมีอีกขบวนนะ ขบวนพิเศษ ออกเที่ยงคืนสิบสาม ชานชาลาที่สาม')),
  S('platform', { cam: { z: [1.06, 1.16], f: [1000, 760] }, actors: [A('ton', 760, 1080, 1.4, { eyes: 'worried' }), A('pa', 1150, 1080, 1.3, { flip: true, armR: 'hold' })] },
    'ป้ายื่นตั๋วกระดาษสีเหลืองซีด ๆ ให้ต้นใบหนึ่ง', pa('ขึ้นไปแล้ว อ่านด้านหลังตั๋วให้ดีนะ'), pa('ทำตามให้ครบทุกข้อ แล้วจะถึงบ้านแน่นอน'),
    'พอต้นก้มลงดูตั๋ว แล้วเงยหน้าขึ้นมา ป้าก็ไม่อยู่ตรงนั้นแล้ว'),

  // ================= CH2: THE RULES =================
  S('card', { rule: ['ด้านหลังตั๋ว', 'ผู้โดยสารขบวนพิเศษ\nโปรดปฏิบัติตามกฎ 7 ข้อ'], sfx: [{ id: 'page', at: 0 }], hold: 2.0, music: 'm_mystery' }),
  S('card', { rule: [1, 'ห้ามลงที่สถานี\nที่ไม่มีชื่ออยู่บนตั๋ว'], sfx: [{ id: 'page', at: 0 }, { id: 'brakes', at: 1.0, vol: 0.3 }], hold: 2.2 }),
  S('card', { rule: [2, 'ถ้านายตรวจถามว่าจะไปไหน\nให้ตอบชื่อสถานีปลายทางเท่านั้น'], sfx: [{ id: 'page', at: 0 }, { id: 'punch', at: 1.2, vol: 0.6 }], hold: 2.2 }),
  S('card', { rule: [3, 'หลังเที่ยงคืน ห้ามเปิดหน้าต่าง\nต่อให้ร้อนแค่ไหน'], sfx: [{ id: 'page', at: 0 }, { id: 'window_tap', at: 1.2, vol: 0.4 }], hold: 2.2 }),
  S('card', { rule: [4, 'ถ้าไฟในตู้ดับ\nให้หลับตา นับหนึ่งถึงสิบ'], sfx: [{ id: 'page', at: 0 }, { id: 'lights_off', at: 1.2, vol: 0.5 }], hold: 2.2 }),
  S('card', { rule: [5, 'ห้ามรับของกิน จากผู้โดยสาร\nที่ขึ้นมาหลังตีหนึ่ง'], sfx: [{ id: 'page', at: 0 }, { id: 'paper', at: 1.2, vol: 0.5 }], hold: 2.2 }),
  S('card', { rule: [6, 'ถ้ามีคนเรียกชื่อคุณจากชานชาลา\nห้ามหันไปมอง'], sfx: [{ id: 'page', at: 0 }, { id: 'whisper', at: 1.2, vol: 0.5 }], hold: 2.4 }),
  S('card', { rule: [7, 'ถ้ารถจอดนานเกินสิบนาที\nห้ามลงไปดู ให้รอจนกว่ารถจะออก'], sfx: [{ id: 'page', at: 0 }, { id: 'hit', at: 0.3, vol: 0.6 }], hold: 2.8 }),
  S('platform_train', { cam: { z: [1.0, 1.08] }, amb: 'amb_stop', sfx: [{ id: 'horn', at: 0.3, vol: 0.6 }, { id: 'bell', at: 2.4, vol: 0.5 }], actors: [A('ton', 900, 1080, 1.4, scared())] },
    'ต้นอ่านจบก็หัวเราะเบา ๆ คิดว่าเป็นกฎตลก ๆ ของการรถไฟสมัยก่อน', 'ตอนเที่ยงคืนสิบสามนาทีตรง รถไฟสีครีมแดงขบวนหนึ่ง ก็เลื่อนเข้ามาจอดที่ชานชาลาที่สาม', 'ไม่มีประกาศเสียงตามสาย และไม่มีใครลงจากรถเลยสักคน'),

  // ================= CH3: THE CONDUCTOR =================
  S('carriage', { cam: { z: [1.0, 1.06] }, music: 'm_tension', amb: 'amb_train', sfx: [{ id: 'depart', at: 0.4, vol: 0.6 }], actors: [ghostP('lung', 420), tonSeat(), ghostP('girl', 1500, { flip: true })] },
    'ในตู้โดยสาร มีคนนั่งอยู่ไม่กี่คน', 'ลุงแก่ ๆ หลับพิงหน้าต่าง กับเด็กผู้หญิงคนหนึ่ง ใส่ชุดนักเรียนสีขาวซีด', 'ไม่มีใครคุยกันเลย มีแค่เสียงล้อรถไฟกระทบราง'),
  S('carriage', { cam: { z: [1.0, 1.1] }, sfx: [{ id: 'steps', at: 0.3, vol: 0.6 }, { id: 'punch', at: 3.2, vol: 0.7 }], actors: [A('cond', [1700, 1180], 1000, 1.35, { walk: true, flip: true }), tonSeat({ eyes: 'worried' })] },
    'สักพัก นายตรวจตั๋วในชุดสีกากีซีด ๆ ก็เดินมาตามทางเดิน', 'เขาเจาะตั๋วของต้น แล้วถามเสียงเรียบ ๆ', cond('จะไปไหน')),
  S('carriage', { cam: { z: [1.1, 1.22], f: [1000, 640] }, dof: true, sfx: [{ id: 'riser', at: 0.2, vol: 0.5 }], actors: [A('cond', 1180, 1000, 1.35, { flip: true }), tonSeat({ eyes: 'worried', mouth: 'open' })] },
    'ต้นเกือบจะตอบไปว่า กลับบ้านครับ', 'แต่นึกถึงกฎข้อที่สองขึ้นมาได้ทัน', ton('ลำปางครับ'),
    'นายตรวจพยักหน้าช้า ๆ แล้วเดินต่อไป', 'ต้นเพิ่งสังเกตว่า ตลอดเวลาที่คุยกัน นายตรวจไม่ได้กะพริบตาเลยสักครั้ง'),

  // ================= CH4: THE WINDOW =================
  S('train_window', { cam: { z: [1.0, 1.06] }, amb: 'amb_train', sfx: [{ id: 'window_tap', at: 2.0, vol: 0.6 }] },
    'ผ่านไปราวเที่ยงคืนครึ่ง ในตู้เริ่มร้อนอบอ้าว พัดลมเพดานหมุนช้าลงเรื่อย ๆ', 'ต้นเหงื่อแตกจนเสื้อชุ่ม', 'แล้วก็มีเสียงเคาะกระจกหน้าต่างข้างตัวเขา เบา ๆ สามครั้ง'),
  S('carriage', { cam: { z: [1.08, 1.16], f: [960, 600] }, actors: [tonSeat(scared({ sweat: true })), ghostP('lung', 420, { eyes: 'dot' })] },
    'นอกหน้าต่างเป็นทุ่งนามืด ๆ รถไฟก็กำลังวิ่งอยู่', 'ไม่มีทางที่ใครจะมาเคาะกระจกได้', 'ลุงที่นั่งหลับอยู่ฝั่งตรงข้าม ลืมตาขึ้นมามองต้น แล้วส่ายหน้าช้า ๆ'),
  S('black', { hold: 1.0, sfx: [{ id: 'window_tap', at: 0.2, vol: 0.4 }] }, 'ต้นไม่เปิดหน้าต่าง เขาหลับตาแน่น จนเสียงเคาะเงียบไปเอง'),

  // ================= CH5: LIGHTS OUT =================
  S('carriage', { cam: { z: [1.0, 1.06] }, sfx: [{ id: 'lights_off', at: 3.6, vol: 0.7 }], lightsOff: { at: 3.8 }, actors: [tonSeat({ eyes: 'worried' }), ghostP('girl', 1500, { flip: true })] },
    'ราวตีหนึ่ง รถไฟวิ่งเข้าอุโมงค์', 'แล้วไฟในตู้ทั้งหมด ก็ดับพรึ่บลง'),
  S('carriage_dark', { cam: { z: [1.0, 1.12], f: [960, 700] }, music: 'm_climax', amb: 'amb_train', sfx: [{ id: 'steps', at: 1.0, vol: 0.5 }, { id: 'whisper', at: 3.4, vol: 0.6 }], actors: [tonSeat({ eyes: 'closed', mouth: 'flat' })], props: [shadow(1300, 1010, 0.9, { op: 0.6 })] },
    'ต้นหลับตาทันที แล้วนับในใจ หนึ่ง สอง สาม', 'ตอนนับถึงห้า เขาได้ยินเสียงฝีเท้าเดินมาหยุดข้างที่นั่ง', 'ตอนนับถึงแปด มีลมหายใจเย็น ๆ เป่ารดต้นคอ'),
  S('carriage', { cam: { z: [1.1, 1.0] }, music: 'm_tension', actors: [tonSeat(scared()), ghostP('girl', 1500, { flip: true, eyes: 'dot' })] },
    'พอนับถึงสิบแล้วลืมตา ไฟในตู้ก็กลับมาติดเหมือนเดิม', 'ทุกอย่างเหมือนเดิมทุกอย่าง', 'ยกเว้นเด็กผู้หญิงชุดขาว ที่ตอนนี้ย้ายมานั่งหันหน้ามาทางต้น'),

  // ================= CH6: THE SNACK =================
  S('carriage', { cam: { z: [1.0, 1.08] }, sfx: [{ id: 'brakes', at: 0.3, vol: 0.4 }, { id: 'paper', at: 3.0, vol: 0.6 }], actors: [tonSeat({ eyes: 'worried' }), A('girl', 1240, 1000, 1.2, { op: 0.85, ghost: true, flip: true, armR: 'point' })] },
    'ตีหนึ่งสิบห้า รถจอดที่สถานีเล็ก ๆ สถานีหนึ่ง แล้วมีผู้โดยสารขึ้นมาเพิ่ม', 'เด็กผู้หญิงคนนั้นลุกมานั่งข้างต้น แล้วยื่นถุงขนมมาให้'),
  S('carriage', { cam: { z: [1.1, 1.2], f: [1100, 640] }, dof: true, actors: [tonSeat(scared()), A('girl', 1240, 1000, 1.2, { op: 0.85, ghost: true, flip: true, armR: 'point', eyes: 'happy', mouth: 'smile' })] },
    { t: 'พี่ หิวไหม กินด้วยกันสิ', voice: 'yai', who: 'girl' },
    'ต้นหิวมาก เพราะยังไม่ได้กินอะไรเลยตั้งแต่เย็น', 'แต่เขาจำได้ว่า เด็กคนนี้นั่งอยู่ก่อนเขาตั้งแต่ต้นทาง', 'ถ้าอย่างนั้น ใครกันที่เพิ่งขึ้นมาหลังตีหนึ่ง'),
  S('carriage', { cam: { z: [1.06, 1.0] }, actors: [tonSeat({ eyes: 'worried' }), A('cond', 1500, 1000, 1.35, { flip: true, op: 0.9 })] },
    ton('ไม่เป็นไร ขอบใจนะ'),
    'ต้นปฏิเสธไป แล้วเพิ่งเห็นว่าคนที่เพิ่งขึ้นมา', 'คือนายตรวจตั๋วคนเดิม ที่ยืนมองเขาอยู่ปลายตู้'),

  // ================= CH7: THE UNNAMED STATION =================
  S('ghost_station_train', { cam: { z: [1.0, 1.08] }, music: 'm_mystery', amb: 'amb_stop', sfx: [{ id: 'brakes', at: 0.3, vol: 0.6 }] },
    'ตีสองยี่สิบสอง รถไฟชะลอลงแล้วจอดนิ่ง', 'ข้างนอกเป็นสถานีเก่า ๆ ในหมอกหนาทึบ', 'ป้ายสถานีว่างเปล่า ไม่มีชื่อเขียนอยู่เลย'),
  S('train_window_who', { cam: { z: [1.0, 1.1] }, actors: [] },
    'ผู้โดยสารในตู้ทยอยลุกขึ้น เดินลงไปบนชานชาลาทีละคน', 'ทั้งลุงแก่ ๆ ทั้งเด็กผู้หญิงชุดขาว เดินหายเข้าไปในหมอก', 'ห้านาทีผ่านไป สิบนาทีผ่านไป รถไฟก็ยังไม่ออก'),
  S('carriage', { cam: { z: [1.0, 1.08] }, actors: [tonSeat(scared({ sweat: true }))] },
    'ในตู้เหลือต้นอยู่คนเดียว', 'เขาอยากลงไปถามว่ารถเสียหรือเปล่า', 'แต่กฎข้อที่หนึ่ง และข้อที่เจ็ด ทำให้เขานั่งนิ่งอยู่กับที่'),

  // ================= CH8: THE VOICE =================
  S('train_window_who', { cam: { z: [1.06, 1.18], f: [1180, 600] }, music: 'm_climax', sfx: [{ id: 'riser', at: 0.5, vol: 0.5 }] },
    'แล้วก็มีเสียงคุ้นหูดังมาจากชานชาลา', mom('ต้น ต้นลูก แม่มารับแล้ว'),
    mom('ลงมาเร็ว แม่รออยู่ตรงนี้')),
  S('carriage', { cam: { z: [1.14, 1.26], f: [960, 620] }, dof: true, sfx: [{ id: 'whisper', at: 1.5, vol: 0.6 }], actors: [tonSeat({ eyes: 'closed', mouth: 'flat', sweat: true })] },
    'มันคือเสียงแม่ เสียงที่ต้นจำได้ดีที่สุดในชีวิต', 'แต่แม่ของต้นป่วยอยู่ที่บ้านในลำปาง', 'ไม่มีทางมาอยู่ที่สถานีร้างกลางป่าตอนตีสองได้'),
  S('carriage', { cam: { z: [1.1, 1.0] }, actors: [tonSeat({ eyes: 'closed', mouth: 'frown' })] },
    mom('ต้น ทำไมไม่หันมาหาแม่ล่ะลูก'),
    'ต้นกำตั๋วในมือแน่น หลับตา แล้วท่องกฎข้อที่หกซ้ำ ๆ ในใจ', 'ห้ามหันไปมอง ห้ามหันไปมอง'),
  S('black', { hold: 1.5, sfx: [{ id: 'horn', at: 0.3, vol: 0.7 }, { id: 'depart', at: 1.2, vol: 0.6 }] }, 'จนนาทีที่สิบสาม หวูดรถไฟก็ดังขึ้น และรถก็ค่อย ๆ เคลื่อนออกจากสถานี'),

  // ================= CH9: DAWN =================
  S('carriage_dawn', { cam: { z: [1.0, 1.06] }, music: 'm_warm', amb: 'amb_train', actors: [tonSeat({ eyes: 'closed', mouth: 'flat' })] },
    'ต้นสะดุ้งตื่นอีกที แดดยามเช้าก็ส่องเข้ามาทางหน้าต่างแล้ว', 'ในตู้มีผู้โดยสารเต็มไปหมด มีเสียงคนคุยกัน เสียงแม่ค้าเดินขายกาแฟ'),
  S('platform_dawn', { cam: { z: [1.0, 1.08] }, amb: 'amb_dawn', sfx: [{ id: 'bell', at: 0.5, vol: 0.5 }], actors: [A('ton', 760, 1080, 1.4, { eyes: 'happy', mouth: 'smile' })] },
    'รถไฟจอดที่สถานีลำปาง ตรงเวลาตามตาราง', 'ต้นถามนายสถานีถึงขบวนพิเศษเมื่อคืน', 'นายสถานีทำหน้างง แล้วบอกว่า ขบวนเที่ยงคืนสิบสาม เลิกเดินรถไปตั้งแต่ก่อนต้นเกิดแล้ว'),
  S('house_day', { cam: { z: [1.0, 1.06] }, amb: 'amb_dawn', actors: [A('ton', 760, 1060, 1.35, { eyes: 'happy' }), A('mom', 1100, 1060, 1.3, { flip: true })] },
    'เมื่อกลับถึงบ้าน แม่ของต้นอาการดีขึ้นแล้ว', mom('เมื่อคืนแม่ฝันว่าไปยืนรอลูกที่สถานีรถไฟแน่ะ'), mom('เรียกเท่าไหร่ ลูกก็ไม่ยอมหันมา')),
  S('house_day', { cam: { z: [1.08, 1.2], f: [760, 700] }, music: 'm_sad', sfx: [{ id: 'hit', at: 2.4, vol: 0.5 }], actors: [A('ton', 760, 1060, 1.35, scared())] },
    'ต้นยิ้มแห้ง ๆ ไม่ได้เล่าอะไรให้แม่ฟัง', 'คืนนั้นตอนเก็บกระเป๋า เขาเจอตั๋วกระดาษสีเหลืองซีดอีกใบ อยู่ในกระเป๋าเสื้อ', 'เป็นตั๋วขากลับ ขบวนพิเศษ ออกเที่ยงคืนสิบสาม คืนวันอาทิตย์หน้า'),

  // ================= OUTRO =================
  S('card', { endcard: true, hold: 1.0 },
    'ถ้าคุณได้ยินเสียงคนที่รักที่สุด เรียกชื่อคุณจากชานชาลา', 'คุณจะหันไปมองไหม', 'คอมเมนต์บอกกันหน่อยนะ แล้วถ้าวันไหนตกรถไฟเที่ยวสุดท้าย', 'รอขบวนเช้าเถอะ อย่ารับตั๋วจากใครเลย'),
  S('black', { hold: 3, sfx: [{ id: 'horn', at: 0.5, vol: 0.5 }] }),
];
