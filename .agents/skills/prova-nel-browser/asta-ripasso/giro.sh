#!/bin/bash
# le partite del ripasso, una dopo l'altra (ognuna si mette in fila da sola sul PC)
cd D:/SG-asta-ripasso
N="/c/Program Files/nodejs/node.exe"
corri() { echo "== $1 $(date +%H:%M:%S)" >> log/giro.txt; "$N" strumenti/foto.js 8963 "D:/SG-asta-ripasso/foto/prima/$1" rip "" "$2" > "log/$1.txt" 2>&1; tail -2 "log/$1.txt" >> log/giro.txt; }
for r in "$@"; do
  case $r in
    o2) corri o2 '{"nome":"o2","amici":["Giulia"],"misure":{"Paky":[412,915],"Giulia":[360,640]},"x0":0,"vw":820,"vh":940,"avantiMs":6000,"timeout":2400}' ;;
    o4) corri o4 '{"nome":"o4","amici":["Giulia","Luca","Sara"],"imp":{"compra":"big"},"misure":{"Paky":[360,640],"Luca":[412,915],"Bea":[360,640],"Mario":[412,915]},"x0":0,"vw":1650,"vh":940,"guarda":"Bea","tardi":{"nome":"Mario","lotto":5},"ricarica":[{"nome":"Luca","lotto":9},{"nome":"Luca","fase":"fine","dopo":40000}],"avantiMs":6000,"timeout":2400}' ;;
    o8) corri o8 '{"nome":"o8","amici":["Giulia","Luca","Sara","Ugo","Tea","Nina","Ada"],"misure":{"Paky":[412,915],"Ugo":[360,640]},"x0":0,"vw":820,"vh":940,"avantiMs":6000,"timeout":3000}' ;;
    o4r) corri o4r '{"nome":"o4r","amici":["Giulia","Luca","Sara"],"imp":{"compra":"big"},"misure":{"Paky":[360,640],"Luca":[412,915],"Bea":[360,640],"Mario":[412,915]},"x0":0,"vw":1650,"vh":940,"guarda":"Bea","tardi":{"nome":"Mario","lotto":5},"ricarica":[{"nome":"Luca","lotto":9},{"nome":"Luca","fase":"fine","dopo":40000}],"avantiMs":6000,"fotoGiornata":5000,"timeout":2400}' ;;
    o2b) corri o2b '{"nome":"o2b","amici":["Giulia"],"imp":{"compra":"buste"},"misure":{"Paky":[360,640],"Giulia":[412,915]},"x0":0,"vw":820,"vh":940,"timeout":2400}' ;;
    pc) corri pc '{"nome":"pc","amici":["Giulia","Luca"],"misure":{"Paky":[1366,768]},"x0":0,"vw":1380,"vh":790,"dsf":1,"avantiMs":6000,"timeout":2400}' ;;
  esac
done
echo "== FINE $(date +%H:%M:%S)" >> log/giro.txt
