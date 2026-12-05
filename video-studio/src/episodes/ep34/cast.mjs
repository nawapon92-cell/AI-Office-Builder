// Character sheet for episode 34 (war/legend): the Trojan Horse — legend vs archaeology. No graphic violence.
const greek = { hair: 'curly', hairColor: '#2a1a14', hat: 'corinthian', hatColor: '#c8962e', innerColor: '#b8282a', eyes: 'determined', mouth: 'grit', outfit: 'cuirass', outfitColor: '#c8962e', pantsColor: '#8a1a1a', skin: '#d29a6a', weapon: 'spear', armR: 'hold' };
const trojan = { ...greek, hat: 'carth_helm', hatColor: '#a8a8b0', innerColor: '#2a5aa8', outfitColor: '#a8a8b0', pantsColor: '#2a3a6a', skin: '#c8956a' };
export const CAST = {
  odysseus: { name: 'โอดิสเซียส', ...greek, hat: '', hair: 'curly', hairColor: '#5a3a1e', mouth: 'smile', eyes: 'smug', weapon: '' },
  greek:    { name: 'ทหารกรีก', ...greek },
  greek2:   { name: 'ทหารกรีก', ...greek, hairColor: '#5a3a1e', skin: '#c8956a' },
  trojan:   { name: 'ชาวทรอย', ...trojan },
  trojan2:  { name: 'ชาวทรอย', ...trojan, hat: '', hair: 'messy', outfit: 'tunic', outfitColor: '#e8e0c8', innerColor: '#2a5aa8', weapon: '', eyes: 'happy', mouth: 'smile' },
  homer:    { name: 'โฮเมอร์', hair: 'messy', hairColor: '#e8e4dc', eyes: 'closed', mouth: 'smile', outfit: 'tunic', outfitColor: '#f2ece0', innerColor: '#8a6a3a', pantsColor: '#8a7a60', skin: '#e2b48c' },
  schliemann:{ name: 'ไฮน์ริช ชลีมันน์', hair: 'swoop', hairColor: '#4a3a2a', hat: 'straw', eyes: 'smug', mouth: 'smile', outfit: 'shirt_tie', outfitColor: '#e8e0c8', innerColor: '#2a2a2a', pantsColor: '#3a3a3a', skin: '#efcfae' },
  arch:     { name: 'นักโบราณคดี', hair: 'messy', hairColor: '#2a2420', hat: 'straw', eyes: 'determined', mouth: 'flat', outfit: 'safari', outfitColor: '#b8a878', pantsColor: '#5a5040', skin: '#d29a6a' },
  tourist:  { name: 'นักท่องเที่ยว', hair: 'swoop', hairColor: '#2a1a14', hat: 'cap', hatColor: '#c84a2a', eyes: 'happy', mouth: 'smile', outfit: 'hoodie', outfitColor: '#3a6a9a', pantsColor: '#2a2a2a', skin: '#e2b48c' },
};
