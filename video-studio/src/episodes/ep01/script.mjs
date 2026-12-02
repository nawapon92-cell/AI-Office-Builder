// Episode 1: "กฎ 7 ข้อ ของหมู่บ้านกลางทุ่ง" — fictional Thai folk-horror story (non-graphic).
// Each shot: location, camera, actors, optional props/fx/sfx, and narration lines.
// A line can be a string (narrator) or { t, who } where `who` makes that actor's mouth move.

export const META = {
  title: 'กฎ 7 ข้อ ของหมู่บ้านกลางทุ่ง',
  disclaimer: 'เรื่องนี้เป็นเรื่องแต่ง ตัวละครและสถานที่ไม่มีอยู่จริง',
  fps: 30,
};

// ---- sound design library (generated with ElevenLabs Sound Effects) ----
export const SFX = {
  amb_field:    { prompt: 'night ambience in a tall grass field in rural Thailand, crickets, soft wind rustling dry grass, distant frogs, no music', dur: 22, loop: true },
  amb_dusk:     { prompt: 'rural Thai village at dusk, evening birds, cicadas, distant dog bark, calm ambience, no music', dur: 22, loop: true },
  amb_interior: { prompt: 'quiet inside an old wooden house at night, muffled crickets outside, occasional soft wood creak, very calm room tone', dur: 22, loop: true },
  amb_road:     { prompt: 'interior of an old car driving on a countryside road, steady engine hum and road noise, windows slightly open', dur: 15, loop: true },
  whistle:      { prompt: 'a young man softly whistling a short playful four note tune in a quiet room', dur: 3 },
  whistle_echo: { prompt: 'the same short four note whistle tune answered from far away outside in an open field at night, slightly slower and off key, eerie', dur: 4 },
  cowbell:      { prompt: 'a single wooden cowbell clanking slowly far away in an empty field at night, eerie, sparse', dur: 6 },
  cowbell_near: { prompt: 'a wooden cowbell clanking slowly very close, right underneath a wooden floor, eerie and quiet', dur: 6 },
  lamp_out:     { prompt: 'small oil lamp flame being turned down and going out, soft whoosh', dur: 2 },
  hit:          { prompt: 'deep cinematic horror impact boom with a short reverb tail', dur: 3 },
  riser:        { prompt: 'slow tense horror riser, dissonant strings swelling, ends abruptly', dur: 5 },
  page:         { prompt: 'old paper card flipping onto a wooden table, single soft paper sound', dur: 1.5 },
  footsteps_grass: { prompt: 'slow footsteps walking through tall dry grass at night, several people', dur: 6 },
  steps_behind: { prompt: 'single slow footsteps crunching dry grass behind the listener, getting closer, eerie', dur: 5 },
  rooster:      { prompt: 'a rooster crowing at dawn from a nearby village, single crow', dur: 4 },
  wind_gust:    { prompt: 'strong gust of night wind sweeping through tall grass, rising then fading', dur: 4 },
  candle_flare: { prompt: 'candle flames suddenly flaring up together, soft magical whoosh with shimmer', dur: 3 },
  window_creak: { prompt: 'old wooden window shutters slowly creaking open, night breeze', dur: 3 },
  door_knock_soft: { prompt: 'two soft knocks on a wooden wall from outside at night', dur: 2 },
  car_stop:     { prompt: 'old car slowing down on gravel and engine turning off', dur: 4 },
  title_hit:    { prompt: 'cinematic horror title hit, low boom with whispering reverse swell', dur: 4 },
  camera_shutter: { prompt: 'single film camera shutter click', dur: 1 },
};

// ---- music cues (ElevenLabs Music); length is filled in from the timeline ----
export const MUSIC = {
  m_mystery: 'slow dark ambient horror underscore, low drone, sparse felt piano notes, Thai folk wooden xylophone (ranat) very soft, no drums, no vocals',
  m_warm:    'gentle warm acoustic underscore, Thai phin (lute) plucking softly, nostalgic countryside evening, slow tempo, no vocals',
  m_tension: 'quiet creeping horror tension underscore, low string drones, faint ticking, occasional dissonant swells, no vocals',
  m_climax:  'intense but restrained horror climax underscore, pulsing low strings and taiko-like heartbeat drum, rising tension, no vocals',
  m_sad:     'melancholic soft piano and ambient pads at dawn, bittersweet and calm, with an unsettling note at the end, no vocals',
};

// ---- helpers ----
const A = (id, x, y, s = 1.5, o = {}) => ({ id, x, y, s, ...o });
const five = (y, s, o = {}, ids = ['ton', 'oat', 'boss', 'prae', 'jay'], xs = [250, 610, 970, 1340, 1700]) =>
  ids.map((id, i) => A(id, xs[i], y, s, o[id] || {}));
const close = (id, o = {}) => A(id, 960, 1200, 2.7, o);
const S = (loc, spec, ...lines) => ({ loc, ...spec, lines });

const candles = { ton: { candle: 'L', armL: 'hold' }, oat: { candle: 'L', armL: 'hold' }, boss: { candle: 'R', armR: 'hold' }, prae: { candle: 'R', armR: 'hold' }, jay: { candle: 'R', armR: 'hold' } };
const scared = (o = {}) => ({ eyes: 'wide', mouth: 'flat', ...o });

