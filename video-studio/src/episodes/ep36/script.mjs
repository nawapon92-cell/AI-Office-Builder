// Episode 36: "แอตแลนติส มีจริงไหม" — mystery explainer. Plato's account, then three popular theories, each with both sides. Sources: publish/ep36/youtube.md.

export const META = {
  title: 'แอตแลนติส มีจริงไหม',
  disclaimer: 'เรียบเรียงจากงานเขียนของเพลโต งานโบราณคดี และงานธรณีวิทยาสมัยใหม่ ทฤษฎีต่าง ๆ ยังไม่มีข้อสรุป',
  endcard: ['คุณคิดว่าแอตแลนติส', 'มีจริงไหม?'],
  fps: 30,
};

export const SFX = {
  amb_sea:   { prompt: 'calm Mediterranean sea, gentle waves, gulls, warm wind, no music', dur: 22, loop: true },
  amb_storm: { prompt: 'violent sea storm at night, crashing waves, thunder, deep rumble, no music', dur: 22, loop: true },
  amb_greek: { prompt: 'ancient Greek courtyard, cicadas, soft wind, distant voices, no music', dur: 22, loop: true },
  amb_desert:{ prompt: 'wind over a vast desert, very quiet, no music', dur: 22, loop: true },
  amb_map:   { prompt: 'quiet study room, soft paper rustle, distant clock ticking, calm, no music', dur: 22, loop: true },
  quake:     { prompt: 'deep earthquake rumble with stones cracking', dur: 4 },
  wave:      { prompt: 'huge ocean wave crashing down', dur: 3 },
  boom:      { prompt: 'massive distant volcanic eruption boom, rumble', dur: 4 },
  bubbles:   { prompt: 'deep underwater bubbles rising slowly', dur: 3 },
  page:      { prompt: 'old paper card flipping onto a wooden table, single soft paper sound', dur: 1.5 },
  hmm:       { prompt: 'curious mysterious short sting, soft chime', dur: 2 },
  title_hit: { prompt: 'cinematic mystery title hit, deep boom with underwater shimmer', dur: 4 },
};

export const MUSIC = {
  m_mystery: 'mysterious documentary underscore, soft harp and low pads, ancient and curious, no vocals',
  m_epic:    'epic cinematic underscore, big drums and choir pads, grandeur of a lost civilisation, no vocals',
  m_doom:    'dark dramatic cinematic underscore, low brass and drums, catastrophe, no vocals',
  m_doc:     'neutral documentary underscore, soft pulse, light hand percussion and warm pads, curious and thoughtful, no vocals',
};

const A = (id, x, y, s = 1.5, o = {}) => ({ id, x, y, s, ...o });
const S = (loc, spec, ...lines) => ({ loc, ...spec, lines });
const plato = (t) => ({ t, who: 'plato' });
const geo = (t) => ({ t, who: 'geo' });
const yt = (t) => ({ t, who: 'youtuber' });

