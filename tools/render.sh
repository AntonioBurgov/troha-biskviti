#!/bin/zsh
# Всички картинки на най-високо качество. Готовите се прескачат.
cd ${0:A:h}/..; B=${BLENDER:-/Applications/Blender.app/Contents/MacOS/Blender}; R=render/x; mkdir -p $R assets/{img,b,bm}
$B -b -P tools/scene.py -- 320 1800 $R cookie:{choc,nut,party}:{0..4} cookie:{choc,nut,party}:0:bite 2>&1 | grep -E "Error|line [0-9]"
$B -b -P tools/scene.py -- 320 1400 $R top:{choc,nut,party}:{1,2} piece:{choc,walnut,sprinkle}:{0,1,2} 2>&1 | grep -E "Error|line [0-9]"
$B -b -P tools/scene.py -- 256 2000 $R break:{0..59}:60 2>&1 | grep -E "Error|line [0-9]"
W=(-quiet -m 6 -sharp_yuv -alpha_q 95)
for f in $R/{cookie,top,piece}-*.png; do cwebp $W -q 90 $f -o assets/img/${f:t:r}.webp; done
for f in $R/<->.png; do cwebp $W -q 86 $f -o assets/b/${f:t:r}.webp; cwebp $W -q 84 -resize 1200 0 $f -o assets/bm/${f:t:r}.webp; done; echo край
