// Episode 34: "ม้าไม้เมืองทรอย จริงหรือแค่ตำนาน" — war/legend explainer (non-graphic).
// Tells the legend (Homer, Virgil), then the archaeology of Hisarlik and the theories about the horse, from both sides. Sources: publish/ep34/youtube.md.

export const META = {
  title: 'ม้าไม้เมืองทรอย จริงหรือแค่ตำนาน',
  disclaimer: 'เรียบเรียงจากมหากาพย์กรีกโบราณ งานโบราณคดี และงานศึกษาสมัยใหม่ หลายประเด็นยังถกเถียงกันอยู่',
  endcard: ['คุณคิดว่าม้าไม้', 'มีจริงไหม?'],
  fps: 30,
};

export const SFX = {
  amb_plain: { prompt: 'windy ancient plain near the sea, distant waves, banners flapping, no music', dur: 22, loop: true },
  amb_city:  { prompt: 'ancient city festival at night, distant music and laughter, crackling torches, no music', dur: 22, loop: true },
  amb_night: { prompt: 'silent ancient city at night, crickets, soft wind, very calm, no music', dur: 22, loop: true },
  amb_beach: { prompt: 'empty beach at dawn, gentle waves, gulls, smoke crackle far away, no music', dur: 22, loop: true },
  amb_dig:   { prompt: 'archaeological dig site, trowels scraping, wind, cicadas, distant voices, no music', dur: 22, loop: true },
  amb_map:   { prompt: 'quiet study room, soft paper rustle, distant clock ticking, calm, no music', dur: 22, loop: true },
  wood:      { prompt: 'huge wooden structure creaking and rolling on wooden wheels', dur: 4 },
  hammer:    { prompt: 'carpenters hammering and sawing wood', dur: 4 },
  gate:      { prompt: 'massive wooden city gate opening slowly, deep creak', dur: 4 },
  cheer:     { prompt: 'crowd of people cheering and celebrating', dur: 4 },
  hatch:     { prompt: 'small wooden trapdoor opening quietly, rope sliding', dur: 3 },
  horn:      { prompt: 'ancient war horn blowing one long low note', dur: 4 },
  trowel:    { prompt: 'archaeologist trowel scraping soil and a brush', dur: 3 },
  unroll:    { prompt: 'old paper map unrolled on a wooden table', dur: 2 },
  page:      { prompt: 'old paper card flipping onto a wooden table, single soft paper sound', dur: 1.5 },
  hmm:       { prompt: 'curious mysterious short sting, soft chime', dur: 2 },
  epic_hit:  { prompt: 'epic cinematic title hit, deep drum boom with wooden creak and brass swell', dur: 4 },
};

export const MUSIC = {
  m_epic:    'epic cinematic ancient war theme, big drums, low brass and strings, heroic and tense, Greek flavour, no vocals',
  m_ancient: 'ancient Greek instrumental, lyre and frame drum with soft strings, stately and mysterious, no vocals',
  m_tense:   'tense dark cinematic underscore, low pulsing strings and soft drum, suspense at night, no vocals',
  m_doc:     'neutral documentary underscore, soft pulse, light hand percussion and warm pads, curious and thoughtful, no vocals',
  m_hope:    'rising hopeful orchestral swell, warm brass over strings, no vocals',
};

const A = (id, x, y, s = 1.5, o = {}) => ({ id, x, y, s, ...o });
const S = (loc, spec, ...lines) => ({ loc, ...spec, lines });
const row = (ids, x0, n, step, y, s, o = {}, walk = 0) => Array.from({ length: n }, (_, i) => {
  const x = x0 + i * step, yy = y + (i % 2) * 14;
  return A(Array.isArray(ids) ? ids[i % ids.length] : ids, walk ? [x, x + walk] : x, yy, s, { walk: !!walk, ...o });
});
const GR = (lon, lat) => [Math.round((lon - 19) * 175), Math.round((42 - lat) * 154)];
const route = (pts, o = {}) => ({ type: 'route', pts, depth: 1, ...o });
const onMap = (id, [x, y], o = {}) => A(id, x, y + 8, 0.42, o);
const C = { mycenae: GR(22.75, 37.73), troy: GR(26.24, 39.96), athens: GR(23.73, 37.98) };
const R_SAIL = [C.mycenae, GR(23.6, 37.5), GR(24.8, 38.3), GR(25.5, 39.3), C.troy];
const ody = (t) => ({ t, who: 'odysseus' });
const arch = (t) => ({ t, who: 'arch' });

