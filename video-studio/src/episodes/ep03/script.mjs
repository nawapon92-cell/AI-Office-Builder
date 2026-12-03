// Episode 3: "กฎ 7 ข้อ ของงานสวดหน้าศพ 7 คืน" — fictional Thai folk-horror story (non-graphic).
// Same shot format as ep01/ep02: S(location, spec, ...lines). A line can be a string (narrator),
// { t, who } to animate that actor's mouth, or { t, voice: 'yai' } for the eerie female voice.

export const META = {
  title: 'กฎ 7 ข้อ ของงานสวดหน้าศพ 7 คืน',
  disclaimer: 'เรื่องนี้เป็นเรื่องแต่ง ตัวละคร สถานที่ และวัดไม่มีอยู่จริง',
  endcard: ['ถ้าเป็นคุณ', 'จะเฝ้าศพได้ครบเจ็ดคืนไหม?'],
  fps: 30,
};

// ---- sound design library (ElevenLabs Sound Effects). Shared prompts reuse earlier cached files. ----
export const SFX = {
  amb_sala:   { prompt: 'rural Thai temple grounds at night, crickets and frogs, a far away dog barking, faint buzzing fluorescent lamp, no music', dur: 22, loop: true },
  amb_day:    { prompt: 'quiet rural temple courtyard in the afternoon, birds chirping, soft breeze, small temple bells tinkling in the wind, no music', dur: 22, loop: true },
  amb_wind:   { prompt: 'strong night wind blowing through trees and an open wooden pavilion, leaves rustling, eerie, no music', dur: 20, loop: true },
  amb_dawn:   { prompt: 'countryside at dawn, birds waking up, distant rooster, calm, no music', dur: 20, loop: true },
  lamp_out:   { prompt: 'a small oil lamp flame suddenly blown out by a gust of wind, soft puff, then silence', dur: 2 },
  match:      { prompt: 'striking a wooden match and lighting a small oil lamp wick', dur: 2.5 },
  cat:        { prompt: 'a black cat giving a low long eerie meow at night, then a short hiss', dur: 3 },
  broom:      { prompt: 'a straw broom swept quickly across a tiled floor twice', dur: 2 },
  coin_drop:  { prompt: 'a single small coin dropped on a tiled floor, rolling briefly', dur: 2 },
  knock_box:  { prompt: 'three slow muffled knocks from inside a closed wooden box, hollow, eerie', dur: 3.5 },
  knock_back: { prompt: 'three gentle knocks with knuckles on the outside of a wooden box', dur: 3 },
  shutter:    { prompt: 'smartphone camera shutter click, single', dur: 1 },
  chimes:     { prompt: 'small brass temple bells tinkling in a sudden gust of night wind', dur: 4 },
  gong:       { prompt: 'a single distant temple gong strike with a long resonant tail', dur: 5 },
  whisper:    { prompt: 'faint breathy unintelligible whisper very close behind the listener, eerie', dur: 3 },
  shoulder:   { prompt: 'two light taps of fingers on cloth on a shoulder, very close, quiet', dur: 1.5 },
  hit:        { prompt: 'deep cinematic horror impact boom with a short reverb tail', dur: 3 },
  riser:      { prompt: 'slow tense horror riser, dissonant strings swelling, ends abruptly', dur: 5 },
  page:       { prompt: 'old paper card flipping onto a wooden table, single soft paper sound', dur: 1.5 },
  title_hit:  { prompt: 'cinematic horror title hit, low boom with whispering reverse swell', dur: 4 },
  rooster:    { prompt: 'a rooster crowing at dawn from a nearby village, single crow', dur: 4 },
};

// ---- music cues (ElevenLabs Music); length is filled in from the timeline ----
export const MUSIC = {
  m_mystery: 'slow dark ambient horror underscore, low drone, soft distant bell tones, rural night mood, sparse and quiet, no drums, no vocals',
  m_warm:    'gentle nostalgic underscore, soft hammered dulcimer and warm pads, calm countryside afternoon, slow tempo, no vocals',
  m_tension: 'quiet creeping horror tension underscore, low string drones, occasional wooden knocks and dissonant swells, no vocals',
  m_climax:  'intense but restrained horror climax underscore, pulsing low strings, heartbeat drum and wind textures, rising tension, no vocals',
  m_sad:     'tender melancholic piano and ambient pads at dawn, bittersweet and warm, with an unsettling low note at the very end, no vocals',
};

// ---- helpers ----
const A = (id, x, y, s = 1.5, o = {}) => ({ id, x, y, s, ...o });
const close = (id, o = {}) => A(id, 960, 1200, 2.7, o);
const S = (loc, spec, ...lines) => ({ loc, ...spec, lines });
const scared = (o = {}) => ({ eyes: 'wide', mouth: 'flat', ...o });
const lamp = (o = {}) => ({ type: 'candle', x: 960, y: 640, s: 1.4, depth: 0.62, ...o }); // oil lamp at the head of the coffin
const lampClose = (o = {}) => ({ type: 'candle', x: 760, y: 870, s: 3, depth: 0.9, ...o });
const ghost = (id, x, y, s, o = {}) => A(id, x, y, s, { op: 0.55, ghost: true, ...o });
const shadow = (x, y, s, o = {}) => ({ type: 'shadow', x, y, s, op: 0.9, depth: 0.7, ...o });
const cat = (x, y, s = 0.8, o = {}) => ({ type: 'cat', x, y, s, depth: 0.95, ...o });

