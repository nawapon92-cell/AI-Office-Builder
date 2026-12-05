// Episode 41: "เส้นนาสกา ใครวาด วาดไว้ให้ใครดู" — mystery explainer. Theories are presented side by side; the alien idea is shown as rejected by archaeologists. Sources: publish/ep41/youtube.md.

export const META = {
  title: 'เส้นนาสกา ใครวาด วาดให้ใครดู',
  disclaimer: 'เรียบเรียงจากงานโบราณคดีและงานวิจัยที่ตีพิมพ์ จุดประสงค์ของเส้นยังเป็นเรื่องที่ถกเถียงกันอยู่',
  endcard: ['คุณคิดว่าชาวนาสกา', 'วาดไว้ให้ใครดู?'],
  fps: 30,
};

export const SFX = {
  amb_desert:{ prompt: 'dry windy desert plateau, soft wind, faint sand hiss, very quiet and vast, no music', dur: 22, loop: true },
  amb_plane: { prompt: 'inside small propeller airplane cabin, steady engine drone, no music', dur: 22, loop: true },
  amb_map:   { prompt: 'quiet study room, soft paper rustle, distant clock ticking, calm, no music', dur: 22, loop: true },
  stones:    { prompt: 'hands moving and stacking small dry stones on desert ground, scraping', dur: 3 },
  plane:     { prompt: 'small propeller airplane flying overhead, passing by', dur: 4 },
  drone:     { prompt: 'small camera drone buzzing, hovering', dur: 3 },
  wind:      { prompt: 'strong gust of desert wind', dur: 3 },
  reveal:    { prompt: 'mysterious reveal sting, airy chime and low swell', dur: 3 },
  hmm:       { prompt: 'soft thoughtful low tone, curious moment', dur: 2 },
  ding:      { prompt: 'bright cheerful ding, idea moment', dur: 2 },
  page:      { prompt: 'old paper card flipping onto a wooden table, single soft paper sound', dur: 1.5 },
  title_hit: { prompt: 'mysterious cinematic title hit, deep drum with airy desert wind and chimes', dur: 4 },
};

export const MUSIC = {
  m_myst:  'mysterious documentary music, Andean pan flute and soft drums, airy, curious, no vocals',
  m_think: 'curious thoughtful underscore, soft piano and pizzicato, light mystery, no vocals',
  m_old:   'ancient Andean ritual music, slow drums, rattles and flute, calm, no vocals',
  m_warm:  'warm hopeful documentary music, strings and guitar, wonder, no vocals',
};

const A = (id, x, y, s = 1.5, o = {}) => ({ id, x, y, s, ...o });
const S = (loc, spec, ...lines) => ({ loc, ...spec, lines });
const hist = (t) => ({ t, who: 'hist' });
const pilot = (t) => ({ t, who: 'pilot' });

