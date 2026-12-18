#!/bin/bash
# le partite del ripasso di Memata, una dopo l'altra (ognuna si mette in fila da sola con le altre prove del PC)
# uso: bash giro.sh <porta> <prima|dopo> o3 o5 o8 pc extra
cd D:/SG-memata-ripasso
N="/c/Program Files/nodejs/node.exe"; PORTA=$1; QUALE=$2; shift 2
corri() { echo "== $QUALE/$1 $(date +%H:%M:%S)" >> log/giro.txt; "$N" strumenti/foto.js $PORTA "D:/SG-memata-ripasso/foto/$QUALE/$1" "$2" "" "$3" > "log/$QUALE-$1.txt" 2>&1; tail -2 "log/$QUALE-$1.txt" >> log/giro.txt; }
for r in "$@"; do case $r in
o3) corri o3 mrip '{"nome":"o3","amici":["Mariagiovanna","Pierfrancesco"],"misure":{"Paky":[360,640],"Mariagiovanna":[412,915],"Pierfrancesco":[360,640]},"lunghi":true,"cambia":["Mariagiovanna"],"ricarica":{"nome":"Pierfrancesco","giro":2,"quando":"vota"},"vw":1200,"vh":930,"dsf":1,"timeout":900}' ;;
o5) corri o5 mrip '{"nome":"o5","amici":["Mariagiovanna","Pierfrancesco","Massimiliano","Annamaria"],"misure":{"Paky":[360,640],"Mariagiovanna":[360,640],"Massimiliano":[412,915],"Bartolomeo":[360,640],"Annamaria":[360,640]},"foto":["Paky","Mariagiovanna","Massimiliano"],"lunghi":true,"cambia":["Massimiliano","Annamaria"],"tardi":{"nome":"Bartolomeo","giro":1,"quando":"scrivi"},"esce":{"nome":"Annamaria","giro":2,"quando":"scrivi","via":15000},"fermo":{"nome":"Pierfrancesco","giri":[2]},"vw":1960,"vh":930,"dsf":1,"timeout":1200}' ;;
o8) corri o8 mrip '{"nome":"o8","amici":["Mariagiovanna","Pierfrancesco","Massimiliano","Annamaria","Gianbattista","Ludovica","Cristoforo"],"misure":{"Paky":[360,640],"Mariagiovanna":[360,640],"Gianbattista":[412,915],"Ludovica":[360,640]},"foto":["Paky","Mariagiovanna","Gianbattista","Ludovica"],"lunghi":true,"cambiaHost":{"giro":2,"quando":"vota"},"vw":1600,"vh":930,"dsf":1,"timeout":1500}' ;;
pc) corri pc mrip '{"nome":"pc","pc":true,"amici":["Luca","Giulia"],"misure":{"Paky":[1366,768],"Luca":[1366,768]},"foto":["Paky","Luca"],"lunghi":true,"ritmo":{"scrivi":[12000,30000],"vota":[1500,4000]},"vw":2760,"vh":790,"dsf":1,"timeout":900}' ;;
extra) corri extra mserie '{"nome":"extra","serie":[{"scenario":"mind","nome":"ind"},{"scenario":"mviste","nome":"viste"}],"vw":1200,"vh":700,"dsf":1,"timeout":900}' ;;
esac; done
echo "== FINE $QUALE $(date +%H:%M:%S)" >> log/giro.txt
