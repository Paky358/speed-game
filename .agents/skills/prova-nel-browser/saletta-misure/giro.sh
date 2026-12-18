#!/bin/bash
# uso: bash giro.sh <porta> <prima|dopo> s10 s12 ...
cd D:/SG-saletta-misure
N="/c/Program Files/nodejs/node.exe"; PORTA=$1; QUALE=$2; shift 2
corri() { echo "== $QUALE/$1 $(date +%H:%M:%S)" >> log/giro.txt; "$N" strumenti/foto.js $PORTA "D:/SG-saletta-misure/foto/$QUALE" smis "" "$2" > "log/$QUALE-$1.txt" 2>&1; tail -1 "log/$QUALE-$1.txt" >> log/giro.txt; }
for r in "$@"; do case $r in
o2) corri o2 '{"nome":"o2","n":2,"gioco":"Parole in Codice","id":"ordine","foto":["Paky","Pierfrancesco"],"giri":[[360,640],[412,915]],"vw":1000,"vh":930,"dsf":2,"timeout":300}' ;;
o6) corri o6 '{"nome":"o6","n":6,"gioco":"Parole in Codice","id":"ordine","foto":["Paky","Annamaria"],"giri":[[360,640],[412,915]],"vw":1000,"vh":930,"dsf":2,"timeout":300}' ;;
o10) corri o10 '{"nome":"o10","n":10,"gioco":"Parole in Codice","id":"ordine","foto":["Paky","Ludovica"],"giri":[[360,640],[412,915]],"vw":1000,"vh":930,"dsf":2,"timeout":400}' ;;
o12) corri o12 '{"nome":"o12","n":12,"gioco":"Parole in Codice","id":"ordine","foto":["Paky","Gianluigi"],"giri":[[360,640],[412,915]],"vw":1000,"vh":930,"dsf":2,"timeout":400}' ;;
m10) corri m10 '{"nome":"m10","n":10,"gioco":"Memata","id":"memata","foto":["Paky","Ludovica"],"giri":[[360,640],[412,915]],"vw":1000,"vh":930,"dsf":2,"timeout":400}' ;;
m12) corri m12 '{"nome":"m12","n":12,"gioco":"Memata","id":"memata","foto":["Paky","Gianluigi"],"giri":[[360,640],[412,915]],"vw":1000,"vh":930,"dsf":2,"timeout":400}' ;;
q10) corri q10 '{"nome":"q10","n":10,"gioco":"Il Quiz","id":"quiz","foto":["Paky","Ludovica"],"giri":[[360,640],[412,915]],"vw":1000,"vh":930,"dsf":2,"timeout":400}' ;;
q12) corri q12 '{"nome":"q12","n":12,"gioco":"Il Quiz","id":"quiz","foto":["Paky","Gianluigi"],"giri":[[360,640],[412,915]],"vw":1000,"vh":930,"dsf":2,"timeout":400}' ;;
pc) corri pc '{"nome":"pc","n":10,"gioco":"Memata","id":"memata","foto":["Paky","Ludovica"],"giri":[[1366,768]],"vw":2800,"vh":800,"dsf":2,"timeout":400}' ;;
pco) corri pco '{"nome":"pco","n":10,"gioco":"Parole in Codice","id":"ordine","foto":["Paky","Ludovica"],"giri":[[1366,768]],"vw":2800,"vh":800,"dsf":2,"timeout":400}' ;;
mt) corri mt '{"nome":"mt","n":6,"gioco":"Memata","id":"memata","tardi":true,"misure":{"*":[360,640]},"vw":1000,"vh":700,"dsf":2,"timeout":300}' ;;
mt4) corri mt4 '{"nome":"mt4","n":6,"gioco":"Memata","id":"memata","tardi":true,"misure":{"*":[412,915]},"vw":1000,"vh":930,"dsf":2,"timeout":300}' ;;
qt) corri qt '{"nome":"qt","n":5,"gioco":"Il Quiz","id":"quiz","tardi":true,"misure":{"*":[360,640]},"vw":1000,"vh":700,"dsf":2,"timeout":300}' ;;
ot) corri ot '{"nome":"ot","n":6,"gioco":"Parole in Codice","id":"ordine","tardi":true,"misure":{"*":[360,640]},"vw":1000,"vh":700,"dsf":2,"timeout":300}' ;;
esac; done
echo "== FINE $QUALE $(date +%H:%M:%S)" >> log/giro.txt
