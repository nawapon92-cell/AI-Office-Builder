// Episode 15: "กฎ 7 ข้อ ของเรือข้ามฟากคืนวันพระ" — fictional Thai horror story (non-graphic), rules series.
// { t, voice: 'yai', who } = ticket grandma / voice from the water; { t, who } animates with the narrator voice.

export const META = {
  title: 'กฎ 7 ข้อ ของเรือข้ามฟากคืนวันพระ',
  disclaimer: 'เรื่องนี้เป็นเรื่องแต่ง ตัวละคร ท่าเรือ และเหตุการณ์ไม่มีอยู่จริง',
  endcard: ['ถ้าเป็นคุณ', 'จะตอบคนขับเรือว่าอะไร?'],
  fps: 30,
};

export const SFX = {
  amb_pier:   { prompt: 'quiet river pier at night, water lapping against wooden posts, crickets, distant temple bell, no music', dur: 22, loop: true },
  amb_boat:   { prompt: 'small wooden river ferry moving at night, low diesel engine putter, water splashing along the hull, no music', dur: 22, loop: true },
  amb_still:  { prompt: 'boat engine off in the middle of a river at night, only soft water lapping and wind, eerie silence, no music', dur: 22, loop: true },
  amb_day:    { prompt: 'river pier in the morning, boats passing, birds, distant market, calm, no music', dur: 20, loop: true },
  amb_room:   { prompt: 'small house at night, ceiling fan humming, crickets outside, quiet, no music', dur: 20, loop: true },
  engine:     { prompt: 'old diesel boat engine starting with a sputter then running', dur: 4 },
  engine_off: { prompt: 'small boat engine cutting off, sputtering to silence', dur: 3 },
  bell:       { prompt: 'single temple bell struck once at night, long decay', dur: 4 },
  splash:     { prompt: 'something splashing in a river at night', dur: 2 },
  buoy:       { prompt: 'life ring thrown and landing on water with a splash, rope uncoiling', dur: 2 },
  chant:      { prompt: 'distant soft Buddhist monks chanting in Pali echoing over water at night, reverent and calm', dur: 8 },
  whisper:    { prompt: 'faint breathy unintelligible whisper very close behind the listener, eerie', dur: 3 },
  creak:      { prompt: 'wooden boat planks creaking as people step on board', dur: 3 },
  hit:        { prompt: 'deep cinematic horror impact boom with a short reverb tail', dur: 3 },
  riser:      { prompt: 'slow tense horror riser, dissonant strings swelling, ends abruptly', dur: 5 },
  page:       { prompt: 'old paper card flipping onto a wooden table, single soft paper sound', dur: 1.5 },
  title_hit:  { prompt: 'cinematic horror title hit, low boom with whispering reverse swell', dur: 4 },
  paper:      { prompt: 'old newspaper pages turning', dur: 2 },
};

export const MUSIC = {
  m_mystery: 'slow dark ambient horror underscore, low drone, soft distant temple bell tones, river night mood, sparse and quiet, no vocals',
  m_warm:    'gentle nostalgic underscore, soft acoustic guitar and light piano, slow tempo, no vocals',
  m_tension: 'quiet creeping horror tension underscore, low string drones, water-like textures and dissonant swells, no vocals',
  m_climax:  'intense but restrained horror climax underscore, pulsing low strings, heartbeat drum, rising tension, no vocals',
  m_sad:     'tender melancholic piano, bittersweet, slow, with an unsettling low note at the very end, no vocals',
};

const A = (id, x, y, s = 1.5, o = {}) => ({ id, x, y, s, ...o });
const S = (loc, spec, ...lines) => ({ loc, ...spec, lines });
const yai = (t) => ({ t, voice: 'yai', who: 'yai' });
const fon = (t) => ({ t, who: 'fon' });
const boat = (t) => ({ t, who: 'boatman' });
const scared = (o = {}) => ({ eyes: 'wide', mouth: 'flat', ...o });
// on the ferry bench (front rail hides the legs)
const by = 900, bs = 1.2;
const fonSeat = (o = {}) => A('fon', 960, by, bs, o);
const pas = (id, x, o = {}) => A(id, x, by, bs * 0.95, { op: 0.85, ghost: true, ...o });
const crowd = (o = {}) => [pas('p1', 360, o), pas('p4', 620, o), pas('p2', 1300, { flip: true, ...o }), pas('p3', 1560, { flip: true, ...o })];