export const SHOTS = [
  // ================= HOOK =================
  S('field_night', { cam: { z: [1.0, 1.08] }, actors: five(830, 1.55, candles), music: 'm_mystery', amb: 'amb_field' },
    'ถ้าคืนหนึ่ง มีใครสักคนเรียกชื่อคุณจากกลางทุ่งนา', 'ด้วยเสียงของคนที่คุณรักที่สุด'),
  S('field_night', { cam: { z: [1.15, 1.25], f: [970, 520] }, actors: five(830, 1.55, { ...candles, oat: { ...candles.oat, eyes: 'determined' } }), dof: true },
    'คุณจะหันกลับไปมองไหม'),
  S('field_night', { cam: { z: [1.0, 1.05], p: [-40, 0] }, actors: five(830, 1.55, { ton: { ...candles.ton, ...scared() }, oat: candles.oat, boss: { ...candles.boss, ...scared({ mouth: 'o' }) }, prae: { ...candles.prae, ...scared() } }, ['ton', 'oat', 'boss', 'prae'], [380, 760, 1160, 1540]) },
    'คืนนั้น มีสี่คนถือเทียนคนละเล่ม ยืนอยู่กลางทุ่งหญ้าที่สูงท่วมเอว', 'พวกเขาตกลงกันว่า ไม่ว่าจะได้ยินอะไร จะไม่มีใครหันหลังกลับ'),
  S('field_night', { cam: { z: [1.05, 1.0] }, props: [{ type: 'shadow', x: 1500, y: 700, s: 0.55, op: 0.75, depth: 0.55 }], sfx: [{ id: 'riser', at: 0 }] },
    'เพราะนั่นคือกฎข้อสุดท้าย ที่ยายบอกไว้'),
  S('black', { cam: { z: [1, 1] } }, 'แต่เรื่องทั้งหมด เริ่มต้นตั้งแต่เย็นวันนั้น'),
  S('black', { title: true, hold: 3.5, sfx: [{ id: 'title_hit', at: 0 }] }),

  // ================= ARRIVAL =================
  S('road_dusk', { cam: { z: [1.0, 1.06], p: [0, 0] }, props: [{ type: 'car', x: [-300, 2200], y: 860, s: 1.2 }], music: 'm_warm', amb: 'amb_road' },
    'ช่วงปิดเทอมปีนั้น ต้นชวนเพื่อนสนิทอีกสี่คน ไปเที่ยวบ้านยายที่ต่างจังหวัด', 'หมู่บ้านนี้อยู่ลึกเข้าไปจากถนนใหญ่เกือบสามสิบกิโล'),
  S('road_dusk', { cam: { z: [1.08, 1.0], p: [60, 0] }, dof: true },
    'สองข้างทางมีแต่ทุ่งนากว้างสุดลูกหูลูกตา กับต้นตาลที่ยืนห่างกันเป็นระยะ'),
  S('road_dusk', { cam: { z: [1, 1.05] }, actors: [close('oat', { eyes: 'determined', mouth: 'smile' })], dof: true },
    'โอ๊ต คนที่กล้าที่สุดในกลุ่ม เป็นคนขับรถ'),
  S('road_dusk', { cam: { z: [1, 1.05] }, actors: [close('boss', { eyes: 'wide', mouth: 'flat', armL: 'hold', armR: 'hold' })], dof: true },
    'บอสนั่งกอดกระเป๋าอยู่เบาะหลัง เพราะเป็นคนขวัญอ่อนที่สุดในกลุ่ม'),
  S('road_dusk', { cam: { z: [1, 1.05] }, actors: [close('prae', { eyes: 'happy', mouth: 'smile' })], dof: true, sfx: [{ id: 'camera_shutter', at: 1.2 }, { id: 'camera_shutter', at: 2.4 }] },
    'แพรหยิบกล้องขึ้นมาถ่ายรูปพระอาทิตย์ตกไม่หยุด'),
  S('road_dusk', { cam: { z: [1, 1.05] }, actors: [close('jay', { eyes: 'smug', mouth: 'flat', armR: 'hold' })], dof: true },
    'ส่วนเจ เอาแต่บ่นว่าที่นี่ไม่มีสัญญาณโทรศัพท์เลยสักขีด'),
  S('road_dusk', { cam: { z: [1, 1.04] }, actors: [close('ton', { eyes: 'happy', mouth: 'open' })], dof: true },
    { t: 'ต้นหัวเราะ แล้วบอกเพื่อน ๆ ว่า อีกนิดเดียวก็ถึงแล้ว ยายรออยู่', who: 'ton' }),
  S('road_dusk', { cam: { z: [1.0, 1.12], f: [1500, 600] }, props: [{ type: 'car', x: [400, 1200], y: 860, s: 1.2 }, { type: 'shadow', x: 1640, y: 640, s: 0.32, op: 0.55, depth: 0.5 }], sfx: [{ id: 'hit', at: 3.2, vol: 0.5 }] },
    'ตอนนั้นไม่มีใครสังเกตเลยว่า ในทุ่งข้างทาง', 'มีอะไรบางอย่างยืนมองรถคันนี้อยู่'),

  // ================= GRANDMA'S HOUSE =================
  S('house_dusk', { cam: { z: [1.0, 1.05], p: [-30, 0] }, props: [{ type: 'car', x: [2300, 1500], y: 800, s: 1.0, stop: true }], amb: 'amb_dusk', sfx: [{ id: 'car_stop', at: 0.5 }] },
    'บ้านยายเป็นบ้านไม้ใต้ถุนสูง หลังคาสังกะสีเก่า ๆ', 'ด้านหลังบ้าน เป็นทุ่งหญ้าที่ไม่มีใครทำนามาหลายปีแล้ว'),
  S('house_dusk', { cam: { z: [1.0, 1.04] }, actors: [A('yai', 380, 560, 1.12, { eyes: 'happy', mouth: 'open', armR: 'wave' }), A('ton', 1450, 730, 1.5, { eyes: 'happy', mouth: 'open', armR: 'wave' }), A('oat', 1730, 750, 1.5)] },
    'ยายเพียรยืนรอหลานอยู่หน้าบันได ยิ้มกว้างทันทีที่เห็นต้น'),
  S('house_dusk', { cam: { z: [1.0, 1.06], p: [40, 0] }, actors: [A('yai', 330, 600, 1.2, { eyes: 'worried', mouth: 'flat' }), ...five(760, 1.15, {}, ['ton', 'oat', 'boss', 'prae', 'jay'], [800, 1050, 1300, 1550, 1800])] },
    'แต่พอยายเห็นว่าต้นพาเพื่อนมาด้วยอีกสี่คน รอยยิ้มนั้นก็ค่อย ๆ หายไป'),
  S('house_dusk', { cam: { z: [1.0, 1.1], f: [380, 420] }, actors: [A('yai', 380, 620, 1.3, { eyes: 'worried', mouth: 'open', armR: 'point' })], dof: true },
    { t: 'ยายนับเพื่อนของต้นทีละคน หนึ่ง สอง สาม สี่ ห้า', who: 'yai' }, { t: 'แล้วพึมพำเบา ๆ ว่า ห้าคน ดีแล้ว อย่าให้เกินห้า', who: 'yai' }),
  S('house_dusk', { cam: { z: [1.05, 1.0] }, actors: five(760, 1.4, { boss: scared(), prae: { eyes: 'worried', mouth: 'flat' }, jay: { eyes: 'smug', mouth: 'smile' } }) },
    'ไม่มีใครเข้าใจว่ายายหมายถึงอะไร'),

  // ================= THE RULES =================
  S('house_night', { cam: { z: [1.0, 1.06] }, actors: [A('yai', 960, 820, 1.35, { eyes: 'worried', mouth: 'flat' }), ...five(900, 1.15, {}, ['ton', 'oat', 'boss', 'prae', 'jay'], [330, 600, 1320, 1590, 1840])], music: 'm_mystery', amb: 'amb_field' },
    'คืนนั้นหลังกินข้าวเสร็จ ยายเรียกทุกคนมานั่งล้อมวงบนชานบ้าน', 'ยายบอกว่า หมู่บ้านนี้มีกฎที่คนแก่ ๆ บอกต่อกันมานาน'),
  S('house_night', { cam: { z: [1.0, 1.12], f: [960, 560] }, actors: [A('yai', 960, 1180, 2.6, { eyes: 'worried', mouth: 'open' })], dof: true },
    { t: 'ใครจะเชื่อหรือไม่เชื่อก็ได้ แต่ตราบใดที่อยู่ที่นี่ ต้องทำตามให้ครบทุกข้อ', who: 'yai' }),

  S('card', { rule: [1, 'ถ้าได้ยินใครเรียกชื่อหลังสามทุ่ม\nห้ามขานรับเด็ดขาด'], sfx: [{ id: 'page', at: 0 }], hold: 1.2 },
    'กฎข้อแรก ถ้าได้ยินใครเรียกชื่อหลังสามทุ่ม ห้ามขานรับเด็ดขาด', 'ต่อให้เป็นเสียงของยายเองก็ตาม', 'เพราะยายจะไม่มีวันเรียกใครหลังสามทุ่ม'),
  S('card', { rule: [2, 'ห้ามเปิดหน้าต่างฝั่งที่หันไปทางทุ่ง\nหลังพระอาทิตย์ตก'], sfx: [{ id: 'page', at: 0 }], hold: 1.2 },
    'ข้อสอง ห้ามเปิดหน้าต่างฝั่งที่หันไปทางทุ่ง หลังพระอาทิตย์ตก'),
  S('card', { rule: [3, 'ห้ามผิวปากตอนกลางคืน'], sfx: [{ id: 'page', at: 0 }], hold: 1.2 },
    'ข้อสาม ห้ามผิวปากตอนกลางคืน', 'คนเฒ่าคนแก่เชื่อกันว่า เสียงผิวปาก คือเสียงเรียกของที่อยู่ในทุ่ง'),
  S('card', { rule: [4, 'ถ้าได้ยินเสียงกระดิ่งวัวในทุ่ง\nให้ดับไฟ แล้วอยู่เงียบ ๆ'], sfx: [{ id: 'page', at: 0 }, { id: 'cowbell', at: 2, vol: 0.5 }], hold: 1.2 },
    'ข้อสี่ ถ้าได้ยินเสียงกระดิ่งวัวดังมาจากในทุ่ง', 'ให้ดับตะเกียงทุกดวง แล้วอยู่เงียบ ๆ จนกว่าเสียงจะหายไป', 'ทั้งที่หมู่บ้านนี้ ไม่มีใครเลี้ยงวัวมาหลายสิบปีแล้ว'),
  S('card', { rule: [5, 'ห้ามนับจำนวนคนในบ้านตอนกลางคืน'], sfx: [{ id: 'page', at: 0 }], hold: 1.2 },
    'ข้อห้า ห้ามนับจำนวนคนในบ้านตอนกลางคืน', 'เพราะถ้านับแล้วได้เกินกว่าที่ควรจะเป็น', 'แปลว่ามีบางอย่าง เข้ามาอยู่กับเราแล้ว'),
  S('card', { rule: [6, 'ถ้าต้องเข้าไปในทุ่งตอนกลางคืน\nต้องถือเทียนคนละเล่ม ห้ามให้เทียนดับ'], sfx: [{ id: 'page', at: 0 }], hold: 1.2 },
    'ข้อหก ถ้าจำเป็นต้องเข้าไปในทุ่งตอนกลางคืน', 'ทุกคนต้องถือเทียนคนละเล่ม และห้ามปล่อยให้เทียนดับ'),
  S('card', { rule: [7, 'อยู่ในทุ่งแล้ว ห้ามหันหลังกลับ\nจนกว่าไก่จะขัน'], sfx: [{ id: 'page', at: 0 }, { id: 'hit', at: 0.3, vol: 0.6 }], hold: 1.8 },
    'และข้อสุดท้าย ถ้าอยู่ในทุ่งแล้ว ไม่ว่าจะได้ยินเสียงอะไรข้างหลัง', 'ห้ามหันกลับไปมองเด็ดขาด จนกว่าไก่จะขัน'),

  S('interior', { cam: { z: [1.0, 1.06], f: [400, 300] }, actors: [A('yai', 640, 840, 1.3, { eyes: 'closed', mouth: 'flat' })] },
    'พูดจบ ยายก็ลุกขึ้นไปจุดเทียนไว้ที่หิ้งพระ แล้วเข้านอนเงียบ ๆ'),
  S('house_night', { cam: { z: [1.0, 1.05] }, actors: five(880, 1.4, { boss: scared({ mouth: 'wavy' }), prae: { eyes: 'worried', mouth: 'flat', armR: 'hold' }, ton: { eyes: 'worried', mouth: 'flat' }, oat: { eyes: 'dot', mouth: 'flat' }, jay: { eyes: 'happy', mouth: 'open' } }) },
    'บอสหน้าซีดไปทั้งหน้า ส่วนแพรรีบจดกฎทั้งเจ็ดข้อลงในโทรศัพท์'),
  S('house_night', { cam: { z: [1, 1.06] }, actors: [close('jay', { eyes: 'happy', mouth: 'open', armR: 'hip' })], dof: true },
    'มีแค่เจคนเดียว ที่หัวเราะออกมา', { t: 'เจบอกว่า กฎพวกนี้คนแก่แต่งขึ้นมาหลอกเด็ก ไม่ให้ออกไปเล่นตอนกลางคืนเท่านั้นแหละ', who: 'jay' }),

  // ================= NIGHT ONE: WHISTLE & COWBELL =================
  S('interior', { cam: { z: [1.0, 1.06] }, actors: five(840, 1.25, { ton: { eyes: 'closed' }, oat: { eyes: 'closed', mouth: 'flat' }, boss: { eyes: 'closed', mouth: 'flat' }, prae: { eyes: 'closed' }, jay: { eyes: 'dot', mouth: 'flat' } }, ['ton', 'oat', 'boss', 'prae', 'jay'], [430, 690, 950, 1210, 1470]), music: 'm_tension', amb: 'amb_interior' },
    'คืนนั้น ทั้งห้าคนนอนเรียงกันในมุ้งหลังใหญ่ กลางห้องโถงของบ้าน', 'ตะเกียงน้ำมันดวงเดียว ส่องแสงสีส้มสลัว ๆ ไปทั่วห้อง'),
  S('yard_night', { cam: { z: [1.0, 1.08], p: [-60, 0] } },
    'ข้างนอกเงียบมาก เงียบจนได้ยินเสียงหญ้าในทุ่งเสียดสีกันตามลม'),
  S('interior', { cam: { z: [1.0, 1.1], f: [1470, 600] }, actors: five(840, 1.25, { ton: { eyes: 'closed' }, oat: { eyes: 'closed', mouth: 'flat' }, boss: { eyes: 'closed', mouth: 'flat' }, prae: { eyes: 'closed' }, jay: { eyes: 'smug', mouth: 'smile' } }, ['ton', 'oat', 'boss', 'prae', 'jay'], [430, 690, 950, 1210, 1470]) },
    'ราว ๆ สี่ทุ่ม เจนอนไม่หลับ', 'แล้วเขาก็ทำสิ่งที่ไม่ควรทำที่สุด'),
  S('interior', { cam: { z: [1, 1.05] }, actors: [close('jay', { eyes: 'smug', mouth: 'o' })], dof: true, sfx: [{ id: 'whistle', at: 0.2 }] },
    'เจผิวปากเป็นเพลงเบา ๆ เพื่อแกล้งให้บอสกลัว'),
  S('interior', { cam: { z: [1.05, 1.0] }, actors: five(840, 1.25, { ton: scared(), oat: { eyes: 'determined', mouth: 'flat', armR: 'point' }, boss: scared({ mouth: 'o' }), prae: scared(), jay: { eyes: 'dot', mouth: 'flat' } }, ['ton', 'oat', 'boss', 'prae', 'jay'], [430, 690, 950, 1210, 1470]) },
    'โอ๊ตรีบตบแขนเจให้หยุด', 'ทุกคนเงียบ'),
  S('yard_night', { cam: { z: [1.0, 1.15], f: [700, 600] }, sfx: [{ id: 'whistle_echo', at: 2.0 }], hold: 1.5 },
    'แล้วจากที่ไหนสักแห่งในทุ่งด้านหลังบ้าน', 'ก็มีเสียงผิวปากเป็นเพลงเดียวกัน ดังตอบกลับมา'),
  S('interior', { cam: { z: [1, 1.08] }, actors: [close('boss', scared({ mouth: 'o' }))], dof: true },
    'ช้ากว่าเดิมนิดหนึ่ง และเพี้ยนกว่าเดิมนิดหนึ่ง', 'เหมือนมีใครกำลังพยายามเลียนแบบ'),
  S('yard_night', { cam: { z: [1.08, 1.0] }, sfx: [{ id: 'cowbell', at: 0.5 }], hold: 1.0 },
    'จากนั้น เสียงกระดิ่งวัวก็ดังขึ้นมาจากในทุ่ง'),
  S('interior', { cam: { z: [1.0, 1.05] }, actors: five(840, 1.25, { ton: { eyes: 'worried', mouth: 'flat', armR: 'point' }, oat: scared(), boss: scared(), prae: scared(), jay: scared() }, ['ton', 'oat', 'boss', 'prae', 'jay'], [430, 690, 950, 1210, 1470]), sfx: [{ id: 'lamp_out', at: 2.6 }], lightsOff: { at: 2.8 } },
    'ต้นจำกฎข้อสี่ได้ทันที เขาเอื้อมมือไปหรี่ตะเกียงจนดับ'),
  S('interior', { cam: { z: [1.0, 1.04] }, actors: five(840, 1.25, { ton: scared(), oat: scared(), boss: scared({ mouth: 'wavy' }), prae: scared(), jay: scared() }, ['ton', 'oat', 'boss', 'prae', 'jay'], [430, 690, 950, 1210, 1470]), lightsOff: { at: 0 }, sfx: [{ id: 'cowbell_near', at: 2.5 }] },
    'ทั้งห้าคนนอนนิ่งอยู่ในความมืด ไม่มีใครกล้าแม้แต่จะหายใจแรง', 'เสียงกระดิ่งดังใกล้เข้ามาเรื่อย ๆ จากทุ่ง ผ่านลานบ้าน', 'จนมาหยุดอยู่ตรงใต้ถุนบ้าน ตรงใต้พื้นไม้ที่พวกเขานอนอยู่พอดี'),
  S('yard_night', { cam: { z: [1.0, 1.06] }, props: [{ type: 'shadow', x: 1300, y: 900, s: 0.75, op: 0.6, depth: 0.95, eyes: false }] },
    'ผ่านไปนานเท่าไหร่ไม่มีใครรู้ เสียงนั้นถึงค่อย ๆ เงียบหายไป'),

  // ================= THE VOICE =================
  S('black', {}, 'แต่เรื่องยังไม่จบแค่นั้น'),
  S('yard_night', { cam: { z: [1.0, 1.12], f: [1430, 330] }, props: [{ type: 'shadow', x: 1180, y: 760, s: 0.6, op: 0.85, depth: 0.95 }], sfx: [{ id: 'door_knock_soft', at: 1.5 }] },
    'เกือบตีหนึ่ง มีเสียงคนเรียกมาจากข้างนอกหน้าต่าง', { t: 'บอส... บอส... มาช่วยยายหน่อยลูก', voice: 'yai' }),
  S('interior', { cam: { z: [1, 1.08] }, actors: [close('boss', { eyes: 'wide', mouth: 'open' })], dof: true, lightsOff: { at: 0 } },
    'เป็นเสียงของยายเพียร ไม่ผิดแน่', 'บอสลุกขึ้นนั่ง อ้าปากจะขานรับ'),
  S('interior', { cam: { z: [1.0, 1.05] }, actors: [A('boss', 860, 860, 1.6, { eyes: 'wide', mouth: 'flat' }), A('prae', 1150, 870, 1.6, { eyes: 'determined', mouth: 'flat', armL: 'point' })], lightsOff: { at: 0 } },
    'แต่แพรรีบเอามือปิดปากบอสไว้ทัน แล้วชี้ไปที่ห้องนอนของยาย'),
  S('interior', { cam: { z: [1.0, 1.1], f: [400, 400] }, lightsOff: { at: 0 }, sfx: [{ id: 'hit', at: 4.0, vol: 0.5 }] },
    'ประตูห้องยายปิดสนิท และได้ยินเสียงยายกรนเบา ๆ ดังออกมาจากข้างใน', 'ถ้ายายนอนอยู่ในห้อง แล้วคนที่ยืนเรียกอยู่ข้างนอกหน้าต่างคือใคร'),
  S('yard_night', { cam: { z: [1.06, 1.0] }, props: [{ type: 'shadow', x: 1180, y: 760, s: 0.6, op: 0.85, depth: 0.95 }] },
    'เสียงนั้นเรียกบอสอยู่อีกหลายครั้ง ก่อนจะเปลี่ยนเป็นเรียกชื่อคนอื่น', { t: 'โอ๊ต... แพร... ต้น...', voice: 'yai' }),
  S('interior', { cam: { z: [1.0, 1.1], f: [1470, 600] }, actors: [close('jay', { eyes: 'wide', mouth: 'flat' })], dof: true, lightsOff: { at: 0 }, sfx: [{ id: 'hit', at: 1.6, vol: 0.6 }] },
    'เรียกทุกคน ยกเว้นเจ', 'ไม่มีใครขานรับ และในที่สุด เสียงนั้นก็เงียบไป'),

  // ================= DAY TWO & COUNTING =================
  S('house_dusk', { cam: { z: [1.0, 1.05] }, actors: [A('yai', 420, 620, 1.3, { eyes: 'worried', mouth: 'flat' }), A('jay', 1400, 740, 1.5, { eyes: 'dot', mouth: 'flat' })], music: 'm_warm', amb: 'amb_dusk' },
    'ตอนเช้า ทุกคนพยายามทำเหมือนไม่มีอะไรเกิดขึ้น', 'ยายไม่ถามอะไรสักคำ แค่มองไปที่เจนานผิดปกติ'),
  S('house_dusk', { cam: { z: [1.0, 1.1], f: [420, 420] }, actors: [A('yai', 420, 700, 1.6, { eyes: 'worried', mouth: 'open' })], dof: true },
    { t: 'แล้วบอกว่า คืนนี้อย่าผิวปากอีก', who: 'yai' }, 'ไม่มีใครเล่าเรื่องเมื่อคืนให้ยายฟัง แต่ยายรู้'),
  S('interior', { cam: { z: [1.0, 1.06] }, actors: five(860, 1.3, { ton: { eyes: 'worried', mouth: 'flat' }, oat: { eyes: 'dot', mouth: 'flat' }, boss: scared(), prae: { eyes: 'worried', mouth: 'flat' }, jay: { eyes: 'dot', mouth: 'flat' } }, ['ton', 'oat', 'boss', 'prae', 'jay'], [420, 680, 960, 1240, 1500]), lightsOff: { at: 0 }, props: [{ type: 'candle', x: 960, y: 960, s: 1.6 }], music: 'm_tension', amb: 'amb_interior' },
    'คืนที่สอง ไฟดับทั้งหมู่บ้าน', 'ห้าคนนั่งรวมกันในห้องโถง มีแค่แสงเทียนเล่มเดียวกลางวง'),
  S('interior', { cam: { z: [1, 1.06] }, actors: [close('boss', { eyes: 'worried', mouth: 'open' })], dof: true, lightsOff: { at: 0 } },
    { t: 'บอสกลัวจนตัวสั่น พูดขึ้นมาว่า ขอนับคนหน่อยได้ไหม จะได้แน่ใจว่าทุกคนยังอยู่ครบ', who: 'boss' }),
  S('interior', { cam: { z: [1.0, 1.04] }, actors: five(860, 1.3, { ton: scared(), oat: scared(), boss: { eyes: 'dot', mouth: 'open', armR: 'point' }, prae: { eyes: 'worried', mouth: 'open', armL: 'wave' }, jay: { eyes: 'dot', mouth: 'flat' } }, ['ton', 'oat', 'boss', 'prae', 'jay'], [420, 680, 960, 1240, 1500]), lightsOff: { at: 0 }, props: [{ type: 'candle', x: 960, y: 960, s: 1.6 }] },
    'แพรรีบห้าม แต่บอสนับไปแล้ว', { t: 'หนึ่ง สอง สาม สี่ ห้า', who: 'boss' }),
  S('black', { sfx: [{ id: 'hit', at: 0.6 }], hold: 1.2 }, { t: 'หก', who: 'boss' }),
  S('interior', { cam: { z: [1.0, 1.15], f: [160, 500] }, lightsOff: { at: 0 }, props: [{ type: 'candle', x: 960, y: 960, s: 1.6 }], sfx: [{ id: 'riser', at: 0 }] },
    'ทุกคนหันไปมองมุมห้องที่มืดที่สุด', 'ตรงนั้นว่างเปล่า'),
  S('interior', { cam: { z: [1.0, 1.05] }, actors: five(860, 1.3, { ton: scared(), oat: scared(), boss: scared({ mouth: 'wavy' }), prae: scared(), jay: scared() }, ['ton', 'oat', 'boss', 'prae', 'jay'], [420, 680, 960, 1240, 1500]), lightsOff: { at: 0 }, props: [{ type: 'candle', x: 960, y: 960, s: 1.6 }] },
    'บอสนับใหม่ คราวนี้ได้ห้าคน', 'นับอีกครั้ง ก็ยังห้า', 'แต่ไม่มีใครกล้าถามว่า เมื่อกี้ บอสนับใครเป็นคนที่หก'),
  S('yard_night', { cam: { z: [1.0, 1.05] } }, 'คืนนั้น ทุกคนนอนกันแบบไม่มีใครหลับสนิท'),

  // ================= THE OPEN WINDOW =================
  S('interior_open', { cam: { z: [1.0, 1.12], f: [1415, 320] }, actors: [A('ton', 700, 860, 1.4, { eyes: 'wide', mouth: 'flat' })], lightsOff: { at: 0 }, sfx: [{ id: 'window_creak', at: 0.3 }, { id: 'wind_gust', at: 1.0, vol: 0.6 }] },
    'ตีสองกว่า ต้นสะดุ้งตื่นเพราะลมเย็นพัดเข้ามาในมุ้ง', 'หน้าต่างฝั่งที่หันไปทางทุ่ง ถูกเปิดอ้าออกกว้าง'),
  S('interior_open', { cam: { z: [1.05, 1.15], f: [1470, 760] }, lightsOff: { at: 0 }, sfx: [{ id: 'hit', at: 0.8 }] },
    'และที่นอนของเจ ว่างเปล่า'),
  S('interior_open', { cam: { z: [1.0, 1.05] }, actors: [A('ton', 600, 860, 1.4, scared()), A('oat', 860, 860, 1.4, scared()), A('boss', 1100, 860, 1.4, scared({ mouth: 'o' })), A('prae', 1340, 860, 1.4, { eyes: 'wide', mouth: 'flat', armR: 'point' })], lightsOff: { at: 0 } },
    'ทุกคนตื่นขึ้นมาพร้อมกัน แพรส่องไฟฉายออกไปนอกหน้าต่าง'),
  S('field_night', { cam: { z: [1.0, 1.1], f: [1200, 560] }, actors: [A('jay', [1150, 1250], 640, 0.55, { eyes: 'closed', mouth: 'flat', walk: true })], props: [{ type: 'shadow', x: [1330, 1430], y: 650, s: 0.62, op: 0.9, depth: 0.95 }], noCandles: true, sfx: [{ id: 'riser', at: 3 }] },
    'ไกลออกไปกลางทุ่งหญ้า มีเงาคนเดินช้า ๆ ห่างออกไปเรื่อย ๆ', 'เสื้อฮู้ดสีกรมท่าตัวนั้น เป็นของเจแน่นอน', 'ส่วนข้างหน้าเจ มีอะไรบางอย่างที่สูงกว่าคนทั่วไปมาก กำลังเดินนำทางไป'),
  S('house_night', { cam: { z: [1.0, 1.06] }, actors: [A('yai', 960, 820, 1.4, { eyes: 'sad', mouth: 'wavy', candle: 'R', armR: 'hold' }), A('ton', 420, 880, 1.4, scared()), A('oat', 660, 880, 1.4, { eyes: 'determined', mouth: 'flat' }), A('boss', 1270, 880, 1.4, scared()), A('prae', 1510, 880, 1.4, scared())] },
    'ยายเพียรออกมาจากห้องตั้งแต่เมื่อไหร่ไม่มีใครรู้', 'ยายยื่นเทียนให้ทุกคนคนละเล่ม แล้วพูดเสียงสั่นว่า'),
  S('house_night', { cam: { z: [1.0, 1.1] }, actors: [A('yai', 960, 1200, 2.6, { eyes: 'sad', mouth: 'open', candle: 'R', armR: 'hold' })], dof: true },
    { t: 'ถ้าจะไปตามเพื่อน ต้องไปตอนนี้ ก่อนที่มันจะพาไปไกลกว่านี้', who: 'yai' }, { t: 'จำไว้ ห้ามให้เทียนดับ และห้ามหันหลังกลับ', who: 'yai' }),

  // ================= THE FIELD =================
  S('field_night', { cam: { z: [1.0, 1.06] }, actors: five(830, 1.55, candles, ['ton', 'oat', 'boss', 'prae'], [380, 760, 1160, 1540]).map((a) => ({ ...a, walk: true })), music: 'm_climax', amb: 'amb_field', sfx: [{ id: 'footsteps_grass', at: 0 }] },
    'ทั้งสี่คนเดินลงบันได มุ่งหน้าเข้าไปในทุ่ง', 'หญ้าสูงจนท่วมเอว เปียกน้ำค้างเย็นเฉียบ', 'ทุกคนเดินเรียงหน้ากระดาน จับชายเสื้อของคนข้าง ๆ ไว้แน่น'),
  S('field_night', { cam: { z: [1.08, 1.0] }, actors: five(830, 1.55, { ton: { ...candles.ton, ...scared() }, oat: { ...candles.oat, ...scared() }, boss: { ...candles.boss, ...scared() }, prae: { ...candles.prae, ...scared() } }, ['ton', 'oat', 'boss', 'prae'], [380, 760, 1160, 1540]), sfx: [{ id: 'steps_behind', at: 1.5 }] },
    'เดินไปได้ไม่ถึงร้อยเมตร ก็ได้ยินเสียงเดินย่ำหญ้าตามมาข้างหลัง'),
  S('field_night', { cam: { z: [1, 1.08] }, actors: [close('ton', { ...candles.ton, eyes: 'sad', mouth: 'flat' })], dof: true },
    'แล้วเสียงของยายก็ดังขึ้น', { t: 'ต้นเอ๊ย กลับมาก่อนลูก ยายลืมบอกอะไรอย่างหนึ่ง', voice: 'yai' }, 'ต้นกัดฟันแน่น น้ำตาไหล แต่ไม่หันกลับไป'),
  S('field_night', { cam: { z: [1.0, 1.06], p: [30, 0] }, actors: five(830, 1.55, { ton: { ...candles.ton, eyes: 'sad', mouth: 'flat' }, oat: { ...candles.oat, eyes: 'determined', mouth: 'flat' }, boss: { ...candles.boss, eyes: 'sad', mouth: 'wavy' }, prae: { ...candles.prae, ...scared() } }, ['ton', 'oat', 'boss', 'prae'], [380, 760, 1160, 1540]) },
    'จากนั้นก็เป็นเสียงของแม่บอส เสียงของพ่อโอ๊ต ผลัดกันเรียกจากข้างหลัง', 'เสียงที่ทุกคนคุ้นเคยที่สุด และอยากหันไปหามากที่สุด'),
  S('field_night', { cam: { z: [1.0, 1.12], f: [1160, 600] }, actors: [A('boss', 1040, 900, 2.0, { ...candles.boss, ...scared() }), A('prae', 1400, 900, 2.0, { eyes: 'determined', mouth: 'flat', candle: 'R', armR: 'hold', armL: 'point' })], dof: true, sfx: [{ id: 'wind_gust', at: 0 }], flickerHard: true },
    'ลมพัดแรงขึ้น เปลวเทียนของบอสเอนจนเกือบดับ', 'แพรรีบเอามือป้องเทียนให้บอส ขณะที่ตัวเองก็ตัวสั่นไม่แพ้กัน'),
  S('field_night', { cam: { z: [1.0, 1.15], f: [960, 560] }, actors: [A('jay', 900, 650, 0.6, { eyes: 'closed', mouth: 'flat', flip: true })], props: [{ type: 'shadow', x: 1010, y: 660, s: 0.7, op: 0.92, depth: 0.95 }], noCandles: true },
    'ไกลออกไปข้างหน้า ทุกคนเห็นเจยืนนิ่งอยู่กลางทุ่ง', 'และเงาสูงตัวนั้น ยืนก้มลงมาหาเจอยู่'),
  S('field_night', { cam: { z: [1.0, 1.1] }, actors: [close('oat', { eyes: 'determined', mouth: 'open', candle: 'L', armL: 'hold', armR: 'point' })], dof: true },
    { t: 'โอ๊ตตะโกนเรียกชื่อเจสุดเสียง', who: 'oat' }),
  S('field_night', { cam: { z: [1.1, 1.25], f: [1010, 330] }, props: [{ type: 'shadow', x: 1010, y: 660, s: 0.7, op: 0.95, depth: 0.95 }], noCandles: true, sfx: [{ id: 'hit', at: 1.6 }] },
    'เงาสูงนั้นค่อย ๆ หันมาทางพวกเขา'),
  S('field_night', { cam: { z: [1.05, 1.0] }, actors: five(830, 1.55, { ton: { ...candles.ton, eyes: 'determined' }, oat: { ...candles.oat, eyes: 'determined', mouth: 'flat' }, boss: { ...candles.boss, eyes: 'determined', mouth: 'flat' }, prae: { ...candles.prae, eyes: 'determined', mouth: 'flat' } }, ['ton', 'oat', 'boss', 'prae'], [380, 760, 1160, 1540]), flare: { at: 1.2 }, sfx: [{ id: 'candle_flare', at: 1.0 }] },
    'แล้วแสงเทียนทั้งสี่เล่มก็ลุกสว่างขึ้นพร้อมกัน อย่างไม่มีใครอธิบายได้'),
  S('field_dawn', { cam: { z: [1.0, 1.06] }, actors: [A('jay', 960, 830, 1.55, { eyes: 'closed', mouth: 'flat' })], music: 'm_sad', sfx: [{ id: 'rooster', at: 0.4 }] },
    'วินาทีนั้นเอง เสียงไก่ขันก็ดังมาจากหมู่บ้าน', 'เงาสูงหายไปกับหมอก เหลือแค่เจที่ล้มลงไปนั่งอยู่กับพื้น'),

  // ================= DAWN & ENDING =================
  S('field_dawn', { cam: { z: [1.0, 1.05] }, actors: five(830, 1.5, { ton: { eyes: 'sad', mouth: 'smile' }, oat: { eyes: 'happy', mouth: 'smile' }, boss: { eyes: 'sad', mouth: 'wavy' }, prae: { eyes: 'happy', mouth: 'smile' }, jay: { eyes: 'dot', mouth: 'flat' } }), amb: 'amb_dusk' },
    'เช้าวันนั้น พวกเขาพาเจกลับมาที่บ้าน', 'เจจำอะไรไม่ได้เลย นอกจากว่ามีคนเรียกชื่อเขา ด้วยเสียงที่เหมือนเสียงของตัวเองทุกอย่าง'),
  S('house_dusk', { cam: { z: [1.0, 1.06] }, actors: [A('yai', 400, 600, 1.3, { eyes: 'sad', mouth: 'wavy' }), ...five(760, 1.15, {}, ['ton', 'oat', 'boss', 'prae', 'jay'], [800, 1050, 1300, 1550, 1800])], tintOverride: { color: '#c9a070', op: 0.1 } },
    'ยายเพียรนั่งรออยู่ที่บันไดทั้งคืน พอเห็นหลาน ๆ กลับมาครบห้าคน ยายก็ร้องไห้ออกมา'),
  S('house_dusk', { cam: { z: [1.0, 1.1], f: [400, 420] }, actors: [A('yai', 400, 700, 1.6, { eyes: 'sad', mouth: 'open' })], dof: true },
    { t: 'ยายเล่าว่า เมื่อสี่สิบปีก่อน มีเด็กหกคนเข้าไปเล่นในทุ่งนี้ตอนกลางคืน', who: 'yai' }, { t: 'แต่กลับออกมาแค่ห้าคน', who: 'yai' }),
  S('field_night', { cam: { z: [1.0, 1.08] }, props: [{ type: 'shadow', x: 960, y: 700, s: 0.5, op: 0.7, depth: 0.55 }], noCandles: true, music: 'm_mystery' },
    'และตั้งแต่นั้นมา ทุกครั้งที่มีคนมาเป็นกลุ่มห้าคน', 'มันจะพยายามหาเพื่อนคนที่หก อยู่เสมอ'),
  S('road_dusk', { cam: { z: [1.0, 1.05] }, props: [{ type: 'car', x: [2200, -300], y: 860, s: 1.2, flip: true }], amb: 'amb_road' },
    'ทั้งห้าคนเดินทางกลับกรุงเทพฯ ในบ่ายวันนั้นเอง', 'ระหว่างทาง แพรเปิดดูรูปที่ถ่ายไว้ตอนมาถึงวันแรก'),
  S('house_dusk', { photo: true, cam: { z: [1.0, 1.04] }, actors: five(760, 1.3, { ton: { eyes: 'happy', mouth: 'open', armR: 'wave' }, oat: { eyes: 'happy', mouth: 'smile' }, boss: { eyes: 'happy', mouth: 'smile' }, prae: { eyes: 'happy', mouth: 'open', armL: 'wave' }, jay: { eyes: 'smug', mouth: 'smile', armR: 'wave' } }), sfx: [{ id: 'camera_shutter', at: 0.2 }] },
    'รูปหมู่หน้าบ้านยาย ทุกคนยิ้มกันครบห้าคน'),
  S('house_dusk', { photo: true, cam: { z: [1.0, 1.3], f: [1700, 420] }, actors: five(760, 1.3, { ton: { eyes: 'happy', mouth: 'open', armR: 'wave' }, oat: { eyes: 'happy', mouth: 'smile' }, boss: { eyes: 'happy', mouth: 'smile' }, prae: { eyes: 'happy', mouth: 'open', armL: 'wave' }, jay: { eyes: 'smug', mouth: 'smile', armR: 'wave' } }), props: [{ type: 'shadow', x: 1740, y: 470, s: 0.3, op: 0.8, depth: 0.6, wave: true }], sfx: [{ id: 'hit', at: 2.6 }] },
    'แต่ในทุ่งหญ้าด้านหลัง มีคนที่หกยืนอยู่ด้วย', 'และเขากำลังโบกมือ'),
  S('interior', { cam: { z: [1.0, 1.05] }, lightsOff: { at: 0 } }, 'ตั้งแต่นั้นมา ไม่มีใครในกลุ่มผิวปากตอนกลางคืนอีกเลย'),

  // ================= OUTRO =================
  S('card', { endcard: true, hold: 1.0 },
    'แล้วถ้าเป็นคุณ คิดว่ากฎข้อไหนในเจ็ดข้อนี้ ทำตามยากที่สุด', 'คอมเมนต์บอกกันหน่อยนะ', 'และถ้าคืนนี้ มีใครเรียกชื่อคุณหลังสามทุ่ม', 'อย่าลืมว่า ห้ามขานรับ'),
  S('black', { hold: 3, sfx: [{ id: 'whistle_echo', at: 0.5, vol: 0.6 }] }),
];