export const SHOTS = [
  // ================= HOOK =================
  S('nz_ground', { cam: { z: [1.0, 1.08] }, music: 'm_myst', amb: 'amb_desert', sfx: [{ id: 'wind', at: 0.4, vol: 0.4 }], actors: [A('tourist', 960, 1080, 1.25, { eyes: 'wide', mouth: 'o' })] },
    'ถ้าคุณยืนอยู่กลางทะเลทรายแห่งนี้ ทางตอนใต้ของประเทศเปรู', 'คุณจะเห็นแค่ร่องดินตื้น ๆ สีอ่อน ทอดยาวไปบนพื้นทรายสีแดง'),
  S('nz_bird', { cam: { z: [1.0, 1.1] }, amb: 'amb_plane', sfx: [{ id: 'plane', at: 0.2, vol: 0.4 }, { id: 'reveal', at: 1.4, vol: 0.5 }] },
    'แต่ถ้าขึ้นไปมองจากบนฟ้า ร่องดินพวกนั้นกลับกลายเป็นนกฮัมมิงเบิร์ดตัวยักษ์ ยาวเกือบร้อยเมตร', 'คำถามคือ ใครวาดมันไว้ และวาดไว้ให้ใครดู'),
  S('black', { title: true, hold: 3.5, sfx: [{ id: 'title_hit', at: 0 }] }),

  // ================= CH1: WHO AND HOW =================
  S('card', { rule: ['ใครวาด?', 'และวาดยังไง'], sfx: [{ id: 'page', at: 0 }], hold: 2.0, music: 'm_old' }),
  S('nz_ground', { cam: { z: [1.04, 1.12], f: [960, 820] }, amb: 'amb_desert', sfx: [{ id: 'stones', at: 0.6, vol: 0.5 }], actors: [A('nazca1', 760, 1080, 1.25, { armR: 'point' }), A('nazca2', 1180, 1080, 1.2, { flip: true })] },
    'นักโบราณคดีเชื่อว่าผู้สร้างคือชาวนาสกา ที่อาศัยอยู่แถบนี้เมื่อราวสองพันปีก่อน', 'วิธีทำไม่ซับซ้อนอย่างที่คิด พื้นทะเลทรายถูกปกคลุมด้วยก้อนหินสีน้ำตาลแดง', 'แค่เก็บหินออกเป็นแนว ก็จะเห็นดินสีอ่อนข้างใต้ กลายเป็นเส้นขึ้นมาทันที'),
  S('nz_dusk', { cam: { z: [1.06, 1.14], f: [960, 700] }, dof: true, amb: 'amb_desert', actors: [A('hist', 1300, 1080, 1.2, { flip: true, armR: 'point' })] },
    'แล้วทำไมเส้นถึงอยู่มาได้นานขนาดนี้', hist('ที่นี่เป็นหนึ่งในที่ที่แห้งแล้งที่สุดในโลก ฝนแทบไม่ตก และลมที่พื้นก็ไม่แรงพอจะพัดเส้นหายไป'), hist('เส้นที่ขีดไว้เมื่อสองพันปีก่อน จึงยังอยู่ให้เราเห็นจนถึงวันนี้')),
  S('nz_ground', { cam: { z: [1.0, 1.08] }, amb: 'amb_desert', sfx: [{ id: 'hmm', at: 0.4, vol: 0.35 }], actors: [A('nazca1', 600, 1080, 1.2), A('nazca2', 1350, 1080, 1.2, { flip: true })] },
    'แต่วาดรูปใหญ่ขนาดนั้นได้ยังไง ในเมื่อคนวาดมองไม่เห็นภาพรวมจากพื้นดิน', 'ในปีหนึ่งเก้าแปดสอง มีนักวิจัยทดลองใช้แค่หลักไม้กับเชือก ขยายภาพเล็กให้เป็นภาพใหญ่บนพื้น', 'ผลคือเขาวาดรูปนกขนาดใหญ่ได้สำเร็จ โดยไม่ต้องขึ้นไปบนฟ้าเลย'),

  // ================= CH2: DISCOVERY =================
  S('card', { rule: ['ถูกค้นพบเมื่อไหร่?', 'โลกเห็นจากบนฟ้า'], sfx: [{ id: 'page', at: 0 }], hold: 2.0, music: 'm_think' }),
  S('nz_monkey', { cam: { z: [1.0, 1.08] }, amb: 'amb_plane', sfx: [{ id: 'plane', at: 0.2, vol: 0.4 }], actors: [] },
    'คนในท้องถิ่นรู้จักเส้นพวกนี้มานานแล้ว แต่โลกเพิ่งตื่นเต้นกันจริง ๆ ราวทศวรรษที่หนึ่งเก้าสามศูนย์', 'เมื่อเครื่องบินเริ่มบินผ่านทะเลทรายแห่งนี้ และนักบินเห็นรูปลิง แมงมุม และนกอยู่บนพื้น', pilot('ข้างล่างนั่น มีคนวาดรูปลิงตัวเท่าสนามฟุตบอลไว้')),
  S('nz_tower', { cam: { z: [1.0, 1.08] }, amb: 'amb_desert', actors: [A('maria', 900, 1080, 1.2, { armR: 'point' })] },
    'นักวิจัยหลายคนมาศึกษา ที่โด่งดังที่สุดคือ มาเรีย ไรเคอ นักคณิตศาสตร์ชาวเยอรมัน ที่ใช้ชีวิตเกือบห้าสิบปีวัดและดูแลเส้นเหล่านี้', 'เธอช่วยผลักดันให้มีการอนุรักษ์ และปีหนึ่งเก้าเก้าสี่ ที่นี่ก็ได้เป็นมรดกโลกของยูเนสโก'),

  // ================= CH3: WHY =================
  S('card', { rule: ['วาดไว้ทำไม?', 'สามทฤษฎี'], sfx: [{ id: 'page', at: 0 }], hold: 2.0, music: 'm_think' }),
  S('nz_dusk', { cam: { z: [1.0, 1.08] }, amb: 'amb_desert', actors: [A('maria', 700, 1080, 1.2, { armR: 'point' }), A('hist', 1250, 1080, 1.2, { flip: true })] },
    'ทฤษฎีแรก คือปฏิทินดาราศาสตร์ บางเส้นชี้ไปทางที่ดวงอาทิตย์ขึ้นหรือตกในวันสำคัญ', hist('แต่ต่อมามีการคำนวณว่า เส้นที่ชี้ตรงกับดวงดาว ก็ไม่ได้มากกว่าที่ควรจะเกิดขึ้นโดยบังเอิญ ทฤษฎีนี้จึงอ่อนลง')),
  S('nz_ground', { cam: { z: [1.04, 1.12], f: [960, 800] }, amb: 'amb_desert', music: 'm_old', actors: [A('nazca1', 700, 1080, 1.2), A('nazca2', 950, 1080, 1.15), A('nazca1', 1200, 1080, 1.1, { flip: true })] },
    'ทฤษฎีที่สอง ที่นักวิชาการยุคหลังให้น้ำหนักมาก คือเส้นเป็นทางเดินสำหรับพิธีกรรม', 'ผู้คนอาจเดินตามเส้นเป็นขบวน เพื่อขอน้ำและความอุดมสมบูรณ์ ในดินแดนที่น้ำคือทุกอย่าง', 'บางงานศึกษายังพบว่า เส้นบางเส้นสัมพันธ์กับทางน้ำใต้ดินและแหล่งน้ำในพื้นที่'),
  S('nz_dusk', { cam: { z: [1.06, 1.16], f: [960, 700] }, dof: true, amb: 'amb_desert', actors: [A('hist', 960, 1080, 1.25, { eyes: 'determined' })] },
    'และทฤษฎีที่สาม ที่คนรู้จักมากที่สุด คือเส้นเป็นลานบินของมนุษย์ต่างดาว จากหนังสือขายดีในปีหนึ่งเก้าหกแปด', hist('นักโบราณคดีปฏิเสธแนวคิดนี้ เพราะพื้นเป็นดินร่วน เครื่องบินลงจอดไม่ได้ และคนธรรมดาก็ทำเส้นแบบนี้ได้ด้วยเครื่องมือง่าย ๆ')),

  // ================= CH4: NEW FINDS =================
  S('card', { rule: ['ปี 2024', 'AI เจอรูปใหม่เพิ่มอีก 303 รูป'], sfx: [{ id: 'page', at: 0 }, { id: 'ding', at: 0.6, vol: 0.4 }], hold: 2.0, music: 'm_warm' }),
  S('nz_dig', { cam: { z: [1.0, 1.08] }, amb: 'amb_desert', sfx: [{ id: 'drone', at: 0.4, vol: 0.4 }], actors: [A('hist', 700, 1080, 1.2, { armR: 'point' }), A('maria', 1150, 1080, 1.15, { flip: true, hat: 'cap' })] },
    'เรื่องยังไม่จบ ปีสองพันยี่สิบสี่ ทีมนักวิจัยจากมหาวิทยาลัยยามางาตะ ประเทศญี่ปุ่น ใช้ AI ช่วยสแกนภาพถ่ายจากโดรนและเครื่องบิน', 'พวกเขาพบรูปวาดใหม่ถึงสามร้อยสามรูป ภายในเวลาไม่ถึงปี เกือบเท่ากับที่เคยค้นพบมาตลอดเกือบร้อยปี', hist('รูปใหม่ส่วนใหญ่เล็กกว่า อยู่ข้างทางเดิน และเป็นรูปคนหรือสัตว์เลี้ยง เหมือนป้ายที่ไว้ให้คนเดินผ่านมองเห็น')),

  // ================= OUTRO =================
  S('nz_tower', { cam: { z: [1.04, 1.12] }, music: 'm_warm', amb: 'amb_desert', actors: [A('tourist', 760, 1080, 1.2, { eyes: 'happy', mouth: 'smile', armR: 'point' })] },
    'ทุกวันนี้ นักท่องเที่ยวขึ้นหอชมวิวข้างทางหลวง หรือนั่งเครื่องบินเล็ก เพื่อมองลงมาที่ภาพเหล่านี้', 'ขณะที่การเดินลงไปบนเส้นโดยไม่ได้รับอนุญาต ถูกห้ามอย่างเด็ดขาด เพราะรอยเท้าเพียงครั้งเดียวอาจอยู่ไปอีกหลายร้อยปี'),
  S('nz_bird', { cam: { z: [1.06, 1.16] }, dof: true, amb: 'amb_desert', sfx: [{ id: 'reveal', at: 0.4, vol: 0.4 }] },
    'คนที่วาดอาจไม่ได้ต้องการให้ใครบนฟ้ามองเห็น', 'แต่อาจวาดไว้ให้คนที่เดินอยู่บนพื้น ให้เทพเจ้า หรือให้ตัวเองได้เดินตาม', 'และสองพันปีผ่านไป เราก็ยังเดินตามเส้นของพวกเขา เพื่อหาคำตอบอยู่'),
  S('card', { endcard: true, hold: 1.0 },
    'คุณคิดว่าชาวนาสกาวาดไว้ให้ใครดู', 'คอมเมนต์บอกกันหน่อย'),
  S('black', { hold: 3, sfx: [{ id: 'wind', at: 0.3, vol: 0.35 }] }),
];
