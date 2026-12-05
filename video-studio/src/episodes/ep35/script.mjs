// Episode 35: "ผาแดงนางไอ่ ตำนานบั้งไฟและหนองหาน" — Isan legend explainer (non-graphic).
// Tells the widely known version; notes that two lakes claim the story and that tellings differ. Sources: publish/ep35/youtube.md.

export const META = {
  title: 'ผาแดงนางไอ่',
  disclaimer: 'เรียบเรียงจากตำนานพื้นบ้านอีสานที่เล่าต่อกันมา รายละเอียดแต่ละท้องถิ่นและแต่ละสำนวนอาจต่างกัน',
  endcard: ['ถ้าคุณเป็นนางไอ่', 'จะเลือกใคร?'],
  fps: 30,
};

export const SFX = {
  amb_town:  { prompt: 'ancient Southeast Asian town by day, birds, chickens, wooden carts, gentle chatter, no music', dur: 22, loop: true },
  amb_fest:  { prompt: 'village festival in Isan, crowd cheering, khaen mouth organ and drums in the distance, no music', dur: 22, loop: true },
  amb_forest:{ prompt: 'tropical forest by day, birds, rustling leaves, insects, no music', dur: 22, loop: true },
  amb_storm: { prompt: 'violent night storm, heavy rain, thunder rumbling, rushing flood water, no music', dur: 22, loop: true },
  amb_lake:  { prompt: 'calm lake today, gentle water, birds, light wind through reeds, no music', dur: 22, loop: true },
  rocket:    { prompt: 'bamboo rocket launching with a long loud whoosh and crackle, crowd cheering', dur: 4 },
  fizzle:    { prompt: 'firework fizzling out with a sad sputter, crowd groaning', dur: 3 },
  bell:      { prompt: 'tiny gold bell jingling softly, magical', dur: 2 },
  thunder:   { prompt: 'loud thunder crack followed by rolling rumble', dur: 4 },
  rumble:    { prompt: 'deep earth rumble and water surging, ground collapsing slowly', dur: 4 },
  hooves:    { prompt: 'horse galloping fast through rain', dur: 3 },
  magic:     { prompt: 'magical shimmer, transformation sound with soft chime', dur: 3 },
  page:      { prompt: 'old paper card flipping onto a wooden table, single soft paper sound', dur: 1.5 },
  hmm:       { prompt: 'curious mysterious short sting, soft chime', dur: 2 },
  title_hit: { prompt: 'cinematic title hit, deep drum with khaen chord and rocket whoosh', dur: 4 },
};

export const MUSIC = {
  m_legend: 'Isan folk legend music, khaen mouth organ and phin lute with soft drums, storytelling and wistful, no vocals',
  m_fest:   'festive Isan folk music, fast khaen and drums, joyful and lively, no vocals',
  m_dark:   'dark ominous cinematic underscore, low drums and drones, a storm approaching, no vocals',
  m_doc:    'neutral documentary underscore, soft pulse, light hand percussion and warm pads, curious and thoughtful, no vocals',
  m_sad:    'mournful Isan phin melody over soft strings, slow, loss and reflection, no vocals',
};

const A = (id, x, y, s = 1.5, o = {}) => ({ id, x, y, s, ...o });
const S = (loc, spec, ...lines) => ({ loc, ...spec, lines });
const P = (type, x, y, s = 1, o = {}) => ({ type, x, y, s, ...o });
const guide = (t) => ({ t, who: 'guide' });

