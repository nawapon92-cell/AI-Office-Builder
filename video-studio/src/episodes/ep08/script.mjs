// Episode 8: "ตำนานเมืองลับแล" — Thai legend explainer. The folk tale has many tellings; the script says so.
// Same shot format as ep01–ep07. Women of Lablae speak with the 'yai' voice; the man's lines use the narrator voice.

export const META = {
  title: 'ตำนานเมืองลับแล',
  disclaimer: 'เรื่องเล่าพื้นบ้าน มีหลายสำนวน คลิปนี้เล่าตามสำนวนที่คนรู้จักกันมากที่สุด',
  endcard: ['ถ้าคุณอยู่ในเมืองลับแล', 'จะอยู่ได้กี่วันโดยไม่โกหก?'],
  fps: 30,
};

export const SFX = {
  amb_forest: { prompt: 'misty mountain forest by day, gentle wind in tall trees, distant birds and insects, calm, no music', dur: 22, loop: true },
  amb_dusk:   { prompt: 'mountain forest at dusk, crickets starting, soft cool wind, a distant owl, no music', dur: 22, loop: true },
  amb_valley: { prompt: 'peaceful hidden village valley, birds singing, distant women chatting softly, a wooden loom clacking, stream, no music', dur: 22, loop: true },
  amb_room:   { prompt: 'inside a quiet wooden house, soft creak of floorboards, birds outside the window, calm, no music', dur: 22, loop: true },
  amb_night:  { prompt: 'quiet village night, crickets and frogs, soft wind, no music', dur: 22, loop: true },
  amb_orchard:{ prompt: 'fruit orchard on a hill by day, birds, insects, light breeze, distant motorbike, no music', dur: 22, loop: true },
  amb_map:    { prompt: 'quiet study room, soft paper rustle, distant clock ticking, calm, no music', dur: 22, loop: true },
  steps_leaf: { prompt: 'footsteps walking on dry leaves on a forest path', dur: 4 },
  baby_cry:   { prompt: 'small child crying for its mother in a wooden house, short, not distressing', dur: 4 },
  gasp:       { prompt: 'a group of women gasping softly in surprise', dur: 2 },
  wind:       { prompt: 'sudden gust of wind through trees, leaves rustling, magical', dur: 3 },
  sparkle:    { prompt: 'soft magical shimmer chime, gold glittering', dur: 3 },
  drop:       { prompt: 'small roots dropping onto a dirt path one by one', dur: 3 },
  chime:      { prompt: 'gentle wooden wind chimes in a breeze', dur: 4 },
  page:       { prompt: 'old paper card flipping onto a wooden table, single soft paper sound', dur: 1.5 },
  hit:        { prompt: 'deep cinematic horror impact boom with a short reverb tail', dur: 3 },
  title_soft: { prompt: 'mystical cinematic title swell, soft gong with airy shimmer and low drum', dur: 4 },
  door:       { prompt: 'old wooden house door creaking open slowly', dur: 2.5 },
};

export const MUSIC = {
  m_myth:  'mystical northern Thai folk underscore, soft salo fiddle and khaen with airy pads, misty mountain mood, slow, no vocals',
  m_warm:  'warm gentle northern Thai folk music, plucked sueng lute and soft bamboo flute, happy village life, slow, no vocals',
  m_tense: 'quiet suspense underscore, low drone and sparse wooden percussion, a sense of a rule about to be broken, no vocals',
  m_sad:   'melancholic folk underscore, solo bamboo flute over soft strings, regret and farewell, slow, no vocals',
  m_doc:   'neutral documentary underscore, soft pulse, light hand percussion and warm pads, curious and thoughtful, no vocals',
};

// ---- helpers ----
const A = (id, x, y, s = 1.5, o = {}) => ({ id, x, y, s, ...o });
const S = (loc, spec, ...lines) => ({ loc, ...spec, lines });
const P = (type, x, y, s = 1, o = {}) => ({ type, x, y, s, ...o });
const she = (who, t) => ({ t, voice: 'yai', who });
const he = (t) => ({ t, who: 'man' });

