// Episode 12: "กฎ 7 ข้อ ของโรงหนังรอบเที่ยงคืน" — fictional Thai horror story (non-graphic), rules series.
// { t, voice: 'yai', who } = ticket lady / seat neighbour voice; { t, who } animates with the narrator voice.

export const META = {
  title: 'กฎ 7 ข้อ ของโรงหนังรอบเที่ยงคืน',
  disclaimer: 'เรื่องนี้เป็นเรื่องแต่ง ตัวละครและโรงภาพยนตร์ไม่มีอยู่จริง',
  endcard: ['ถ้าเป็นคุณ', 'จะกล้าเปิดคลิปนั้นดูจนจบไหม?'],
  fps: 30,
};

export const SFX = {
  amb_street:  { prompt: 'quiet old town street at night, distant traffic, crickets, buzzing neon sign, no music', dur: 22, loop: true },
  amb_lobby:   { prompt: 'empty old cinema lobby at night, soft echo, buzzing light bulb, distant muffled film sound, no music', dur: 22, loop: true },
  amb_hall:    { prompt: 'inside an old cinema hall, film projector whirring from the back, muffled old film soundtrack, quiet audience, no music', dur: 22, loop: true },
  amb_silent:  { prompt: 'dead silent dark cinema hall, faint air conditioning hum, very quiet, eerie, no music', dur: 22, loop: true },
  amb_day:     { prompt: 'city street in the morning, light traffic, birds, construction machines far away, no music', dur: 20, loop: true },
  amb_room:    { prompt: 'small apartment room at night, ceiling fan humming, distant city, quiet, no music', dur: 20, loop: true },
  projector:   { prompt: 'old 35mm film projector starting up, clicking and whirring reels', dur: 4 },
  reel_stop:   { prompt: 'old film projector slowing and stopping, film flapping on the reel', dur: 3 },
  door_heavy:  { prompt: 'heavy cinema door closing with a deep thud and latch click', dur: 2 },
  tear:        { prompt: 'paper ticket torn in half, single crisp tear', dur: 1 },
  seat:        { prompt: 'old folding cinema seat creaking down', dur: 1.5 },
  static:      { prompt: 'old film static crackle and hiss, pops and scratches', dur: 4 },
  steps:       { prompt: 'slow footsteps on old carpet in a quiet hall', dur: 4 },
  whisper:     { prompt: 'faint breathy unintelligible whisper very close behind the listener, eerie', dur: 3 },
  laugh:       { prompt: 'a whole cinema audience laughing together in an old recording, slightly distorted and slowed, eerie', dur: 4 },
  beep:        { prompt: 'small digital camera beep, recording started', dur: 1 },
  hit:         { prompt: 'deep cinematic horror impact boom with a short reverb tail', dur: 3 },
  riser:       { prompt: 'slow tense horror riser, dissonant strings swelling, ends abruptly', dur: 5 },
  page:        { prompt: 'old paper card flipping onto a wooden table, single soft paper sound', dur: 1.5 },
  title_hit:   { prompt: 'cinematic horror title hit, low boom with whispering reverse swell', dur: 4 },
  bell:        { prompt: 'old electric cinema bell ringing for the show to start', dur: 3 },
};

export const MUSIC = {
  m_mystery: 'slow dark ambient horror underscore, low drone, soft old music box tones, sparse and quiet, no drums, no vocals',
  m_retro:   'old 1970s Thai film soundtrack style music, slightly warped vintage record, nostalgic but uneasy, no vocals',
  m_tension: 'quiet creeping horror tension underscore, low string drones, occasional wooden knocks and dissonant swells, no vocals',
  m_climax:  'intense but restrained horror climax underscore, pulsing low strings, heartbeat drum and projector-like ticking, rising tension, no vocals',
  m_after:   'calm daytime ambient underscore, soft piano, light but with an unsettling low drone underneath, no vocals',
};

