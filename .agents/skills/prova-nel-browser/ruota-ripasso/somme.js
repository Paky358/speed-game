// durata vera, durata se ognuno usa tutto il tempo concesso, e il tempo "di sola attesa" (ruota che gira, lettere che escono da sole, soluzioni)
const fs=require("fs");
const att=/^(gira|consonante|vocale|risolvi|express|sceltaexp|vlettera|vdecidi|mistero|lampo:[a-z]+:chi|spiega:.*|finemanche)$/;
const sola=/^(girando|lampofine:.*|mrivela|vgiro|lampo:[a-z]+)$/;
for(const run of process.argv.slice(2)){
 const L=JSON.parse(fs.readFileSync(`D:/SG-ruota-ripasso/foto/prima/${run}/${run}-diario.json`)),F=L[L.length-1].fasi;
 let vero=0,max=0,solo=0,spiega=0,gir=0;
 for(let i=0;i<F.length-1;i++){const d=F[i+1].t-F[i].t,f=F[i].f;if(f==="fine")continue;vero+=d;
  if(att.test(f)&&F[i].resta){max+=Math.max(d,F[i].resta/1000);}else max+=d;
  if(sola.test(f))solo+=d; if(/^spiega/.test(f))spiega+=d; if(f==="girando")gir+=d;}
 console.log(run,"vera",(vero/60).toFixed(1),"min · tutto il tempo",(max/60).toFixed(1),"min · solo da guardare (ruota, lettere da sole, soluzioni)",Math.round(solo),"s ("+Math.round(100*solo/vero)+"%) di cui ruota che gira",Math.round(gir),"s · finestre che spiegano",Math.round(spiega),"s");
}
