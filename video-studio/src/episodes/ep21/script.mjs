// Episode 21: "ศรีเทพ เมืองที่ถูกลืม" — mystery explainer. Sources: publish/ep21/youtube.md.

export const META = {
  title: 'ศรีเทพ เมืองที่ถูกลืม',
  disclaimer: 'เรียบเรียงจากข้อมูลกรมศิลปากร ยูเนสโก และงานเขียนทางโบราณคดี บางประเด็นยังเป็นข้อสันนิษฐาน',
  endcard: ['คุณคิดว่า', 'ทำไมศรีเทพถึงถูกทิ้งร้าง?'],
  fps: 30,
};

export const SFX = {
  amb_ruin:  { prompt: 'quiet ancient ruins in open countryside, wind in tall grass, birds, distant cicadas, no music', dur: 22, loop: true },
  amb_dusk:  { prompt: 'countryside at dusk, crickets beginning, soft wind, distant birds going home, no music', dur: 22, loop: true },
  amb_town:  { prompt: 'ancient Southeast Asian market town, people chatting, oxcart wheels, chickens, distant bronze bell, no music', dur: 22, loop: true },
  amb_museum:{ prompt: 'quiet museum hall, soft footsteps echo far away, air conditioning hum, no music', dur: 22, loop: true },
  amb_map:   { prompt: 'quiet study room, soft paper rustle, distant clock ticking, calm, no music', dur: 22, loop: true },
  dig:       { prompt: 'archaeologist trowel scraping soil, small brush sweeping, careful digging', dur: 4 },
  unroll:    { prompt: 'old paper map unrolled on a wooden table', dur: 2 },
  page:      { prompt: 'old paper card flipping onto a wooden table, single soft paper sound', dur: 1.5 },
  gavel:     { prompt: 'applause in a large conference hall, warm and long', dur: 4 },
  wind:      { prompt: 'lonely wind blowing over empty plains, hollow and long', dur: 4 },
  hmm:       { prompt: 'curious mysterious short sting, soft chime', dur: 2 },
  title_hit: { prompt: 'mysterious cinematic title hit, deep boom with ancient bell shimmer', dur: 4 },
};

export const MUSIC = {
  m_mystery: 'mysterious ancient documentary underscore, soft pulsing pads, bronze bells, light percussion, curious and wondrous, no vocals',
  m_ancient: 'ancient Southeast Asian instrumental, soft gongs, bamboo flute and hand drums, calm and majestic, no vocals',
  m_think:   'curious thoughtful underscore, soft piano and pizzicato, light mystery, no vocals',
  m_proud:   'warm uplifting orchestral theme with Thai traditional instruments, proud and hopeful, no vocals',
};

const A = (id, x, y, s = 1.5, o = {}) => ({ id, x, y, s, ...o });
const S = (loc, spec, ...lines) => ({ loc, ...spec, lines });

