// Episode 27: "กฎ 7 ข้อ ของคอลเซ็นเตอร์กะดึก" — fictional Thai horror story (non-graphic), rules series.
// { t, voice: 'yai', who } = the supervisor / the voice on the line; { t, who } animates with the narrator voice.

export const META = {
  title: 'กฎ 7 ข้อ ของคอลเซ็นเตอร์กะดึก',
  disclaimer: 'เรื่องนี้เป็นเรื่องแต่ง ตัวละคร สถานที่ และเหตุการณ์ไม่มีอยู่จริง',
  endcard: ['ถ้าเป็นคุณ', 'จะรับสายจากเบอร์ตัวเองไหม?'],
  fps: 30,
};

export const SFX = {
  amb_office:{ prompt: 'empty open-plan office at night, air conditioning hum, computer fans, faint fluorescent buzz, no music', dur: 22, loop: true },
  amb_city:  { prompt: 'city street at night outside an office tower, distant traffic, soft wind, no music', dur: 22, loop: true },
  amb_dawn:  { prompt: 'city at dawn, first birds, distant traffic starting, calm, no music', dur: 20, loop: true },
  ring:      { prompt: 'office desk phone ringing, digital ring tone, repeated', dur: 4 },
  beep:      { prompt: 'call centre headset beep when a call connects', dur: 1 },
  hangup:    { prompt: 'phone call disconnect tone, short beeps', dur: 2 },
  breath:    { prompt: 'slow close breathing heard through a headset, eerie, no words', dur: 4 },
  lights_off:{ prompt: 'row of fluorescent ceiling lights switching off one after another, clunk clunk clunk', dur: 3 },
  steps:     { prompt: 'slow footsteps on office carpet approaching from behind', dur: 4 },
  vibrate:   { prompt: 'mobile phone vibrating on a desk', dur: 2 },
  click:     { prompt: 'computer mouse click', dur: 1 },
  hit:       { prompt: 'deep cinematic horror impact boom with a short reverb tail', dur: 3 },
  riser:     { prompt: 'slow tense horror riser, dissonant strings swelling, ends abruptly', dur: 5 },
  page:      { prompt: 'old paper card flipping onto a wooden table, single soft paper sound', dur: 1.5 },
  title_hit: { prompt: 'cinematic horror title hit, low boom with distorted phone ring reversing', dur: 4 },
  whisper:   { prompt: 'faint breathy unintelligible whisper very close, through a headset, eerie', dur: 3 },
};

export const MUSIC = {
  m_mystery: 'slow dark ambient horror underscore, low drone, electronic hum textures, sparse and quiet, no vocals',
  m_calm:    'soft lo-fi office night music, gentle electric piano, calm, slightly lonely, no vocals',
  m_tension: 'quiet creeping horror tension underscore, low string drones, dissonant swells, no vocals',
  m_climax:  'intense but restrained horror climax underscore, pulsing low strings, heartbeat drum, rising tension, no vocals',
  m_sad:     'quiet melancholic piano, slow, with an unsettling low note at the very end, no vocals',
};

const A = (id, x, y, s = 1.5, o = {}) => ({ id, x, y, s, ...o });
const S = (loc, spec, ...lines) => ({ loc, ...spec, lines });
const noi = (t) => ({ t, voice: 'yai', who: 'noi' });
const noi2 = (t) => ({ t, voice: 'yai', who: 'noi2' });
const caller = (t) => ({ t, voice: 'yai', who: 'fon' });
const fon = (t) => ({ t, who: 'fon' });
const scared = (o = {}) => ({ eyes: 'wide', mouth: 'flat', ...o });
const atDesk = (o = {}) => A('fon', 700, 900, 1.35, o);