export const SHOTS = [
  // ================= HOOK =================
  S('troy_horse', { cam: { z: [1.0, 1.1], f: [1100, 600] }, music: 'm_epic', amb: 'amb_plain', sfx: [{ id: 'wood', at: 1.0, vol: 0.5 }],
    actors: [...row(['trojan', 'trojan2'], 160, 4, 150, 1070, 1.0, { eyes: 'wide', mouth: 'o' })] },
    'ม้าไม้ตัวมหึมา ถูกทิ้งไว้หน้ากำแพงเมืองทรอย', 'ชาวเมืองลากมันเข้าไปฉลองชัยชนะ โดยไม่รู้ว่าข้างในมีอะไรซ่อนอยู่', 'นี่คือหนึ่งในเรื่องเล่าที่ดังที่สุดในโลก แต่มันเกิดขึ้นจริงหรือเปล่า'),
  S('black', { title: true, hold: 3.5, sfx: [{ id: 'epic_hit', at: 0 }] }),

  // ================= CH1: THE WAR =================
  S('card', { rule: ['สงครามทรอย', 'สิบปีที่ตีเมือง\nไม่แตก'], sfx: [{ id: 'page', at: 0 }], hold: 2.0, music: 'm_ancient' }),
  S('greece_troy', { cam: { z: [1.0, 1.06] }, amb: 'amb_map', sfx: [{ id: 'unroll', at: 0.2, vol: 0.5 }],
    props: [route(R_SAIL, { from: 0.03, to: 0.98, color: '#b23a2a' })], actors: [onMap('greek', C.mycenae), onMap('trojan', C.troy, { flip: true })] },
    'ตามตำนานกรีก เจ้าชายปารีสแห่งทรอย พาเฮเลน ราชินีของสปาร์ตา หนีกลับเมืองทรอย', 'กองทัพกรีกจึงล่องเรือข้ามทะเลอีเจียน ไปล้อมเมืองทรอย ที่อยู่ในประเทศตุรกีปัจจุบัน'),
  S('troy', { cam: { z: [1.0, 1.08] }, amb: 'amb_plain', sfx: [{ id: 'horn', at: 0.6, vol: 0.4 }],
    actors: [...row(['greek', 'greek2'], 260, 6, 150, 1070, 1.0)] },
    'แต่กำแพงเมืองทรอยสูงและหนาจนไม่มีใครตีแตก', 'สงครามลากยาวไปนานถึงสิบปี', 'มหากาพย์อีเลียดของโฮเมอร์ เล่าเรื่องช่วงหนึ่งของสงครามนี้ แต่จบก่อนที่จะถึงเรื่องม้าไม้ด้วยซ้ำ'),

  // ================= CH2: THE TRICK =================
  S('card', { rule: ['แผนม้าไม้', 'กลอุบาย\nของโอดิสเซียส'], sfx: [{ id: 'page', at: 0 }, { id: 'hmm', at: 0.6, vol: 0.4 }], hold: 2.0, music: 'm_tense' }),
  S('troy_beach', { cam: { z: [1.0, 1.08] }, amb: 'amb_beach', sfx: [{ id: 'hammer', at: 0.5, vol: 0.45 }],
    actors: [A('odysseus', 500, 1080, 1.25, { armR: 'point' }), A('greek', 300, 1070, 1.0)] },
    'เรื่องม้าไม้ถูกเล่าไว้ในมหากาพย์โอดิสซีย์ และเล่าละเอียดที่สุดในวรรณกรรมโรมันเรื่องอีนีอิด', 'โอดิสเซียส แม่ทัพกรีกผู้เจ้าเล่ห์ คิดแผนให้สร้างม้าไม้ขนาดยักษ์', ody('ซ่อนทหารไว้ในท้องม้า แล้วทำทีเป็นถอยทัพกลับบ้าน')),
  S('troy_horse', { cam: { z: [1.04, 1.12], f: [1000, 600] }, amb: 'amb_plain', sfx: [{ id: 'gate', at: 0.6, vol: 0.5 }, { id: 'cheer', at: 4.0, vol: 0.45 }],
    actors: [...row(['trojan', 'trojan2'], 160, 4, 150, 1070, 1.0, { eyes: 'happy', mouth: 'smile' })] },
    'เช้าวันต่อมา ชาวทรอยพบว่าค่ายกรีกว่างเปล่า เหลือแต่ม้าไม้ตัวใหญ่', 'แม้จะมีบางคนเตือนว่าเป็นกับดัก แต่ชาวเมืองก็เชื่อว่ามันเป็นของถวายเทพเจ้า', 'พวกเขาลากม้าเข้าเมือง แล้วฉลองกันจนดึก'),
  S('troy_horse_night', { cam: { z: [1.04, 1.14], f: [1000, 600] }, music: 'm_tense', amb: 'amb_night', sfx: [{ id: 'hatch', at: 1.0, vol: 0.5 }, { id: 'horn', at: 5.0, vol: 0.4 }],
    actors: [A('greek', [700, 500], 1070, 1.0, { walk: true }), A('greek2', [800, 600], 1080, 1.0, { walk: true })] },
    'คืนนั้น เมื่อเมืองหลับใหล ทหารกรีกที่ซ่อนอยู่ในม้า ก็แอบลงมาเปิดประตูเมือง', 'ทัพกรีกที่ซ่อนอยู่หลังเกาะใกล้ ๆ ล่องเรือกลับมา', 'และเมืองที่ตีไม่แตกมาสิบปี ก็แตกในคืนเดียว'),

  // ================= CH3: WAS TROY REAL? =================
  S('card', { rule: ['ทรอยมีจริงไหม?', 'คำตอบอยู่ใต้ดิน\nในตุรกี'], sfx: [{ id: 'page', at: 0 }], hold: 2.0, music: 'm_doc' }),
  S('troy_ruins', { cam: { z: [1.0, 1.08] }, amb: 'amb_dig', sfx: [{ id: 'trowel', at: 0.6, vol: 0.45 }],
    actors: [A('schliemann', 900, 1080, 1.25, { armR: 'point', eyes: 'happy' })] },
    'นานหลายร้อยปี คนส่วนใหญ่เชื่อว่าทรอยเป็นแค่เมืองในนิทาน', 'จนปี 1870 นักธุรกิจชาวเยอรมันชื่อไฮน์ริช ชลีมันน์ มาขุดเนินดินชื่อฮิสซาร์ลิกในตุรกี', 'และพบซากเมืองโบราณซ้อนกันอยู่หลายชั้น'),
  S('troy_ruins', { cam: { z: [1.04, 1.12], f: [960, 700] }, amb: 'amb_dig', actors: [A('arch', 960, 1080, 1.25, { armR: 'point' })] },
    'นักโบราณคดียุคหลังพบว่า มีเมืองสร้างทับกันอย่างน้อยเก้าชั้น ตลอดหลายพันปี', 'ชั้นที่ตรงกับยุคสงครามทรอย คือราว 1200 ปีก่อนคริสตกาล มีร่องรอยไฟไหม้และการทำลาย', arch('แต่ชลีมันน์ขุดเร็วและลึกเกินไป จนทำลายหลักฐานไปบางส่วน และสมบัติที่เขาเรียกว่าสมบัติของกษัตริย์ทรอย ความจริงเก่ากว่ายุคนั้นเป็นพันปี')),
  S('troy_ruins', { cam: { z: [1.0, 1.06] }, amb: 'amb_dig', actors: [A('arch', 700, 1080, 1.2)] },
    'เอกสารของชาวฮิตไทต์ จักรวรรดิใหญ่ในตุรกีสมัยนั้น ยังกล่าวถึงเมืองชื่อวิลูซา', 'ซึ่งนักวิชาการหลายคนเชื่อว่าคือชื่อเดียวกับอีลิออส หรือทรอยในภาษากรีก', 'วันนี้ซากเมืองทรอยจึงได้เป็นมรดกโลก แต่จะมีสงครามแบบในมหากาพย์จริงหรือไม่ ยังเถียงกันอยู่'),

  // ================= CH4: THE HORSE =================
  S('card', { rule: ['แล้วม้าไม้ล่ะ?', 'สามทฤษฎี\nที่นักวิชาการเสนอ'], sfx: [{ id: 'page', at: 0 }, { id: 'hmm', at: 0.6, vol: 0.4 }], hold: 2.0, music: 'm_ancient' }),
  S('troy', { cam: { z: [1.0, 1.08] }, amb: 'amb_plain', actors: [A('arch', 400, 1080, 1.2, { armR: 'point' })] },
    'ยังไม่เคยมีใครขุดพบหลักฐานของม้าไม้เลย นักวิชาการจึงเสนอคำอธิบายไว้หลายแบบ', 'แบบแรก ม้าไม้อาจเป็นภาษาเปรียบเปรยของเครื่องกระทุ้งกำแพง ที่หุ้มด้วยหนังม้าเปียกกันไฟ', 'แบบที่สอง อาจหมายถึงแผ่นดินไหว เพราะโพไซดอน เทพแห่งแผ่นดินไหว ก็เป็นเทพแห่งม้าด้วย ทำให้กำแพงพังลง'),
  S('troy_night', { cam: { z: [1.04, 1.12], f: [960, 500] }, dof: true, amb: 'amb_night', actors: [A('homer', 960, 1080, 1.25)] },
    'และแบบที่สาม ม้าไม้อาจเป็นเรื่องที่กวีแต่งขึ้นล้วน ๆ เพื่อให้เรื่องเล่าสนุกขึ้น', 'เพราะมหากาพย์เหล่านี้ถูกเล่าปากต่อปาก และถูกเขียนลงหลายร้อยปีหลังเหตุการณ์', 'ทุกทฤษฎีมีคนเชื่อ แต่ยังไม่มีแบบไหนพิสูจน์ได้'),

  // ================= OUTRO =================
  S('troy_beach', { cam: { z: [1.0, 1.1], f: [1100, 600] }, music: 'm_hope', amb: 'amb_beach', actors: [A('tourist', 500, 1080, 1.2, { eyes: 'wide', mouth: 'o' })] },
    'ทุกวันนี้ ที่แหล่งโบราณคดีทรอย และในเมืองชานัคคาเล ประเทศตุรกี มีม้าไม้จำลองตัวใหญ่ให้คนมาถ่ายรูป', 'และคำว่าม้าโทรจัน ยังถูกใช้เรียกโปรแกรมอันตรายในคอมพิวเตอร์ ที่แอบซ่อนตัวมาในรูปของของขวัญ', 'กลอุบายเมื่อสามพันปีก่อน ยังอยู่กับเรามาจนถึงทุกวันนี้'),
  S('card', { endcard: true, hold: 1.0 },
    'คุณคิดว่าม้าไม้มีจริงไหม', 'หรือเชื่อทฤษฎีไหนมากที่สุด คอมเมนต์บอกกันหน่อย'),
  S('black', { hold: 3, sfx: [{ id: 'wood', at: 0.3, vol: 0.3 }] }),
];
