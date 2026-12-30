// Kacheln von rund 50 x 50 km: 0,45 Grad hoch, 0,65 Grad breit. Name: Zeile_Spalte
const KH=.45,KB=.65,kachel=(a,o)=>Math.floor(a/KH)+'_'+Math.floor(o/KB),box=k=>{const[r,c]=k.split('_').map(Number);return[r*KH,c*KB,(r+1)*KH,(c+1)*KB]};
if(typeof module!=='undefined')module.exports={KH,KB,kachel,box};
