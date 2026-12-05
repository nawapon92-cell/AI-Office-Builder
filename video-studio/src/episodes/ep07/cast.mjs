// Character sheet for episode 7 (history explainer): the elephant duel at Nong Sarai, 2135 (1593).
// Kings are drawn plainly and respectfully; anger marks are used only on the opposing generals.
const tsolBase = { hair: 'bowl', hairColor: '#1a1414', hat: 'headband', eyes: 'determined', mouth: 'grit', outfit: 'thai_soldier', outfitColor: '#3a5a3a', innerColor: '#c0332a', pantsColor: '#2a2a24', skin: '#d9a070', armR: 'hold' };
const bsolBase = { hair: 'bun', hairColor: '#1a1414', hat: 'gaungbaung', eyes: 'angry', mouth: 'grit', outfit: 'burmese', outfitColor: '#7a4a2a', innerColor: '#2a5a8a', pantsColor: '#3a2a1a', skin: '#c08a60', armR: 'hold' };
export const CAST = {
  naresuan:  { name: 'สมเด็จพระนเรศวร', hair: 'bowl', hairColor: '#1a1414', hat: 'mala', hatColor: '#e0b13a', innerColor: '#7a2a22', eyes: 'determined', mouth: 'flat', outfit: 'royal', outfitColor: '#8a2a22', pantsColor: '#4a1a14', skin: '#d9a070', weapon: 'ngao', armR: 'hold' },
  ekathot:   { name: 'สมเด็จพระเอกาทศรถ', hair: 'bowl', hairColor: '#1a1414', hat: 'mala', hatColor: '#e0b13a', innerColor: '#2a4a6a', eyes: 'determined', mouth: 'flat', outfit: 'royal', outfitColor: '#2a4a7a', pantsColor: '#1a2a44', skin: '#dcaa7a', weapon: 'ngao', armR: 'hold' },
  kid:       { name: 'พระนเรศวรตอนเด็ก', hair: 'bowl', hairColor: '#1a1414', eyes: 'determined', mouth: 'flat', outfit: 'noble', outfitColor: '#d8a048', innerColor: '#7a4a22', pantsColor: '#5a3a1a', skin: '#e2b48c' },
  swa:       { name: 'พระมหาอุปราชา', hair: 'bun', hairColor: '#1a1414', hat: 'burmese_crown', hatColor: '#d9a531', eyes: 'fierce', mouth: 'grit', outfit: 'royal', outfitColor: '#2e6a4a', innerColor: '#d9a531', pantsColor: '#1e3a2a', skin: '#c8956a', weapon: 'ngao', armR: 'hold' },
  nanda:     { name: 'พระเจ้านันทบุเรง', hair: 'bun', hairColor: '#1a1414', hat: 'burmese_crown', eyes: 'angry', mouth: 'frown', outfit: 'royal', outfitColor: '#5a2a6a', innerColor: '#d9a531', pantsColor: '#2a1434', skin: '#c8956a' },
  bayin:     { name: 'พระเจ้าบุเรงนอง', hair: 'bun', hairColor: '#1a1414', hat: 'burmese_crown', eyes: 'smug', mouth: 'smile', outfit: 'royal', outfitColor: '#8a2a2a', innerColor: '#d9a531', pantsColor: '#3a1414', skin: '#c8956a' },
  chaparo:   { name: 'เจ้าเมืองจาปะโร', ...bsolBase, hatColor: '#e0c060', eyes: 'fierce', outfitColor: '#5a3a6a', weapon: 'ngao' },
  surakamma: { name: 'สุรกำมา', ...bsolBase, hatColor: '#e0c060', outfitColor: '#8a3a2a', weapon: 'sword' },
  tsol:      { name: 'ทหารไทย', ...tsolBase, weapon: 'spear' },
  tflag:     { name: 'ทหารถือธง', ...tsolBase, mouth: 'shout', weapon: 'flag', flagColor: '#c0332a' },
  bsol:      { name: 'ทหารพม่า', ...bsolBase, weapon: 'spear' },
  bgun:      { name: 'ทหารพม่าถือปืน', ...bsolBase, weapon: 'musket' },
  bflag:     { name: 'ทหารพม่าถือธง', ...bsolBase, eyes: 'fierce', mouth: 'shout', weapon: 'flag', flagColor: '#e0b13a' },
  woman:     { name: 'ชาวกรุง', hair: 'bun', hairColor: '#1a1414', eyes: 'worried', mouth: 'flat', outfit: 'tee', outfitColor: '#a86a5a', pantsColor: '#4a2a2a', skin: '#e2b48c' },
};