export const SHOTS = [
  // ================= HOOK =================
  S('sithep_dusk', { cam: { z: [1.0, 1.1] }, music: 'm_mystery', amb: 'amb_dusk', sfx: [{ id: 'wind', at: 0.6, vol: 0.4 }] },
    'กลางทุ่งกว้างในจังหวัดเพชรบูรณ์ มีเนินดินและซากศิลาแลงขนาดใหญ่ตั้งอยู่เงียบ ๆ', 'ที่นี่เคยเป็นเมืองใหญ่ ที่มีคนอยู่อาศัยต่อเนื่องมานานหลายร้อยปี', 'แต่แล้ววันหนึ่ง ผู้คนก็ทิ้งเมืองนี้ไป และไม่มีใครรู้แน่ชัดว่าเพราะอะไร'),
  S('sithep', { cam: { z: [1.04, 1.12], f: [960, 560] }, amb: 'amb_ruin' },
    'ยิ่งไปกว่านั้น เราไม่รู้ด้วยซ้ำว่า ชื่อจริงของเมืองนี้ในยุครุ่งเรืองคืออะไร', 'ชื่อที่เราเรียกกันทุกวันนี้ ถูกตั้งให้ในภายหลัง', 'ที่นี่คือ เมืองโบราณศรีเทพ'),
  S('black', { title: true, hold: 3.5, sfx: [{ id: 'title_hit', at: 0 }] }),

  // ================= CH1: WHERE AND WHEN =================
  S('card', { rule: ['เมืองโบราณศรีเทพ', 'หนึ่งในเมืองใหญ่ที่สุด\nของวัฒนธรรมทวารวดี'], sfx: [{ id: 'page', at: 0 }], hold: 2.0, music: 'm_ancient' }),
  S('map_sithep', { cam: { z: [1.1, 1.2], f: [1060, 820] }, amb: 'amb_map', sfx: [{ id: 'unroll', at: 0 }] },
    'ศรีเทพตั้งอยู่ในลุ่มแม่น้ำป่าสัก ระหว่างภาคกลางกับที่ราบสูงโคราช', 'ทำเลแบบนี้ทำให้เป็นจุดเชื่อมเส้นทางการค้า ระหว่างเมืองฝั่งตะวันตก กับดินแดนทางตะวันออก', 'นักโบราณคดีพบว่า ที่นี่มีคนอยู่อาศัยมาตั้งแต่ยุคเหล็ก เมื่อราว 1,700 ปีก่อน'),
  S('sithep_past', { cam: { z: [1.0, 1.08] }, amb: 'amb_town', actors: [A('trader', 600, 1080, 1.25, { armR: 'wave' }), A('villager', 900, 1080, 1.2, { flip: true })] },
    'ราวพุทธศตวรรษที่ 12 ถึง 16 ศรีเทพเติบโตเป็นเมืองสำคัญของวัฒนธรรมทวารวดี', 'มีทั้งพระพุทธศาสนา และศาสนาพราหมณ์อยู่ร่วมกัน', 'ผู้คน พ่อค้า และช่างฝีมือ เดินทางผ่านเมืองนี้ไม่ขาดสาย'),

  // ================= CH2: THE TWIN CITY =================
  S('card', { rule: ['ผังเมืองที่ไม่เหมือนใคร', 'เมืองใน กับ เมืองนอก'], sfx: [{ id: 'page', at: 0 }, { id: 'hmm', at: 0.6, vol: 0.4 }], hold: 2.0 }),
  S('sithep_moat', { cam: { z: [1.0, 1.08] }, amb: 'amb_ruin', actors: [A('guide', 760, 1080, 1.3, { armR: 'point' }), A('visitor', 1120, 1080, 1.2, { flip: true })] },
    'ศรีเทพเป็นเมืองแฝด เมืองในมีรูปร่างเกือบกลม ล้อมรอบด้วยคูน้ำและคันดิน', 'ส่วนเมืองนอกที่สร้างต่อออกไป มีรูปร่างเกือบสี่เหลี่ยม', 'ทั้งสองส่วนรวมกันมีพื้นที่หลายตารางกิโลเมตร และมีโบราณสถานกระจายอยู่มากกว่าร้อยแห่ง'),

  // ================= CH3: THE MONUMENTS =================
  S('card', { rule: ['เขาคลังใน', 'ฐานเจดีย์ศิลาแลง\nกับรูปปูนปั้นรอบฐาน'], sfx: [{ id: 'page', at: 0 }], hold: 2.0, music: 'm_mystery' }),
  S('sithep', { cam: { z: [1.0, 1.08] }, amb: 'amb_ruin', actors: [A('guide', 560, 1080, 1.25, { armR: 'point' }), A('visitor2', 1400, 1080, 1.2, { flip: true, eyes: 'wide', mouth: 'o' })] },
    'กลางเมืองใน มีโบราณสถานเขาคลังใน ฐานเจดีย์ศิลาแลงขนาดใหญ่', 'รอบฐานมีรูปปูนปั้นคนแคระ และสัตว์ต่าง ๆ ประดับเรียงกันอยู่', 'ส่วนนอกเมือง มีเขาคลังนอก ที่เชื่อกันว่าเป็นหนึ่งในศาสนสถานสมัยทวารวดีที่ใหญ่ที่สุดที่เคยพบในไทย'),
  S('sithep_prang', { cam: { z: [1.0, 1.08] }, amb: 'amb_ruin', actors: [A('arch', 520, 1080, 1.25)] },
    'ในยุคต่อมา อิทธิพลวัฒนธรรมเขมรก็เข้ามาถึงศรีเทพ', 'จึงมีการสร้างปรางค์ศรีเทพ และปรางค์สองพี่น้อง ในรูปแบบศิลปะเขมร', 'เมืองเดียว แต่มีร่องรอยของหลายวัฒนธรรมซ้อนทับกันอยู่'),
  S('surya', { cam: { z: [1.0, 1.1], f: [960, 420] }, amb: 'amb_museum' },
    'สิ่งที่ทำให้ศรีเทพโดดเด่นที่สุด คือประติมากรรมรูปเทพเจ้าที่สลักจากหิน', 'โดยเฉพาะพระสุริยเทพ ที่สวมหมวกทรงกระบอกสูง ฝีมือช่างแบบนี้เรียกกันว่าสกุลช่างศรีเทพ', 'มีรายงานว่าประติมากรรมจากศรีเทพบางชิ้น ไปอยู่ในพิพิธภัณฑ์ต่างประเทศ'),

  // ================= CH4: THE MYSTERY =================
  S('card', { rule: ['ปริศนาที่ยังไม่มีคำตอบ', 'ทำไมเมืองใหญ่\nถึงถูกทิ้งร้าง?'], sfx: [{ id: 'page', at: 0 }, { id: 'hmm', at: 0.6, vol: 0.4 }], hold: 2.2, music: 'm_think' }),
  S('sithep_dusk', { cam: { z: [1.0, 1.06] }, amb: 'amb_dusk', actors: [A('arch', 960, 1080, 1.3, { armR: 'point' })] },
    'หลักฐานบอกว่า ศรีเทพเริ่มร่วงโรย แล้วถูกทิ้งร้างไปในราวพุทธศตวรรษที่ 18', 'แต่ไม่มีบันทึกไหนบอกเหตุผลไว้ตรง ๆ', 'นักวิชาการจึงมีข้อสันนิษฐานหลายแบบ'),
  S('map_sithep', { cam: { z: [1.2, 1.1], f: [1060, 820] }, amb: 'amb_map' },
    'ข้อสันนิษฐานแรก คือศูนย์กลางอำนาจและเส้นทางการค้าย้ายไปที่อื่น', 'เมื่อเมืองอย่างสุโขทัย และต่อมาคืออยุธยา เติบโตขึ้น ผู้คนก็อาจย้ายตามความรุ่งเรืองไป', 'บางแหล่งยังโยงกับความเปลี่ยนแปลงทางการเมืองของอาณาจักรเขมรในช่วงเวลาเดียวกัน'),
  S('sithep_moat', { cam: { z: [1.06, 1.12] }, amb: 'amb_ruin', actors: [A('arch', 960, 1080, 1.3, { eyes: 'worried' })] },
    'บางคนเสนอว่า อาจเกี่ยวกับปัญหาเรื่องน้ำ หรือโรคระบาด ที่ทำให้คนอยู่ต่อไม่ได้', 'แต่ข้อสันนิษฐานเหล่านี้ ยังต้องรอหลักฐานทางโบราณคดีมายืนยัน', 'จนถึงวันนี้ การขุดค้นที่ศรีเทพก็ยังคงดำเนินต่อไป'),

  // ================= CH5: WORLD HERITAGE =================
  S('card', { rule: ['19 กันยายน 2566', 'ยูเนสโกประกาศให้ศรีเทพ\nเป็นมรดกโลก'], sfx: [{ id: 'page', at: 0 }, { id: 'gavel', at: 0.6, vol: 0.4 }], hold: 2.2, music: 'm_proud' }),
  S('sithep', { cam: { z: [1.0, 1.1] }, amb: 'amb_ruin', actors: [A('guide', 600, 1080, 1.25, { eyes: 'happy', mouth: 'smile' }), A('visitor', 1240, 1080, 1.2, { flip: true, eyes: 'happy', mouth: 'smile' }), A('visitor2', 1480, 1080, 1.15, { flip: true, eyes: 'happy', mouth: 'smile' })] },
    'ศรีเทพถูกประกาศเป็นอุทยานประวัติศาสตร์ตั้งแต่ปี 2527', 'และในปี 2566 ยูเนสโกก็ขึ้นทะเบียน เมืองโบราณศรีเทพและโบราณสถานในวัฒนธรรมทวารวดีที่เกี่ยวเนื่อง เป็นมรดกโลกทางวัฒนธรรม', 'รวมทั้งเขาคลังนอก และถ้ำเขาถมอรัตน์ ที่มีภาพสลักพุทธศาสนาอยู่ในถ้ำ'),

  // ================= OUTRO =================
  S('sithep_dusk', { cam: { z: [1.06, 1.16], f: [960, 560] }, dof: true, music: 'm_mystery', amb: 'amb_dusk' },
    'เมืองที่เคยรุ่งเรืองมาหลายร้อยปี ถูกทิ้งไว้กลางทุ่งอย่างเงียบ ๆ', 'วันนี้ มันได้กลับมาเป็นที่รู้จักของคนทั้งโลกอีกครั้ง', 'แต่ชื่อจริงของมัน และเหตุผลที่ผู้คนจากไป ยังคงเป็นปริศนา'),
  S('card', { endcard: true, hold: 1.0 },
    'คุณคิดว่าทำไมศรีเทพถึงถูกทิ้งร้าง', 'เพราะการค้า การเมือง น้ำ หรือโรคระบาด คอมเมนต์บอกกันหน่อย'),
  S('black', { hold: 3, sfx: [{ id: 'wind', at: 0.3, vol: 0.4 }] }),
];
