#!/bin/bash
# le partite del ripasso della Ruota, una dopo l'altra (ognuna si mette in fila da sola con le altre prove del PC)
cd D:/SG-ruota-ripasso
N="/c/Program Files/nodejs/node.exe"
corri() { echo "== $1 $(date +%H:%M:%S)" >> log/giro.txt; "$N" strumenti/foto.js 8961 "D:/SG-ruota-ripasso/foto/prima/$1" rip "" "$2" > "log/$1.txt" 2>&1; tail -2 "log/$1.txt" >> log/giro.txt; }
for r in "$@"; do case $r in
o2) corri o2 '{"nome":"o2","modo":"online","amici":["Mariagiovanna"],"misure":{"Paky":[360,640],"Mariagiovanna":[412,915]},"fermo":{"nome":"Mariagiovanna","fasi":["gira"],"manche":2},"vw":820,"vh":930,"dsf":1}' ;;
o4) corri o4 '{"nome":"o4","modo":"online","amici":["Pierfrancesco","Massimiliano","Annamaria"],"guarda":["Ludovica"],"misure":{"Paky":[412,915],"Pierfrancesco":[360,780],"Massimiliano":[360,640],"Annamaria":[412,915],"Ludovica":[412,915]},"ricarica":{"nome":"Massimiliano","fase":"girando","manche":2},"esce":{"nome":"Annamaria","manche":3,"via":12000},"indietro":{"nome":"Pierfrancesco","manche":1},"fermo":{"nome":"Pierfrancesco","fasi":["consonante"],"manche":2},"vw":2100,"vh":930,"dsf":1}' ;;
o8) corri o8 '{"nome":"o8","modo":"online","amici":["Mariagiovanna","Pierfrancesco"],"guarda":["Ludovica","Gianbattista","Annamaria","Bartolomeo"],"tardi":{"nome":"Massimiliano","manche":2},"cambiaHost":{"manche":3},"lunghe":true,"misure":{"*":[360,640]},"foto":["Paky","Mariagiovanna","Pierfrancesco","Ludovica","Gianbattista","Annamaria","Bartolomeo","Massimiliano"],"vw":3050,"vh":660,"dsf":1}' ;;
s3) corri s3 '{"nome":"s3","modo":"stesso","amici":["Mariagiovanna","Pierfrancesco"],"misure":{"Paky":[360,740]},"vw":380,"vh":760,"dsf":1}' ;;
pc) corri pc '{"nome":"pc","modo":"bot","nBot":2,"pc":true,"misure":{"Paky":[1366,768]},"vw":1380,"vh":790,"dsf":1}' ;;
rind) echo "== rind $(date +%H:%M:%S)" >> log/giro.txt; "$N" strumenti/foto.js 8961 D:/SG-ruota-ripasso/foto/prima/rind rind "" '{"nome":"rind","vw":760,"vh":760,"dsf":1,"timeout":300}' > log/rind.txt 2>&1; tail -2 log/rind.txt >> log/giro.txt ;;
rviste) echo "== rviste $(date +%H:%M:%S)" >> log/giro.txt; "$N" strumenti/foto.js 8961 D:/SG-ruota-ripasso/foto/prima/rviste rviste "" '{"nome":"rv","modo":"online","pool":["CHI FA DA SÉ FA PER TRE","IN BOCCA AL LUPO","LA VITA È BELLA","NEL BLU DIPINTO DI BLU","LEONARDO DA VINCI","LA TORRE DI PISA"],"vw":760,"vh":660,"dsf":1,"timeout":900}' > log/rviste.txt 2>&1; tail -3 log/rviste.txt >> log/giro.txt ;;
esac; done
echo "== FINE $(date +%H:%M:%S)" >> log/giro.txt
