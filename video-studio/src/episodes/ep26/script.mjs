// Episode 26: "ปิรามิดสร้างอย่างไร" — mystery explainer. Evidence-led: what archaeology has found, what is still debated.
// Sources: publish/ep26/youtube.md.

export const META = {
  title: 'ปิรามิดสร้างอย่างไร',
  disclaimer: 'เรียบเรียงจากงานโบราณคดีและงานวิจัยที่ตีพิมพ์ วิธีสร้างบางส่วนยังเป็นข้อสันนิษฐาน',
  endcard: ['คุณคิดว่าทางลาด', 'แบบไหนเป็นไปได้ที่สุด?'],
  fps: 30,
};

export const SFX = {
  amb_desert:{ prompt: 'hot desert wind blowing over sand, faint distant voices, no music', dur: 22, loop: true },
  amb_work:  { prompt: 'ancient construction site, many workers chanting rhythmically, stones scraping, hammers on stone, no music', dur: 22, loop: true },
  amb_quarry:{ prompt: 'stone quarry, copper chisels tapping limestone, men calling, dust, no music', dur: 22, loop: true },
  amb_river: { prompt: 'wide calm river, water lapping wooden boat hull, reeds rustling, birds, no music', dur: 22, loop: true },
  amb_town:  { prompt: 'ancient village, people chatting, bread oven crackling, pottery clinks, no music', dur: 22, loop: true },
  amb_night: { prompt: 'desert at night, soft wind, crickets, very calm, no music', dur: 22, loop: true },
  amb_map:   { prompt: 'quiet study room, soft paper rustle, distant clock ticking, calm, no music', dur: 22, loop: true },
  drag:      { prompt: 'heavy stone block on a wooden sledge being dragged over sand, ropes creaking', dur: 4 },
  pour:      { prompt: 'water poured from a clay jar onto sand', dur: 2 },
  chisel:    { prompt: 'copper chisel and wooden mallet tapping limestone', dur: 3 },
  chant:     { prompt: 'group of men chanting a rhythmic hauling call together', dur: 4 },
  papyrus:   { prompt: 'old fragile papyrus being unrolled carefully', dur: 2 },
  unroll:    { prompt: 'old paper map unrolled on a wooden table', dur: 2 },
  page:      { prompt: 'old paper card flipping onto a wooden table, single soft paper sound', dur: 1.5 },
  hmm:       { prompt: 'curious mysterious short sting, soft chime', dur: 2 },
  title_hit: { prompt: 'mysterious cinematic title hit, deep boom with ancient desert flute shimmer', dur: 4 },
};

export const MUSIC = {
  m_mystery: 'mysterious ancient Egyptian documentary underscore, oud and ney flute over soft pads and frame drum, wondrous, no vocals',
  m_work:    'rhythmic ancient work music, frame drums and hand claps with low strings, determined and steady, no vocals',
  m_think:   'curious thoughtful underscore, soft piano and pizzicato, light mystery, no vocals',
  m_awe:     'majestic awe-inspiring orchestral swell with Middle Eastern flute, grand and calm, no vocals',
};

const A = (id, x, y, s = 1.5, o = {}) => ({ id, x, y, s, ...o });
const S = (loc, spec, ...lines) => ({ loc, ...spec, lines });
const row = (id, x0, n, step, y, s, o = {}, walk = 0) => Array.from({ length: n }, (_, i) => {
  const x = x0 + i * step, yy = y + (i % 2) * 16;
  return A(id, walk ? [x, x + walk] : x, yy, s, { walk: !!walk, ...o });
});