const A = (id, x, y, s = 1.5, o = {}) => ({ id, x, y, s, ...o });
const S = (loc, spec, ...lines) => ({ loc, ...spec, lines });
const pa = (t) => ({ t, voice: 'yai', who: 'pa' });
const neigh = (t) => ({ t, voice: 'yai', who: 'neigh' });
const nat = (t) => ({ t, who: 'nat' });
const usher = (t) => ({ t, who: 'usher' });
const scared = (o = {}) => ({ eyes: 'wide', mouth: 'flat', ...o });
// audience seats: second row from the front, J13 is centre
const seatY = 900, seatS = 1.25;
const natSeat = (o = {}) => A('nat', 960, seatY, seatS, o);
const ghost = (id, x, o = {}) => A(id, x, seatY - 30, 1.12, { op: 0.8, ghost: true, ...o });

export const SHOTS = [
  // ================= HOOK =================
  S('cinema_front', { cam: { z: [1.0, 1.08] }, music: 'm_mystery', amb: 'amb_street' },
    'ตามเมืองต่างจังหวัด ยังมีโรงหนังสแตนด์อโลนเก่า ๆ หลงเหลืออยู่ไม่กี่แห่ง', 'ส่วนใหญ่ปิดตัวไปนานแล้ว เหลือแต่ตึกร้าง กับป้ายไฟที่ไม่เคยเปิดอีกเลย'),
  S('hall_dark', { cam: { z: [1.08, 1.0] }, amb: 'amb_hall', actors: [ghost('g1', 420), ghost('g3', 1500, { flip: true })] },
    'แต่มีคนเล่าว่า บางโรงยังมีรอบฉายพิเศษ', 'รอบเที่ยงคืน ที่ไม่มีโฆษณา และไม่มีขายตั๋วออนไลน์', 'ใครได้ตั๋วรอบนี้ จะเจอกฎ 7 ข้อพิมพ์อยู่ด้านหลัง'),
  S('black', {}, 'เรื่องนี้เกิดขึ้นกับนัท นักศึกษาภาพยนตร์ ที่อยากถ่ายสารคดีโรงหนังเก่าส่งอาจารย์'),
  S('black', { title: true, hold: 3.5, sfx: [{ id: 'title_hit', at: 0 }] }),

  // ================= CH1: THE TICKET =================
  S('cinema_front', { cam: { z: [1.0, 1.06] }, music: 'm_retro', amb: 'amb_street', actors: [A('nat', [300, 820], 1080, 1.35, { walk: true }), A('friend', [120, 620], 1080, 1.3, { walk: true })] },
    'นัทกับบอส เพื่อนสนิท ขับรถมาถึงโรงหนังศรีนครตอนสี่ทุ่ม', 'โรงนี้กำลังจะถูกรื้อในสัปดาห์หน้า นัทเลยอยากเก็บภาพไว้เป็นครั้งสุดท้าย', 'แต่ที่แปลกคือ ป้ายไฟหน้าโรงคืนนั้น กลับเปิดสว่างอยู่'),
  S('cinema_front', { cam: { z: [1.06, 1.12], f: [900, 700] }, actors: [A('nat', 820, 1080, 1.35, { eyes: 'worried' }), A('friend', 620, 1080, 1.3, scared())] },
    { t: 'นัท กูว่ากลับเถอะ มันดูแปลก ๆ ว่ะ', who: 'friend' }, nat('มาถึงแล้ว ขอเข้าไปดูแป๊บเดียว'),
    'บอสไม่ยอมเข้าไปด้วย เขานั่งรอในรถ ส่วนนัทเดินเข้าไปคนเดียว'),
  S('lobby', { cam: { z: [1.0, 1.06] }, amb: 'amb_lobby', actors: [A('nat', 520, 1080, 1.35, scared()), A('pa', 960, 790, 1.15, { op: 0.95 })] },
    'ในล็อบบี้ มีหญิงแก่คนหนึ่งนั่งอยู่หลังช่องขายตั๋ว', pa('มาดูรอบเที่ยงคืนใช่ไหม เหลือที่สุดท้ายพอดี'),
    nat('เอ่อ ผมแค่มาถ่ายรูปครับป้า')),
  S('lobby', { cam: { z: [1.06, 1.16], f: [900, 640] }, actors: [A('nat', 560, 1080, 1.35, { eyes: 'worried' }), A('pa', 960, 790, 1.15, { armR: 'point' })] },
    pa('ถ้าจะถ่าย ก็ต้องดูให้จบ'), 'ป้ายื่นตั๋วกระดาษสีชมพูซีด ๆ ออกมาใบหนึ่ง เขียนว่า แถว ญ ที่นั่ง 13',
    pa('อ่านข้างหลังให้ดี ทำให้ครบ แล้วจะได้กลับบ้าน')),

  // ================= CH2: THE RULES =================
  S('card', { rule: ['ด้านหลังตั๋ว', 'ผู้ชมรอบเที่ยงคืน\nโปรดปฏิบัติตามกฎ 7 ข้อ'], sfx: [{ id: 'page', at: 0 }], hold: 2.0, music: 'm_mystery' }),
  S('card', { rule: [1, 'เมื่อประตูโรงปิดแล้ว\nห้ามออกจนกว่าหนังจะจบ'], sfx: [{ id: 'page', at: 0 }, { id: 'door_heavy', at: 1.2, vol: 0.5 }], hold: 2.2 }),
  S('card', { rule: [2, 'นั่งตามที่นั่งบนตั๋วเท่านั้น\nถ้ามีคนนั่งอยู่ ห้ามไล่'], sfx: [{ id: 'page', at: 0 }, { id: 'seat', at: 1.2, vol: 0.5 }], hold: 2.2 }),
  S('card', { rule: [3, 'ห้ามคุยกับคนที่นั่งข้าง ๆ\nไม่ว่าเขาจะถามอะไร'], sfx: [{ id: 'page', at: 0 }, { id: 'whisper', at: 1.2, vol: 0.4 }], hold: 2.2 }),
  S('card', { rule: [4, 'ถ้าจอดับแต่ยังมีเสียง\nให้หลับตา จนกว่าเครื่องฉายจะหมุนอีกครั้ง'], sfx: [{ id: 'page', at: 0 }, { id: 'reel_stop', at: 1.2, vol: 0.5 }], hold: 2.4 }),
  S('card', { rule: [5, 'ถ้าแสงจากห้องฉายเป็นสีแดง\nห้ามหันไปมองด้านหลัง'], sfx: [{ id: 'page', at: 0 }, { id: 'projector', at: 1.2, vol: 0.4 }], hold: 2.2 }),
  S('card', { rule: [6, 'ถ้าเห็นตัวเองอยู่บนจอ\nให้ลุกออกทางประตูสีเขียวทันที'], sfx: [{ id: 'page', at: 0 }, { id: 'static', at: 1.2, vol: 0.4 }], hold: 2.4 }),
  S('card', { rule: [7, 'ห้ามถ่ายรูป หรืออัดวิดีโอ\nภายในโรงโดยเด็ดขาด'], sfx: [{ id: 'page', at: 0 }, { id: 'hit', at: 0.3, vol: 0.6 }], hold: 2.8 }),
  S('lobby', { cam: { z: [1.0, 1.08] }, amb: 'amb_lobby', sfx: [{ id: 'beep', at: 3.0, vol: 0.6 }], actors: [A('nat', 760, 1080, 1.35, { eyes: 'dot', mouth: 'smile' })] },
    'นัทอ่านจบแล้วยิ้ม คิดว่าเป็นลูกเล่นของคนที่จัดงานอำลาโรงหนัง', 'แต่กฎข้อเจ็ด ทำให้เขาเสียดาย เพราะเขามาเพื่อถ่ายโดยเฉพาะ', 'สุดท้าย นัทแอบเปิดกล้องตัวเล็ก ๆ ไว้ในกระเป๋าเสื้อ ให้เลนส์โผล่ออกมานิดเดียว'),

  // ================= CH3: SEAT J13 =================
  S('hall', { cam: { z: [1.0, 1.06] }, music: 'm_tension', amb: 'amb_hall', sfx: [{ id: 'bell', at: 0.5, vol: 0.5 }, { id: 'door_heavy', at: 4.0, vol: 0.6 }], actors: [ghost('g1', 380), ghost('g2', 580), ghost('g3', 1360, { flip: true }), natSeat({ eyes: 'worried' })] },
    'ในโรงมีคนนั่งอยู่ราวสิบกว่าคน ทุกคนแต่งตัวเหมือนคนสมัยก่อน', 'นัทเดินหาแถว ญ ที่นั่ง 13 แล้วนั่งลง', 'ตอนเที่ยงคืนตรง ประตูโรงก็ปิดลงเสียงดังปัง'),
  S('hall', { cam: { z: [1.06, 1.14], f: [1060, 640] }, sfx: [{ id: 'seat', at: 1.0, vol: 0.6 }], actors: [natSeat({ eyes: 'worried' }), ghost('neigh', 1180, { flip: true })] },
    'ที่นั่ง 14 ข้าง ๆ เขา ว่างเปล่าตอนที่เขานั่งลง', 'แต่พอไฟในโรงหรี่ลง', 'ก็มีผู้หญิงผมยาวในชุดลายดอก มานั่งอยู่ตรงนั้นแล้ว'),
  S('hall_dark', { cam: { z: [1.0, 1.08] }, sfx: [{ id: 'projector', at: 0.4, vol: 0.6 }], actors: [natSeat({ eyes: 'dot' }), ghost('neigh', 1180, { flip: true })] },
    'เครื่องฉายเริ่มหมุน หนังเป็นหนังไทยขาวดำเก่า ๆ ที่นัทไม่เคยเห็นมาก่อน', 'ไม่มีชื่อเรื่อง ไม่มีชื่อนักแสดง', 'มีแค่ภาพโรงหนังโรงหนึ่ง ที่หน้าตาเหมือนโรงนี้ทุกอย่าง'),

  // ================= CH4: THE NEIGHBOUR =================
  S('hall_dark', { cam: { z: [1.08, 1.18], f: [1060, 620] }, dof: true, sfx: [{ id: 'whisper', at: 0.3, vol: 0.5 }], actors: [natSeat(scared()), ghost('neigh', 1180, { flip: true, eyes: 'happy' })] },
    neigh('น้อง มาคนเดียวเหรอ'), neigh('เห็นเพื่อนน้องนั่งรออยู่ในรถข้างนอกนะ'),
    'นัทเกือบจะหันไปตอบ แต่นึกถึงกฎข้อที่สามได้ทัน'),
  S('hall_dark', { cam: { z: [1.18, 1.1] }, actors: [natSeat({ eyes: 'closed', mouth: 'frown', sweat: true }), ghost('neigh', 1180, { flip: true, eyes: 'dot' })] },
    neigh('ไม่คุยด้วยก็ได้ แต่เดี๋ยวพี่บอกอะไรให้'), neigh('เพื่อนน้องไม่ได้นั่งอยู่ในรถแล้วนะ'),
    'นัทกำมือแน่น จ้องจอไว้อย่างเดียว ทั้งที่ใจอยากวิ่งออกไปดูบอสแทบขาด'),

  // ================= CH5: SCREEN OFF =================
  S('screen', { cam: { z: [1.0, 1.06] }, amb: 'amb_hall', sfx: [{ id: 'reel_stop', at: 3.0, vol: 0.7 }] },
    'ราวเที่ยงคืนครึ่ง หนังบนจอเริ่มสั่นและกระตุก', 'แล้วจอก็ดับมืดลง'),
  S('screen_off', { cam: { z: [1.0, 1.08] }, music: 'm_climax', amb: 'amb_silent', sfx: [{ id: 'laugh', at: 1.4, vol: 0.5 }, { id: 'steps', at: 4.0, vol: 0.5 }] },
    'แต่เสียงของหนังยังดังต่อ', 'เป็นเสียงคนทั้งโรงหัวเราะพร้อมกัน ทั้งที่บนจอไม่มีอะไรเลย', 'นัทหลับตาลงทันที แล้วได้ยินเสียงฝีเท้าเดินลงมาตามทางเดิน ช้า ๆ'),
  S('hall_dark', { cam: { z: [1.06, 1.16], f: [960, 640] }, sfx: [{ id: 'projector', at: 3.4, vol: 0.6 }], actors: [natSeat({ eyes: 'closed', mouth: 'flat', sweat: true })] },
    'ฝีเท้ามาหยุดที่แถว ญ', 'แล้วมีคนก้มลงมาใกล้ ๆ หน้าเขา ใกล้จนรู้สึกได้ถึงลมหายใจเย็น ๆ', 'จนกระทั่งเสียงเครื่องฉายหมุนดังขึ้นอีกครั้ง นัทถึงกล้าลืมตา'),

  // ================= CH6: RED LIGHT =================
  S('hall_red', { cam: { z: [1.0, 1.08] }, music: 'm_tension', amb: 'amb_hall', sfx: [{ id: 'riser', at: 0.6, vol: 0.4 }], actors: [ghost('g1', 380, { eyes: 'closed' }), ghost('g2', 580, { eyes: 'closed' }), natSeat(scared()), ghost('g3', 1360, { flip: true, eyes: 'closed' })] },
    'แต่แสงที่สาดออกมาจากห้องฉายด้านหลัง ตอนนี้กลายเป็นสีแดง', 'คนดูทุกคนในโรงก้มหน้า หลับตานิ่ง', 'มีแค่นัทคนเดียวที่ยังลืมตาอยู่'),
  S('hall_red', { cam: { z: [1.1, 1.2], f: [960, 560] }, dof: true, sfx: [{ id: 'steps', at: 0.6, vol: 0.4 }], actors: [natSeat({ eyes: 'closed', mouth: 'frown', sweat: true })] },
    usher('ที่นั่ง ญ 13 ครับ'), usher('ช่วยหันมาทางห้องฉายหน่อยครับ ตั๋วของคุณมีปัญหา'),
    'นัทรู้ว่าห้ามหัน เขาจึงก้มหน้าหลับตาเหมือนคนอื่น ๆ', 'จนแสงสีแดงค่อย ๆ จางหายไป'),

  // ================= CH7: HIMSELF ON SCREEN =================
  S('screen_self', { cam: { z: [1.0, 1.1] }, music: 'm_climax', sfx: [{ id: 'static', at: 0.3, vol: 0.5 }, { id: 'hit', at: 3.2, vol: 0.6 }] },
    'ตอนตีหนึ่ง ภาพบนจอเปลี่ยนไป', 'มันคือภาพในโรงหนังโรงนี้ ถ่ายจากมุมจอ หันมาทางคนดู', 'และคนที่นั่งอยู่ที่แถว ญ ที่นั่ง 13 บนจอ ก็คือตัวนัทเอง'),
  S('screen_self', { cam: { z: [1.1, 1.24], f: [1120, 520] }, dof: true, sfx: [{ id: 'whisper', at: 1.0, vol: 0.5 }] },
    'นัทบนจอค่อย ๆ หันหน้ามาทางกล้อง', 'แล้วยิ้มให้เขา', 'ทั้งที่ตัวนัทจริง ๆ ไม่ได้ยิ้มเลย'),
  S('exit_door', { cam: { z: [1.0, 1.1] }, amb: 'amb_silent', sfx: [{ id: 'seat', at: 0.3, vol: 0.6 }, { id: 'door_heavy', at: 4.2, vol: 0.7 }], actors: [A('nat', [600, 900], 1080, 1.35, { walk: true, eyes: 'wide', mouth: 'frown', sweat: true })] },
    'กฎข้อที่หกบอกว่า ให้ลุกออกทางประตูสีเขียวทันที', 'นัทลุกพรวดขึ้น เดินไปตามแสงไฟสีเขียวโดยไม่หันกลับไปมองจอ', 'แล้วผลักประตูออกไป'),

  // ================= CH8: MORNING =================
  S('cinema_gone_night', { cam: { z: [1.0, 1.06] }, music: 'm_after', amb: 'amb_street', actors: [A('nat', 760, 1080, 1.35, scared()), A('friend', 1160, 1080, 1.3, { flip: true, eyes: 'worried' })] },
    'นัทออกมายืนอยู่ข้างถนน บอสวิ่งเข้ามาหาด้วยหน้าตาตกใจ', { t: 'มึงหายไปไหนมา กูตามหาตั้งสามชั่วโมง', who: 'friend' },
    'นัทหันกลับไปมองโรงหนัง แต่ตรงนั้นมีแค่รั้วสังกะสี กับที่ดินโล่ง ๆ'),
  S('cinema_gone', { cam: { z: [1.0, 1.08] }, amb: 'amb_day', actors: [A('nat', 760, 1080, 1.35, { eyes: 'worried' })] },
    'วันรุ่งขึ้น นัทกลับมาที่เดิมอีกครั้ง', 'คนแถวนั้นบอกว่า โรงหนังศรีนครถูกรื้อไปตั้งแต่สามปีก่อนแล้ว', 'หลังจากเกิดไฟไหม้ในรอบฉายเที่ยงคืนครั้งสุดท้าย'),

  // ================= TWIST =================
  S('room_night', { cam: { z: [1.0, 1.08] }, music: 'm_mystery', amb: 'amb_room', sfx: [{ id: 'beep', at: 1.0, vol: 0.5 }], actors: [A('nat', 960, 1080, 1.35, { eyes: 'worried' })] },
    'คืนนั้น นัทนึกขึ้นได้ว่า เขาแอบเปิดกล้องไว้ในกระเป๋าเสื้อตลอดเวลา', 'เขาเปิดไฟล์วิดีโอขึ้นมาดู', 'ภาพแรกเป็นจอหนังที่ฉายภาพขาวดำตามปกติ'),
  S('hall_dark', { cam: { z: [1.06, 1.22], f: [960, 560] }, dof: true, sfx: [{ id: 'static', at: 0.3, vol: 0.4 }, { id: 'hit', at: 4.0, vol: 0.7 }], actors: [ghost('g1', 380, { eyes: 'wide' }), ghost('g2', 580, { eyes: 'wide' }), ghost('neigh', 1180, { flip: true, eyes: 'wide', mouth: 'smile' }), ghost('g3', 1360, { flip: true, eyes: 'wide' })] },
    'แต่พอถึงนาทีที่สิบสาม ภาพในคลิปก็เปลี่ยนเป็นภาพคนดูในโรง', 'ทุกคนหันหน้ามามองกล้อง พร้อมกันหมด', 'และที่นั่ง ญ 13 ในคลิปนั้น ว่างเปล่า'),
  S('room_night', { cam: { z: [1.1, 1.2], f: [960, 600] }, dof: true, sfx: [{ id: 'whisper', at: 2.0, vol: 0.6 }], actors: [A('nat', 960, 1080, 1.35, scared({ sweat: true }))] },
    'คลิปยังเหลือเวลาอีกสองชั่วโมง', 'และนัทยังไม่กล้ากดดูต่อ จนถึงทุกวันนี้'),
  S('card', { endcard: true, hold: 1.0 },
    'ถ้าเป็นคุณ จะกล้าเปิดคลิปนั้นดูจนจบไหม', 'คอมเมนต์บอกกันหน่อย'),
  S('black', { hold: 3, sfx: [{ id: 'projector', at: 0.4, vol: 0.5 }] }),
];
