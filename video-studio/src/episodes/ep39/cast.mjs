// Character sheet for episode 39 (war/world): Genghis Khan (c.1162–1227).
// No graphic violence: campaigns are shown as map moves, riders and banners.
const mon = { hair: 'messy', hairColor: '#1a1414', hat: 'mongol', hatColor: '#8a2a2a', innerColor: '#6a4a2a', eyes: 'determined', mouth: 'flat', outfit: 'tunic', outfitColor: '#3a5a8a', innerColor2: '#d9a531', pantsColor: '#4a3a2a', skin: '#c8956a' };
export const CAST = {
  temujin:  { name: 'เตมูจิน', ...mon, hat: '', hairColor: '#2a1a14', outfitColor: '#7a5a3a', pantsColor: '#4a3a2a' },
  khan:     { name: 'เจงกีสข่าน', ...mon, hatColor: '#b8402a', innerColor: '#d9a531', outfitColor: '#2a4a7a', weapon: 'sword' },
  hoelun:   { name: 'โฮเอลุน', hair: 'long', hairColor: '#1a1414', hat: 'mongol', hatColor: '#5a3a6a', innerColor: '#8a6a4a', eyes: 'determined', mouth: 'flat', outfit: 'tunic', outfitColor: '#8a3a5a', pantsColor: '#4a3a2a', skin: '#c8956a' },
  borte:    { name: 'บอร์เต', hair: 'long', hairColor: '#1a1414', hat: 'mongol', hatColor: '#2a6a5a', innerColor: '#d9a531', eyes: 'happy', mouth: 'smile', outfit: 'tunic', outfitColor: '#2a7a6a', pantsColor: '#4a3a2a', skin: '#d29a6a' },
  jamukha:  { name: 'จามูคา', ...mon, hatColor: '#3a3a3a', outfitColor: '#5a3a2a', eyes: 'smug', weapon: 'spear', armR: 'hold' },
  rider:    { name: 'ทหารม้ามองโกล', ...mon, weapon: 'spear', armR: 'hold' },
  rider2:   { name: 'ทหารม้ามองโกล', ...mon, hatColor: '#5a3a2a', outfitColor: '#5a6a3a', skin: '#b8855a', weapon: 'flag', armR: 'hold' },
  merchant: { name: 'พ่อค้าคาราวาน', hair: 'curly', hairColor: '#2a1a14', hat: 'headcloth', hatColor: '#e8e0c8', eyes: 'worried', mouth: 'flat', outfit: 'tunic', outfitColor: '#b8862e', pantsColor: '#5a4a3a', skin: '#c8956a' },
  hist:     { name: 'นักประวัติศาสตร์', hair: 'messy', hairColor: '#2a2420', hat: 'straw', eyes: 'determined', mouth: 'flat', outfit: 'safari', outfitColor: '#b8a878', pantsColor: '#5a5040', skin: '#d29a6a' },
  tourist:  { name: 'นักท่องเที่ยว', hair: 'swoop', hairColor: '#2a1a14', hat: 'cap', hatColor: '#c84a2a', eyes: 'happy', mouth: 'smile', outfit: 'hoodie', outfitColor: '#3a6a9a', pantsColor: '#2a2a2a', skin: '#e2b48c' },
};
