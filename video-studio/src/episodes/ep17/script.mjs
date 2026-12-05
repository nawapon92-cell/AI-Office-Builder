// Episode 17: "ประวัติผัดไทย" — odd-facts explainer. Sources: publish/ep17/youtube.md.

export const META = {
  title: 'ผัดไทย มาจากไหน?',
  disclaimer: 'เรียบเรียงจากบทความและงานค้นคว้าด้านประวัติศาสตร์อาหาร บางประเด็นยังมีความเห็นต่างกัน',
  endcard: ['ผัดไทยของคุณ', 'ต้องใส่อะไรถึงจะใช่?'],
  fps: 30,
};

export const SFX = {
  amb_street: { prompt: 'old Bangkok street in the afternoon, distant bicycle bells, people chatting, a wok sizzling nearby, no music', dur: 22, loop: true },
  amb_dusk:   { prompt: 'Bangkok street at dusk, crickets starting, distant chatter, a wok sizzling, no music', dur: 22, loop: true },
  amb_office: { prompt: 'old government office in the 1940s, ceiling fan, distant typewriter, calm, no music', dur: 22, loop: true },
  amb_rest:   { prompt: 'cozy restaurant interior, soft chatter, cutlery clinking, warm, no music', dur: 22, loop: true },
  amb_field:  { prompt: 'Thai countryside rice fields, birds, gentle wind, distant buffalo bell, no music', dur: 22, loop: true },
  amb_river:  { prompt: 'river port, water lapping, wooden boats creaking, distant gulls, no music', dur: 22, loop: true },
  amb_table:  { prompt: 'quiet restaurant table, soft background chatter, a plate set down gently, no music', dur: 22, loop: true },
  wok:        { prompt: 'stir frying noodles in a hot wok, loud sizzle and metal spatula scraping', dur: 4 },
  plate:      { prompt: 'ceramic plate set down on a wooden table', dur: 1.5 },
  page:       { prompt: 'old paper card flipping onto a wooden table, single soft paper sound', dur: 1.5 },
  type:       { prompt: 'old typewriter typing a few lines and a carriage return bell', dur: 3 },
  radio:      { prompt: 'old 1940s radio crackle and a short tuning whistle', dur: 3 },
  pop:        { prompt: 'cheerful cartoon pop and sparkle', dur: 1.5 },
  hmm:        { prompt: 'playful curious cartoon question sting, short', dur: 2 },
  title_hit:  { prompt: 'upbeat playful documentary title hit, a wok clang with a whoosh', dur: 3 },
  cheer:      { prompt: 'small group of people cheering happily in a restaurant', dur: 3 },
};

export const MUSIC = {
  m_fun:    'playful upbeat documentary music, plucked strings and light percussion, curious and fun, no vocals',
  m_thai:   'gentle traditional Thai instrumental, khim and soft flute, calm and elegant, no vocals',
  m_old:    'warm nostalgic 1940s style music, soft brass and light swing percussion, no vocals',
  m_world:  'bright modern world music, light hand percussion and guitar, warm and happy, no vocals',
  m_think:  'curious thoughtful underscore, soft piano and pizzicato, light mystery, no vocals',
};

const A = (id, x, y, s = 1.5, o = {}) => ({ id, x, y, s, ...o });
const S = (loc, spec, ...lines) => ({ loc, ...spec, lines });