export const SHOTS = [
  // ================= HOOK =================
  S('pier', { cam: { z: [1.0, 1.08] }, music: 'm_mystery', amb: 'amb_pier', sfx: [{ id: 'bell', at: 1.0, vol: 0.4 }] },
    'ริมแม่น้ำสายหนึ่ง มีท่าเรือข้ามฟากเล็ก ๆ ที่เปิดมาตั้งแต่สมัยรุ่นปู่ย่า', 'ทุกคืนวันพระ เรือเที่ยวสุดท้ายจะออกเวลาสี่ทุ่มตรง', 'และบนป้ายข้างท่าเรือ มีกฎ 7 ข้อที่เขียนด้วยลายมือเก่า ๆ ติดอยู่'),
  S('black', {}, 'เรื่องนี้เกิดขึ้นกับฝน พนักงานออฟฟิศที่เลิกงานดึกในคืนวันพระคืนหนึ่ง'),
  S('black', { title: true, hold: 3.5, sfx: [{ id: 'title_hit', at: 0 }] }),

  // ================= CH1: THE PIER =================
  S('pier', { cam: { z: [1.0, 1.06] }, music: 'm_warm', amb: 'amb_pier', actors: [A('fon', [200, 820], 1080, 1.35, { walk: true, eyes: 'worried' })] },
    'คืนนั้นฝนเลิกงานช้า กว่าจะมาถึงท่าเรือก็สามทุ่มห้าสิบแปดนาที', 'บ้านของเธออยู่อีกฝั่งของแม่น้ำ ถ้าไม่ข้ามเรือ ก็ต้องนั่งรถอ้อมไปอีกเกือบชั่วโมง', 'โชคดีที่เรือลำสุดท้ายยังจอดรออยู่'),
  S('pier', { cam: { z: [1.06, 1.14], f: [700, 640] }, actors: [A('fon', 820, 1080, 1.35), A('yai', 420, 1080, 1.2, { op: 0.95 })] },
    'ข้างป้ายกฎ มีหญิงชราคนหนึ่งนั่งขายตั๋วอยู่', yai('คืนนี้วันพระนะหนู อ่านป้ายให้ดีก่อนลงเรือ'),
    yai('ทำตามให้ครบทุกข้อ แล้วจะถึงฝั่งปลอดภัย')),

  // ================= CH2: THE RULES =================
  S('card', { rule: ['ป้ายข้างท่าเรือ', 'ผู้โดยสารเรือเที่ยวสุดท้าย\nคืนวันพระ โปรดปฏิบัติตามกฎ 7 ข้อ'], sfx: [{ id: 'page', at: 0 }], hold: 2.0, music: 'm_mystery' }),
  S('card', { rule: [1, 'ห้ามนับจำนวนคนบนเรือ\nไม่ว่าด้วยวิธีใด'], sfx: [{ id: 'page', at: 0 }, { id: 'creak', at: 1.2, vol: 0.4 }], hold: 2.2 }),
  S('card', { rule: [2, 'ห้ามมองเงาสะท้อนในน้ำ\nนานเกินสามวินาที'], sfx: [{ id: 'page', at: 0 }, { id: 'splash', at: 1.2, vol: 0.4 }], hold: 2.2 }),
  S('card', { rule: [3, 'ถ้ามีเสียงขอให้ช่วยจากในน้ำ\nห้ามยื่นมือ ให้โยนห่วงยางแทน'], sfx: [{ id: 'page', at: 0 }, { id: 'buoy', at: 1.2, vol: 0.4 }], hold: 2.4 }),
  S('card', { rule: [4, 'ถ้าเรือดับกลางแม่น้ำ\nห้ามลุกจากที่นั่ง'], sfx: [{ id: 'page', at: 0 }, { id: 'engine_off', at: 1.2, vol: 0.4 }], hold: 2.2 }),
  S('card', { rule: [5, 'ถ้าได้ยินเสียงสวดมนต์จากกลางน้ำ\nให้พนมมือ และห้ามพูด'], sfx: [{ id: 'page', at: 0 }, { id: 'bell', at: 1.2, vol: 0.4 }], hold: 2.4 }),
  S('card', { rule: [6, 'ถ้าคนขับเรือถามว่า ครบหรือยัง\nให้ตอบว่า ครบแล้ว เท่านั้น'], sfx: [{ id: 'page', at: 0 }, { id: 'whisper', at: 1.2, vol: 0.4 }], hold: 2.4 }),
  S('card', { rule: [7, 'เมื่อถึงฝั่ง ให้ลงเป็นคนสุดท้าย\nและห้ามหันกลับไปมองเรือ'], sfx: [{ id: 'page', at: 0 }, { id: 'hit', at: 0.3, vol: 0.6 }], hold: 2.8 }),
  S('pier', { cam: { z: [1.0, 1.08] }, sfx: [{ id: 'creak', at: 2.4, vol: 0.5 }, { id: 'engine', at: 4.0, vol: 0.6 }], actors: [A('fon', 960, 1080, 1.35, { eyes: 'dot' })] },
    'ฝนอ่านจบแล้วคิดว่า คงเป็นกฎที่คนแถวนี้เขียนไว้ขู่เด็ก', 'เธอเดินลงเรือ แล้วนั่งลงบนม้านั่งไม้ตรงกลางลำ', 'สี่ทุ่มตรง เรือก็ค่อย ๆ ออกจากท่า'),

  // ================= CH3: COUNTING =================
  S('ferry', { cam: { z: [1.0, 1.06] }, music: 'm_tension', amb: 'amb_boat', actors: [...crowd(), fonSeat()] },
    'บนเรือมีผู้โดยสารอยู่ไม่กี่คน', 'ผู้ชายใส่ชุดซาฟารี ยายถือตะกร้า ผู้หญิงผมมวย และเด็กนักเรียนชายคนหนึ่ง', 'ทุกคนนั่งนิ่ง มองตรงไปข้างหน้า'),
  S('ferry', { cam: { z: [1.06, 1.16], f: [960, 600] }, sfx: [{ id: 'riser', at: 1.2, vol: 0.4 }], actors: [...crowd(), fonSeat(scared())] },
    'ฝนเผลอนับในใจตามความเคยชิน หนึ่ง สอง สาม', 'แต่ยังไม่ทันนับถึงสี่', boat('อย่านับหนู'),
    'เสียงคนขับเรือดังมาจากท้ายเรือ ทั้งที่เธอแค่นับอยู่ในใจ ไม่ได้พูดออกมาเลย'),

  // ================= CH4: REFLECTION =================
  S('water', { cam: { z: [1.0, 1.08] }, amb: 'amb_boat', sfx: [{ id: 'splash', at: 2.2, vol: 0.4 }] },
    'ฝนก้มมองน้ำข้างเรือ เพื่อไม่ให้ตัวเองนับคนอีก', 'ในน้ำ เธอเห็นเงาของผู้โดยสารสะท้อนอยู่ข้างเรือ', 'หนึ่ง สอง'),
  S('water_extra', { cam: { z: [1.06, 1.16] }, sfx: [{ id: 'hit', at: 0.6, vol: 0.6 }] },
    'แต่เงาในน้ำ มีมากกว่าคนบนเรือ', 'มีเงาคนนั่งเบียดกันอยู่เต็มลำเรือ', 'ฝนนึกถึงกฎข้อที่สองได้ แล้วรีบเงยหน้าขึ้นทันที'),

  // ================= CH5: THE VOICE FROM THE WATER =================
  S('ferry', { cam: { z: [1.0, 1.08] }, sfx: [{ id: 'splash', at: 0.6, vol: 0.6 }], actors: [...crowd(), fonSeat(scared({ sweat: true }))] },
    'ไม่กี่นาทีต่อมา มีเสียงตูมดังจากข้างเรือ', { t: 'ช่วยด้วย ช่วยดึงขึ้นไปที', voice: 'yai', who: 'yai' },
    'เสียงผู้หญิงตะโกนมาจากในน้ำ ใกล้มาก ใกล้จนเหมือนอยู่แค่เอื้อม'),
  S('ferry', { cam: { z: [1.06, 1.14], f: [1500, 640] }, sfx: [{ id: 'buoy', at: 2.4, vol: 0.6 }], actors: [...crowd(), fonSeat({ eyes: 'worried', armR: 'point' })] },
    'ฝนเกือบยื่นมือลงไปแล้ว แต่ผู้โดยสารคนอื่นไม่มีใครขยับเลยสักคน', 'เธอนึกถึงกฎข้อที่สาม แล้วคว้าห่วงยางสีส้มข้างเรือ โยนลงไปแทน', 'เสียงร้องเงียบไปทันที และห่วงยางก็ลอยกลับมาเปล่า ๆ'),

  // ================= CH6: ENGINE OFF, CHANTING =================
  S('ferry', { cam: { z: [1.0, 1.06] }, music: 'm_climax', amb: 'amb_still', sfx: [{ id: 'engine_off', at: 0.4, vol: 0.7 }], actors: [...crowd(), fonSeat(scared())] },
    'พอถึงกลางแม่น้ำ เครื่องยนต์เรือก็ดับลงเฉย ๆ', 'เรือลอยนิ่งอยู่กลางความมืด', 'ฝนอยากลุกไปดูท้ายเรือ แต่กฎข้อที่สี่ห้ามลุกจากที่นั่ง'),
  S('ferry_chant', { cam: { z: [1.0, 1.1] }, sfx: [{ id: 'chant', at: 0.3, vol: 0.5 }], actors: [...crowd({ eyes: 'closed' }), fonSeat({ eyes: 'closed', mouth: 'flat' })] },
    'แล้วก็มีเสียงสวดมนต์แผ่ว ๆ ดังขึ้นมาจากกลางแม่น้ำ', 'มีแสงสลัว ๆ ลอยอยู่บนผิวน้ำ ข้างหน้าเรือ', 'ผู้โดยสารทุกคนหลับตาพนมมือ ฝนจึงพนมมือตาม และไม่พูดอะไรสักคำ'),
  S('ferry', { cam: { z: [1.1, 1.0] }, sfx: [{ id: 'engine', at: 3.6, vol: 0.6 }], actors: [...crowd(), fonSeat({ eyes: 'closed', mouth: 'flat', sweat: true })] },
    'ฝนไม่รู้ว่าเวลาผ่านไปนานเท่าไร', 'รู้แค่ว่าพอเสียงสวดมนต์จางหายไป', 'เครื่องยนต์เรือก็ติดขึ้นมาอีกครั้งเอง'),

  // ================= CH7: "ALL HERE?" =================
  S('ferry', { cam: { z: [1.06, 1.18], f: [960, 560] }, dof: true, music: 'm_tension', amb: 'amb_boat', sfx: [{ id: 'whisper', at: 0.8, vol: 0.5 }], actors: [...crowd({ eyes: 'wide' }), fonSeat(scared())] },
    'ใกล้ถึงฝั่ง คนขับเรือก็ถามขึ้นมาเสียงดัง', boat('ครบหรือยัง'),
    'ผู้โดยสารทุกคนหันมามองฝนพร้อมกัน เหมือนรอให้เธอเป็นคนตอบ'),
  S('ferry', { cam: { z: [1.18, 1.1] }, actors: [...crowd({ eyes: 'happy', mouth: 'smile' }), fonSeat({ eyes: 'worried', mouth: 'open' })] },
    'ใจหนึ่งฝนอยากตอบตามจริงว่า ไม่รู้ เพราะเธอไม่ได้นับ', 'แต่เธอนึกถึงกฎข้อที่หก', fon('ครบแล้วค่ะ'),
    'ทุกคนบนเรือยิ้มออกมาพร้อมกัน'),
  S('pier', { cam: { z: [1.0, 1.08] }, sfx: [{ id: 'creak', at: 0.6, vol: 0.5 }], actors: [A('fon', 960, 1080, 1.35, { eyes: 'closed', mouth: 'frown' })] },
    'เรือจอดเทียบท่า ผู้โดยสารทยอยลงทีละคน ฝนรอจนเป็นคนสุดท้าย', 'ตอนที่เธอก้าวขึ้นฝั่ง ก็ได้ยินเสียงคนขับเรือพูดอยู่ข้างหลัง', boat('ขอบใจนะหนู คืนนี้ครบแล้ว'),
    'ฝนไม่หันกลับไปมอง เธอเดินตรงกลับบ้าน โดยไม่ได้ยินเสียงเครื่องยนต์เรือแล่นออกไปเลย'),

  // ================= TWIST =================
  S('pier_day', { cam: { z: [1.0, 1.06] }, music: 'm_sad', amb: 'amb_day', sfx: [{ id: 'paper', at: 0.6, vol: 0.5 }], actors: [A('fon', 760, 1080, 1.35, { eyes: 'worried' }), A('yai', 1180, 1080, 1.2, { flip: true, eyes: 'happy' })] },
    'เช้าวันต่อมา ฝนกลับไปที่ท่าเรือ ป้ายกฎ 7 ข้อไม่อยู่ที่เดิมแล้ว', 'คนแถวนั้นบอกว่า ท่าเรือนี้เลิกเดินเรือหลังสามทุ่มครึ่ง ตั้งแต่เรือล่มในคืนวันพระเมื่อหลายสิบปีก่อน', 'คืนนั้นมีผู้โดยสารสิบสามคน แต่หาเจอแค่สิบสองคน'),
  S('pier_day', { cam: { z: [1.08, 1.18], f: [1100, 620] }, dof: true, sfx: [{ id: 'hit', at: 3.6, vol: 0.6 }], actors: [A('fon', 760, 1080, 1.35, scared()), A('yai', 1180, 1080, 1.2, { flip: true, eyes: 'closed' })] },
    'หญิงชราขายตั๋วเมื่อคืน ยืนอยู่ตรงนั้นพอดี', yai('ดีแล้วที่หนูตอบว่าครบ'), yai('ถ้าหนูตอบว่ายังไม่ครบ คืนนั้นเขาคงได้คนที่สิบสามกลับไปด้วย'),
    'พอฝนกะพริบตา ตรงนั้นก็เหลือแค่ม้านั่งไม้ที่ว่างเปล่า'),
  S('card', { endcard: true, hold: 1.0 },
    'ถ้าคนขับเรือถามคุณว่า ครบหรือยัง คุณจะตอบว่าอะไร', 'คอมเมนต์บอกกันหน่อย'),
  S('black', { hold: 3, sfx: [{ id: 'bell', at: 0.4, vol: 0.5 }] }),
];
