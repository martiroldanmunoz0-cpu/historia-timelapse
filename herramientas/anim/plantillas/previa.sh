#!/bin/bash
# uso: prev.sh <guion.json> <ep> <dir>
cd /home/user/historia-timelapse; D=$3; mkdir -p $D; rm -f $D/foto_*
T=$(python3 - "$1" "$D" <<'P'
import json,sys
d=json.load(open(sys.argv[1])); t=0; L=[]
for l in d['lineas']:
    t+=l.get('pausa_antes',0); dur=len(l['texto'].split())/2.7; L.append({**l,'inicio':round(t,2),'fin':round(t+dur,2)}); t+=dur+.28
tot=round(t+.6,2); json.dump({'lineas':L,'total':tot},open(sys.argv[2]+'/timeline.json','w'))
ts=[]
for x in L: ts+= [round(x['inicio']+.3,1), round((x['inicio']+x['fin'])/2+.6,1)]
ts.append(round(tot-.05,2)); print(','.join(map(str,ts)))
P
)
timeout 600 node herramientas/anim/render.js $D $2 --fotos $T 2>&1 | grep -v "^ *at" | head -4
cd $D; ls foto_*.jpg | sort -t_ -k2 -g > l.txt; args=""; f=""; i=0; while read x; do args="$args -i $x"; f="$f[$i:v]scale=270:480[v$i];"; i=$((i+1)); done < l.txt; lay=""; for j in $(seq 0 $((i-1))); do lay="$lay[v$j]"; done; pos=$(python3 -c "print('|'.join(f'{(k%9)*270}_{(k//9)*480}' for k in range($i)))"); ffmpeg -v error -y $args -filter_complex "$f${lay}xstack=inputs=$i:layout=$pos:fill=black" hoja.jpg; echo $T
