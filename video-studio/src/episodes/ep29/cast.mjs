// Character sheet for episode 29 (war): the 300 Spartans at Thermopylae (480 BC).
// No graphic violence: battles are shown as lines facing each other, shields and map moves.
const gsol = { hair: 'curly', hairColor: '#2a1a14', hat: 'corinthian', hatColor: '#c8962e', innerColor: '#b8282a', eyes: 'determined', mouth: 'grit', outfit: 'cuirass', outfitColor: '#c8962e', pantsColor: '#8a1a1a', skin: '#d29a6a', weapon: 'spear', armR: 'hold' };
const psol = { hair: 'curly', hairColor: '#1a1414', hat: 'tiara', hatColor: '#e8d8b0', innerColor: '#3a5aa8', eyes: 'determined', mouth: 'flat', outfit: 'tunic', outfitColor: '#3a5aa8', innerColor2: '#d9a531', pantsColor: '#d9a531', skin: '#c8956a', weapon: 'spear', armR: 'hold' };
export const CAST = {
  leonidas: { name: 'เลโอนิดัส', ...gsol, hairColor: '#3a2a1e', outfit: 'cuirass', innerColor: '#b8282a', mouth: 'flat', weapon: 'sword' },
  spartan:  { name: 'ทหารสปาร์ตา', ...gsol },
  spartan2: { name: 'ทหารสปาร์ตา', ...gsol, hairColor: '#5a3a1e', skin: '#c8956a' },
  greek:    { name: 'ทหารกรีกเมืองอื่น', ...gsol, hat: 'galea', hatColor: '#a8a8a0', innerColor: '#3a6a9a', outfitColor: '#e8e0c8', pantsColor: '#3a4a6a' },
  xerxes:   { name: 'เซอร์ซีส', hair: 'curly', hairColor: '#1a1414', hat: 'tiara', hatColor: '#d9a531', innerColor: '#6a3a8a', eyes: 'smug', mouth: 'flat', outfit: 'cuirass', outfitColor: '#6a3a8a', innerColor: '#d9a531', pantsColor: '#d9a531', skin: '#c8956a' },
  persian:  { name: 'ทหารเปอร์เซีย', ...psol },
  persian2: { name: 'ทหารเปอร์เซีย', ...psol, outfitColor: '#8a3a2a', skin: '#b8855a' },
  envoy:    { name: 'ทูตเปอร์เซีย', ...psol, weapon: '', outfitColor: '#d9a531', eyes: 'smug' },
  ephialtes:{ name: 'เอฟิอัลทีส', hair: 'messy', hairColor: '#4a3a2a', eyes: 'worried', mouth: 'flat', outfit: 'tunic', outfitColor: '#7a6a4a', innerColor: '#5a4a3a', pantsColor: '#4a3a2a', skin: '#d29a6a' },
  hist:     { name: 'นักประวัติศาสตร์', hair: 'messy', hairColor: '#2a2420', hat: 'straw', eyes: 'determined', mouth: 'flat', outfit: 'safari', outfitColor: '#b8a878', pantsColor: '#5a5040', skin: '#d29a6a' },
  tourist:  { name: 'นักท่องเที่ยว', hair: 'swoop', hairColor: '#2a1a14', hat: 'cap', hatColor: '#c84a2a', eyes: 'happy', mouth: 'smile', outfit: 'hoodie', outfitColor: '#3a6a9a', pantsColor: '#2a2a2a', skin: '#e2b48c' },
};
