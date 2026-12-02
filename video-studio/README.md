# video-studio

ระบบทำคลิปเล่าเรื่องแบบตัวการ์ตูนวาดด้วยโค้ด (16:9, 1080p) พร้อมเสียงพากย์ไทย ซับ เสียงเอฟเฟกต์ เสียงบรรยากาศ และเพลง

## ใช้งาน
```bash
npm run make -- ep01            # ทำคลิปเต็มของตอนที่ 1
npm run make -- ep01 --stills   # ภาพนิ่ง 1 ภาพต่อช็อต ไว้ตรวจงานเร็ว ๆ (ไม่ใช้ API)
npm run make -- ep01 --plan     # สร้างเสียงพากย์ + ไทม์ไลน์ แล้วบอกความยาว
npm run make -- ep01 --from 60 --to 90   # เรนเดอร์เฉพาะช่วงเวลา (พรีวิว)
```
ผลลัพธ์: `out/ep01/ep01.mp4` และซับ `out/ep01/ep01.th.srt`

## ไฟล์สำคัญ
- `src/episodes/<ep>/script.mjs` — บท ช็อต กล้อง เสียงเอฟเฟกต์ เพลง (แก้เรื่องที่นี่)
- `src/episodes/<ep>/cast.mjs` — หน้าตาตัวละคร
- `src/episodes/<ep>/config.mjs` — Voice ID ของ ElevenLabs
- `src/lib/chibi.mjs`, `src/lib/locations.mjs` — วาดตัวละคร / ฉาก
- `src/player/player.js` — การเคลื่อนไหว แสง เบลอ ซับ
- `src/audio/` — ElevenLabs + มิกซ์เสียง

## API
ElevenLabs เท่านั้น (Text to Speech, Sound Effects, Music, Voices read). นอก session นี้ให้ตั้ง `ELEVENLABS_API_KEY`
