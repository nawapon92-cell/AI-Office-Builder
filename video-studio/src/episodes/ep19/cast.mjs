// Character sheet for episode 19 (history explainer): the Bang Rachan stockade, 2308–2309 (1765–1766).
const vBase = { hair: 'messy', hairColor: '#2a1e18', hat: 'headband', hatColor: '#4a6a8a', eyes: 'determined', mouth: 'grit', outfit: 'tee', outfitColor: '#8a6a4a', pantsColor: '#3a2a1e', skin: '#d29a6a', weapon: 'spear', armR: 'hold' };
export const CAST = {
  thaen:    { name: 'นายแท่น', ...vBase, hatColor: '#c0332a', outfitColor: '#6a4a3a', weapon: 'sword' },
  in:       { name: 'นายอิน', ...vBase, hatColor: '#2a6a4a', outfitColor: '#7a5a3a' },
  mueang:   { name: 'นายเมือง', ...vBase, hatColor: '#d9a531', outfitColor: '#5a4a3a' },
  thongmen: { name: 'นายทองเหม็น', ...vBase, hair: 'bowl', hatColor: '#8a2a5a', outfitColor: '#4a3a2a', mouth: 'shout' },
  villager: { name: 'ชาวบ้าน', ...vBase },
  villager2:{ name: 'ชาวบ้าน', ...vBase, hair: 'bowl', hatColor: '#6a4a8a', outfitColor: '#9a7a5a', weapon: undefined, eyes: 'worried', mouth: 'flat' },
  woman:    { name: 'ชาวบ้านหญิง', hair: 'bun', hairColor: '#1a1414', eyes: 'worried', mouth: 'flat', outfit: 'tee', outfitColor: '#a86a5a', pantsColor: '#4a2a2a', skin: '#d9a070' },
  kid:      { name: 'เด็ก', hair: 'bowl', hairColor: '#1a1414', eyes: 'wide', mouth: 'o', outfit: 'tee', outfitColor: '#c9a06a', pantsColor: '#5a3a2a', skin: '#e8b88c' },
  smith:    { name: 'ช่างหล่อปืน', hair: 'bowl', hairColor: '#2a2420', eyes: 'worried', mouth: 'flat', outfit: 'tee', outfitColor: '#5a5a5a', pantsColor: '#2a2a2a', skin: '#c08a60' },
  suki:     { name: 'สุกี้ พระนายกอง', hair: 'bun', hairColor: '#1a1414', hat: 'gaungbaung', hatColor: '#e8d8b0', eyes: 'determined', mouth: 'smug', outfit: 'burmese', outfitColor: '#5a3a6a', innerColor: '#d9a531', pantsColor: '#2a1e34', skin: '#c8956a', weapon: 'sword', armR: 'hold' },
  bsol:     { name: 'ทหารพม่า', hair: 'bun', hairColor: '#1a1414', hat: 'gaungbaung', eyes: 'angry', mouth: 'grit', outfit: 'burmese', outfitColor: '#7a4a2a', innerColor: '#2a5a8a', pantsColor: '#3a2a1a', skin: '#c08a60', weapon: 'musket', armR: 'hold' },
  bflag:    { name: 'ทหารพม่าถือธง', hair: 'bun', hairColor: '#1a1414', hat: 'gaungbaung', eyes: 'fierce', mouth: 'shout', outfit: 'burmese', outfitColor: '#7a4a2a', innerColor: '#2a5a8a', pantsColor: '#3a2a1a', skin: '#c08a60', weapon: 'flag', flagColor: '#e0b13a', armR: 'hold' },
  historian:{ name: 'นักประวัติศาสตร์', hair: 'swoop', hairColor: '#4a4440', eyes: 'happy', mouth: 'flat', outfit: 'shirt_tie', outfitColor: '#e8e4dc', innerColor: '#3a3a5a', pantsColor: '#3a3a3a', skin: '#e2b48c' },
};
