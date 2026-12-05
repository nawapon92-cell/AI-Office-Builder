// Episode 37: "กฎ 7 ข้อ บ้านยายช่วงสงกรานต์" — fictional Thai horror story (non-graphic), rules series.
// { t, voice: 'yai', who } = Grandma / the wet child; { t, who } animates with the narrator voice.

export const META = {
  title: 'กฎ 7 ข้อ บ้านยายช่วงสงกรานต์',
  disclaimer: 'เรื่องนี้เป็นเรื่องแต่ง ตัวละคร สถานที่ และเหตุการณ์ไม่มีอยู่จริง',
  endcard: ['สงกรานต์นี้', 'คุณกลับบ้านไหม?'],
  fps: 30,
};

export const SFX = {
  amb_day:   { prompt: 'Thai village during Songkran festival, distant music, water splashing, children laughing, birds, no music', dur: 22, loop: true },
  amb_night: { prompt: 'Thai village at night, crickets, frogs, soft wind, a dog barking far away, no music', dur: 22, loop: true },
  amb_house: { prompt: 'inside an old wooden Thai house at night, creaking floorboards, ceiling fan, crickets outside, no music', dur: 22, loop: true },
  amb_canal: { prompt: 'quiet canal at night, water lapping a wooden pier, frogs, eerie stillness, no music', dur: 22, loop: true },
  amb_dawn:  { prompt: 'village at dawn, roosters, birds, gentle morning, no music', dur: 20, loop: true },
  splash:    { prompt: 'bowl of water splashed playfully, laughter', dur: 2 },
  pour:      { prompt: 'gentle water poured from a small silver bowl onto hands, calm', dur: 3 },
  drip:      { prompt: 'slow water dripping onto wooden floor, eerie', dur: 4 },
  steps_wet: { prompt: 'wet bare footsteps on wooden floor, slow', dur: 4 },
  call:      { prompt: 'faint child voice calling from far away by the water, eerie, unintelligible', dur: 3 },
  door:      { prompt: 'old wooden door creaking open slowly', dur: 3 },
  hit:       { prompt: 'deep cinematic horror impact boom with a short reverb tail', dur: 3 },
  riser:     { prompt: 'slow tense horror riser, dissonant strings swelling, ends abruptly', dur: 5 },
  page:      { prompt: 'old paper card flipping onto a wooden table, single soft paper sound', dur: 1.5 },
  title_hit: { prompt: 'cinematic horror title hit, low boom with water splash reversing', dur: 4 },
};

export const MUSIC = {
  m_fest:    'cheerful Thai Songkran festival music, light phin and drums, happy, no vocals',
  m_mystery: 'slow dark ambient horror underscore, low drone, sparse ranat notes, quiet, no vocals',
  m_tension: 'quiet creeping horror tension underscore, low string drones, dissonant swells, no vocals',
  m_climax:  'intense but restrained horror climax underscore, pulsing low strings, heartbeat drum, rising tension, no vocals',
  m_sad:     'gentle bittersweet Thai melody on khim and soft strings, warm and a little sad, no vocals',
};

const A = (id, x, y, s = 1.5, o = {}) => ({ id, x, y, s, ...o });
const S = (loc, spec, ...lines) => ({ loc, ...spec, lines });
const yai = (t) => ({ t, voice: 'yai', who: 'yai' });
const dek = (t) => ({ t, voice: 'yai', who: 'dek' });
const ta = (t) => ({ t, who: 'ta' });
const scared = (o = {}) => ({ eyes: 'wide', mouth: 'flat', ...o });

