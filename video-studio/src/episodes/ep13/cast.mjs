// Character sheet for episode 13 (history explainer): Japan lands in Thailand, 8 December 1941 (2484).
const jBase = { hair: 'bowl', hairColor: '#1a1414', hat: 'jp_cap', eyes: 'determined', mouth: 'grit', outfit: 'khaki', outfitColor: '#7a7448', pantsColor: '#6a6440', skin: '#efcfae', weapon: 'musket', armR: 'hold' };
const tBase = { hair: 'bowl', hairColor: '#1a1414', hat: 'helmet_ww2', eyes: 'determined', mouth: 'grit', outfit: 'khaki', outfitColor: '#8a8458', pantsColor: '#5a5434', skin: '#d9a070', weapon: 'musket', armR: 'hold' };
export const CAST = {
  phibun:  { name: 'นายกรัฐมนตรี', hair: 'bowl', hairColor: '#2a2420', hat: 'peaked', hatColor: '#6a6a4a', eyes: 'determined', mouth: 'flat', outfit: 'khaki', outfitColor: '#7a7a58', innerColor: '#c0332a', pantsColor: '#5a5a40', skin: '#e2b48c' },
  envoy:   { name: 'ทูตญี่ปุ่น', hair: 'swoop', hairColor: '#1a1414', eyes: 'determined', mouth: 'flat', outfit: 'shirt_tie', outfitColor: '#2a2a34', innerColor: '#8a2a2a', pantsColor: '#2a2a34', skin: '#efcfae' },
  minister:{ name: 'รัฐมนตรี', hair: 'bowl', hairColor: '#2a2420', eyes: 'worried', mouth: 'flat', outfit: 'shirt_tie', outfitColor: '#e8e4dc', innerColor: '#3a3a5a', pantsColor: '#3a3a3a', skin: '#d9a070' },
  jsol:    { name: 'ทหารญี่ปุ่น', ...jBase },
  jofficer:{ name: 'นายทหารญี่ปุ่น', ...jBase, hat: 'peaked', hatColor: '#7a7448', weapon: 'sword', eyes: 'fierce' },
  tsol:    { name: 'ทหารไทย', ...tBase },
  airman:  { name: 'ทหารอากาศ กองบิน 5', ...tBase, hat: 'peaked', hatColor: '#4a5a7a', outfitColor: '#6a7a8a', pantsColor: '#3a4a5a' },
  cadet:   { name: 'ยุวชนทหาร', hair: 'bowl', hairColor: '#1a1414', hat: 'cap', hatColor: '#7a7448', eyes: 'determined', mouth: 'grit', outfit: 'khaki', outfitColor: '#9a9468', pantsColor: '#6a6440', skin: '#e2b48c', weapon: 'musket', armR: 'hold' },
  captain: { name: 'ผู้บังคับกองร้อย', ...tBase, hat: 'peaked', hatColor: '#6a6a4a', weapon: 'sword', mouth: 'shout' },
  villager:{ name: 'ชาวบ้าน', hair: 'bun', hairColor: '#1a1414', eyes: 'worried', mouth: 'flat', outfit: 'tee', outfitColor: '#a86a5a', pantsColor: '#4a2a2a', skin: '#d9a070' },
};
