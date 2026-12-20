#!/bin/bash
# uso: armar_v2.sh <defs.js> <ep>  → herramientas/anim/ep/<ep>.js (plantilla short_v2.js + escenas)
cd "$(dirname "$0")/../../.."; python3 - "$1" "$2" <<'P'
import sys
t=open('herramientas/anim/plantillas/short_v2.js').read(); d=open(sys.argv[1]).read()
open(f'herramientas/anim/ep/{sys.argv[2]}.js','w').write(t.replace('//@@DEFS@@', d))
P
