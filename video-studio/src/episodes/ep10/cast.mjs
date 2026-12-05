// Character sheet for episode 10 (history explainer): Queen Suriyothai and the war of 2091 (1548).
// Historical royals are drawn plainly and respectfully; anger marks are used only on opposing commanders.
const tsolBase = { hair: 'bowl', hairColor: '#1a1414', hat: 'headband', eyes: 'determined', mouth: 'grit', outfit: 'thai_soldier', outfitColor: '#3a5a3a', innerColor: '#c0332a', pantsColor: '#2a2a24', skin: '#d9a070', armR: 'hold' };
const bsolBase = { hair: 'bun', hairColor: '#1a1414', hat: 'gaungbaung', eyes: 'angry', mouth: 'grit', outfit: 'burmese', outfitColor: '#7a4a2a', innerColor: '#2a5a8a', pantsColor: '#3a2a1a', skin: '#c08a60', armR: 'hold' };
export const CAST = {
  suri:     { name: 'สมเด็จพระสุริโยทัย', hair: 'bun', hairColor: '#1a1414', hat: 'mala', hatColor: '#e0b13a', innerColor: '#6a2a4a', eyes: 'determined', mouth: 'flat', outfit: 'royal', outfitColor: '#7a2a4a', pantsColor: '#3a1424', skin: '#efcfae', weapon: 'ngao', armR: 'hold' },
  king:     { name: 'สมเด็จพระมหาจักรพรรดิ', hair: 'bowl', hairColor: '#1a1414', hat: 'chada', eyes: 'determined', mouth: 'flat', outfit: 'royal', outfitColor: '#b8862a', innerColor: '#7a2a22', pantsColor: '#5a1a14', skin: '#e2b48c', weapon: 'ngao', armR: 'hold' },
  dilok:    { name: 'พระราชธิดา', hair: 'bun', hairColor: '#1a1414', hat: 'mala', hatColor: '#e0b13a', innerColor: '#4a2a6a', eyes: 'determined', mouth: 'flat', outfit: 'royal', outfitColor: '#4a2a6a', pantsColor: '#241434', skin: '#efcfae', weapon: 'ngao', armR: 'hold' },
  ramesuan: { name: 'พระราเมศวร', hair: 'bowl', hairColor: '#1a1414', hat: 'helmet_thai', hatColor: '#7a2a22', eyes: 'determined', mouth: 'grit', outfit: 'thai_soldier', outfitColor: '#7a2a22', innerColor: '#d9a531', pantsColor: '#3a1a14', skin: '#d9a070', weapon: 'sword', armR: 'hold' },
  mahin:    { name: 'พระมหินทร์', hair: 'bowl', hairColor: '#1a1414', hat: 'helmet_thai', hatColor: '#2a4a6a', eyes: 'determined', mouth: 'grit', outfit: 'thai_soldier', outfitColor: '#2a4a6a', innerColor: '#d9a531', pantsColor: '#1a2a3a', skin: '#d9a070', weapon: 'sword', armR: 'hold' },
  tabin:    { name: 'พระเจ้าตะเบ็งชะเวตี้', hair: 'bun', hairColor: '#1a1414', hat: 'burmese_crown', eyes: 'fierce', mouth: 'frown', outfit: 'royal', outfitColor: '#5a2a6a', innerColor: '#d9a531', pantsColor: '#2a1434', skin: '#c8956a' },
  bayin:    { name: 'บุเรงนอง', hair: 'bun', hairColor: '#1a1414', hat: 'gaungbaung', hatColor: '#e0c060', eyes: 'smug', mouth: 'grit', outfit: 'burmese', outfitColor: '#8a2a2a', innerColor: '#d9a531', pantsColor: '#3a1414', skin: '#c8956a', weapon: 'sword', armR: 'hold' },
  prome:    { name: 'พระเจ้าแปร', hair: 'bun', hairColor: '#1a1414', hat: 'burmese_crown', hatColor: '#c89a2a', eyes: 'fierce', mouth: 'grit', outfit: 'royal', outfitColor: '#2e5a4a', innerColor: '#d9a531', pantsColor: '#1e3a2a', skin: '#c8956a', weapon: 'ngao', armR: 'hold' },
  tsol:     { name: 'ทหารไทย', ...tsolBase, weapon: 'spear' },
  tflag:    { name: 'ทหารถือธง', ...tsolBase, mouth: 'shout', weapon: 'flag', flagColor: '#c0332a' },
  gunner:   { name: 'ทหารปืนใหญ่', ...tsolBase, hat: 'cap', hatColor: '#3a3a3a', outfitColor: '#5a4a3a', weapon: 'musket' },
  bsol:     { name: 'ทหารพม่า', ...bsolBase, weapon: 'spear' },
  bflag:    { name: 'ทหารพม่าถือธง', ...bsolBase, eyes: 'fierce', mouth: 'shout', weapon: 'flag', flagColor: '#e0b13a' },
  woman:    { name: 'ชาวกรุง', hair: 'bun', hairColor: '#1a1414', eyes: 'worried', mouth: 'flat', outfit: 'tee', outfitColor: '#a86a5a', pantsColor: '#4a2a2a', skin: '#e2b48c' },
};