export const SHOTS = [
  // ================= HOOK =================
  S('sala', { cam: { z: [1.0, 1.08] }, props: [lamp()], music: 'm_mystery', amb: 'amb_sala' },
    'ถ้าคุณเคยไปงานศพที่วัดต่างจังหวัด แล้วอยู่จนดึก', 'คุณอาจเคยเห็นญาติของคนตาย นั่งเฝ้าอยู่หน้าโลงทั้งคืน คอยเติมน้ำมันตะเกียงไม่ให้ดับ'),
  S('coffin', { cam: { z: [1.0, 1.12], f: [900, 600] }, props: [lampClose()], sfx: [{ id: 'chimes', at: 1.2, vol: 0.6 }] },
    'คนส่วนใหญ่คิดว่านั่นเป็นแค่ประเพณี', 'แต่บางบ้าน การเฝ้าศพไม่ได้มีไว้เพื่อคนที่จากไป'),
  S('sala_dark', { cam: { z: [1.05, 1.15], f: [960, 560] }, props: [lamp(), shadow(1500, 820, 0.85, { op: 0.6 })], sfx: [{ id: 'riser', at: 1.0 }] },
    'แต่มีไว้เพื่อกันไม่ให้อะไรบางอย่าง เข้ามาเอาที่ของเขาไป'),
  S('black', {}, 'เรื่องนี้ เกิดขึ้นกับต้น ในงานศพของตาบุญ ตาแท้ ๆ ของเขาเอง'),
  S('black', { title: true, hold: 3.5, sfx: [{ id: 'title_hit', at: 0 }] }),

  // ================= ARRIVAL =================
  S('road_dusk', { cam: { z: [1.0, 1.06], p: [-30, 0] }, actors: [A('ton', 900, 960, 1.3, { eyes: 'sad', mouth: 'flat' })], music: 'm_warm', amb: 'amb_day' },
    'ต้นได้รับโทรศัพท์จากป้าศรี ตอนเช้าวันจันทร์', 'ป้าบอกสั้น ๆ ว่า ตาบุญไปสบายแล้ว ตอนตีสี่ อายุแปดสิบเก้าปี'),
  S('road_dusk', { cam: { z: [1.0, 1.08], f: [1300, 500] }, dof: true },
    'ต้นลางานแล้วนั่งรถทัวร์กลับบ้านเกิดทันที', 'ตลอดทางเขานึกถึงแต่ภาพตาที่นั่งสานตะกร้าอยู่ใต้ถุนบ้าน แล้วเรียกเขาว่า ไอ้หลานชาย'),
  S('temple_day', { cam: { z: [1.0, 1.06] }, actors: [A('sri', 700, 960, 1.25, { eyes: 'sad', mouth: 'flat' }), A('ton', 1150, 960, 1.25, { eyes: 'sad', mouth: 'flat' })] },
    'งานสวดจัดที่วัดเล็ก ๆ ท้ายหมู่บ้าน', 'ศาลาหลังใหญ่กำลังซ่อม ศพของตาจึงต้องตั้งอยู่ที่ศาลาไม้หลังเก่า ซึ่งอยู่ติดกับทุ่งนา'),
  S('temple_day', { cam: { z: [1.0, 1.1], f: [700, 560] }, actors: [close('sri', { eyes: 'worried', mouth: 'flat' })], dof: true },
    { t: 'ป้าศรีบอกว่า ตาสั่งไว้ก่อนตายว่าให้สวดเจ็ดคืน', who: 'sri' }, { t: 'และทุกคืน ต้องมีลูกหลานนอนเฝ้าที่ศาลา ห้ามปล่อยให้ตาอยู่คนเดียวแม้แต่คืนเดียว', who: 'sri' }),
  S('temple_day', { cam: { z: [1.0, 1.05] }, actors: [A('sri', 700, 960, 1.25, { eyes: 'dot', mouth: 'flat' }), A('ton', 1150, 960, 1.25, { eyes: 'dot', mouth: 'flat' })] },
    'ลูกหลานคนอื่นทำงานอยู่ไกล บางคนมาได้แค่วันเผา', 'สุดท้ายจึงเหลือแค่ป้าศรีกับต้น ที่จะผลัดกันเฝ้าศพตาทั้งเจ็ดคืน'),

  // ================= THE RULES =================
  S('sala', { cam: { z: [1.0, 1.06] }, props: [lamp()], actors: [A('sri', 560, 990, 1.4, { eyes: 'dot', mouth: 'flat' }), A('ton', 1380, 990, 1.4, { eyes: 'dot', mouth: 'flat' })], music: 'm_mystery', amb: 'amb_sala', sfx: [{ id: 'gong', at: 0.8, vol: 0.5 }] },
    'คืนแรก หลังพระสวดจบและแขกกลับบ้านกันหมด', 'ศาลาที่เคยมีคนนั่งเต็ม ก็เหลือแค่ต้น ป้าศรี โลงของตา และเสียงกบเขียดจากทุ่งนาด้านหลัง'),
  S('sala', { cam: { z: [1.0, 1.1], f: [560, 600] }, props: [lamp()], actors: [A('sri', 560, 990, 1.4, { eyes: 'worried', mouth: 'flat', armR: 'hold' })], dof: true },
    'ป้าศรีหยิบกระดาษพับแผ่นหนึ่งออกมาจากกระเป๋าเสื้อ', { t: 'อันนี้ตาเขียนเองกับมือ ก่อนตายสามวัน สั่งว่าให้คนเฝ้าศพอ่านทุกคืน', who: 'sri' }),
  S('sala', { cam: { z: [1.0, 1.08], f: [560, 600] }, actors: [close('sri', { eyes: 'worried', mouth: 'flat' })], dof: true },
    { t: 'ตาเป็นหมอยาสมุนไพรของหมู่บ้านมาทั้งชีวิต', who: 'sri' }, { t: 'เขารู้อะไรหลายอย่างที่เราไม่รู้ ป้าไม่เคยถาม ต้นก็อย่าถามนะ ทำตามไปก็พอ', who: 'sri' }),

  S('card', { rule: [1, 'ตะเกียงหัวโลงห้ามดับ ถ้าดับ\nให้จุดใหม่ทันที และห้ามหันไปมองข้างหลัง'], sfx: [{ id: 'page', at: 0 }], hold: 2.2 },
    'กฎข้อแรก ตะเกียงที่หัวโลง ห้ามดับตลอดทั้งคืน', 'ถ้ามันดับ ให้จุดใหม่ทันที และระหว่างที่จุด ห้ามหันไปมองข้างหลังเด็ดขาด'),
  S('card', { rule: [2, 'ห้ามให้แมวกระโดดข้ามโลง\nถ้าเห็นแมว ให้ไล่ไปทันที'], sfx: [{ id: 'page', at: 0 }, { id: 'cat', at: 1.4, vol: 0.35 }], hold: 2.2 },
    'ข้อสอง ห้ามให้แมวเข้าใกล้โลง และห้ามให้มันกระโดดข้ามโลงเด็ดขาด', 'ถ้าเห็นแมวในศาลา ให้ไล่ออกไปทันที'),
  S('card', { rule: [3, 'หลังเที่ยงคืน ถ้ามีคนมาขอจุดธูป\nให้ดูเท้าก่อน ถ้าเท้าไม่แตะพื้น ห้ามยื่นธูปให้'], sfx: [{ id: 'page', at: 0 }], hold: 2.4 },
    'ข้อสาม หลังเที่ยงคืน ถ้ามีใครเดินมาขอธูปไปจุดไหว้ศพ', 'ให้ก้มดูเท้าของเขาก่อน ถ้าเท้าไม่แตะพื้น ห้ามยื่นธูปให้ ห้ามรับปากอะไรทั้งนั้น'),
  S('card', { rule: [4, 'ห้ามนับคนในศาลาตอนกลางคืน\nถ้าเผลอนับแล้วเกินมาหนึ่งคน ห้ามนับซ้ำ'], sfx: [{ id: 'page', at: 0 }], hold: 2.2 },
    'ข้อสี่ ห้ามนับจำนวนคนในศาลาตอนกลางคืน', 'ถ้าเผลอนับไปแล้ว และนับได้เกินมาหนึ่งคน ห้ามนับซ้ำเป็นอันขาด'),
  S('card', { rule: [5, 'หลังสามทุ่ม\nห้ามถ่ายรูปหน้าโลง'], sfx: [{ id: 'page', at: 0 }, { id: 'shutter', at: 1.4, vol: 0.4 }], hold: 2.2 },
    'ข้อห้า หลังสามทุ่ม ห้ามถ่ายรูปหน้าโลง ไม่ว่าจะด้วยกล้องหรือโทรศัพท์'),
  S('card', { rule: [6, 'ถ้าได้ยินเสียงเคาะจากในโลง\nให้เคาะตอบสามที แล้วบอกว่า ตาหลับเถอะ'], sfx: [{ id: 'page', at: 0 }, { id: 'knock_box', at: 1.2, vol: 0.5 }], hold: 2.4 },
    'ข้อหก ถ้าได้ยินเสียงเคาะจากข้างในโลง ไม่ต้องตกใจ', 'ให้เคาะตอบสามที แล้วพูดว่า ตาหลับเถอะ ลูกหลานอยู่ตรงนี้'),
  S('card', { rule: [7, 'คืนที่เจ็ด ถ้าได้ยินเสียงตาเรียกให้ตามไป\nห้ามตามไปเด็ดขาด'], sfx: [{ id: 'page', at: 0 }, { id: 'hit', at: 0.3, vol: 0.6 }], hold: 2.8 },
    'และข้อสุดท้าย คืนที่เจ็ด ถ้าได้ยินเสียงตาเรียกให้ตามไปที่ไหนก็ตาม', 'ห้ามตามไปเด็ดขาด ต่อให้เสียงนั้นจะเหมือนตามากแค่ไหน', 'เพราะตาจะไม่มีวันเรียกหลาน ให้ไปด้วย'),

  S('sala', { cam: { z: [1.0, 1.06] }, props: [lamp()], actors: [A('sri', 560, 990, 1.4, { eyes: 'dot', mouth: 'flat' }), A('ton', 1380, 990, 1.4, { eyes: 'worried', mouth: 'flat' })] },
    'ต้นอ่านจบแล้วก็นั่งนิ่งไปนาน', 'ลายมือเอียง ๆ บนกระดาษ เป็นลายมือเดียวกับที่ตาเคยเขียนจดหมายไปหาเขาตอนเรียนอยู่กรุงเทพ'),
  S('sala', { cam: { z: [1.0, 1.1], f: [1380, 600] }, props: [lamp()], actors: [close('ton', { eyes: 'sad', mouth: 'flat' })], dof: true },
    'เขาไม่ได้กลัว เขาแค่รู้สึกแปลก', 'ว่าทำไมคนที่กำลังจะตาย ถึงห่วงคนที่ยังมีชีวิตอยู่มากกว่าตัวเอง'),
  S('coffin', { cam: { z: [1.0, 1.06] }, props: [lampClose()], sfx: [{ id: 'match', at: 1.0, vol: 0.6 }] },
    'คืนแรกผ่านไปอย่างเงียบสงบ', 'ต้นลุกขึ้นเติมน้ำมันตะเกียงทุกชั่วโมง จนฟ้าสาง'),

  // ================= NIGHT TWO: THE LAMP =================
  S('sala_dark', { cam: { z: [1.0, 1.06] }, props: [lamp()], actors: [A('ton', 1380, 990, 1.4, { eyes: 'closed', mouth: 'flat' })], music: 'm_tension', amb: 'amb_wind' },
    'คืนที่สอง ป้าศรีปวดหัวหนัก ต้องกลับไปนอนที่บ้าน', 'ต้นจึงต้องเฝ้าศาลาคนเดียว', 'ราว ๆ ตีสอง ลมจากทุ่งนาพัดแรงขึ้นอย่างผิดปกติ'),
  S('coffin', { cam: { z: [1.0, 1.1], f: [760, 760] }, lightsOff: { at: 2.2 }, sfx: [{ id: 'chimes', at: 0.4, vol: 0.6 }, { id: 'lamp_out', at: 2.0 }] },
    'กระดิ่งลมที่ชายคาศาลาดังรัว แล้วตะเกียงที่หัวโลงก็ดับวูบลง'),
  S('black', { sfx: [{ id: 'hit', at: 0.2, vol: 0.4 }] },
    'ศาลาทั้งหลังมืดสนิท', 'ต้นคลำหาไม้ขีดไฟในกระเป๋าเสื้อ มือสั่นจนทำไม้ขีดหล่นไปสองก้าน'),
  S('coffin', { cam: { z: [1.08, 1.16], f: [760, 760] }, props: [lampClose()], actors: [A('ton', 1250, 1180, 2.2, scared({ armR: 'hold' }))], flare: { at: 0.6 }, sfx: [{ id: 'match', at: 0.4 }, { id: 'whisper', at: 2.6, vol: 0.8 }] },
    'ก้านที่สามติดไฟ เขาจุดตะเกียงได้สำเร็จ', 'แต่ตอนนั้นเอง เขารู้สึกถึงลมหายใจเย็น ๆ ที่ต้นคอ'),
  S('coffin', { cam: { z: [1.12, 1.2], f: [1000, 700] }, props: [lampClose()], actors: [A('ton', 1250, 1180, 2.2, { eyes: 'closed', mouth: 'flat' })], sfx: [{ id: 'riser', at: 0.5 }] },
    'มีเสียงกระซิบแผ่ว ๆ ดังขึ้นข้างหลังเขา', { t: 'ต้น... หันมาหาตาหน่อยสิลูก', voice: 'yai' }),
  S('coffin', { cam: { z: [1.15, 1.22], f: [1000, 700] }, props: [lampClose()], actors: [A('ton', 1250, 1180, 2.2, { eyes: 'closed', mouth: 'wavy' })] },
    'ต้นหลับตาแน่น มือยังกำไม้ขีดไว้', 'เขาจำได้ว่าเสียงตาไม่เคยแหบแห้งแบบนั้น', 'และตาไม่เคยเรียกเขาว่าลูก ตาเรียกเขาว่า ไอ้หลานชาย มาตั้งแต่เด็ก'),
  S('sala_dark', { cam: { z: [1.0, 1.05] }, props: [lamp()], actors: [A('ton', 1380, 990, 1.4, scared())], amb: 'amb_sala' },
    'เขานั่งนิ่งอยู่อย่างนั้น ไม่หันไปไหน จนเสียงกระซิบเงียบหายไปเอง', 'พอฟ้าสาง ต้นถึงกล้าหันหลังไปดู', 'บนพื้นกระเบื้องด้านหลังเขา มีรอยเท้าเปียก ๆ เดินวนอยู่รอบตัวเขาเต็มไปหมด'),

  // ================= NIGHT THREE: THE CAT =================
  S('sala', { cam: { z: [1.0, 1.06] }, props: [lamp()], actors: [A('sri', 560, 990, 1.4, { eyes: 'dot', mouth: 'flat' }), A('ton', 1380, 990, 1.4, { eyes: 'worried', mouth: 'flat' })], music: 'm_mystery' },
    'คืนที่สาม ป้าศรีกลับมาเฝ้าด้วย', 'ต้นเล่าเรื่องเมื่อคืนให้ป้าฟัง ป้าไม่พูดอะไร แค่ยื่นไม้กวาดทางมะพร้าวมาวางไว้ข้างตัวเขา'),
  S('sala', { cam: { z: [1.0, 1.12], f: [1200, 500] }, props: [lamp(), cat([1700, 1260], 660, 0.7, { depth: 0.62 })], dof: false, sfx: [{ id: 'cat', at: 1.6 }] },
    'ตีหนึ่งกว่า ๆ มีแมวดำตัวหนึ่ง เดินเลียบมาตามคานไม้ของศาลา', 'ตาสีเหลืองของมันจ้องไปที่โลงของตาไม่วางตา'),
  S('sala', { cam: { z: [1.08, 1.0] }, props: [lamp(), cat([1260, 1110], 660, 0.7, { depth: 0.62 })], actors: [A('ton', [1500, 1260], 990, 1.4, { eyes: 'determined', mouth: 'flat', armR: 'point', walk: true })], sfx: [{ id: 'broom', at: 1.2 }, { id: 'cat', at: 2.2, vol: 0.7 }] },
    'มันย่อตัวลง ทำท่าจะกระโดดข้ามโลง', 'ต้นคว้าไม้กวาดวิ่งเข้าไปปัดพื้นเสียงดังลั่น'),
  S('sala', { cam: { z: [1.0, 1.05] }, props: [lamp(), cat([1110, 1700], 680, 0.7, { depth: 0.62 })], actors: [A('ton', 1260, 990, 1.4, scared())] },
    'แมวดำกระโจนหนีออกไปทางทุ่งนา', 'แต่ก่อนจะหายไปในความมืด มันหยุดหันกลับมามองต้นอยู่นาน', 'นานเกินกว่าที่แมวทั่วไปจะทำ'),
  S('sala', { cam: { z: [1.0, 1.1], f: [560, 600] }, actors: [close('sri', { eyes: 'worried', mouth: 'flat' })], dof: true },
    { t: 'ป้าศรีถอนหายใจยาว แล้วบอกว่า ตอนยายทวดตาย ไม่มีใครเฝ้าศพ', who: 'sri' }, { t: 'คืนนั้นมีแมวดำกระโดดข้ามโลง แล้วทั้งหมู่บ้านก็ไม่มีใครหลับได้อีกเจ็ดวัน', who: 'sri' }, 'ป้าไม่ยอมเล่าต่อว่าเจ็ดวันนั้นเกิดอะไรขึ้น'),

  // ================= NIGHT FOUR: THE WOMAN IN WHITE =================
  S('sala_dark', { cam: { z: [1.0, 1.06] }, props: [lamp()], actors: [A('sri', 560, 990, 1.4, { eyes: 'closed', mouth: 'flat' }), A('ton', 1380, 990, 1.4, { eyes: 'dot', mouth: 'flat' })], music: 'm_tension' },
    'คืนที่สี่ ป้าศรีเผลอหลับไปบนเสื่อตั้งแต่สี่ทุ่ม', 'ต้นนั่งพับเพียบอยู่หน้าโลงคนเดียว ข้าง ๆ ตัวมีห่อธูปวางอยู่'),
  S('sala_dark', { cam: { z: [1.0, 1.08] }, props: [lamp()], actors: [A('khao', [-100, 600], 990, 1.35, { walk: true, float: 22 }), A('ton', 1380, 990, 1.4, { eyes: 'dot', mouth: 'flat', flip: true })], sfx: [{ id: 'gong', at: 0.5, vol: 0.35 }] },
    'ตีหนึ่งตรง มีหญิงชราคนหนึ่ง ใส่ชุดขาวทั้งตัว เดินขึ้นบันไดศาลามาอย่างช้า ๆ', 'แปลกที่ต้นไม่ได้ยินเสียงฝีเท้าเลยสักก้าว'),
  S('sala_dark', { cam: { z: [1.0, 1.1], f: [700, 560] }, props: [lamp()], actors: [close('khao', { float: 0 })], dof: true },
    { t: 'หนูจ๋า ยายเป็นเพื่อนเก่าของตาบุญ มาจากหมู่บ้านโน้น', voice: 'yai' }, { t: 'ขอธูปให้ยายสักดอกได้ไหม ยายจะจุดบอกลาเขา', voice: 'yai' }),
  S('sala_dark', { cam: { z: [1.0, 1.1], f: [1200, 600] }, props: [lamp()], actors: [close('ton', { eyes: 'worried', mouth: 'flat' })], dof: true },
    'มือต้นเอื้อมไปหยิบห่อธูปแล้ว', 'แต่นาฬิกาที่ข้อมือบอกว่า ตอนนี้เลยเที่ยงคืนมาแล้ว', 'เขานึกถึงกฎข้อสามขึ้นมาได้ทันที'),
  S('sala_dark', { cam: { z: [1.0, 1.05] }, props: [lamp()], actors: [A('khao', 760, 990, 1.35, { float: 22 }), A('ton', 1160, 1000, 1.4, { eyes: 'closed', mouth: 'flat', flip: true })], sfx: [{ id: 'coin_drop', at: 0.8 }] },
    'ต้นแกล้งทำเหรียญหล่นลงพื้น แล้วก้มลงไปเก็บ', 'สายตาเขาเลื่อนไปที่ชายผ้าถุงสีขาวของหญิงชรา'),
  S('sala_dark', { cam: { z: [1.2, 1.32], f: [760, 960] }, props: [lamp()], actors: [A('khao', 760, 990, 1.35, { float: 22 })], sfx: [{ id: 'hit', at: 0.6, vol: 0.5 }] },
    'ใต้ชายผ้าถุงนั้น มีเท้าซีด ๆ คู่หนึ่ง', 'ลอยอยู่เหนือพื้นกระเบื้อง ประมาณหนึ่งฝ่ามือ'),
  S('sala_dark', { cam: { z: [1.0, 1.08], f: [1160, 600] }, props: [lamp()], actors: [close('ton', scared())], dof: true },
    'ต้นค่อย ๆ เงยหน้าขึ้น พยายามไม่ให้เสียงสั่น', { t: 'ธูปหมดแล้วครับยาย พรุ่งนี้ค่อยมาใหม่นะครับ', who: 'ton' }),
  S('sala_dark', { cam: { z: [1.06, 1.0] }, props: [lamp()], actors: [ghost('khao', [760, -120], 990, 1.35, { float: 22, walk: true, flip: true, op: 0.8 })], sfx: [{ id: 'riser', at: 1.0, vol: 0.6 }] },
    'หญิงชรายิ้มกว้างขึ้นเรื่อย ๆ', { t: 'ตาบุญสอนหลานไว้ดีนะ', voice: 'yai' }, 'แล้วเธอก็หันหลัง เดินลอยลงบันไดหายไปในความมืดของทุ่งนา'),
  S('sala', { cam: { z: [1.0, 1.06] }, props: [lamp()], actors: [A('sri', 560, 990, 1.4, { eyes: 'wide', mouth: 'flat' }), A('ton', 1380, 990, 1.4, scared())], amb: 'amb_sala' },
    'เช้าวันนั้น ต้นเล่าให้ป้าศรีฟัง', 'ป้าหน้าซีดลงทันที แล้วบอกว่า เพื่อนเก่าของตาที่ใส่ชุดขาวแบบนั้น', { t: 'ยายคนนั้นตายไปตั้งแต่ก่อนต้นเกิดแล้ว', who: 'sri' }),

  // ================= NIGHT FIVE: FRIENDS =================
  S('temple_dusk', { cam: { z: [1.0, 1.06] }, actors: [A('jay', 560, 960, 1.25, { eyes: 'smug', mouth: 'smile', armR: 'wave' }), A('prae', 900, 960, 1.25, { eyes: 'dot', mouth: 'smile' }), A('ton', 1300, 960, 1.25, { eyes: 'happy', mouth: 'smile' })], music: 'm_warm', amb: 'amb_day' },
    'คืนที่ห้า เจกับแพร เพื่อนสนิทของต้นสมัยมหาวิทยาลัย ขับรถจากกรุงเทพมาเป็นเพื่อน', 'ต้นดีใจจนแทบร้องไห้ เพราะสี่คืนที่ผ่านมา เขาแทบไม่ได้นอนเลย'),
  S('sala', { cam: { z: [1.0, 1.06] }, props: [lamp()], actors: [A('jay', 420, 1000, 1.35, { eyes: 'smug', mouth: 'smile' }), A('prae', 760, 1000, 1.35, { eyes: 'dot', mouth: 'flat' }), A('sri', 1200, 1000, 1.35, { eyes: 'dot', mouth: 'flat' }), A('ton', 1520, 1000, 1.35, { eyes: 'dot', mouth: 'flat' })], music: 'm_mystery', amb: 'amb_sala' },
    'ต้นเล่ากฎทั้งเจ็ดข้อให้เพื่อนฟัง', 'แพรตั้งใจฟังทุกคำ ส่วนเจหัวเราะ แล้วบอกว่าเรื่องแบบนี้ เขาไม่เชื่อหรอก'),
  S('sala', { cam: { z: [1.0, 1.1], f: [420, 600] }, props: [lamp()], actors: [close('jay', { eyes: 'smug', mouth: 'smile', armR: 'point' })], dof: true },
    'ราว ๆ ตีสอง ระหว่างที่ทุกคนนั่งคุยกันเบา ๆ', { t: 'เจชี้นิ้วนับคนในศาลาเล่น ๆ หนึ่ง สอง สาม สี่', who: 'jay' }, { t: 'ห้า', who: 'jay' }),
  S('sala_dark', { cam: { z: [1.0, 1.05] }, props: [lamp(), shadow(1760, 1000, 0.75, { op: 0.0 })], actors: [A('jay', 420, 1000, 1.35, scared()), A('prae', 760, 1000, 1.35, scared()), A('sri', 1200, 1000, 1.35, scared()), A('ton', 1520, 1000, 1.35, scared())], music: 'm_tension', sfx: [{ id: 'hit', at: 0.3, vol: 0.5 }] },
    'ทั้งศาลาเงียบกริบ', 'ในศาลามีแค่สี่คน แต่นิ้วของเจ ชี้ค้างไปที่มุมมืดข้างเสาต้นสุดท้าย'),
  S('sala_dark', { cam: { z: [1.0, 1.1], f: [1520, 600] }, props: [lamp()], actors: [close('ton', scared())], dof: true },
    { t: 'ต้นรีบกระซิบ อย่านับซ้ำนะเจ ห้ามนับซ้ำ', who: 'ton' }),
  S('sala_dark', { cam: { z: [1.06, 1.12], f: [420, 600] }, props: [lamp()], actors: [close('jay', { eyes: 'worried', mouth: 'wavy', armR: 'point' })], dof: true, sfx: [{ id: 'shoulder', at: 3.0, vol: 0.9 }] },
    'แต่เจไม่ฟัง เขาไล่นับใหม่ช้า ๆ ด้วยเสียงสั่น ๆ', { t: 'หนึ่ง สอง สาม สี่', who: 'jay' }, 'แล้วก็มีนิ้วเย็นเฉียบ มาแตะไหล่เขาเบา ๆ จากข้างหลัง สองที'),
  S('sala_dark', { cam: { z: [1.0, 1.05] }, props: [lamp(), shadow(560, 1000, 0.8, { op: 0.55 })], actors: [A('jay', 420, 1000, 1.35, { eyes: 'closed', mouth: 'wavy' }), A('prae', 760, 1000, 1.35, scared()), A('ton', 1520, 1000, 1.35, scared())], sfx: [{ id: 'riser', at: 0.5, vol: 0.6 }] },
    { t: 'แล้วเสียงที่ไม่ใช่เสียงของใครในศาลา ก็กระซิบข้างหูเขาว่า ห้า', voice: 'yai' }, 'เจนั่งนิ่ง ไม่พูดอะไรอีกเลยจนเช้า'),

  // the photo
  S('sala', { cam: { z: [1.0, 1.08], f: [760, 600] }, props: [lamp()], actors: [A('prae', 760, 1000, 1.35, { eyes: 'sad', mouth: 'flat', armR: 'hold' })], amb: 'amb_sala' },
    'ใกล้ตีสาม แพรนั่งมองรูปของตาบุญบนโลงอยู่นาน', 'เธอเป็นคนชอบถ่ายรูปเก็บความทรงจำ', 'และด้วยความเผลอ หรืออาจเป็นเพราะง่วงจัด'),
  S('photo', { cam: { z: [1.0, 1.04] }, props: [lamp()], actors: [A('sri', 620, 1000, 1.25, { eyes: 'closed', mouth: 'flat' }), A('ton', 1320, 1000, 1.25, { eyes: 'dot', mouth: 'flat' })], sfx: [{ id: 'shutter', at: 0.3 }] },
    'เธอยกกล้องขึ้นถ่ายรูปหน้าโลงไปหนึ่งรูป'),
  S('photo', { cam: { z: [1.04, 1.12] }, props: [lamp(), shadow(1520, 960, 0.95, { op: 0.85 })], actors: [ghost('ta', 960, 900, 1.15, { eyes: 'worried', mouth: 'flat', armL: 'point', flip: true }), A('sri', 620, 1000, 1.25, { eyes: 'closed', mouth: 'flat' }), A('ton', 1320, 1000, 1.25, { eyes: 'dot', mouth: 'flat' })], music: 'm_tension', sfx: [{ id: 'hit', at: 0.8 }] },
    'พอเปิดดูรูปในจอ แพรก็ทำกล้องหล่นลงบนตัก', 'ในรูป มีตาบุญยืนอยู่หน้าโลงของตัวเอง กางแขนออกเหมือนกำลังกันอะไรบางอย่าง', 'และข้างหลังต้น มีเงาดำสูงเกือบถึงคานศาลา ยืนก้มหน้ามองลงมาที่เขา'),
  S('sala', { cam: { z: [1.0, 1.1], f: [560, 600] }, actors: [close('sri', { eyes: 'sad', mouth: 'flat' })], dof: true },
    'ป้าศรีดูรูปนั้นแล้วน้ำตาไหล', { t: 'ป้าบอกว่า ตาเขายังไม่ไปไหน', who: 'sri' }, { t: 'เขาอยู่เฝ้าพวกเรา เหมือนที่พวกเราเฝ้าเขานั่นแหละ', who: 'sri' }),

  // ================= NIGHT SIX: THE KNOCK =================
  S('sala_dark', { cam: { z: [1.0, 1.06] }, props: [lamp()], actors: [A('jay', 420, 1000, 1.35, { eyes: 'closed', mouth: 'flat' }), A('prae', 760, 1000, 1.35, { eyes: 'dot', mouth: 'flat' }), A('ton', 1520, 1000, 1.35, { eyes: 'dot', mouth: 'flat' })], music: 'm_mystery' },
    'คืนที่หก ไม่มีใครกล้านับอะไร และไม่มีใครกล้าถ่ายรูปอีก', 'ทุกคนนั่งชิดกันอยู่หน้าโลง ฟังเสียงพระสวดที่ยังก้องอยู่ในหัว'),
  S('coffin', { cam: { z: [1.0, 1.12], f: [960, 560] }, props: [lampClose()], music: 'm_tension', sfx: [{ id: 'knock_box', at: 1.6 }] },
    'ตีสามตรง เสียงหนึ่งก็ดังขึ้นท่ามกลางความเงียบ', 'ก๊อก ก๊อก ก๊อก', 'เสียงเคาะนั้น ดังมาจากข้างในโลง'),
  S('sala_dark', { cam: { z: [1.0, 1.05] }, props: [lamp()], actors: [A('jay', 420, 1000, 1.35, scared()), A('prae', 760, 1000, 1.35, scared()), A('ton', 1520, 1000, 1.35, scared())], sfx: [{ id: 'hit', at: 0.3, vol: 0.4 }] },
    'แพรเอามือปิดปากตัวเองไว้ เจถอยกรูดไปจนหลังชนเสา', 'มีแต่ต้นที่นั่งนิ่ง เพราะเขาจำกฎข้อหกได้'),
  S('coffin', { cam: { z: [1.05, 1.12], f: [960, 700] }, props: [lampClose()], actors: [A('ton', 1250, 1180, 2.2, { eyes: 'sad', mouth: 'flat', armR: 'point' })], sfx: [{ id: 'knock_back', at: 1.4 }] },
    'ต้นคลานเข่าเข้าไปใกล้โลง แล้วยกมือขึ้นเคาะตอบเบา ๆ สามที', { t: 'ตาหลับเถอะครับ หลานอยู่ตรงนี้ ลูกหลานอยู่ตรงนี้กันหมดแล้ว', who: 'ton' }),
  S('coffin', { cam: { z: [1.0, 1.08], f: [760, 760] }, props: [lampClose()], flare: { at: 1.2 }, music: 'm_sad' },
    'เสียงเคาะเงียบไป', 'แล้วเปลวไฟในตะเกียงที่เคยสั่นไหวมาทั้งคืน ก็ลุกโชนนิ่งขึ้นมา สว่างอุ่นอย่างที่ไม่เคยเป็นมาก่อน'),
  S('sala', { cam: { z: [1.0, 1.1], f: [1520, 600] }, props: [lamp()], actors: [close('ton', { eyes: 'sad', mouth: 'wavy' })], dof: true },
    'ต้นร้องไห้ออกมาเป็นครั้งแรก ตั้งแต่วันที่ได้รับโทรศัพท์จากป้า', 'เขาไม่ได้ร้องเพราะกลัว', 'แต่เพราะเพิ่งรู้ว่า ตาอาจกำลังรอให้หลานพูดประโยคนี้ มาตลอดหกคืน'),

  // ================= NIGHT SEVEN: THE CALL =================
  S('temple_dusk', { cam: { z: [1.0, 1.06] }, actors: [A('sri', 600, 960, 1.25, { eyes: 'worried', mouth: 'flat' }), A('ton', 1000, 960, 1.25, { eyes: 'determined', mouth: 'flat' }), A('prae', 1350, 960, 1.2, { eyes: 'dot', mouth: 'flat' })], music: 'm_mystery', amb: 'amb_day' },
    'คืนที่เจ็ด คืนสุดท้ายก่อนวันเผา', 'ป้าศรีบอกทุกคนว่า คืนนี้ห้ามใครลุกออกจากศาลา ไม่ว่าจะได้ยินอะไรก็ตาม'),
  S('sala_dark', { cam: { z: [1.0, 1.06] }, props: [lamp()], actors: [A('jay', 420, 1000, 1.35, { eyes: 'worried', mouth: 'flat' }), A('prae', 760, 1000, 1.35, { eyes: 'worried', mouth: 'flat' }), A('sri', 1200, 1000, 1.35, { eyes: 'worried', mouth: 'flat' }), A('ton', 1520, 1000, 1.35, { eyes: 'determined', mouth: 'flat' })], music: 'm_tension', amb: 'amb_wind', sfx: [{ id: 'chimes', at: 1.0, vol: 0.7 }] },
    'เที่ยงคืนตรง ลมพัดหอบใหญ่เข้ามาในศาลา', 'กระดิ่งลมดังรัวไม่หยุด และเสียงกบเขียดในทุ่งนา ก็เงียบหายไปพร้อมกันหมด'),
  S('field_night', { cam: { z: [1.0, 1.1] }, props: [shadow(1300, 900, 0.55, { op: 0.0 })], sfx: [{ id: 'riser', at: 1.5, vol: 0.6 }] },
    'แล้วจากกลางทุ่งนามืด ๆ หลังศาลา', 'ก็มีเสียงหนึ่งดังขึ้น เป็นเสียงที่ต้นคิดถึงมาตลอดเจ็ดวัน'),
  S('field_night', { cam: { z: [1.05, 1.15], f: [1100, 520] }, dof: true },
    'ไอ้หลานชาย มานี่หน่อยสิ', 'ตาลืมกระเป๋ายาไว้กลางทุ่ง มาช่วยตาถือหน่อย ตาแบกไม่ไหว'),
  S('sala_dark', { cam: { z: [1.0, 1.1], f: [1520, 600] }, props: [lamp()], actors: [close('ton', { eyes: 'sad', mouth: 'open' })], dof: true },
    'มันคือเสียงตา', 'ไม่ใช่เสียงแหบแห้งเหมือนคืนที่สอง แต่เป็นเสียงตาจริง ๆ ทุกจังหวะ ทุกคำ', 'ต้นลุกขึ้นยืนโดยไม่รู้ตัว'),
  S('sala_dark', { cam: { z: [1.0, 1.05] }, props: [lamp()], actors: [A('sri', 1150, 1000, 1.35, { eyes: 'wide', mouth: 'open', armR: 'point' }), A('ton', [1450, 1650], 1000, 1.35, { eyes: 'closed', mouth: 'flat', walk: true })] },
    'เขาเดินไปถึงขอบบันไดศาลา ขาข้างหนึ่งกำลังจะก้าวลงไป', 'ป้าศรีคว้าข้อมือเขาไว้แน่น', { t: 'ต้น! ข้อเจ็ด!', who: 'sri' }),
  S('sala_dark', { cam: { z: [1.06, 1.14], f: [1520, 600] }, props: [lamp()], actors: [close('ton', { eyes: 'wide', mouth: 'flat' })], dof: true, sfx: [{ id: 'hit', at: 0.4, vol: 0.5 }] },
    'ประโยคสุดท้ายบนกระดาษของตา ดังขึ้นในหัวเขา', 'ตาจะไม่มีวันเรียกหลาน ให้ไปด้วย'),
  S('field_night', { cam: { z: [1.0, 1.08] }, props: [shadow(1200, 920, 0.6, { op: 0.75 }), shadow(700, 940, 0.5, { op: 0.6, eyes: false })], music: 'm_climax', sfx: [{ id: 'whisper', at: 1.0 }] },
    'พอต้นไม่ยอมก้าวลงไป เสียงในทุ่งก็เปลี่ยนไป', 'มันเริ่มเรียกชื่อทุกคนในศาลาทีละคน ต้น ป้าศรี เจ แพร', 'บางเสียงเป็นเสียงตา บางเสียงเป็นเสียงแม่ของต้น และบางเสียง ไม่ใช่เสียงของคนเลย'),
  S('sala_dark', { cam: { z: [1.0, 1.06] }, props: [lamp()], actors: [A('jay', 420, 1000, 1.35, scared()), A('prae', 760, 1000, 1.35, scared()), A('sri', 1200, 1000, 1.35, scared()), A('ton', 1520, 1000, 1.35, scared())], blink: { at: 1.8, n: 3 }, sfx: [{ id: 'chimes', at: 0.5 }, { id: 'lamp_out', at: 2.2, vol: 0.6 }] },
    'ลมพัดแรงจนเปลวตะเกียงหัวโลงเอนราบ เหลือแค่แสงริบหรี่สีฟ้า'),
  S('coffin', { cam: { z: [1.05, 1.14], f: [760, 800] }, props: [lampClose()], actors: [A('ton', 1000, 1180, 2.2, { eyes: 'determined', mouth: 'flat', armL: 'hold', armR: 'hold' })], flickerHard: true },
    'ต้นถลาเข้าไปเอามือทั้งสองข้างป้องเปลวไฟไว้', 'มือเขาร้อนจนแสบ แต่เขาไม่ยอมปล่อย', 'เพราะถ้าตะเกียงดับคืนนี้ เขาไม่รู้เลยว่าอะไรจะเดินขึ้นมาบนศาลา'),
  S('sala_dark', { cam: { z: [1.0, 1.08] }, props: [lamp(), shadow(1750, 980, 0.9, { op: 0.8 })], actors: [ghost('ta', 1350, 980, 1.5, { eyes: 'determined', mouth: 'flat', armL: 'point', op: 0.65 }), A('ton', 960, 1010, 1.4, { eyes: 'closed', mouth: 'flat' })], sfx: [{ id: 'riser', at: 0.5, vol: 0.7 }] },
    'แล้วต้นก็รู้สึกว่ามีใครบางคนมายืนอยู่ข้างหลัง ระหว่างเขากับทุ่งนา', 'เขาไม่หันไปมอง เพราะจำกฎข้อแรกได้', 'แต่กลิ่นยาหม่องกับกลิ่นยาสมุนไพรที่ลอยมา เป็นกลิ่นที่เขาจำได้ดีที่สุดในชีวิต'),
  S('sala_dark', { cam: { z: [1.06, 1.0] }, props: [lamp()], actors: [ghost('ta', 1350, 980, 1.5, { eyes: 'happy', mouth: 'smile', op: 0.6 }), A('ton', 960, 1010, 1.4, { eyes: 'sad', mouth: 'flat' })], sfx: [{ id: 'gong', at: 1.0, vol: 0.5 }] },
    'มีเสียงแผ่วเบาดังข้างหูเขา เสียงเดียวในคืนนั้นที่ไม่ได้เรียกให้เขาไปไหน', 'อยู่ตรงนี้แหละ ไอ้หลานชาย ตาจัดการเอง'),
  S('field_night', { cam: { z: [1.08, 1.0] } },
    'ทันใดนั้น ลมก็หยุด', 'เสียงเรียกในทุ่งเงียบหายไปทีละเสียง เหมือนมีใครค่อย ๆ ไล่มันกลับไปที่ที่มันจากมา'),

  // ================= DAWN =================
  S('field_dawn', { cam: { z: [1.0, 1.06] }, music: 'm_sad', amb: 'amb_dawn', sfx: [{ id: 'rooster', at: 1.0 }] },
    'ไก่ขันตอนตีห้า', 'ทั้งสี่คนนั่งอยู่หน้าโลงจนฟ้าสาง ไม่มีใครหลับ และไม่มีใครลุกออกไปไหน'),
  S('temple_day', { cam: { z: [1.0, 1.08] }, actors: [A('sri', 500, 960, 1.15, { eyes: 'sad', mouth: 'flat' }), A('ton', 820, 960, 1.15, { eyes: 'sad', mouth: 'smile' }), A('jay', 1120, 960, 1.1, { eyes: 'sad', mouth: 'flat' }), A('prae', 1400, 960, 1.1, { eyes: 'sad', mouth: 'flat' })], amb: 'amb_day' },
    'บ่ายวันนั้น งานเผาศพของตาบุญจบลงอย่างเรียบร้อย', 'ควันสีขาวลอยขึ้นจากปล่องเมรุ ตรงขึ้นไปบนฟ้า ไม่เอนไปทางไหนเลย', 'คนเฒ่าคนแก่ในหมู่บ้านบอกว่า แบบนี้แปลว่าคนตายไปดี'),
  S('sala', { cam: { z: [1.0, 1.1], f: [560, 600] }, actors: [close('sri', { eyes: 'happy', mouth: 'smile', armR: 'hold' })], dof: true },
    'ก่อนต้นกลับกรุงเทพ ป้าศรียื่นสมุดเล่มเก่าของตาให้เขา', 'หน้าสุดท้ายมีลายมือเอียง ๆ ของตาเขียนไว้ว่า'),
  S('card', { rule: ['หน้าสุดท้ายในสมุดของตา', 'ถ้าไอ้หลานชายได้อ่านถึงตรงนี้\nแปลว่าทำตามกฎครบทุกข้อ ตาภูมิใจนะ'], sfx: [{ id: 'page', at: 0 }], hold: 2.4 },
    'ถ้าไอ้หลานชายได้อ่านถึงตรงนี้ แปลว่าหลานทำตามกฎได้ครบทุกข้อ', 'ตาภูมิใจนะ ไม่ต้องห่วงตา ตาจะไปดี'),
  S('sala', { cam: { z: [1.0, 1.1], f: [1520, 600] }, actors: [close('ton', { eyes: 'happy', mouth: 'smile' })], dof: true },
    'ต้นยิ้มทั้งน้ำตา', 'เป็นครั้งแรกในรอบเจ็ดวัน ที่เขารู้สึกว่าทุกอย่างจบลงแล้วจริง ๆ'),

  // ================= TWIST =================
  S('photo', { cam: { z: [1.0, 1.06] }, props: [lamp(), shadow(1520, 960, 0.95, { op: 0.85 })], actors: [A('sri', 620, 1000, 1.25, { eyes: 'closed', mouth: 'flat' }), A('ton', 1320, 1000, 1.25, { eyes: 'dot', mouth: 'flat' })], music: 'm_tension', amb: 'amb_sala' },
    'คืนนั้น ระหว่างนั่งรถกลับกรุงเทพ แพรเปิดดูรูปที่เธอถ่ายไว้ในคืนที่ห้าอีกครั้ง', 'ตาบุญที่เคยยืนกางแขนอยู่หน้าโลง หายไปจากรูปแล้ว'),
  S('photo', { cam: { z: [1.06, 1.2], f: [1320, 600] }, props: [lamp(), shadow(1380, 1000, 1.05, { op: 0.9 })], actors: [A('sri', 620, 1000, 1.25, { eyes: 'closed', mouth: 'flat' }), A('ton', 1320, 1000, 1.25, { eyes: 'dot', mouth: 'flat' })], sfx: [{ id: 'hit', at: 1.4 }] },
    'แต่เงาดำข้างหลังต้นยังอยู่', 'และในรูปนั้น มันยืนชิดหลังต้นเข้ามามากกว่าเดิม', 'ชิดจนเหมือนกำลังจะก้มลงมากระซิบอะไรบางอย่างข้างหูเขา'),
  S('black', { sfx: [{ id: 'whisper', at: 0.4, vol: 0.7 }] },
    'แพรยังไม่กล้าบอกต้นเรื่องรูปนั้น', 'เพราะตาบุญไปดีแล้ว', 'และตอนนี้ ไม่มีใครเฝ้าต้นอีกต่อไป'),
  S('sala_dark', { cam: { z: [1.0, 1.1] }, props: [lamp()] },
    'ถ้าวันไหนคุณไปงานศพตอนดึก แล้วมีคนแปลกหน้ามาขอธูปจากคุณ', 'อย่าลืมก้มดูเท้าของเขาก่อนนะ'),

  // ================= OUTRO =================
  S('card', { endcard: true, hold: 1.0 },
    'แล้วถ้าเป็นคุณ จะกล้าเฝ้าศพได้ครบเจ็ดคืนไหม', 'และกฎข้อไหนที่คุณคิดว่าทำตามยากที่สุด คอมเมนต์บอกกันหน่อยนะ', 'ส่วนคืนนี้ ถ้าได้ยินเสียงคนที่คุณรัก เรียกให้ออกไปข้างนอกตอนดึก', 'ลองถามตัวเองก่อนว่า เขาจะเรียกคุณจริง ๆ หรือเปล่า'),
  S('black', { hold: 3, sfx: [{ id: 'knock_box', at: 0.5, vol: 0.6 }] }),
];