export const SHOTS = [
  // ================= HOOK =================
  S('atlantis', { cam: { z: [1.0, 1.1], f: [960, 650] }, music: 'm_epic', amb: 'amb_sea' },
    'เมืองที่สร้างเป็นวงแหวนของแผ่นดินและน้ำ มีวิหารทองคำอยู่ตรงกลาง', 'อาณาจักรที่ยิ่งใหญ่ที่สุดในตำนาน ที่จมหายไปใต้ทะเลในวันและคืนเดียว', 'แอตแลนติส มีจริงหรือเปล่า'),
  S('black', { title: true, hold: 3.5, sfx: [{ id: 'title_hit', at: 0 }] }),

  // ================= CH1: PLATO =================
  S('card', { rule: ['ใครเล่าเรื่องนี้?', 'มีแหล่งเดียว\nคือเพลโต'], sfx: [{ id: 'page', at: 0 }], hold: 2.0, music: 'm_mystery' }),
  S('academy', { cam: { z: [1.0, 1.08] }, amb: 'amb_greek', actors: [A('plato', 760, 1080, 1.3, { armR: 'point' }), A('student', 1150, 1080, 1.15, { flip: true })] },
    'เรื่องแอตแลนติส มาจากหนังสือสองเล่มของเพลโต นักปรัชญากรีก ที่เขียนไว้ราว 360 ปีก่อนคริสตกาล', plato('ไกลออกไปเลยเสาแห่งเฮอร์คิวลีส มีเกาะใหญ่ชื่อแอตแลนติส'), 'ก่อนหน้าเพลโต ไม่มีบันทึกไหนพูดถึงแอตแลนติสเลย'),
  S('med', { cam: { z: [1.0, 1.06] }, amb: 'amb_map' },
    'เสาแห่งเฮอร์คิวลีส คือช่องแคบยิบรอลตาร์ ทางออกจากทะเลเมดิเตอร์เรเนียนสู่มหาสมุทรแอตแลนติก', 'เพลโตเล่าว่า แอตแลนติสเป็นมหาอำนาจทางทะเล เคยยกทัพมาบุกกรีกและอียิปต์', 'แต่ถูกชาวเอเธนส์โบราณต้านไว้ได้'),
  S('atlantis_sink', { cam: { z: [1.0, 1.1], f: [960, 700] }, music: 'm_doom', amb: 'amb_storm', sfx: [{ id: 'quake', at: 0.5, vol: 0.5 }, { id: 'wave', at: 3.5, vol: 0.5 }] },
    'จากนั้นก็เกิดแผ่นดินไหวและน้ำท่วมใหญ่', 'แอตแลนติสจมหายไปใต้ทะเล ภายในวันและคืนเดียว', 'เพลโตบอกว่าเหตุการณ์นี้เกิดขึ้น เก้าพันปีก่อนยุคของโซลอน นักปราชญ์ที่ได้ยินเรื่องนี้มาจากนักบวชอียิปต์'),

  // ================= CH2: MAINSTREAM VIEW =================
  S('card', { rule: ['นักวิชาการส่วนใหญ่ว่า', 'นิทานสอนใจ\nไม่ใช่ประวัติศาสตร์'], sfx: [{ id: 'page', at: 0 }, { id: 'hmm', at: 0.6, vol: 0.4 }], hold: 2.0, music: 'm_doc' }),
  S('academy', { cam: { z: [1.04, 1.12], f: [900, 700] }, amb: 'amb_greek', actors: [A('plato', 900, 1080, 1.3)] },
    'นักประวัติศาสตร์และนักปรัชญาส่วนใหญ่ เชื่อว่าเพลโตแต่งเรื่องแอตแลนติสขึ้นเพื่อสอนแนวคิด', 'เมืองที่ร่ำรวยและหยิ่งผยอง สุดท้ายก็ถูกลงโทษ เป็นเหมือนนิทานอุปมา', 'เพลโตใช้วิธีนี้บ่อยในงานเขียนของเขา และเก้าพันปีก่อนยุคนั้น ก็ยังไม่มีเมืองหรือกองเรือแบบที่เขาบรรยายอยู่จริง'),
  S('atlantis', { cam: { z: [1.04, 1.12] }, amb: 'amb_sea', actors: [A('donnelly', 700, 1080, 1.25, { armR: 'point' })] },
    'แต่เรื่องนี้กลับดังขึ้นมาอีกครั้งในปี 1882 เมื่อนักเขียนชาวอเมริกันตีพิมพ์หนังสือ อ้างว่าแอตแลนติสมีจริง', 'และเป็นต้นกำเนิดของอารยธรรมทั่วโลก', 'นักวิชาการไม่ยอมรับข้อเสนอนี้ แต่มันก็ทำให้คนทั้งโลกเริ่มออกตามหาแอตแลนติส'),

  // ================= CH3: SANTORINI =================
  S('card', { rule: ['ทฤษฎีที่ 1', 'ภูเขาไฟซานโตรินี'], sfx: [{ id: 'page', at: 0 }], hold: 2.0, music: 'm_mystery' }),
  S('santorini_erupt', { cam: { z: [1.0, 1.1], f: [960, 500] }, music: 'm_doom', amb: 'amb_storm', sfx: [{ id: 'boom', at: 0.4, vol: 0.6 }] },
    'ราว 3,600 ปีก่อน ภูเขาไฟบนเกาะเธอรา หรือซานโตรินีในปัจจุบัน ระเบิดครั้งใหญ่ที่สุดครั้งหนึ่งในประวัติศาสตร์มนุษย์', 'ใจกลางเกาะยุบลงไปในทะเล', 'ช่วงเวลานั้นตรงกับยุครุ่งเรืองของอารยธรรมมิโนอัน บนเกาะครีตที่อยู่ใกล้ ๆ'),
  S('santorini', { cam: { z: [1.0, 1.08] }, music: 'm_doc', amb: 'amb_sea', actors: [A('geo', 1400, 1080, 1.2, { flip: true, armR: 'point' })] },
    'นักวิชาการบางคนเสนอว่า ความทรงจำเรื่องเกาะที่จมหายไปนี้ อาจเป็นแรงบันดาลใจให้เพลโต', geo('เกาะวันนี้เป็นรูปวงแหวน มีทะเลอยู่ตรงกลาง คล้ายเมืองวงแหวนในตำนาน'), 'แต่ฝ่ายที่ไม่เห็นด้วยชี้ว่า ทั้งขนาด ตำแหน่ง และเวลา ไม่ตรงกับที่เพลโตบรรยายไว้เลย'),

  // ================= CH4: RICHAT =================
  S('card', { rule: ['ทฤษฎีที่ 2', 'ดวงตาแห่งซาฮารา'], sfx: [{ id: 'page', at: 0 }, { id: 'hmm', at: 0.6, vol: 0.4 }], hold: 2.0, music: 'm_mystery' }),
  S('richat', { cam: { z: [1.0, 1.12], f: [960, 540] }, amb: 'amb_desert', actors: [A('youtuber', 300, 1080, 1.2, { armR: 'point' })] },
    'ในทะเลทรายของประเทศมอริเตเนีย มีรอยวงแหวนซ้อนกันกว้างราวสี่สิบกิโลเมตร เรียกว่า โครงสร้างริชาต', yt('นี่ไง เมืองวงแหวนของแอตแลนติส'), 'ทฤษฎีนี้ดังมากในอินเทอร์เน็ต'),
  S('richat', { cam: { z: [1.04, 1.1], f: [1200, 600] }, amb: 'amb_desert', actors: [A('geo', 1500, 1080, 1.2, { flip: true })] },
    geo('แต่นักธรณีวิทยาอธิบายว่า วงแหวนนี้เกิดจากหินที่ถูกดันโป่งขึ้นมา แล้วถูกกัดเซาะเป็นเวลาหลายสิบล้านปี'), 'และยังไม่เคยพบซากเมือง ท่าเรือ หรือสิ่งก่อสร้างของมนุษย์ที่นั่นเลย'),

  // ================= CH5: THE ATLANTIC =================
  S('card', { rule: ['ทฤษฎีที่ 3', 'ใต้มหาสมุทรแอตแลนติก'], sfx: [{ id: 'page', at: 0 }], hold: 2.0 }),
  S('atlantis_sink', { cam: { z: [1.04, 1.12], f: [960, 800] }, dof: true, amb: 'amb_storm', sfx: [{ id: 'bubbles', at: 0.6, vol: 0.4 }], actors: [A('geo', 1400, 1080, 1.2, { flip: true })] },
    'บางคนเชื่อว่าแอตแลนติสจมอยู่กลางมหาสมุทรแอตแลนติก ตามที่เพลโตเขียนไว้ตรง ๆ', geo('แต่การสำรวจพื้นทะเลพบว่า กลางมหาสมุทรคือแนวเทือกเขาใต้ทะเล ที่แผ่นเปลือกโลกค่อย ๆ แยกออก ไม่ใช่ทวีปที่จมลงไป'), 'จนถึงวันนี้ จึงยังไม่มีหลักฐานทางวิทยาศาสตร์ ที่ยืนยันว่าแอตแลนติสมีอยู่จริง'),

  // ================= OUTRO =================
  S('atlantis', { cam: { z: [1.06, 1.16], f: [960, 650] }, music: 'm_epic', amb: 'amb_sea' },
    'แอตแลนติสอาจเป็นเพียงนิทานของนักปรัชญาคนหนึ่ง', 'แต่มันกลายเป็นเรื่องที่คนตามหามากว่าสองพันปี ทั้งในหนังสือ หนัง และเกม', 'บางที สิ่งที่ทำให้แอตแลนติสอยู่รอด ก็คือจินตนาการของเราเอง'),
  S('card', { endcard: true, hold: 1.0 },
    'คุณคิดว่าแอตแลนติสมีจริงไหม', 'หรือเชื่อทฤษฎีไหนมากที่สุด คอมเมนต์บอกกันหน่อย'),
  S('black', { hold: 3, sfx: [{ id: 'bubbles', at: 0.3, vol: 0.3 }] }),
];
