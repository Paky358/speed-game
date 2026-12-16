#!/bin/bash
# il giro 2: la copia ferma (8974) per indietro e ridisegni, poi la copia con le correzioni (8975): partite e prove piccole
cd D:/SG-ordine-ripasso; N="/c/Program Files/nodejs/node.exe"
echo "== prima/extra2 $(date +%H:%M:%S)" >> log/giro.txt
"$N" strumenti/foto.js 8974 D:/SG-ordine-ripasso/foto/prima/extra2 oextra "" '{"nome":"extra2","quali":["oind","oflash"],"vw":1960,"vh":760,"dsf":1,"timeout":900}' > log/prima-extra2.txt 2>&1; tail -2 log/prima-extra2.txt >> log/giro.txt
echo "== dopo/serie $(date +%H:%M:%S)" >> log/giro.txt
"$N" strumenti/foto.js 8975 D:/SG-ordine-ripasso/foto/dopo/serie oserie "" "$(cat strumenti/serie-dopo.json)" > log/dopo-serie.txt 2>&1; tail -2 log/dopo-serie.txt >> log/giro.txt
echo "== dopo/extra $(date +%H:%M:%S)" >> log/giro.txt
"$N" strumenti/foto.js 8975 D:/SG-ordine-ripasso/foto/dopo/extra oextra "" '{"nome":"extra","quali":["oind","oflash","oviste"],"vw":1960,"vh":760,"dsf":1,"timeout":1500}' > log/dopo-extra.txt 2>&1; tail -2 log/dopo-extra.txt >> log/giro.txt
echo "== FINE giro2 $(date +%H:%M:%S)" >> log/giro.txt
