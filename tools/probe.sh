#!/bin/zsh
# Бърза проба: спира за малко моя дълъг рендер, прави малки картинки, пуска го пак. probe.sh <папка> <samples> <ширина> <кадри…>
cd ${0:A:h}/..; P=($(pgrep -f "Blender -b -P tools/scene.py")); (( $#P )) && kill -STOP $P; o=$1; mkdir -p $o
FORCE=1 Q=${Q:-.5} /Applications/Blender.app/Contents/MacOS/Blender -b -P tools/scene.py -- $2 $3 $o ${@:4} 2>&1 | grep -E "Error|line [0-9]|NO INPUT" | grep -v Deprec
(( $#P )) && kill -CONT $P
python3 - $o <<'P'
import sys,glob
from PIL import Image
o=sys.argv[1]; f=sorted(glob.glob(o+'/*.png'),key=lambda x:x); W=700; s=Image.new('RGB',(W*3,560*-(-len(f)//3)),'#c64a16')
for i,x in enumerate(f): q=Image.open(x).convert('RGBA'); q.thumbnail((W,560)); s.paste(q,(W*(i%3),560*(i//3)),q)
s.save(o+'.jpg',quality=92)
P
