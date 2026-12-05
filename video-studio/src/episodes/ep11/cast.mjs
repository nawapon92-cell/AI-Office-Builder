// Character sheet for episode 11 (history explainer): Yamada Nagamasa, the Japanese in Ayutthaya (c. 1612-1630).
// Historical royals are drawn plainly and respectfully.
const jBase = { hair: 'bowl', hairColor: '#1a1414', hat: 'chonmage', eyes: 'determined', mouth: 'grit', outfit: 'kimono', outfitColor: '#3a4a6a', innerColor: '#efe9dc', pantsColor: '#2a2a3a', skin: '#efcfae', weapon: 'sword', armR: 'hold' };
const tsolBase = { hair: 'bowl', hairColor: '#1a1414', hat: 'headband', eyes: 'determined', mouth: 'grit', outfit: 'thai_soldier', outfitColor: '#3a5a3a', innerColor: '#c0332a', pantsColor: '#2a2a24', skin: '#d9a070', armR: 'hold' };
export const CAST = {
  yamada:   { name: 'ยามาดะ นางามาซะ', ...jBase, outfitColor: '#2a3a5a', eyes: 'determined', mouth: 'flat' },
  yamadaY:  { name: 'ยามาดะวัยหนุ่ม', ...jBase, hat: 'chonmage', outfit: 'tee', outfitColor: '#8a7a5a', pantsColor: '#4a3a2a', weapon: '', armR: 'down', eyes: 'happy', mouth: 'smile' },
  jsol:     { name: 'ทหารอาสาญี่ปุ่น', ...jBase, hat: 'jingasa', outfitColor: '#4a2a2a', weapon: 'spear' },
  jtrader:  { name: 'พ่อค้าญี่ปุ่น', ...jBase, outfitColor: '#5a5a3a', weapon: '', armR: 'down', eyes: 'happy', mouth: 'smile' },
  jwoman:   { name: 'หญิงญี่ปุ่น', hair: 'bun', hairColor: '#1a1414', eyes: 'happy', mouth: 'smile', outfit: 'kimono', outfitColor: '#a84a5a', innerColor: '#efe9dc', pantsColor: '#e0b13a', skin: '#efcfae' },
  songtham: { name: 'สมเด็จพระเจ้าทรงธรรม', hair: 'bowl', hairColor: '#1a1414', hat: 'chada', eyes: 'determined', mouth: 'flat', outfit: 'royal', outfitColor: '#b8862a', innerColor: '#7a2a22', pantsColor: '#5a1a14', skin: '#e2b48c' },
  worawong: { name: 'ออกญาศรีวรวงศ์', hair: 'bowl', hairColor: '#1a1414', hat: 'lompok', eyes: 'determined', mouth: 'flat', outfit: 'noble', innerColor: '#5a2a6a', pantsColor: '#2a1a3a', skin: '#d9a070' },
  dutch:    { name: 'พ่อค้าชาวดัตช์', hair: 'wavy', hairColor: '#8a5a2a', hat: 'cap', hatColor: '#2a2a2a', eyes: 'determined', mouth: 'flat', outfit: 'jacket', outfitColor: '#2a2a2a', pantsColor: '#3a3a3a', skin: '#f2d6c0' },
  tsol:     { name: 'ทหารไทย', ...tsolBase, weapon: 'spear' },
  noble:    { name: 'ขุนนาง', hair: 'bowl', hairColor: '#1a1414', hat: 'lompok', eyes: 'worried', mouth: 'flat', outfit: 'noble', innerColor: '#3a5a8a', pantsColor: '#2a2a3a', skin: '#d9a070' },
  woman:    { name: 'ชาวกรุง', hair: 'bun', hairColor: '#1a1414', eyes: 'happy', mouth: 'smile', outfit: 'tee', outfitColor: '#a86a5a', pantsColor: '#4a2a2a', skin: '#e2b48c' },
};
