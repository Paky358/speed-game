const http=require("http"),fs=require("fs"),path=require("path");
const RADICE=process.argv[2], PORTA=+process.argv[3];
const T={".html":"text/html",".js":"text/javascript",".css":"text/css",".json":"application/json",".webp":"image/webp",".png":"image/png",".jpg":"image/jpeg",".svg":"image/svg+xml",".mp3":"audio/mpeg",".ogg":"audio/ogg",".woff2":"font/woff2"};
http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split("?")[0]); if(p.endsWith("/")) p+="index.html";
const f=path.join(RADICE,p); if(!f.startsWith(path.resolve(RADICE))){r.writeHead(403);return r.end();}
fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end();} r.writeHead(200,{"Content-Type":T[path.extname(f)]||"application/octet-stream","Cache-Control":"no-store"}); r.end(d);});
}).listen(PORTA,()=>console.log("ok",PORTA));
