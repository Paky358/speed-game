#!/bin/bash
# prova dei nomi lunghi sotto i gettoni di chi aspetta (chi arriva tardi), in 5 e in 8: $1 porta, $2 cartella (prima|dopo)
N="/c/Program Files/nodejs/node.exe"; P=$1; Q=$2; cd /d/SG-memata-ripasso
rm -rf foto/$Q/nomi5 foto/$Q/nomi8
"$N" strumenti/foto.js $P "D:/SG-memata-ripasso/foto/$Q/nomi5" mrip "" '{"nome":"n5","amici":["Mariagiovanna","Pierfrancesco","Massimiliano","Annamaria"],"misure":{"Paky":[360,640],"Gianbattista":[360,640]},"foto":["Gianbattista"],"lunghi":true,"tardi":{"nome":"Gianbattista","giro":1,"quando":"scrivi"},"ritmo":{"scrivi":[15000,25000],"vota":[1000,3000]},"giri":1,"vw":1000,"vh":930,"dsf":1,"timeout":150}' > log/$Q-nomi5.txt 2>&1
"$N" strumenti/foto.js $P "D:/SG-memata-ripasso/foto/$Q/nomi8" mrip "" '{"nome":"n8","amici":["Mariagiovanna","Pierfrancesco","Annamaria","Gianbattista","Ludovica","Cristoforo","Bartolomeo"],"misure":{"Paky":[360,640],"Massimiliano":[360,640]},"foto":["Massimiliano"],"lunghi":true,"tardi":{"nome":"Massimiliano","giro":1,"quando":"scrivi"},"ritmo":{"scrivi":[15000,25000],"vota":[1000,3000]},"giri":1,"vw":1000,"vh":930,"dsf":1,"timeout":150}' > log/$Q-nomi8.txt 2>&1