export const SHOTS = [
  // ================= HOOK =================
  S('padthai', { cam: { z: [1.0, 1.1], f: [960, 720] }, dof: true, music: 'm_fun', amb: 'amb_table', sfx: [{ id: 'plate', at: 0.3, vol: 0.6 }] },
    'ถ้าให้ชาวต่างชาติบอกชื่ออาหารไทยมาหนึ่งอย่าง หลายคนจะตอบว่า ผัดไทย', 'มันอยู่ในเมนูร้านอาหารไทยแทบทุกร้านทั่วโลก', 'แต่รู้ไหมว่า ชื่อ ผัดไทย เพิ่งเป็นที่รู้จักกันมาแค่ราว ๆ แปดสิบปีเท่านั้น'),
  S('noodle_street', { cam: { z: [1.04, 1.12], f: [1250, 700] }, amb: 'amb_street', sfx: [{ id: 'wok', at: 0.6, vol: 0.6 }], actors: [A('cookOld', 1150, 1090, 1.3, { armR: 'hold' })] },
    'แถมเรื่องเล่าที่หลายคนได้ยินบ่อยที่สุด ว่าผัดไทยถูกคิดค้นโดยรัฐบาล', 'นักประวัติศาสตร์อาหารหลายคนก็บอกว่า มันอาจไม่ได้เป็นอย่างนั้นทั้งหมด', 'วันนี้เราจะไปหาคำตอบกันว่า ผัดไทยมาจากไหนกันแน่'),
  S('black', { title: true, hold: 3.2, sfx: [{ id: 'title_hit', at: 0 }] }),

  // ================= CH1: NOODLES FROM CHINA =================
  S('card', { rule: ['ก่อนจะเป็นผัดไทย', 'เส้นก๋วยเตี๋ยว\nเดินทางมาจากไหน'], sfx: [{ id: 'page', at: 0 }, { id: 'type', at: 0.6, vol: 0.4 }], hold: 2.0, music: 'm_thai' }),
  S('river', { cam: { z: [1.0, 1.08] }, amb: 'amb_river', actors: [A('trader', 820, 1080, 1.3, { armR: 'wave' }), A('cook', 1140, 1080, 1.25, { flip: true })] },
    'เส้นก๋วยเตี๋ยวที่ทำจากแป้งข้าว เข้ามากับชาวจีนที่ค้าขายและตั้งรกรากในสยามมาตั้งแต่สมัยโบราณ', 'คำว่า ก๋วยเตี๋ยว เองก็มาจากภาษาจีนแต้จิ๋ว', 'ส่วนวิธีผัดอาหารในกระทะเหล็กร้อน ๆ ก็เป็นเทคนิคที่คนไทยรับมาจากครัวจีนเช่นกัน'),
  S('noodle_street', { cam: { z: [1.0, 1.08] }, amb: 'amb_street', sfx: [{ id: 'wok', at: 1.0, vol: 0.5 }], actors: [A('cook', 1150, 1090, 1.3, { armR: 'hold' }), A('diner', [400, 700], 1080, 1.25, { walk: true })] },
    'ก่อนจะมีชื่อผัดไทย ร้านริมทางก็ขายก๋วยเตี๋ยวผัดกันอยู่แล้ว', 'บางแบบผัดกับซีอิ๊วแบบจีน บางแบบปรุงรสด้วยวัตถุดิบท้องถิ่น', 'ซึ่งต่อมาจะกลายเป็นหน้าตาของผัดไทยที่เรารู้จัก'),

  // ================= CH2: THE GOVERNMENT CAMPAIGN =================
  S('card', { rule: ['พ.ศ. 2485', 'รัฐบาลรณรงค์\nให้คนไทยกินก๋วยเตี๋ยว'], sfx: [{ id: 'page', at: 0 }, { id: 'radio', at: 0.6, vol: 0.4 }], hold: 2.2, music: 'm_old' }),
  S('gov_room', { cam: { z: [1.0, 1.08] }, amb: 'amb_office', actors: [A('pm', 760, 1080, 1.3), A('official', 1160, 1080, 1.25, { flip: true })] },
    'ช่วงสงครามโลกครั้งที่สอง รัฐบาลของ จอมพล ป. พิบูลสงคราม มีนโยบายสร้างชาติหลายอย่าง', 'ตั้งแต่การเปลี่ยนชื่อประเทศจากสยามเป็นประเทศไทย ไปจนถึงเรื่องการแต่งกายและอาหารการกิน', 'และในปี 2485 รัฐบาลก็ออกมารณรงค์ให้คนไทยหันมากินก๋วยเตี๋ยวกันมากขึ้น'),
  S('gov_room', { cam: { z: [1.06, 1.14], f: [960, 640] }, amb: 'amb_office', sfx: [{ id: 'radio', at: 0.4, vol: 0.35 }], actors: [A('official', 960, 1080, 1.3, { armR: 'point' })] },
    'เหตุผลที่บันทึกไว้ คือก๋วยเตี๋ยวทำจากข้าวและวัตถุดิบในประเทศ เงินจะได้หมุนกลับไปถึงชาวนา', 'รัฐยังส่งเสริมให้คนหัดทำ และออกมาขายก๋วยเตี๋ยวเป็นอาชีพ', 'ช่วงนั้นข้าวยังแพง และบ้านเมืองเพิ่งเจอทั้งสงครามและน้ำท่วมใหญ่'),
  S('lablae', { cam: { z: [1.0, 1.06] }, amb: 'amb_field', actors: [A('farmer', 960, 1080, 1.3, { eyes: 'happy', armR: 'wave' })] },
    'ก๋วยเตี๋ยวจึงกลายเป็นอาหารราคาถูก หาง่าย และอิ่มท้อง', 'ร้านก๋วยเตี๋ยวผุดขึ้นมากมาย ทั้งในเมืองและต่างจังหวัด', 'และในบรรดาก๋วยเตี๋ยวทั้งหมด ก็มีเมนูหนึ่งที่ใช้คำว่า ไทย ต่อท้ายชื่อ'),

  // ================= CH3: THE DEBATE =================
  S('card', { rule: ['ปริศนา', 'จอมพล ป.\nคิดค้นผัดไทยจริงไหม?'], sfx: [{ id: 'page', at: 0 }, { id: 'hmm', at: 0.6, vol: 0.5 }], hold: 2.2, music: 'm_think' }),
  S('noodle_street_dusk', { cam: { z: [1.0, 1.08] }, amb: 'amb_dusk', sfx: [{ id: 'wok', at: 1.2, vol: 0.4 }], actors: [A('cookOld', 1150, 1090, 1.3, { armR: 'hold' }), A('diner2', 640, 1080, 1.25)] },
    'เรื่องเล่าที่แพร่หลายคือ จอมพล ป. เป็นคนคิดสูตรผัดไทยขึ้นมาเอง เพื่อเป็นอาหารประจำชาติ', 'ฝั่งที่เชื่อ ชี้ว่าช่วงเวลาตรงกับการรณรงค์ก๋วยเตี๋ยว และชื่อ ผัดไทย ก็เข้ากับยุคสร้างชาติพอดี'),
  S('noodle_street_dusk', { cam: { z: [1.06, 1.14], f: [960, 640] }, amb: 'amb_dusk', actors: [A('diner2', 760, 1080, 1.25, { eyes: 'worried', mouth: 'o' }), A('diner', 1160, 1080, 1.25, { flip: true, eyes: 'worried' })] },
    'แต่อีกฝั่งบอกว่า ยังไม่เคยพบเอกสารราชการที่ระบุสูตรผัดไทยอย่างเป็นทางการ', 'มีบทความที่อ้างคำบอกเล่าของลูกสาว จอมพล ป. ว่าท่านไม่ได้เป็นคนคิดเมนูนี้', 'นักประวัติศาสตร์บางคนจึงมองว่า รัฐบาลแค่ช่วยทำให้ก๋วยเตี๋ยวผัดแบบไทยดังขึ้น ไม่ได้ประดิษฐ์มันขึ้นมาใหม่'),
  S('noodle_street', { cam: { z: [1.0, 1.06] }, amb: 'amb_street', actors: [A('cook', 1150, 1090, 1.3, { armR: 'hold' })] },
    'อีกทฤษฎีหนึ่งเล่าว่า คำว่า ไทย ในชื่อ อาจใช้แยกให้รู้ว่า นี่คือก๋วยเตี๋ยวผัดสูตรรสไทย', 'ต่างจากผัดซีอิ๊วแบบจีน', 'คำตอบที่แน่ชัดจึงยังไม่มี ใครจะเชื่อแบบไหน ก็ลองชั่งน้ำหนักกันดู'),

  // ================= CH4: THE INGREDIENTS =================
  S('card', { rule: ['เรื่องแปลกแต่จริง', 'ผัดไทย\nมีส่วนผสมจากทั่วโลก'], sfx: [{ id: 'page', at: 0 }, { id: 'pop', at: 0.5, vol: 0.5 }], hold: 2.0, music: 'm_fun' }),
  S('padthai', { cam: { z: [1.06, 1.2], f: [960, 760] }, dof: true, amb: 'amb_table', sfx: [{ id: 'pop', at: 2.0, vol: 0.3 }] },
    'มาดูในจานกันหน่อย เส้นก๋วยเตี๋ยวกับเต้าหู้ มีต้นทางจากครัวจีน', 'มะขามที่ให้รสเปรี้ยว เชื่อกันว่ามีถิ่นกำเนิดในแอฟริกา แล้วเดินทางผ่านอินเดียมาถึงเอเชียอาคเนย์', 'ส่วนพริกกับถั่วลิสง มาจากทวีปอเมริกา และเข้ามาในภูมิภาคนี้ผ่านพ่อค้ายุโรปเมื่อหลายร้อยปีก่อน'),
  S('padthai', { cam: { z: [1.2, 1.08], f: [960, 720] }, dof: true, amb: 'amb_table' },
    'แต่สิ่งที่ทำให้มันเป็นรสไทย คือการปรุงด้วยน้ำปลา น้ำตาลปี๊บ และกุ้งแห้ง', 'เสิร์ฟพร้อมถั่วงอก ใบกุยช่าย และมะนาว', 'ผัดไทยจึงเป็นอาหารที่รวมของจากทั่วโลก มาผัดรวมกันจนกลายเป็นรสชาติที่เป็นไทยมาก ๆ'),

  // ================= CH5: GOING GLOBAL =================
  S('card', { rule: ['ผัดไทยบุกโลก', 'จากรถเข็นริมทาง\nสู่ร้านอาหารทั่วโลก'], sfx: [{ id: 'page', at: 0 }], hold: 2.0, music: 'm_world' }),
  S('restaurant', { cam: { z: [1.0, 1.08] }, amb: 'amb_rest', actors: [A('chef', 960, 1080, 1.3, { armR: 'wave' }), A('tourist', 520, 1080, 1.2), A('tourist2', 1400, 1080, 1.2, { flip: true })] },
    'ตั้งแต่ราวทศวรรษ 1960 คนไทยที่ไปทำงานและเรียนต่อในต่างประเทศ เริ่มเปิดร้านอาหารไทย', 'ผัดไทยกลายเป็นเมนูเปิดประตูสำหรับชาวต่างชาติ เพราะรสไม่เผ็ดจัด และคุ้นลิ้นคนทั่วไป', 'ต้นทศวรรษ 2000 รัฐบาลไทยยังมีโครงการส่งเสริมร้านอาหารไทยในต่างประเทศอีกด้วย'),
  S('restaurant', { cam: { z: [1.06, 1.14], f: [960, 640] }, amb: 'amb_rest', sfx: [{ id: 'cheer', at: 2.4, vol: 0.4 }], actors: [A('tourist', 760, 1080, 1.25, { eyes: 'happy', mouth: 'open' }), A('tourist2', 1160, 1080, 1.25, { flip: true, eyes: 'happy', mouth: 'smile', armR: 'point' })] },
    'ทุกวันนี้ ผัดไทยมักถูกจัดอันดับเป็นหนึ่งในอาหารที่ขึ้นชื่อที่สุดของโลก', 'และเป็นเหมือนทูตทางวัฒนธรรม ที่พาคนทั่วโลกมารู้จักอาหารไทย'),

  // ================= OUTRO =================
  S('noodle_street_dusk', { cam: { z: [1.0, 1.1] }, music: 'm_thai', amb: 'amb_dusk', sfx: [{ id: 'wok', at: 0.8, vol: 0.4 }], actors: [A('cookOld', 1150, 1090, 1.3, { armR: 'hold' }), A('diner', 600, 1080, 1.25), A('diner2', 860, 1080, 1.2)] },
    'ไม่ว่าใครจะเป็นคนตั้งชื่อ หรือใครคิดสูตรแรก', 'ผัดไทยก็เกิดจากเส้นก๋วยเตี๋ยวของจีน วัตถุดิบจากทั่วโลก และฝีมือแม่ค้าริมทางนับไม่ถ้วน', 'จนกลายเป็นจานที่คนทั้งโลกจำได้ ว่านี่คือรสชาติของเมืองไทย'),
  S('card', { endcard: true, hold: 1.0 },
    'แล้วผัดไทยในแบบของคุณล่ะ ต้องใส่อะไรถึงจะใช่', 'ไข่ห่อ กุ้งสด หรือโรยพริกป่นเยอะ ๆ คอมเมนต์บอกกันหน่อย'),
  S('black', { hold: 3, sfx: [{ id: 'wok', at: 0.3, vol: 0.4 }] }),
];