export const SHOTS = [
  // ================= HOOK =================
  S('cc_ext', { cam: { z: [1.0, 1.1] }, music: 'm_mystery', amb: 'amb_city' },
    'ตึกสำนักงานกลางเมือง ตอนตีสอง เกือบทุกชั้นมืดสนิท', 'ยกเว้นชั้นเจ็ด ที่ไฟยังเปิดอยู่ทั้งคืน', 'ชั้นนั้นคือคอลเซ็นเตอร์ ที่เปิดรับสายตลอดยี่สิบสี่ชั่วโมง'),
  S('black', {}, 'เรื่องนี้เกิดขึ้นกับฝน พนักงานรับสายคนใหม่ ในคืนแรกที่เธอต้องเข้ากะดึกคนเดียว'),
  S('black', { title: true, hold: 3.5, sfx: [{ id: 'title_hit', at: 0 }] }),

  // ================= CH1: FIRST NIGHT =================
  S('cc_floor', { cam: { z: [1.0, 1.06] }, music: 'm_calm', amb: 'amb_office', actors: [A('fon', 760, 1000, 1.1, { eyes: 'happy', mouth: 'smile' }), A('bank', 1100, 1000, 1.05, { flip: true }), A('noi', 1400, 1000, 1.1, { flip: true })] },
    'สี่ทุ่มตรง ฝนมาถึงพร้อมป้ายพนักงาน และหูฟังอันใหม่', 'แบงก์ เพื่อนร่วมกะ บอกว่าคืนนี้เขาต้องกลับก่อนเที่ยงคืน', 'ส่วนพี่หน่อยหัวหน้ากะ จะนั่งอยู่ในห้องกระจกท้ายชั้นทั้งคืน'),
  S('cc_floor', { cam: { z: [1.06, 1.14], f: [1200, 700] }, actors: [A('noi', 1300, 1000, 1.25, { flip: true }), A('fon', 900, 1000, 1.2)] },
    'ก่อนเข้าห้อง พี่หน่อยยื่นกระดาษพับไว้แผ่นหนึ่งให้', noi('กฎของกะดึก จำให้ได้ทุกข้อนะ'), noi('ถ้าทำตามครบ เช้ามาก็ได้กลับบ้านเหมือนทุกคน')),

  // ================= CH2: THE RULES =================
  S('card', { rule: ['กฎของกะดึก', 'พนักงานรับสายหลังสี่ทุ่ม\nโปรดปฏิบัติตามกฎ 7 ข้อ'], sfx: [{ id: 'page', at: 0 }], hold: 2.0, music: 'm_mystery' }),
  S('card', { rule: [1, 'ถ้ามีสายเข้าจากเบอร์ของคุณเอง\nห้ามรับเด็ดขาด'], sfx: [{ id: 'page', at: 0 }, { id: 'ring', at: 1.2, vol: 0.35 }], hold: 2.2 }),
  S('card', { rule: [2, 'ห้ามบอกชื่อจริงในสาย\nให้ใช้รหัสพนักงานเท่านั้น'], sfx: [{ id: 'page', at: 0 }], hold: 2.0 }),
  S('card', { rule: [3, 'ถ้าลูกค้าถามว่า\nตอนนี้คุณนั่งโต๊ะไหน\nให้วางสายทันที'], sfx: [{ id: 'page', at: 0 }, { id: 'hangup', at: 1.2, vol: 0.35 }], hold: 2.4 }),
  S('card', { rule: [4, 'ตีสาม ไฟแถวที่สี่จะดับ\nห้ามมองไปที่โต๊ะแถวนั้น'], sfx: [{ id: 'page', at: 0 }, { id: 'lights_off', at: 1.2, vol: 0.4 }], hold: 2.4 }),
  S('card', { rule: [5, 'ถ้าได้ยินเสียงหายใจในหูฟัง\nทั้งที่ไม่มีสายเข้า\nให้ถอดหูฟังวางคว่ำ แล้วนับถึงสิบ'], sfx: [{ id: 'page', at: 0 }, { id: 'breath', at: 1.2, vol: 0.4 }], hold: 2.6 }),
  S('card', { rule: [6, 'ถ้าหัวหน้ามาถามว่า ยังไม่กลับอีกเหรอ\nก่อนตีห้า\nให้ตอบว่า ยังมีคิวค้างอยู่ค่ะ'], sfx: [{ id: 'page', at: 0 }, { id: 'steps', at: 1.2, vol: 0.4 }], hold: 2.6 }),
  S('card', { rule: [7, 'ก่อนเลิกกะ ถ้าเจอสายที่รับแล้ว\nแต่จำไม่ได้\nห้ามกดฟังเสียงบันทึก'], sfx: [{ id: 'page', at: 0 }, { id: 'hit', at: 0.3, vol: 0.6 }], hold: 2.6 }),

  // ================= CH3: THE NAME =================
  S('cc_desk_call', { cam: { z: [1.0, 1.06] }, music: 'm_calm', amb: 'amb_office', sfx: [{ id: 'beep', at: 0.3, vol: 0.5 }], actors: [atDesk({ eyes: 'happy', mouth: 'smile' })] },
    'ห้าทุ่ม สายแรกเข้ามา เป็นคุณยายที่ลืมรหัสบัตร', 'คุณยายพูดเพราะ ขอบคุณไม่หยุด', caller('หนูใจดีจังเลยลูก หนูชื่ออะไรจ๊ะ')),
  S('cc_desk_call', { cam: { z: [1.06, 1.12], f: [800, 640] }, actors: [atDesk({ eyes: 'happy', mouth: 'smile' })] },
    fon('ฝนค่ะ'), 'เธอตอบไปตามความเคยชิน แล้วค่อยนึกขึ้นได้ถึงกฎข้อสอง', 'ปลายสายเงียบไปครู่หนึ่ง', caller('ฝน ยายจำไว้แล้วนะ')),

  // ================= CH4: WHICH DESK =================
  S('cc_desk_call', { cam: { z: [1.0, 1.08] }, music: 'm_tension', sfx: [{ id: 'beep', at: 0.3, vol: 0.5 }], actors: [atDesk(scared())] },
    'ตีหนึ่ง แบงก์กลับไปแล้ว ทั้งชั้นเหลือฝนคนเดียว กับไฟในห้องพี่หน่อย', 'สายเข้ามาอีกสาย เสียงคุณยายคนเดิม', caller('ฝน ตอนนี้หนูนั่งโต๊ะไหนจ๊ะ ยายจะไปหา')),
  S('cc_desk', { cam: { z: [1.06, 1.12] }, sfx: [{ id: 'hangup', at: 0.2, vol: 0.6 }], actors: [atDesk(scared({ sweat: true }))] },
    'ฝนกดวางสายทันที มือสั่นจนเมาส์เลื่อน', 'หน้าจอขึ้นว่า พร้อมรับสาย เหมือนไม่มีอะไรเกิดขึ้น'),

  // ================= CH5: ROW FOUR =================
  S('cc_floor_dark4', { cam: { z: [1.0, 1.08] }, sfx: [{ id: 'lights_off', at: 0.6, vol: 0.6 }], actors: [A('fon', 760, 1000, 1.1, scared())] },
    'ตีสามตรง ไฟเพดานแถวหลังสุดดับลงทีละดวง', 'แถวที่สี่ ที่ไม่มีใครนั่งมาตั้งแต่หัวค่ำ'),
  S('cc_floor_who', { cam: { z: [1.06, 1.16], f: [1100, 560] }, sfx: [{ id: 'riser', at: 0.4, vol: 0.4 }], actors: [A('fon', 760, 1000, 1.1, scared({ eyes: 'closed' }))] },
    'ฝนก้มหน้ามองแป้นพิมพ์ ไม่ยอมเงยขึ้นไปดู', 'แต่หางตาของเธอก็เห็น หน้าจอที่โต๊ะหนึ่งในแถวนั้นเปิดอยู่', 'และมีใครบางคน สวมหูฟัง นั่งหันหลังให้เธอ'),

  // ================= CH6: BREATHING =================
  S('cc_desk', { cam: { z: [1.0, 1.08] }, sfx: [{ id: 'breath', at: 0.6, vol: 0.6 }], actors: [atDesk(scared({ sweat: true }))] },
    'ไม่กี่นาทีต่อมา ในหูฟังของฝนก็มีเสียงหายใจช้า ๆ', 'ทั้งที่หน้าจอขึ้นว่า ไม่มีสายเข้า'),
  S('cc_desk_down', { cam: { z: [1.04, 1.12], f: [800, 700] }, music: 'm_climax', sfx: [{ id: 'whisper', at: 3.0, vol: 0.5 }], actors: [A('fon', 700, 900, 1.35, { hat: '', eyes: 'closed', mouth: 'flat', sweat: true })] },
    'ฝนถอดหูฟังวางคว่ำบนโต๊ะ แล้วเริ่มนับในใจ หนึ่ง สอง สาม', 'พอถึงเจ็ด เสียงจากหูฟังที่วางคว่ำอยู่ ก็กระซิบขึ้นมาเบา ๆ', caller('ฝน'), 'เธอกัดฟัน นับต่อจนถึงสิบ แล้วทุกอย่างก็เงียบลง'),

  // ================= CH7: THE SUPERVISOR =================
  S('cc_floor', { cam: { z: [1.0, 1.08] }, music: 'm_tension', sfx: [{ id: 'steps', at: 0.4, vol: 0.5 }], actors: [A('fon', 760, 1000, 1.1, scared()), A('noi2', [1500, 1000], 1000, 1.1, { flip: true, walk: true })] },
    'ตีสี่ครึ่ง มีเสียงฝีเท้าเดินมาจากด้านหลัง', 'พี่หน่อยมายืนข้างโต๊ะ ยิ้มกว้างกว่าปกติ', noi2('ฝน ยังไม่กลับบ้านอีกเหรอ')),
  S('cc_floor', { cam: { z: [1.06, 1.14], f: [900, 640] }, actors: [A('fon', 760, 1000, 1.15, scared({ sweat: true })), A('noi2', 1000, 1000, 1.15, { flip: true })] },
    'ฝนจำกฎข้อหกได้ ยังไม่ถึงตีห้า', fon('ยังมีคิวค้างอยู่ค่ะ'), 'พี่หน่อยยิ้มค้าง แล้วหันหลังเดินช้า ๆ เข้าไปในแถวที่สี่ ที่ไฟยังดับอยู่', 'ฝนเหลือบมองไปที่ห้องกระจก พี่หน่อยตัวจริง ยังนั่งคุยโทรศัพท์อยู่ในนั้น'),

  // ================= CH8: OWN NUMBER =================
  S('cc_desk_own', { cam: { z: [1.0, 1.1], f: [1300, 520] }, music: 'm_climax', sfx: [{ id: 'ring', at: 0.4, vol: 0.6 }, { id: 'ring', at: 4.4, vol: 0.6 }], actors: [atDesk(scared({ sweat: true }))] },
    'ตีห้าห้าสิบเก้า ก่อนเลิกกะแค่นาทีเดียว หน้าจอก็เด้งขึ้นมา', 'สายเรียกเข้า จากเบอร์มือถือของฝนเอง', 'ทั้งที่มือถือของเธอ วางเงียบอยู่ข้างแป้นพิมพ์'),
  S('cc_desk_own', { cam: { z: [1.1, 1.16], f: [1200, 600] }, sfx: [{ id: 'ring', at: 0.2, vol: 0.5 }, { id: 'hit', at: 4.0, vol: 0.5 }], actors: [atDesk({ eyes: 'closed', mouth: 'flat', sweat: true })] },
    'ฝนนั่งนิ่ง ไม่แตะเมาส์ ไม่แตะอะไรเลย', 'เสียงเรียกเข้าดังอยู่เจ็ดครั้ง แล้วก็เงียบไปเอง'),

  // ================= CH9: THE LOG =================
  S('cc_desk_log', { cam: { z: [1.0, 1.08], f: [1300, 520] }, music: 'm_mystery', amb: 'amb_office', sfx: [{ id: 'click', at: 0.4, vol: 0.5 }], actors: [atDesk(scared())] },
    'หกโมงเช้า ก่อนออกจากระบบ ฝนเปิดดูประวัติการโทร', 'มีสายหนึ่งตอนตีสามตรง ขึ้นว่ารับแล้ว ยาวเจ็ดนาที', 'จากเบอร์ของเธอเอง ทั้งที่เธอจำไม่ได้เลยว่าเคยรับ', 'ปุ่มฟังเสียงบันทึก อยู่ห่างจากเมาส์ไม่ถึงคืบ แต่ฝนกดออกจากระบบแทน'),

  // ================= TWIST =================
  S('cc_floor_dawn', { cam: { z: [1.0, 1.08] }, music: 'm_sad', amb: 'amb_dawn', actors: [A('noi', 1200, 1000, 1.15, { flip: true, eyes: 'worried', mouth: 'flat' }), A('fon', 900, 1000, 1.1, { eyes: 'worried' })] },
    'ตอนส่งกะ พี่หน่อยเดินออกมาจากห้องกระจก ทำหน้าสงสัย', noi('ฝน เมื่อคืนพี่เห็นในระบบแปลก ๆ'), noi('รหัสพนักงานของเธอ ล็อกอินอยู่สองเครื่องพร้อมกันทั้งคืน'), noi('เครื่องหนึ่งคือโต๊ะเธอ อีกเครื่อง อยู่ในแถวที่สี่')),
  S('cc_ext_dawn', { cam: { z: [1.0, 1.1] }, amb: 'amb_dawn', sfx: [{ id: 'vibrate', at: 2.6, vol: 0.6 }, { id: 'hit', at: 4.4, vol: 0.5 }], actors: [A('fon', 960, 1080, 1.2, { hat: '', eyes: 'worried' })] },
    'ฝนเดินออกจากตึกตอนฟ้าเริ่มสาง', 'แล้วมือถือในกระเป๋าก็สั่นขึ้นมา มีข้อความเสียงหนึ่งข้อความ', 'จากเบอร์ของเธอเอง'),
  S('card', { endcard: true, hold: 1.0 },
    'ถ้าเป็นคุณ จะกดฟังข้อความเสียงนั้นไหม', 'แล้วคิดว่าใครนั่งอยู่ที่แถวที่สี่ คอมเมนต์บอกกันหน่อย'),
  S('black', { hold: 3, sfx: [{ id: 'ring', at: 0.4, vol: 0.4 }] }),
];