export const SHOTS = [
  // ================= HOOK =================
  S('forest', { cam: { z: [1.0, 1.1] }, music: 'm_myth', amb: 'amb_forest', sfx: [{ id: 'wind', at: 1.0, vol: 0.5 }] },
    'ทางภาคเหนือของไทย มีเรื่องเล่าถึงเมืองเมืองหนึ่ง', 'ที่ซ่อนอยู่หลังม่านหมอกในหุบเขา คนนอกมองไม่เห็น และถ้าหลงเข้าไป ก็อาจหาทางออกไม่ได้'),
  S('lablae', { cam: { z: [1.08, 1.0] }, amb: 'amb_valley', actors: [A('woman', 640, 1070, 1.2), A('woman2', 1300, 1080, 1.2, { flip: true })] },
    'ผู้คนในเมืองนั้นใจดี บ้านเมืองอุดมสมบูรณ์', 'แต่ที่นั่นมีกฎอยู่ข้อเดียว ที่ทุกคนต้องทำตาม'),
  S('card', { rule: ['กฎข้อเดียวของเมืองลับแล', 'ห้ามพูดโกหก\nแม้แต่ครั้งเดียว'], sfx: [{ id: 'page', at: 0 }, { id: 'hit', at: 0.5, vol: 0.4 }], hold: 2.6 }),
  S('black', {}, 'และชายหนุ่มคนหนึ่ง ก็ทำผิดกฎข้อนั้น ด้วยคำโกหกเล็ก ๆ ที่ใคร ๆ ก็เคยพูด'),
  S('black', { title: true, hold: 3.5, sfx: [{ id: 'title_soft', at: 0 }] }),

  // ================= CH1: THE REAL PLACE =================
  S('map_north', { cam: { z: [1.0, 1.15], f: [860, 500] }, music: 'm_doc', amb: 'amb_map' },
    'ก่อนจะเข้าเรื่อง ลับแลไม่ได้มีแค่ในนิทานนะ', 'ทุกวันนี้ ลับแลเป็นชื่ออำเภอหนึ่งในจังหวัดอุตรดิตถ์', 'เป็นเมืองในหุบเขา ล้อมรอบด้วยภูเขาเกือบทุกด้าน'),
  S('forest', { cam: { z: [1.0, 1.08] }, amb: 'amb_forest' },
    'ส่วนชื่อลับแล มีคนอธิบายไว้หลายแบบ', 'บ้างก็ว่ามาจากคำว่า ลับแลง เพราะป่าตรงนี้ทึบจนแสงแดดส่องไม่ถึง', 'บ้างก็ว่าคนในเมืองนี้ เคยหนีข้าศึกมาซ่อนตัวอยู่ในหุบเขา ให้พ้นสายตาคนภายนอก'),

  // ================= CH2: LOST IN THE MIST =================
  S('forest', { cam: { z: [1.0, 1.1] }, music: 'm_myth', sfx: [{ id: 'steps_leaf', at: 0.4, vol: 0.6 }], actors: [A('man', [300, 760], 1080, 1.3, { walk: true })] },
    'กาลครั้งหนึ่ง มีชายหนุ่มคนหนึ่ง เข้าป่าไปหาของป่าตามลำพัง', 'วันนั้นหมอกลงหนากว่าทุกวัน', 'เขาเดินวนไปวนมา จนหาทางกลับบ้านไม่เจอ'),
  S('forest', { cam: { z: [1.06, 1.14], f: [1100, 800] }, sfx: [{ id: 'wind', at: 0.6, vol: 0.4 }], actors: [A('man', 700, 1080, 1.3, { eyes: 'worried', mouth: 'flat' }), A('wife', 1350, 1000, 1.1, { op: 0.85, flip: true })] },
    'ตอนนั้นเอง เขาเห็นหญิงสาวคนหนึ่ง เดินผ่านไปในหมอก', 'ชายหนุ่มจึงเดินตามเธอไป หวังว่าจะเจอหมู่บ้าน', 'เดินไปไม่นาน หมอกตรงหน้าก็ค่อย ๆ จางลง'),
  S('lablae', { cam: { z: [1.1, 1.0] }, music: 'm_warm', amb: 'amb_valley', sfx: [{ id: 'chime', at: 0.5, vol: 0.5 }], actors: [A('man', 460, 1080, 1.3, { eyes: 'wide', mouth: 'o' })] },
    'ตรงหน้าเขาคือหุบเขาที่สวยงามที่สุดเท่าที่เคยเห็น', 'มีบ้านไม้ใต้ถุนสูง ต้นไม้ผลไม้ และดอกไม้เต็มไปหมด', 'แต่แปลกตรงที่ ชาวบ้านที่เขาเห็นส่วนใหญ่ เป็นผู้หญิง'),

  // ================= CH3: THE PROMISE =================
  S('lablae', { cam: { z: [1.0, 1.06] }, actors: [A('man', 520, 1080, 1.3, { eyes: 'worried', mouth: 'flat' }), A('elder', 1100, 1080, 1.25, { flip: true }), A('wife', 1400, 1090, 1.2, { flip: true })] },
    'หญิงชราผู้เป็นใหญ่ในหมู่บ้าน ออกมาถามว่าเขาเป็นใคร มาจากไหน', 'ชายหนุ่มเล่าทุกอย่างตามจริง ว่าหลงทางมา',
    she('elder', 'ถ้าเจ้าอยากอยู่ที่นี่ เจ้าต้องสัญญาข้อเดียว'), she('elder', 'ว่าจะไม่พูดโกหก ไม่ว่าเรื่องเล็กหรือเรื่องใหญ่')),
  S('lablae', { cam: { z: [1.06, 1.12], f: [700, 760] }, actors: [A('man', 700, 1080, 1.35, { eyes: 'determined', mouth: 'smile' }), A('elder', 1180, 1080, 1.25, { flip: true, eyes: 'happy', mouth: 'smile' })] },
    he('ข้าสัญญา ข้าจะไม่โกหกเลย'),
    'ชายหนุ่มรับปากอย่างหนักแน่น', 'เพราะคิดว่า การไม่โกหก ไม่ใช่เรื่องยากอะไร'),

  // ================= CH4: A NEW LIFE =================
  S('lablae', { cam: { z: [1.0, 1.08] }, actors: [A('man', 800, 1080, 1.3, { eyes: 'happy' }), A('wife', 1100, 1080, 1.25, { flip: true })] },
    'ชายหนุ่มได้อยู่ในเมืองลับแล และได้แต่งงานกับหญิงสาวที่พาเขาเข้ามา', 'เขาช่วยทำสวน ทำไร่ ชาวบ้านทุกคนก็รักใคร่เขา', 'ในเมืองนี้ ไม่มีใครโกหกใคร ทุกคนจึงไว้ใจกันหมด'),
  S('room', { cam: { z: [1.0, 1.06] }, amb: 'amb_room', actors: [A('man', 700, 1080, 1.35, { eyes: 'happy' }), A('wife', 1000, 1080, 1.3, { flip: true }), A('kid', 860, 1100, 0.8)] },
    'ไม่นาน ทั้งคู่ก็มีลูกชายด้วยกันหนึ่งคน', 'ชีวิตของชายหนุ่มมีความสุข จนแทบลืมบ้านเกิดไปแล้ว'),
  S('card', { rule: ['เรื่องที่น่าคิด', 'ในเมืองที่ไม่มีใครโกหก\nคุณจะไว้ใจทุกคำพูดได้เลย'], sfx: [{ id: 'page', at: 0 }], hold: 2.0 }),

  // ================= CH5: THE LIE =================
  S('room', { cam: { z: [1.0, 1.08] }, music: 'm_tense', sfx: [{ id: 'door', at: 0.5, vol: 0.5 }], actors: [A('wife', [900, 1600], 1080, 1.3, { walk: true, flip: false }), A('man', 600, 1080, 1.35), A('kid', 760, 1100, 0.8)] },
    'วันหนึ่ง ภรรยาออกไปทำธุระนอกบ้าน', she('wife', 'ฝากดูลูกด้วยนะ เดี๋ยวฉันกลับมา'),
    'ชายหนุ่มอยู่บ้านดูแลลูกตามลำพัง'),
  S('room', { cam: { z: [1.06, 1.16], f: [760, 760] }, sfx: [{ id: 'baby_cry', at: 0.3, vol: 0.6 }], actors: [A('man', 600, 1080, 1.35, { eyes: 'worried', mouth: 'flat', sweat: true }), A('kid', 780, 1100, 0.85, { eyes: 'closed', mouth: 'open' })] },
    'ไม่นาน ลูกชายก็ร้องไห้จ้า ร้องหาแม่ไม่ยอมหยุด', 'ชายหนุ่มอุ้ม ปลอบ กล่อมเท่าไหร่ ลูกก็ไม่หยุดร้อง', 'จนเขาเผลอพูดออกไป เหมือนที่พ่อแม่ทั่วไปชอบพูดกัน'),
  S('room', { cam: { z: [1.12, 1.24], f: [640, 640] }, dof: true, actors: [A('man', 600, 1080, 1.4, { eyes: 'happy', mouth: 'smile', armL: 'point' }), A('kid', 780, 1100, 0.85, { eyes: 'wide', mouth: 'o' })] },
    he('โอ๋ ๆ ไม่ร้องนะลูก แม่มาแล้ว ๆ'),
    'ลูกหยุดร้องทันที แต่แม่ยังไม่ได้กลับมา'),
  S('black', { hold: 1.2, sfx: [{ id: 'hit', at: 0.2, vol: 0.6 }] }, 'นั่นคือคำโกหกครั้งแรกของเขาในเมืองลับแล'),

  // ================= CH6: EXILE =================
  S('lablae_dusk', { cam: { z: [1.0, 1.06] }, music: 'm_sad', amb: 'amb_dusk', sfx: [{ id: 'gasp', at: 0.5, vol: 0.5 }],
    actors: [A('man', 560, 1080, 1.3, { eyes: 'sad', mouth: 'frown' }), A('elder', 1000, 1080, 1.25, { flip: true, eyes: 'sad' }), A('wife', 1280, 1090, 1.2, { flip: true, eyes: 'sad', mouth: 'frown' }), A('woman2', 1560, 1080, 1.1, { flip: true, eyes: 'worried' })] },
    'ชาวบ้านที่ได้ยิน รีบไปบอกภรรยาและหญิงผู้เฒ่า', she('elder', 'เจ้าสัญญาไว้แล้ว ว่าจะไม่โกหก'), she('elder', 'คนที่โกหกได้แม้กับลูกตัวเอง จะอยู่ในเมืองนี้ต่อไม่ได้'),
    'ไม่ว่าเขาจะอ้อนวอนแค่ไหน กฎก็คือกฎ'),
  S('lablae_dusk', { cam: { z: [1.06, 1.14], f: [900, 800] }, sfx: [{ id: 'sparkle', at: 2.0, vol: 0.3 }], actors: [A('man', 760, 1080, 1.35, { eyes: 'sad', mouth: 'frown' }), A('wife', 1080, 1080, 1.3, { flip: true, eyes: 'sad', mouth: 'flat' })], props: [P('bag', 920, 1010, 0.8)] },
    'ก่อนจากกัน ภรรยายื่นย่ามใบหนึ่งให้เขา', she('wife', 'เอานี่ติดตัวไปด้วยนะ'),
    'ในย่ามมีขมิ้นอยู่เต็มไปหมด'),

  // ================= CH7: TURMERIC AND GOLD =================
  S('forest_dusk', { cam: { z: [1.0, 1.1] }, amb: 'amb_dusk', sfx: [{ id: 'steps_leaf', at: 0.3, vol: 0.5 }, { id: 'drop', at: 2.6, vol: 0.6 }],
    actors: [A('man', [400, 1100], 1080, 1.3, { walk: true, eyes: 'sad', mouth: 'frown', armR: 'hold' })], props: [P('turmeric', 560, 1100, 0.7), P('turmeric', 860, 1110, 0.6)] },
    'ระหว่างเดินกลับ ชายหนุ่มคิดในใจว่า ขมิ้นพวกนี้จะเอาไปทำอะไร', 'ย่ามก็หนัก ทางก็ไกล', 'เขาจึงหยิบขมิ้นทิ้งไปทีละกำ ตลอดทาง'),
  S('house_day', { cam: { z: [1.0, 1.08] }, music: 'm_myth', amb: 'amb_valley', sfx: [{ id: 'sparkle', at: 1.6 }], actors: [A('man', 760, 1060, 1.3, { eyes: 'wide', mouth: 'o' }), A('mom', 1160, 1060, 1.25, { flip: true, eyes: 'wide', mouth: 'o' })], props: [P('gold', 960, 1040, 0.9)] },
    'เมื่อกลับถึงบ้านเกิด เขาเทของในย่ามออกมา', 'ขมิ้นไม่กี่ชิ้นที่เหลืออยู่ก้นย่าม กลายเป็นทองคำทั้งหมด'),
  S('forest_dusk', { cam: { z: [1.08, 1.0] }, music: 'm_sad', actors: [A('man', 960, 1080, 1.3, { eyes: 'sad', mouth: 'frown' })] },
    'ชายหนุ่มรีบวิ่งย้อนกลับไปตามทางเดิม หวังจะเก็บขมิ้นที่ทิ้งไว้', 'แต่ขมิ้นทุกชิ้นหายไปหมด', 'และไม่ว่าเขาจะเดินหาสักกี่วัน เขาก็หาทางกลับไปเมืองลับแลไม่เจออีกเลย'),
  S('card', { rule: ['ในบางสำนวน', 'ขมิ้นที่กลายเป็นทอง\nคือของขวัญสุดท้ายจากภรรยา'], sfx: [{ id: 'page', at: 0 }], hold: 2.2 }),

  // ================= CH8: WHAT IT MEANS =================
  S('lablae', { cam: { z: [1.0, 1.06] }, music: 'm_doc', amb: 'amb_valley' },
    'นิทานเรื่องนี้ถูกเล่าต่อกันมาหลายรุ่น และมีหลายสำนวน', 'บางสำนวน ชายหนุ่มได้ทองติดตัวมาบ้าง บางสำนวน ไม่ได้อะไรติดมือมาเลย', 'แต่ทุกสำนวนมีบทเรียนเดียวกัน คือคำโกหกเล็ก ๆ ก็ทำให้เสียทุกอย่างได้'),
  S('room_night', { cam: { z: [1.0, 1.06] }, amb: 'amb_night', actors: [A('mom', 700, 1080, 1.25, { eyes: 'happy', mouth: 'smile' }), A('kid', 900, 1100, 0.8, { eyes: 'wide' })] },
    'ที่น่าสนใจคือ คำโกหกในนิทาน ไม่ใช่เรื่องร้ายแรงอะไรเลย', 'มันคือคำปลอบลูกที่พ่อแม่หลายคนพูดกันทุกวัน', 'คนโบราณอาจอยากบอกว่า ความซื่อสัตย์ไม่มีคำว่าเล็กหรือใหญ่'),
  S('lablae_dusk', { cam: { z: [1.0, 1.08] }, actors: [A('woman', 700, 1080, 1.2), A('woman2', 1100, 1080, 1.2, { flip: true })] },
    'ส่วนเรื่องที่เมืองนี้มีแต่ผู้หญิง ก็มีคำอธิบายจากชีวิตจริงเหมือนกัน', 'ชาวลับแลส่วนมากทำสวนอยู่บนภูเขา ผู้ชายต้องไปค้างในสวนนาน ๆ', 'คนนอกที่ผ่านมาเห็นแต่ผู้หญิง จึงเรียกกันว่า เมืองแม่ม่าย'),

  S('card', { rule: ['นิทานคล้ายกันทั่วโลก', 'คนที่หลงเข้าไปในดินแดนลับ\nแล้วกลับไปอีกไม่ได้'], sfx: [{ id: 'page', at: 0 }], hold: 2.2 }),
  S('forest_dusk', { cam: { z: [1.0, 1.08] }, amb: 'amb_dusk', actors: [A('man', 960, 1080, 1.3, { eyes: 'worried', mouth: 'flat' })] },
    'ในความเชื่อของไทยเอง ก็มีเรื่องผีบังบด', 'คือดินแดนที่ซ้อนอยู่กับโลกของเรา แต่มองไม่เห็น', 'คนที่หายเข้าป่าไปหลายวันแล้วกลับมาเล่าว่าไปอยู่ในเมืองที่สวยงาม ชาวบ้านมักบอกว่าถูกผีบังบด'),
  S('coast', { cam: { z: [1.0, 1.08] }, amb: 'amb_valley', actors: [A('man', 900, 1100, 1.3, { eyes: 'sad', mouth: 'flat' })], props: [P('bag', 1080, 1060, 0.7)] },
    'ที่ญี่ปุ่นก็มีนิทานอุราชิมะ ทาโร่ ชาวประมงที่ได้ไปอยู่วังใต้ทะเล', 'ก่อนกลับ เขาได้กล่องมาใบหนึ่ง พร้อมคำเตือนว่าห้ามเปิด', 'พอกลับถึงบ้าน เขาพบว่าเวลาผ่านไปหลายร้อยปี และเมื่อเปิดกล่อง เขาก็กลายเป็นคนแก่ทันที'),
  S('lablae_dusk', { cam: { z: [1.06, 1.0] } },
    'นิทานแบบนี้มักมีโครงเรื่องคล้ายกัน', 'ดินแดนที่สมบูรณ์แบบ กฎหนึ่งข้อ ของขวัญตอนจากลา และทางกลับที่หายไปตลอดกาล', 'เหมือนจะบอกว่า ความสุขบางอย่าง ถ้าทำหายไปแล้ว ก็หาคืนไม่ได้อีก'),
  // ================= CH9: LABLAE TODAY =================
  S('orchard', { cam: { z: [1.0, 1.08] }, music: 'm_warm', amb: 'amb_orchard', actors: [A('guide', 960, 1080, 1.3, { armR: 'point' })] },
    'ทุกวันนี้ อำเภอลับแลขึ้นชื่อเรื่องสวนผลไม้บนภูเขา', 'โดยเฉพาะทุเรียนพันธุ์พื้นเมือง อย่างหลงลับแล และหลินลับแล', 'ที่คนจากทั่วประเทศรอซื้อกันทุกปี'),
  S('lablae', { cam: { z: [1.0, 1.1] }, actors: [A('guide', 760, 1080, 1.3), A('woman', 1150, 1080, 1.2, { flip: true })] },
    'ที่ทางเข้าเมือง มีซุ้มประตูเมืองลับแล และรูปปั้นแม่ม่ายเมืองลับแล', 'พร้อมคำขวัญที่คนมาเที่ยวชอบถ่ายรูปเก็บไว้', 'ว่าที่นี่คือ เขตห้ามพูดโกหก'),

  // ================= OUTRO =================
  S('forest', { cam: { z: [1.0, 1.12] }, music: 'm_myth', amb: 'amb_forest', sfx: [{ id: 'wind', at: 0.8, vol: 0.4 }] },
    'ถ้าวันหนึ่ง คุณหลงเข้าไปในหมอกบนภูเขา แล้วเจอหมู่บ้านที่ไม่มีในแผนที่', 'อย่าลืมกฎข้อเดียวของที่นั่นนะ', 'ห้ามพูดโกหก แม้แต่ครั้งเดียว'),
  S('card', { endcard: true, hold: 1.0 },
    'แล้วถ้าเป็นคุณ คิดว่าจะอยู่ในเมืองลับแลได้กี่วัน โดยไม่โกหกเลย', 'คอมเมนต์บอกกันหน่อยนะ'),
  S('black', { hold: 3, sfx: [{ id: 'chime', at: 0.4, vol: 0.5 }] }),
];
