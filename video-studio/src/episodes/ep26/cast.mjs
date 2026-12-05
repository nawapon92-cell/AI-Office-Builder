// Character sheet for episode 26 (mystery explainer): how the Great Pyramid was built.
const wk = { hair: 'bowl', hairColor: '#1a1414', hat: 'headcloth', eyes: 'determined', mouth: 'grit', outfit: 'kilt', outfitColor: '#f2efe6', pantsColor: '#f2efe6', skin: '#b8804a', armR: 'hold' };
export const CAST = {
  khufu:    { name: 'ฟาโรห์คูฟู', hair: 'bowl', hairColor: '#1a1414', hat: 'nemes', hatColor: '#2a4a9a', eyes: 'determined', mouth: 'flat', outfit: 'kilt', outfitColor: '#f2efe6', innerColor: '#2a6a9a', pantsColor: '#f2efe6', skin: '#b8804a' },
  worker:   { name: 'คนงาน', ...wk },
  worker2:  { name: 'คนงาน', ...wk, hat: '', hair: 'messy', skin: '#a8703a' },
  merer:    { name: 'เมเรอร์ (หัวหน้าคนงาน)', ...wk, hat: 'headcloth', hatColor: '#e8d8b0', eyes: 'happy', mouth: 'smile', innerColor: '#c8a040', weapon: '', armR: 'point' },
  baker:    { name: 'แม่ครัว', hair: 'long', hairColor: '#1a1414', eyes: 'happy', mouth: 'smile', outfit: 'tee', outfitColor: '#f2efe6', pantsColor: '#f2efe6', skin: '#b8804a' },
  arch:     { name: 'นักอียิปต์วิทยา', hair: 'messy', hairColor: '#2a2420', hat: 'straw', eyes: 'determined', mouth: 'flat', outfit: 'safari', outfitColor: '#b8a878', pantsColor: '#5a5040', skin: '#d29a6a' },
  tourist:  { name: 'นักท่องเที่ยว', hair: 'swoop', hairColor: '#2a1a14', hat: 'cap', hatColor: '#e86a2a', eyes: 'wide', mouth: 'o', outfit: 'tee', outfitColor: '#3a8ac8', pantsColor: '#2a2a3a', skin: '#e2b48c' },
  sci:      { name: 'นักวิทยาศาสตร์', hair: 'long', hairColor: '#3a2a1a', eyes: 'happy', mouth: 'smile', outfit: 'jacket', outfitColor: '#f2f2ee', innerColor: '#3a6a9a', pantsColor: '#3a3a44', skin: '#efcfae' },
};