export const SHOTS = [
  // ================= HOOK =================
  S('giza', { cam: { z: [1.0, 1.1] }, music: 'm_mystery', amb: 'amb_desert', actors: [A('tourist', 1500, 1080, 1.2, { flip: true })] },
    'มหาพีระมิดแห่งกีซา สูงราว 146 เมตรเมื่อสร้างเสร็จ', 'ใช้หินราว 2.3 ล้านก้อน ก้อนหนึ่งหนักเฉลี่ยราว 2 ตันครึ่ง', 'และครองตำแหน่งสิ่งก่อสร้างที่สูงที่สุดในโลก นานเกือบ 4,000 ปี'),
  S('giza_dusk', { cam: { z: [1.04, 1.12], f: [900, 600] }, amb: 'amb_desert', actors: [A('tourist', 1300, 1080, 1.25, { flip: true, eyes: 'wide', mouth: 'o' })] },
    'คำถามที่คนสงสัยมาหลายพันปีคือ คนเมื่อ 4,500 ปีก่อน ที่ยังไม่มีเครื่องจักร', 'ยกหินหนักขนาดนี้ขึ้นไปสูงเท่าตึก 40 ชั้นได้อย่างไร', 'วันนี้เราจะไปดูว่า หลักฐานที่นักโบราณคดีค้นพบ บอกอะไรเราบ้าง'),
  S('black', { title: true, hold: 3.5, sfx: [{ id: 'title_hit', at: 0 }] }),

  // ================= CH1: WHO AND WHEN =================
  S('card', { rule: ['ใครสร้าง และสร้างเมื่อไร', 'ราว 2560 ปีก่อนคริสตกาล'], sfx: [{ id: 'page', at: 0 }], hold: 2.0, music: 'm_mystery' }),
  S('giza_build', { cam: { z: [1.0, 1.08] }, amb: 'amb_work', sfx: [{ id: 'chant', at: 1.0, vol: 0.4 }], actors: [A('khufu', 520, 1080, 1.35), A('arch', 1560, 1080, 1.2, { flip: true, armR: 'point' })] },
    'มหาพีระมิดสร้างขึ้นเป็นสุสานของฟาโรห์คูฟู ราว 2560 ปีก่อนคริสตกาล', 'นักประวัติศาสตร์กรีกชื่อเฮโรโดตัส เขียนไว้ว่าใช้เวลาสร้างราว 20 ปี', 'นั่นหมายความว่า ต้องวางหินให้ได้ หลายร้อยก้อนต่อวัน ทุกวันตลอด 20 ปี'),

  // ================= CH2: WORKERS NOT SLAVES =================
  S('card', { rule: ['ใครเป็นคนลงแรง', 'ทาส หรือ คนงาน?'], sfx: [{ id: 'page', at: 0 }, { id: 'hmm', at: 0.6, vol: 0.4 }], hold: 2.0, music: 'm_think' }),
  S('workers_town', { cam: { z: [1.0, 1.08] }, amb: 'amb_town', actors: [A('baker', 560, 1080, 1.2), A('worker', 1100, 1080, 1.15, { eyes: 'happy', mouth: 'smile' }), A('worker2', 1340, 1080, 1.15, { flip: true, eyes: 'happy', mouth: 'smile' })] },
    'ภาพในหนังหลายเรื่อง มักเป็นทาสถูกเฆี่ยนให้ลากหิน', 'แต่ช่วงทศวรรษ 1990 นักโบราณคดีขุดพบเมืองของคนงาน และสุสานของคนงานใกล้พีระมิด', 'มีเตาอบขนมปัง โรงเบียร์ และกระดูกสัตว์จำนวนมาก แสดงว่าคนงานได้กินอาหารอย่างดี', 'บางร่างยังมีร่องรอยการรักษากระดูกหัก แปลว่ามีคนดูแลเมื่อบาดเจ็บ'),
  S('workers_town', { cam: { z: [1.06, 1.12], f: [900, 760] }, amb: 'amb_town', actors: [A('arch', 760, 1080, 1.3, { armR: 'point' })] },
    'นักวิชาการส่วนใหญ่ในวันนี้จึงเชื่อว่า ผู้สร้างคือคนงานที่ได้รับค่าตอบแทน ไม่ใช่ทาส', 'อาจมีช่างประจำราวสองหมื่นถึงสามหมื่นคน หมุนเวียนกับชาวนาที่มาช่วยในฤดูน้ำหลาก', 'ตัวเลขนี้ น้อยกว่าที่เฮโรโดตัสเคยบอกไว้ว่ามีถึงหนึ่งแสนคน'),

  // ================= CH3: THE STONE =================
  S('card', { rule: ['หินมาจากไหน', 'บันทึกที่เก่าแก่ที่สุด\nของคนงานพีระมิด'], sfx: [{ id: 'page', at: 0 }], hold: 2.0, music: 'm_work' }),
  S('quarry', { cam: { z: [1.0, 1.08] }, amb: 'amb_quarry', sfx: [{ id: 'chisel', at: 0.4, vol: 0.5 }], actors: [A('worker', 700, 1080, 1.15, { armR: 'wave' }), A('worker2', 1200, 1080, 1.15, { flip: true })] },
    'หินปูนส่วนใหญ่ของพีระมิด ตัดจากเหมืองหินในบริเวณกีซาเอง', 'คนงานใช้สิ่วทองแดงกับค้อนไม้ สกัดร่องรอบก้อนหิน แล้วงัดให้หลุดออกมา', 'ส่วนหินแกรนิตก้อนใหญ่ในห้องฝังพระศพ ขนมาจากเมืองอัสวาน ที่อยู่ไกลออกไปทางใต้หลายร้อยกิโลเมตร'),
  S('map_egypt', { cam: { z: [1.1, 1.2], f: [860, 560] }, amb: 'amb_map', sfx: [{ id: 'papyrus', at: 0 }] },
    'ปี 2013 ทีมนักโบราณคดีฝรั่งเศส ค้นพบม้วนกระดาษปาปิรุสที่ท่าเรือโบราณ วาดีอัลจาร์ฟ ริมทะเลแดง', 'มันคือบันทึกประจำวันของหัวหน้าคนงานชื่อเมเรอร์ ที่มีชีวิตอยู่ในยุคของฟาโรห์คูฟู', 'และเป็นหนึ่งในม้วนปาปิรุสที่มีตัวอักษร ที่เก่าแก่ที่สุดเท่าที่เคยพบ'),
  S('nile_boat', { cam: { z: [1.0, 1.08] }, amb: 'amb_river', actors: [A('merer', 640, 820, 0.85, { armR: 'point' }), A('worker', 1100, 820, 0.8, { flip: true })] },
    'เมเรอร์จดไว้ว่า ทีมของเขาขนหินปูนชั้นดีจากเหมืองตูรา ฝั่งตรงข้ามแม่น้ำไนล์', 'ล่องเรือไปตามแม่น้ำและคลองขุด จนถึงท่าเรือใกล้พีระมิด', 'แปลว่า ชาวอียิปต์ไม่ได้ลากหินไปทางบกทั้งหมด แต่ใช้แม่น้ำเป็นทางด่วน'),
  S('map_egypt_branch', { cam: { z: [1.2, 1.3], f: [800, 520] }, amb: 'amb_map', sfx: [{ id: 'hmm', at: 0.5, vol: 0.4 }] },
    'ปี 2024 นักวิจัยใช้ภาพถ่ายดาวเทียมและเจาะสำรวจดิน', 'พบร่องรอยแขนงหนึ่งของแม่น้ำไนล์ ที่แห้งหายไปแล้ว ไหลผ่านใกล้กลุ่มพีระมิดหลายแห่ง', 'ช่วยอธิบายได้ว่า ทำไมพีระมิดจำนวนมาก จึงสร้างเรียงกันอยู่ตามแนวนี้'),

  // ================= CH4: THE SLEDGE =================
  S('card', { rule: ['ลากหินบนทราย', 'ความลับอยู่ที่น้ำ'], sfx: [{ id: 'page', at: 0 }], hold: 2.0, music: 'm_work' }),
  S('sledge', { cam: { z: [1.0, 1.08] }, amb: 'amb_work', sfx: [{ id: 'drag', at: 0.4, vol: 0.5 }, { id: 'pour', at: 3.2, vol: 0.5 }, { id: 'chant', at: 5.0, vol: 0.35 }],
    props: [{ type: 'block', x: [1250, 1080], y: 1000, s: 2.1, depth: 1 }], actors: [...row('worker', 300, 4, 130, 1080, 0.85, { armR: 'hold' }, -170), A('worker2', 1640, 1080, 0.9, { flip: true, armR: 'point' })] },
    'บนพื้นทราย คนงานวางหินบนเลื่อนไม้ แล้วช่วยกันลากด้วยเชือก', 'ภาพวาดในสุสานโบราณแห่งหนึ่ง มีคนยืนเทน้ำลงบนทรายด้านหน้าเลื่อน', 'ปี 2014 นักฟิสิกส์ทดลองแล้วพบว่า ทรายที่เปียกพอดี ลดแรงที่ต้องใช้ลากได้ราวครึ่งหนึ่ง', 'การเทน้ำจึงไม่ใช่พิธีกรรม แต่เป็นวิทยาศาสตร์ที่ใช้งานได้จริง'),

  // ================= CH5: THE RAMPS =================
  S('card', { rule: ['ปริศนาที่ยังไม่มีคำตอบ', 'ยกหินขึ้นไปบนยอด\nได้อย่างไร?'], sfx: [{ id: 'page', at: 0 }, { id: 'hmm', at: 0.6, vol: 0.4 }], hold: 2.2, music: 'm_think' }),
  S('giza_build', { cam: { z: [1.0, 1.1], f: [900, 640] }, amb: 'amb_work', sfx: [{ id: 'chant', at: 0.6, vol: 0.4 }], actors: [...row('worker', 380, 3, 120, 1080, 0.9, {}, 160), A('arch', 1620, 1080, 1.2, { flip: true, armR: 'point' })] },
    'นักวิชาการส่วนใหญ่เชื่อว่า ต้องมีทางลาดสำหรับลากหินขึ้นไป', 'แต่ทางลาดหน้าตาแบบไหน ยังเถียงกันอยู่', 'บางคนเสนอทางลาดตรงยาวด้านเดียว บางคนเสนอทางลาดซิกแซกเกาะไปตามผนัง', 'และบางคนเสนอว่า มีทางลาดวนอยู่ข้างในตัวพีระมิดเอง'),
  S('quarry', { cam: { z: [1.06, 1.12], f: [900, 700] }, amb: 'amb_quarry', actors: [A('sci', 700, 1080, 1.25, { armR: 'point' }), A('arch', 1100, 1080, 1.2, { flip: true, eyes: 'wide', mouth: 'o' })] },
    'ปี 2018 ทีมนักโบราณคดีพบทางลาดชันโบราณ ในเหมืองหินอลาบาสเตอร์ที่ฮัตนุบ', 'ทางลาดนี้มีบันไดขนาบสองข้าง และมีหลุมเสาไม้ที่อาจใช้พันเชือกช่วยดึง', 'แม้ไม่ได้อยู่ที่พีระมิด แต่ก็แสดงว่าชาวอียิปต์ มีเทคนิคลากหินขึ้นทางชันมาตั้งแต่ยุคนั้น'),

  // ================= CH6: ALIENS? =================
  S('card', { rule: ['แล้วมนุษย์ต่างดาวล่ะ?', 'หลักฐานว่าอย่างไร'], sfx: [{ id: 'page', at: 0 }], hold: 2.0, music: 'm_mystery' }),
  S('giza_night', { cam: { z: [1.0, 1.08] }, amb: 'amb_night', actors: [A('tourist', 700, 1080, 1.2, { eyes: 'wide', mouth: 'o' }), A('arch', 1100, 1080, 1.2, { flip: true, eyes: 'happy', mouth: 'smile' })] },
    'ทฤษฎีว่ามนุษย์ต่างดาวสร้างพีระมิด เป็นที่นิยมในอินเทอร์เน็ต', 'แต่ในทางโบราณคดี เราพบทั้งเหมืองหิน เครื่องมือ เมืองคนงาน สุสานคนงาน และบันทึกของคนงานเอง', 'ยังมีพีระมิดรุ่นแรก ๆ ที่สร้างพลาด จนต้องปรับมุมกลางทาง แสดงว่าช่างต้องลองผิดลองถูกมาก่อน', 'หลักฐานทั้งหมดจึงชี้ไปที่ฝีมือของมนุษย์'),

  // ================= OUTRO =================
  S('giza_dusk', { cam: { z: [1.06, 1.16], f: [900, 600] }, dof: true, music: 'm_awe', amb: 'amb_desert', actors: [A('worker', 960, 1080, 1.3, { eyes: 'happy', mouth: 'smile' })] },
    'มหาพีระมิดไม่ได้สร้างด้วยเวทมนตร์', 'แต่สร้างด้วยการวางแผน การจัดการคนนับหมื่น และความรู้ที่สะสมกันมาหลายรุ่น', 'และนั่นอาจเป็นสิ่งที่น่าทึ่งยิ่งกว่า ทฤษฎีลึกลับไหน ๆ'),
  S('card', { endcard: true, hold: 1.0 },
    'คุณคิดว่าทางลาดแบบไหนเป็นไปได้ที่สุด', 'ทางลาดตรง ซิกแซก หรือวนอยู่ข้างใน คอมเมนต์บอกกันหน่อย'),
  S('black', { hold: 3, sfx: [{ id: 'hmm', at: 0.3, vol: 0.35 }] }),
];