export const SHOTS = [
  // ================= HOOK =================
  S('sk_yard_night', { cam: { z: [1.0, 1.1], f: [1600, 800] }, music: 'm_mystery', amb: 'amb_night', sfx: [{ id: 'drip', at: 1.0, vol: 0.4 }] },
    'คืนสงกรานต์ที่บ้านยาย ทุกคนหลับกันหมดแล้ว', 'แต่ที่ข้างโอ่งน้ำหน้าบ้าน มีรอยเท้าเปียก ๆ เดินวนอยู่รอบบ้าน', 'ทั้งที่ไม่มีใครเล่นน้ำหลังพระอาทิตย์ตกเลย'),
  S('black', {}, 'เรื่องนี้เกิดขึ้นกับป่าน นักศึกษาที่กลับบ้านยายช่วงสงกรานต์ เป็นครั้งแรกในรอบห้าปี'),
  S('black', { title: true, hold: 3.5, sfx: [{ id: 'title_hit', at: 0 }] }),

  // ================= CH1: ARRIVAL =================
  S('sk_yard', { cam: { z: [1.0, 1.06] }, music: 'm_fest', amb: 'amb_day', sfx: [{ id: 'splash', at: 1.5, vol: 0.4 }],
    actors: [A('paan', 700, 1080, 1.2, { eyes: 'happy', mouth: 'smile' }), A('yai', 1050, 1080, 1.2, { flip: true }), A('bam', 1350, 1080, 1.1, { flip: true })] },
    'บ้านยายเป็นบ้านไม้หลังใหญ่ริมคลอง ญาติ ๆ กลับมารวมตัวกันเต็มบ้าน', 'ตอนเย็น ยายเรียกป่านเข้าไปในครัว แล้วยื่นกระดาษเก่า ๆ ให้แผ่นหนึ่ง', yai('กฎของบ้านเราช่วงสงกรานต์ ยายจดไว้ให้ หลานไม่ได้กลับมานาน ลืมไปหมดแล้ว')),

  // ================= CH2: THE RULES =================
  S('card', { rule: ['กฎของบ้านยาย', 'ช่วงสงกรานต์\n13 ถึง 15 เมษายน'], sfx: [{ id: 'page', at: 0 }], hold: 2.4, music: 'm_mystery' }),
  S('card', { rule: [1, 'ถ้ามีญาติที่ไม่มีใครจำได้\nมาร่วมรดน้ำดำหัว\nห้ามถามว่าเขาเป็นใคร'], sfx: [{ id: 'page', at: 0 }, { id: 'riser', at: 0.6, vol: 0.25 }], hold: 2.6 }),
  S('card', { rule: [2, 'หลังพระอาทิตย์ตก\nห้ามสาดน้ำใส่คนที่ไม่รู้จัก'], sfx: [{ id: 'page', at: 0 }], hold: 2.6 }),
  S('card', { rule: [3, 'ถ้าคนในวงข้าว\nมีมากกว่าจานที่ตั้งไว้\nให้ตักข้าวเพิ่มอีกหนึ่งจาน'], sfx: [{ id: 'page', at: 0 }], hold: 2.6 }),
  S('card', { rule: [4, 'ถ้ามีเสียงเด็กชวนไปเล่นน้ำ\nที่ท่าน้ำตอนกลางคืน\nห้ามไป'], sfx: [{ id: 'page', at: 0 }, { id: 'call', at: 0.8, vol: 0.3 }], hold: 2.6 }),
  S('card', { rule: [5, 'ห้ามเช็ดรอยเท้าเปียก\nที่ขึ้นมาบนบ้านตอนกลางคืน'], sfx: [{ id: 'page', at: 0 }], hold: 2.6 }),
  S('card', { rule: [6, 'คืนวันที่ 15\nห้ามลงกลอนประตูหน้าบ้าน'], sfx: [{ id: 'page', at: 0 }], hold: 2.6 }),
  S('card', { rule: [7, 'ถ้ามีใครยื่นมือมา\nขอให้รดน้ำตอนตีสาม\nให้ปลุกยายทันที'], sfx: [{ id: 'page', at: 0 }, { id: 'hit', at: 0.6, vol: 0.4 }], hold: 2.8 }),

  // ================= CH3: THE OLD MAN =================
  S('sk_yard', { cam: { z: [1.0, 1.08] }, music: 'm_fest', amb: 'amb_day', sfx: [{ id: 'pour', at: 1.5, vol: 0.4 }],
    actors: [A('yai', 600, 1080, 1.2), A('ta', 900, 1080, 1.2), A('paan', 1300, 1080, 1.2, { flip: true, eyes: 'dot' })] },
    'วันที่สิบสาม ลูกหลานเรียงแถวรดน้ำดำหัวผู้ใหญ่', 'ข้าง ๆ ยาย มีตาแก่คนหนึ่งนั่งยิ้มอยู่ ใส่เสื้อเชิ้ตสีขาวรีดเรียบ', 'ป่านไม่เคยเห็นเขามาก่อน และไม่มีญาติคนไหนแนะนำว่าเขาเป็นใคร'),
  S('sk_yard', { cam: { z: [1.06, 1.14], f: [1000, 700] }, music: 'm_tension', amb: 'amb_day', actors: [A('ta', 900, 1080, 1.25, { eyes: 'closed', mouth: 'smile' }), A('paan', 1250, 1080, 1.2, scared({ flip: true }))] },
    'ป่านเกือบจะถามออกไปแล้ว แต่นึกถึงกฎข้อแรกได้ทัน', 'เธอรดน้ำลงบนมือของเขาเหมือนผู้ใหญ่คนอื่น ๆ', ta('ขอให้หลานเรียนจบ ได้งานดี ๆ นะลูก'), 'มือของเขาเย็นเฉียบ เหมือนเพิ่งถูกแช่น้ำมาทั้งคืน'),
  S('interior', { cam: { z: [1.0, 1.08] }, amb: 'amb_house', sfx: [{ id: 'riser', at: 2.0, vol: 0.3 }],
    actors: [A('yai', 600, 1080, 1.15), A('bam', 850, 1080, 1.05), A('ta', 1100, 1080, 1.15, { eyes: 'closed' }), A('paan', 1400, 1080, 1.15, scared({ flip: true }))] },
    'มื้อเย็นวันนั้น ยายตั้งจานไว้แปดใบ แต่คนในวงมีเก้าคน', 'ป่านลุกไปตักข้าวมาเพิ่มอีกหนึ่งจาน แล้ววางไว้ตรงหน้าตาคนนั้น', 'ยายมองหลานแล้วพยักหน้าช้า ๆ เหมือนพอใจ'),

  // ================= CH4: THE WET CHILD =================
  S('sk_yard_dusk', { cam: { z: [1.0, 1.08] }, music: 'm_tension', amb: 'amb_night',
    actors: [A('dek', 1550, 1080, 1.05, { flip: true }), A('paan', 800, 1080, 1.2, scared())] },
    'วันที่สิบสี่ พอพระอาทิตย์ตก มีเด็กผู้ชายตัวเปียกโชกยืนอยู่ข้างโอ่ง', dek('พี่ สาดน้ำใส่ผมหน่อย ร้อนจัง'), 'ป่านไม่รู้จักเด็กคนนี้ และฟ้าก็มืดแล้ว เธอส่ายหน้าแล้วรีบเดินขึ้นบ้าน'),
  S('pier', { cam: { z: [1.0, 1.1] }, music: 'm_climax', amb: 'amb_canal', sfx: [{ id: 'call', at: 0.6, vol: 0.5 }, { id: 'call', at: 4.0, vol: 0.5 }],
    actors: [A('dek', 1300, 1080, 1.05, { flip: true, armR: 'wave' })] },
    'ดึกคืนนั้น มีเสียงเด็กเรียกมาจากท่าน้ำหลังบ้าน', dek('พี่ป่าน มาเล่นน้ำกัน น้ำเย็นสบายนะ'), 'เสียงนั้นเรียกชื่อเธอซ้ำไปซ้ำมา จนเกือบรุ่งสาง ป่านเอาผ้าห่มคลุมหัว แล้วไม่ลุกไปไหนเลย'),
  S('interior', { cam: { z: [1.04, 1.14], f: [960, 900] }, amb: 'amb_house', sfx: [{ id: 'steps_wet', at: 0.5, vol: 0.5 }, { id: 'drip', at: 3.0, vol: 0.4 }],
    actors: [A('paan', 1300, 1080, 1.2, scared({ flip: true, sweat: true }))] },
    'เช้ามา บนพื้นบ้านมีรอยเท้าเล็ก ๆ เปียกน้ำ เดินจากบันไดมาหยุดตรงหน้าห้องนอนของเธอ', 'ป่านอยากเช็ดมันออกใจจะขาด แต่ก็ทำตามกฎ ปล่อยให้มันแห้งไปเอง'),

  // ================= CH5: THE LAST NIGHT =================
  S('sk_yard_night', { cam: { z: [1.0, 1.08], f: [700, 600] }, music: 'm_climax', amb: 'amb_night', sfx: [{ id: 'door', at: 0.5, vol: 0.45 }, { id: 'hit', at: 5.5, vol: 0.5 }],
    actors: [A('dek', 1450, 1080, 1.05, { flip: true, armR: 'point' }), A('paan', 900, 1080, 1.2, scared({ sweat: true }))] },
    'คืนวันที่สิบห้า ประตูหน้าบ้านไม่ได้ลงกลอนตามกฎ', 'ตีสาม ป่านสะดุ้งตื่น เพราะมีมือเย็น ๆ เขย่าแขนเธอ', dek('รดน้ำให้หน่อยนะพี่ แค่นิดเดียว'), 'มันคือเด็กตัวเปียกคนเดิม ยืนอยู่ข้างที่นอน'),
  S('sk_yard_night', { cam: { z: [1.06, 1.14], f: [1100, 700] }, amb: 'amb_night', sfx: [{ id: 'steps_wet', at: 0.6, vol: 0.4 }],
    actors: [A('ta', 1150, 1080, 1.2), A('dek', 1450, 1080, 1.0, { flip: true, eyes: 'closed' }), A('yai', 750, 1080, 1.15)] },
    'ป่านวิ่งไปปลุกยายตามกฎข้อสุดท้าย แต่พอกลับมา เธอเห็นตาแก่เสื้อขาวยืนอยู่ระหว่างเธอกับเด็กคนนั้นแล้ว', ta('ไปเถอะลูก ไปกับตา เดี๋ยวตาพาไปเอง'), 'เด็กคนนั้นจับมือตา แล้วทั้งคู่ก็เดินออกประตูหน้าบ้าน ที่ไม่ได้ลงกลอนไว้ หายไปในความมืด'),

  // ================= CH6: MORNING =================
  S('sk_photos', { cam: { z: [1.0, 1.08] }, music: 'm_sad', amb: 'amb_dawn', actors: [A('yai', 700, 1080, 1.2, { armR: 'point' }), A('paan', 1250, 1080, 1.2, { flip: true, eyes: 'wide', mouth: 'o' })] },
    'เช้าวันสิบหก ยายพาป่านไปดูรูปเก่าบนฝาบ้าน', 'ในรูปกลาง คือตาแก่เสื้อขาวคนนั้น ยายบอกว่าเป็นทวดของป่าน เสียไปตั้งแต่ยายยังเด็ก', yai('ทุกสงกรานต์ ทวดจะกลับมารับพรจากลูกหลาน แล้วก็พาคนที่ยังหาทางกลับไม่เจอไปด้วย'), 'ส่วนเด็กตัวเปียก คือเด็กในหมู่บ้านที่จมน้ำที่ท่าน้ำนั้น เมื่อหลายสิบปีก่อน ในวันสงกรานต์'),
  S('sk_photos_empty', { cam: { z: [1.06, 1.18], f: [960, 500] }, dof: true, amb: 'amb_dawn', sfx: [{ id: 'hit', at: 2.5, vol: 0.4 }] },
    'ป่านไหว้รูปทวด แล้วสัญญาว่าจะกลับมาทุกปี', 'แต่ตอนที่เธอเดินผ่านฝาบ้านอีกครั้งก่อนกลับ', 'กรอบรูปตรงกลางว่างเปล่า เหลือแค่คราบน้ำหยดหนึ่ง บนกระจก'),
  S('card', { endcard: true, hold: 1.0 },
    'สงกรานต์นี้คุณกลับบ้านไหม', 'หรือที่บ้านมีกฎแปลก ๆ ช่วงสงกรานต์บ้างหรือเปล่า คอมเมนต์เล่าให้ฟังหน่อย'),
  S('black', { hold: 3, sfx: [{ id: 'drip', at: 0.3, vol: 0.3 }] }),
];
