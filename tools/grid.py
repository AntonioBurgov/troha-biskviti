import sys
from PIL import Image
w,h,c,o,*f=sys.argv[1:];w,h,c=int(w),int(h),int(c);s=Image.new('RGB',(w*c,h*-(-len(f)//c)),'#a0a')
for i,x in enumerate(f):
    q=Image.open(x).convert('RGB');q.thumbnail((w,h));s.paste(q,(w*(i%c),h*(i//c)))
s.save(o)
