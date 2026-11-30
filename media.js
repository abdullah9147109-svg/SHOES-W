// Apni photo public/media/ mein rakh kar yahan path likhein.
// shoes: 12 products. Har product ke liye ek path, ya 4 paths ka array (side, top, back, sole).
// banners: hero, cMen, cWomen, cKids, cFormal, new, comfort, men, women, deal, news
const S='media/shoe.png';
window.MEDIA = {
  shoes: Array(12).fill(S),
  banners: {hero:S,cMen:S,cWomen:S,cKids:S,cFormal:S,new:S,comfort:S,men:S,women:S,deal:S,news:S},
};