export const SHOTS = [
  // ================= HOOK =================
  S('nonghan_flood', { cam: { z: [1.0, 1.1], f: [1200, 700] }, music: 'm_dark', amb: 'amb_storm', sfx: [{ id: 'thunder', at: 0.5, vol: 0.5 }, { id: 'rumble', at: 4.0, vol: 0.45 }] },
    'คืนหนึ่งในตำนานอีสาน ฟ้าผ่า ฝนกระหน่ำ แผ่นดินทั้งเมืองค่อย ๆ ถล่มลง', 'เช้าวันรุ่งขึ้น เมืองทั้งเมืองหายไป เหลือเพียงหนองน้ำกว้างใหญ่', 'ทุกอย่างเริ่มต้นจาก ความรัก บั้งไฟ และกระรอกเผือกตัวเดียว'),
  S('black', { title: true, hold: 3.5, sfx: [{ id: 'title_hit', at: 0 }] }),

  // ================= CH1: NANG AI =================
  S('card', { rule: ['นางไอ่คำ', 'หญิงงามที่สุด\nแห่งเมืองชะธีตา'], sfx: [{ id: 'page', at: 0 }], hold: 2.0, music: 'm_legend' }),
  S('nonghan_town', { cam: { z: [1.0, 1.08] }, amb: 'amb_town', actors: [A('khom', 700, 1080, 1.25), A('nangai', 1100, 1080, 1.2, { flip: true })] },
    'ตำนานเล่าว่า เมืองชะธีตามีเจ้าเมืองชื่อพระยาขอม และมีลูกสาวชื่อนางไอ่คำ', 'ความงามของนางเลื่องลือไปทั่วแผ่นดิน จนถึงเมืองมนุษย์และเมืองบาดาล'),
  S('nonghan_town', { cam: { z: [1.04, 1.12], f: [960, 700] }, amb: 'amb_town', actors: [A('phadaeng', 800, 1080, 1.25, { armR: 'wave' }), A('nangai', 1150, 1080, 1.2, { flip: true })] },
    'ท้าวผาแดง เจ้าชายหนุ่มแห่งเมืองผาโพง เดินทางมาพบนาง และทั้งคู่ก็รักกัน'),
  S('croc_cave', { cam: { z: [1.0, 1.08] }, amb: 'amb_forest', sfx: [{ id: 'magic', at: 0.5, vol: 0.4 }], actors: [A('phangkhi', 960, 1080, 1.3)] },
    'แต่ใต้บาดาล ยังมีอีกคนที่หลงรักนาง คือท้าวภังคี โอรสของพญานาค', 'บางสำนวนเล่าว่า ภังคีกับนางไอ่เคยผูกพันกันมาตั้งแต่ชาติก่อน'),

  // ================= CH2: ROCKET CONTEST =================
  S('card', { rule: ['ศึกบั้งไฟ', 'ใครชนะ\nได้แต่งงานกับนางไอ่'], sfx: [{ id: 'page', at: 0 }, { id: 'hmm', at: 0.6, vol: 0.4 }], hold: 2.0, music: 'm_fest' }),
  S('bangfai', { cam: { z: [1.0, 1.08] }, amb: 'amb_fest', actors: [A('khom', 400, 1080, 1.2, { armR: 'point' }), A('villager', 1500, 1080, 1.05, { flip: true })] },
    'พระยาขอมจัดงานบุญบั้งไฟ ชวนเจ้าเมืองต่าง ๆ มาแข่งจุดบั้งไฟ', 'ใครบั้งไฟขึ้นสูงที่สุด จะได้แต่งงานกับนางไอ่'),
  S('bangfai_launch', { cam: { z: [1.0, 1.1], f: [1200, 500] }, amb: 'amb_fest', sfx: [{ id: 'rocket', at: 0.4, vol: 0.6 }],
    actors: [A('villager', 400, 1080, 1.05, { eyes: 'wide', mouth: 'o' }), A('villager2', 600, 1080, 1.0, { eyes: 'wide', mouth: 'o' })] },
    'บั้งไฟของเมืองต่าง ๆ พุ่งขึ้นฟ้าทีละลูก ชาวเมืองโห่ร้องกันทั้งงาน'),
  S('bangfai_fail', { cam: { z: [1.04, 1.12], f: [800, 700] }, amb: 'amb_fest', sfx: [{ id: 'fizzle', at: 0.4, vol: 0.5 }],
    actors: [A('phadaeng', 1200, 1080, 1.25, { flip: true, eyes: 'wide', mouth: 'o', sweat: true }), A('khom', 1550, 1080, 1.2, { flip: true, eyes: 'worried', mouth: 'frown' })] },
    'แต่บั้งไฟของท้าวผาแดงจุดไม่ขึ้น', 'และบั้งไฟของพระยาขอมเอง ก็ไม่ขึ้นเหมือนกัน', 'การแข่งขันจึงไม่มีผู้ชนะ และงานแต่งงานก็ต้องเลื่อนออกไป'),

  // ================= CH3: WHITE SQUIRREL =================
  S('card', { rule: ['กระรอกเผือก', 'ที่ผูกกระดิ่งทองคำ'], sfx: [{ id: 'page', at: 0 }, { id: 'bell', at: 0.6, vol: 0.4 }], hold: 2.0, music: 'm_legend' }),
  S('forest', { cam: { z: [1.0, 1.1], f: [1200, 800] }, amb: 'amb_forest', sfx: [{ id: 'magic', at: 0.3, vol: 0.4 }, { id: 'bell', at: 2.5, vol: 0.4 }],
    props: [P('squirrel', 1150, 940, 1.8, { depth: 1 })], actors: [A('nangai', 650, 1080, 1.2, { eyes: 'happy', mouth: 'smile', armR: 'point' })] },
    'ภังคีอยากเห็นหน้านางไอ่ จึงแปลงร่างเป็นกระรอกเผือก ผูกกระดิ่งทองคำไว้ที่คอ', 'นางไอ่เห็นแล้วอยากได้มาเลี้ยง จึงสั่งให้นายพรานจับกระรอกตัวนั้นมาให้'),
  S('forest', { cam: { z: [1.04, 1.12], f: [1100, 800] }, music: 'm_sad', amb: 'amb_forest', actors: [A('hunter', 700, 1080, 1.2, { armR: 'point' })] },
    'นายพรานไล่ตามกระรอกเข้าไปในป่า แต่จับเป็นไม่ได้', 'สุดท้ายกระรอกเผือกถูกนายพรานล่าจนตาย และก่อนสิ้นใจ ภังคีอธิษฐานให้เนื้อของตนมีมากพอเลี้ยงคนทั้งเมือง', 'และใครที่กินเนื้อนั้น จะต้องพบกับหายนะ'),
  S('nonghan_town', { cam: { z: [1.0, 1.08] }, amb: 'amb_town', actors: [A('villager', 600, 1080, 1.1, { eyes: 'happy', mouth: 'smile' }), A('villager2', 900, 1080, 1.05), A('nangai', 1300, 1080, 1.2, { flip: true, eyes: 'worried' })] },
    'เนื้อกระรอกถูกแจกไปทั่วเมือง ชาวบ้านเกือบทุกบ้านได้กิน', 'มีเพียงไม่กี่คนที่ไม่ได้กิน โดยเฉพาะหญิงม่ายคนหนึ่ง ที่ไม่ได้รับแจกเพราะไม่มีใครนึกถึง'),

  // ================= CH4: THE FLOOD =================
  S('card', { rule: ['คืนที่เมืองล่ม', 'พญานาคขึ้นมา\nทวงแค้น'], sfx: [{ id: 'page', at: 0 }, { id: 'thunder', at: 0.6, vol: 0.4 }], hold: 2.0, music: 'm_dark' }),
  S('nonghan_flood', { cam: { z: [1.0, 1.1], f: [1300, 700] }, amb: 'amb_storm', sfx: [{ id: 'rumble', at: 0.5, vol: 0.55 }, { id: 'thunder', at: 3.0, vol: 0.5 }] },
    'คืนนั้น พญานาคผู้เป็นพ่อของภังคี พาบริวารขึ้นมาจากบาดาล', 'แผ่นดินทั้งเมืองค่อย ๆ ทรุดจมลงใต้น้ำ', 'ตำนานเล่าว่า บ้านของหญิงม่ายที่ไม่ได้กินเนื้อกระรอก เป็นที่เดียวที่ไม่จมลงไป'),
  S('forest_night', { cam: { z: [1.0, 1.1] }, amb: 'amb_storm', sfx: [{ id: 'hooves', at: 0.3, vol: 0.5 }],
    actors: [A('phadaeng', [400, 1200], 1080, 1.2, { walk: true, eyes: 'determined' }), A('nangai', [250, 1050], 1080, 1.1, { walk: true, eyes: 'wide', mouth: 'o' })] },
    'ท้าวผาแดงควบม้ามารับนางไอ่ หนีฝ่าพายุออกจากเมือง', 'แต่ระหว่างทาง นางไอ่พลัดตกลงไปในน้ำ และหายไปกับเมืองที่ล่มสลาย', 'ท้าวผาแดงรอดกลับไปได้ แต่ก็ตรอมใจจนสิ้นชีวิตในเวลาต่อมา'),

  // ================= CH5: TODAY =================
  S('card', { rule: ['ตำนานกับของจริง', 'หนองหาน\nและบุญบั้งไฟ'], sfx: [{ id: 'page', at: 0 }], hold: 2.0, music: 'm_doc' }),
  S('nonghan', { cam: { z: [1.0, 1.08] }, amb: 'amb_lake', actors: [A('guide', 700, 1080, 1.2, { armR: 'point' })] },
    'เมืองที่ล่มในตำนาน เชื่อกันว่ากลายเป็นหนองหาน', 'ที่น่าสนใจคือ มีหนองหานสองแห่งที่ต่างก็เล่าตำนานนี้ คือหนองหานกุมภวาปีที่อุดรธานี และหนองหานที่สกลนคร', guide('บางคนเชื่อว่าเป็นที่อุดร บางคนว่าเป็นที่สกล นักคติชนมองว่าตำนานเดียวกันถูกเล่าผูกกับหลายสถานที่ ซึ่งเป็นเรื่องปกติของนิทานพื้นบ้าน')),
  S('bangfai_today', { cam: { z: [1.0, 1.1], f: [1100, 600] }, music: 'm_fest', amb: 'amb_fest', sfx: [{ id: 'rocket', at: 1.0, vol: 0.5 }],
    actors: [A('guide', 600, 1080, 1.2, { eyes: 'happy', mouth: 'smile' }), A('villager', 900, 1080, 1.05, { flip: true, eyes: 'happy', mouth: 'open' })] },
    'ส่วนบุญบั้งไฟ ยังจัดกันทุกปีในหลายจังหวัดของภาคอีสาน โดยเฉพาะที่ยโสธร ช่วงก่อนฤดูทำนา', 'ความเชื่อดั้งเดิมคือการจุดบั้งไฟขึ้นฟ้า เพื่อขอให้ฝนตกต้องตามฤดูกาล', 'ซึ่งก็มีตำนานอีกเรื่องเกี่ยวกับพญาแถน เทพแห่งฝน เล่าควบคู่กันมา'),

  // ================= OUTRO =================
  S('nonghan', { cam: { z: [1.06, 1.16], f: [960, 700] }, dof: true, music: 'm_sad', amb: 'amb_lake' },
    'ทุกวันนี้ ผิวน้ำของหนองหานสงบนิ่ง เต็มไปด้วยดอกบัว', 'แต่ใต้ความสงบนั้น ยังมีเรื่องเล่าของความรักที่ไม่สมหวัง', 'และกระรอกเผือกตัวหนึ่ง ที่เปลี่ยนทั้งเมืองให้กลายเป็นหนองน้ำ'),
  S('card', { endcard: true, hold: 1.0 },
    'ถ้าคุณเป็นนางไอ่ จะเลือกผาแดงหรือภังคี', 'แล้วคิดว่าหนองหานในตำนานคือที่ไหน คอมเมนต์บอกกันหน่อย'),
  S('black', { hold: 3, sfx: [{ id: 'bell', at: 0.3, vol: 0.35 }] }),
];
