// node tempi.js <diario.json di omisto>: per ogni partita le scene coi tempi, quando ogni telefono vede le carte, i guai, le note
const L=JSON.parse(require("fs").readFileSync(process.argv[2],"utf8"));
for(const q of L){const R=q.log[q.log.length-1];if(!R||!R.fasi)continue;console.log("\n=== "+q.nome+" durata "+R.totale+" s");
const sc={};R.fasi.forEach((x,i)=>{const n=R.fasi[i+1];(sc[x.f]=sc[x.f]||[]).push((n?n.t:R.totale)-x.t);});
for(const k in sc){const a=sc[k];console.log(k.padEnd(20),"x"+a.length,"media",(a.reduce((p,c)=>p+c,0)/a.length).toFixed(1),"min",Math.min(...a).toFixed(1),"max",Math.max(...a).toFixed(1));}
const d=[];for(const w in R.visto){if(w[0]==="!")continue;const v=Object.values(R.visto[w]);d.push([w,Math.max(...v)-Math.min(...v),v.length]);}
d.sort((a,b)=>b[1]-a[1]);console.log("carte girate viste: "+d.length+", scarto tra telefoni (ms) max:",d.slice(0,5).map(x=>x.join(" ")).join(" | "));
const g={};R.guai.forEach(x=>x.g.forEach(y=>{(g[y]=g[y]||[]).push(x.file);}));for(const k in g)console.log("  guaio",k,"x"+g[k].length,g[k][0]);
console.log("note:\n - "+R.note.join("\n - "));console.log("flash",R.flash.slice(0,12).map(v=>v.t+"s "+v.n+" "+v.fase+"/"+v.passo+" "+v.nodi).join(" | "));console.log("carta",JSON.stringify(R.carta),"errori",R.errori);}
