// mini server statico per il ripasso (porta, cartella)
const http=require("http"),fs=require("fs"),path=require("path");
const PORTA=+process.argv[2]||8991, RADICE=process.argv[3];
const T={".html":"text/html; charset=utf-8",".js":"application/javascript; charset=utf-8",".css":"text/css",".json":"application/json",".png":"image/png",".jpg":"image/jpeg",".jpeg":"image/jpeg",".webp":"image/webp",".svg":"image/svg+xml",".mp3":"audio/mpeg",".woff2":"font/woff2",".ogg":"audio/ogg",".wav":"audio/wav",".txt":"text/plain; charset=utf-8",".md":"text/plain; charset=utf-8"};
http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split("?")[0]);if(u.endsWith("/"))u+="index.html";
const f=path.join(RADICE,u);if(!f.startsWith(path.resolve(RADICE))){r.writeHead(403);return r.end();}
fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end("no");}r.writeHead(200,{"Content-Type":T[path.extname(f).toLowerCase()]||"application/octet-stream","Cache-Control":"no-store"});r.end(d);});}).listen(PORTA,()=>console.log("server "+PORTA));
