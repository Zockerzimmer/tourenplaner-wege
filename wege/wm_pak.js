// node wege/wm_pak.js: packt die Wohnmobil-Angaben je Kachel nach wege/aus/wm/<kachel>.bin (JSON, gzip) und schreibt das Verzeichnis dazu
// t Wertesaetze [Hoehe, Breite, Laenge, Gewicht, Achslast, Merker, Fahrbahnbreite, Steigung], s Messpunkte als Unterschiede [Breite, Laenge, Richtung/2, Meter, Satz], p Plaetze
const fs=require('fs'),zlib=require('zlib'),A='wege/teil/wm/',Z='wege/aus/wm/',I={};fs.mkdirSync(Z,{recursive:true});let b=0,ns=0,np=0;
for(const k of fs.readdirSync(A).sort()){const S=new Map(),P=new Map();for(const f of fs.readdirSync(A+k)){const c=JSON.parse(fs.readFileSync(A+k+'/'+f));for(const s of c.s)S.set(s.join(),s);for(const p of c.p)P.set(p[0]+Math.round(p[1]/8)+','+Math.round(p[2]/8),p)}
 const T=[],ti=new Map(),L=[...S.values()].sort((a,b)=>a[0]-b[0]||a[1]-b[1]),s=[];let y=0,x=0;for(const q of L){let i=ti.get(q[4]);if(i==null){ti.set(q[4],i=T.length);T.push(q[4].split('|').map(Number))}s.push(q[0]-y,q[1]-x,q[2],q[3],i);y=q[0];x=q[1]}
 const d=zlib.gzipSync(JSON.stringify({v:1,t:T,s,p:[...P.values()]}),{level:9});fs.writeFileSync(Z+k+'.bin',d);I[k]=d.length;b+=d.length;ns+=L.length;np+=P.size}
fs.writeFileSync(Z+'index.json',JSON.stringify({v:1,k:I}));console.log(Object.keys(I).length,'Kacheln',ns,'Stuecke',np,'Plaetze',(b/1e6).toFixed(1)+' MB');
