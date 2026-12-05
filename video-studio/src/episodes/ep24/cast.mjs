// Character sheet for episode 24 (world history): Hannibal crosses the Alps (218 BC).
// No graphic violence: battles are shown as armies facing each other and as map moves.
const csolBase = { hair: 'curly', hairColor: '#1a1414', hat: 'carth_helm', hatColor: '#b8a070', innerColor: '#e8e0c8', eyes: 'determined', mouth: 'grit', outfit: 'tunic', outfitColor: '#a8402a', pantsColor: '#4a2a1a', skin: '#c8956a', armR: 'hold' };
const rsolBase = { hair: 'bowl', hairColor: '#3a2a1a', hat: 'galea', hatColor: '#c8962e', innerColor: '#b8282a', eyes: 'determined', mouth: 'grit', outfit: 'tunic', outfitColor: '#a82a2a', pantsColor: '#5a3a1e', skin: '#e2b48c', armR: 'hold' };
export const CAST = {
  hannibal: { name: 'ฮันนิบาล', hair: 'curly', hairColor: '#1a1414', hat: 'carth_helm', hatColor: '#c8a050', innerColor: '#7a2a4a', eyes: 'determined', mouth: 'flat', outfit: 'cuirass', outfitColor: '#c8962e', pantsColor: '#3a1a24', skin: '#c8956a', weapon: 'sword', armR: 'hold' },
  hannibal_kid: { name: 'ฮันนิบาลวัยเด็ก', hair: 'curly', hairColor: '#1a1414', eyes: 'determined', mouth: 'flat', outfit: 'tunic', outfitColor: '#e8e0c8', innerColor: '#7a2a4a', pantsColor: '#5a3a24', skin: '#c8956a' },
  hamilcar: { name: 'ฮามิลการ์', hair: 'curly', hairColor: '#3a2a24', hat: 'carth_helm', hatColor: '#a89060', innerColor: '#b8282a', eyes: 'determined', mouth: 'flat', outfit: 'cuirass', outfitColor: '#b8862e', pantsColor: '#3a1a14', skin: '#c08a60' },
  csol:     { name: 'ทหารคาร์เธจ', ...csolBase, weapon: 'spear' },
  iber:     { name: 'ทหารไอบีเรีย', ...csolBase, hat: '', hair: 'messy', outfitColor: '#e8e0c8', innerColor: '#a82a2a', weapon: 'sword' },
  mahout:   { name: 'ควาญช้าง', ...csolBase, hat: 'headband', hatColor: '#e8e0c8', outfitColor: '#c8a878', weapon: '', mouth: 'flat' },
  gaul:     { name: 'ชนเผ่าบนเขา', hair: 'messy', hairColor: '#8a5a2a', hat: 'fur', hatColor: '#7a5a3a', eyes: 'angry', mouth: 'grit', outfit: 'tunic', outfitColor: '#6a5a3a', innerColor: '#4a6a3a', pantsColor: '#3a2a1a', skin: '#efcfae', weapon: 'spear', armR: 'hold' },
  rsol:     { name: 'ทหารโรมัน', ...rsolBase, weapon: 'spear' },
  consul:   { name: 'กงสุลโรมัน', ...rsolBase, outfit: 'cuirass', outfitColor: '#c8962e', innerColor: '#b8282a', weapon: 'sword', mouth: 'flat' },
  scipio:   { name: 'สคิปิโอ', ...rsolBase, outfit: 'cuirass', outfitColor: '#d8a83e', innerColor: '#8a1a2a', weapon: 'sword', mouth: 'flat', hair: 'swoop' },
  senator:  { name: 'สมาชิกสภาโรมัน', hair: 'bowl', hairColor: '#8a8a88', hat: 'wreath', eyes: 'worried', mouth: 'flat', outfit: 'tunic', outfitColor: '#f2efe6', innerColor: '#a82a2a', pantsColor: '#d8d2c4', skin: '#efcfae' },
  senator2: { name: 'สมาชิกสภาโรมัน', hair: 'swoop', hairColor: '#5a4a3a', eyes: 'smug', mouth: 'flat', outfit: 'tunic', outfitColor: '#f2efe6', innerColor: '#a82a2a', pantsColor: '#d8d2c4', skin: '#e8c8a4' },
  hiker:    { name: 'นักเดินเขา', hair: 'swoop', hairColor: '#2a1a14', hat: 'cap', hatColor: '#c84a2a', eyes: 'happy', mouth: 'smile', outfit: 'hoodie', outfitColor: '#3a6a9a', pantsColor: '#2a2a2a', skin: '#e2b48c' },
  arch:     { name: 'นักประวัติศาสตร์', hair: 'messy', hairColor: '#2a2420', hat: 'straw', eyes: 'determined', mouth: 'flat', outfit: 'safari', outfitColor: '#b8a878', pantsColor: '#5a5040', skin: '#d29a6a' },
};
