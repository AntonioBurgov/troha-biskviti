# 3D бисквити: пукнато тесто, парчета, отхапване, счупване.
# blender -b -P tools/scene.py -- <samples> <ширина> <изход-папка> <кадър> [...]
#   cookie:<вид>:<номер>[:bite]   отстрани, за кулата      top:<вид>:<номер>   отгоре, за кутията
#   piece:<choc|walnut|sprinkle|crumb>:<номер>   break:<кадър>:<общо>
import bpy, bmesh, sys, os, math, random
import numpy as np
from mathutils import Vector, Matrix, noise
A=sys.argv[sys.argv.index('--')+1:]; SPP,WID,OUT,JOBS=int(A[0]),int(A[1]),A[2],A[3:]
Q=float(os.environ.get('Q','1'))      # гъстота на мрежата; .5 за проба
def lin(h):
    c=[int(h[i:i+2],16)/255 for i in (1,3,5)]; return tuple((x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4) for x in c)+(1,)
L3=lambda h: np.array(lin(h)[:3])
clamp=lambda x,a=0.,b=1.: max(a,min(b,x))
def ss(a,b,x): t=clamp((x-a)/(b-a)); return t*t*(3-2*t)
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene
def link(o): sc.collection.objects.link(o); return o
def mat(name,**k):
    m=bpy.data.materials.new(name); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']
    for n,v in k.items():
        n=n.replace('_',' ')
        if n in b.inputs: b.inputs[n].default_value=v
        else: print('NO INPUT',n)
    return m
def N(m,t,**k):
    n=m.node_tree.nodes.new(t)
    for a,v in k.items(): setattr(n,a,v)
    return n
def bump(m,layers):
    """няколко слоя шум един върху друг: (мащаб, сила, разстояние)"""
    t=m.node_tree; co=N(m,'ShaderNodeTexCoord'); prev=None
    for s,st,d in layers:
        no=N(m,'ShaderNodeTexNoise'); no.inputs['Scale'].default_value=s; no.inputs['Detail'].default_value=8; no.inputs['Roughness'].default_value=.62; t.links.new(co.outputs['Object'],no.inputs['Vector'])
        bu=N(m,'ShaderNodeBump'); bu.inputs['Strength'].default_value=st; bu.inputs['Distance'].default_value=d; t.links.new(no.outputs[0],bu.inputs['Height'])
        if prev: t.links.new(prev.outputs[0],bu.inputs['Normal'])
        prev=bu
    t.links.new(prev.outputs[0],t.nodes['Principled BSDF'].inputs['Normal'])
def vcol(m,lo=.62,hi=1.16):
    """цвят от точките, накъсан с дребен шум: печена кора, не пластмаса"""
    t=m.node_tree; a=N(m,'ShaderNodeVertexColor',layer_name='Col'); co=N(m,'ShaderNodeTexCoord'); out=a.outputs[0]
    for sc_,l,h in((7,lo,hi),(38,.74,1.12)):
        no=N(m,'ShaderNodeTexNoise'); no.inputs['Scale'].default_value=sc_; no.inputs['Detail'].default_value=9; no.inputs['Roughness'].default_value=.68; t.links.new(co.outputs['Object'],no.inputs['Vector'])
        mr=N(m,'ShaderNodeMapRange'); mr.inputs['From Min'].default_value=.34; mr.inputs['From Max'].default_value=.66; mr.inputs['To Min'].default_value=l; mr.inputs['To Max'].default_value=h; t.links.new(no.outputs[0],mr.inputs['Value'])
        mx=N(m,'ShaderNodeVectorMath',operation='SCALE'); t.links.new(out,mx.inputs[0]); t.links.new(mr.outputs[0],mx.inputs['Scale']); out=mx.outputs[0]
    t.links.new(out,t.nodes['Principled BSDF'].inputs['Base Color'])
DOUGH=mat('dough',Roughness=.62,Subsurface_Weight=.12,Subsurface_Radius=(.35,.18,.07),Subsurface_Scale=.05,Coat_Weight=.12,Coat_Roughness=.38); vcol(DOUGH); bump(DOUGH,[(12,.55,.045),(40,.8,.022),(120,.6,.007)])
CRUMB=mat('crumb',Roughness=.8,Subsurface_Weight=.35,Subsurface_Radius=(.4,.22,.08),Subsurface_Scale=.05); bump(CRUMB,[(18,.7,.05),(55,.8,.02),(150,.5,.006)])
_n=N(CRUMB,'ShaderNodeTexNoise'); _n.inputs['Scale'].default_value=9; _n.inputs['Detail'].default_value=7; _r=N(CRUMB,'ShaderNodeValToRGB'); _e=_r.color_ramp.elements; _e[0].position=.33; _e[0].color=lin('#a8662a'); _e[1].position=.68; _e[1].color=lin('#e9bd75'); _c=N(CRUMB,'ShaderNodeTexCoord'); CRUMB.node_tree.links.new(_c.outputs['Object'],_n.inputs['Vector']); CRUMB.node_tree.links.new(_n.outputs[0],_r.inputs[0]); CRUMB.node_tree.links.new(_r.outputs[0],CRUMB.node_tree.nodes['Principled BSDF'].inputs['Base Color'])
CHOCIN=CRUMB.copy(); CHOCIN.name='chocin'     # вътрешност с разтопен шоколад на петна
_t=CHOCIN.node_tree; _b=_t.nodes['Principled BSDF']; _co=N(CHOCIN,'ShaderNodeTexCoord'); _no=N(CHOCIN,'ShaderNodeTexNoise'); _no.inputs['Scale'].default_value=3.4; _no.inputs['Detail'].default_value=3; _no.inputs['Distortion'].default_value=.6; _t.links.new(_co.outputs['Object'],_no.inputs['Vector'])
_m=N(CHOCIN,'ShaderNodeMapRange'); _m.inputs['From Min'].default_value=.565; _m.inputs['From Max'].default_value=.60; _t.links.new(_no.outputs[0],_m.inputs['Value'])
_x=N(CHOCIN,'ShaderNodeMix',data_type='RGBA'); _src=_b.inputs['Base Color'].links[0].from_socket; _t.links.new(_m.outputs[0],_x.inputs['Factor']); _t.links.new(_src,[i for i in _x.inputs if i.type=='RGBA'][0]); [i for i in _x.inputs if i.type=='RGBA'][1].default_value=lin('#33140a'); _t.links.new([o for o in _x.outputs if o.type=='RGBA'][0],_b.inputs['Base Color'])
_q=N(CHOCIN,'ShaderNodeMapRange'); _q.inputs['To Min'].default_value=.8; _q.inputs['To Max'].default_value=.14; _t.links.new(_m.outputs[0],_q.inputs['Value']); _t.links.new(_q.outputs[0],_b.inputs['Roughness'])
CHOC=mat('choc',Base_Color=lin('#34130a'),Roughness=.36,Coat_Weight=.35,Coat_Roughness=.2,Subsurface_Weight=.05,Subsurface_Radius=(.2,.08,.04),Subsurface_Scale=.03); bump(CHOC,[(4,.30,.05),(26,.16,.012),(90,.08,.004)])
MELT=mat('melt',Base_Color=lin('#34150a'),Roughness=.12,Coat_Weight=.9,Coat_Roughness=.05); bump(MELT,[(4,.10,.03)])
NUT=mat('nut',Roughness=.5,Coat_Weight=.15,Coat_Roughness=.3,Subsurface_Weight=.15,Subsurface_Radius=(.3,.15,.05),Subsurface_Scale=.03); vcol(NUT); bump(NUT,[(20,.4,.02),(70,.3,.006)])
WHITE=mat('white',Base_Color=lin('#f4e3bd'),Roughness=.3,Coat_Weight=.4,Coat_Roughness=.15,Subsurface_Weight=.3,Subsurface_Radius=(.4,.25,.12),Subsurface_Scale=.05); bump(WHITE,[(5,.15,.03),(40,.10,.006)])
SALT=mat('salt',Base_Color=(.96,.97,1,1),Roughness=.12,Transmission_Weight=.55,IOR=1.5)
SPR=[mat('sp%d'%i,Base_Color=lin(c),Roughness=.3,Coat_Weight=.5,Coat_Roughness=.12) for i,c in enumerate(['#f0377c','#ffc51e','#20a9e8','#ffffff','#5cc33c','#ff7a21','#8a5ad8'])]
# ---------- бързи помощници ----------
def build(name,v,f,m,col=None):
    me=bpy.data.meshes.new(name); me.vertices.add(len(v)); me.vertices.foreach_set('co',np.asarray(v,dtype=np.float32).ravel())
    f=np.asarray(f,dtype=np.int32); me.loops.add(f.size); me.loops.foreach_set('vertex_index',f.ravel()); me.polygons.add(len(f)); me.polygons.foreach_set('loop_start',np.arange(0,f.size,f.shape[1],dtype=np.int32)); me.polygons.foreach_set('use_smooth',np.ones(len(f),dtype=bool)); me.update(calc_edges=True); me.validate()
    if col is not None:
        a=me.color_attributes.new('Col','FLOAT_COLOR','POINT'); a.data.foreach_set('color',np.column_stack([col,np.ones(len(col))]).astype(np.float32).ravel())
    me.materials.append(m); return bpy.data.objects.new(name,me)
def weld(o):
    """полюсите на сферата стават една точка: без това рязането се чупи"""
    b=bmesh.new(); b.from_mesh(o.data); bmesh.ops.remove_doubles(b,verts=b.verts,dist=1e-5); bmesh.ops.dissolve_degenerate(b,edges=b.edges,dist=1e-6); bmesh.ops.recalc_face_normals(b,faces=b.faces); b.to_mesh(o.data); b.free(); return o
def ball(nu,nv):
    """единична сфера като мрежа (u,v) с полюси"""
    th=np.linspace(0,math.pi,nv+1); ph=np.linspace(0,2*math.pi,nu,endpoint=False); T,P=np.meshgrid(th,ph,indexing='ij'); d=np.stack([np.sin(T)*np.cos(P),np.sin(T)*np.sin(P),np.cos(T)],-1).reshape(-1,3)
    j,i=np.meshgrid(np.arange(nv),np.arange(nu),indexing='ij'); k=(i+1)%nu; f=np.stack([j*nu+i,(j+1)*nu+i,(j+1)*nu+k,j*nu+k],-1).reshape(-1,4); return d,f
fr=lambda p,o=5: noise.fractal(p,1.0,2.1,o)
def hull(seed,s,flat=.55,soft=.16,n=16):
    """натрошено парче шоколад: изпъкнала обвивка с меки ръбове"""
    r=random.Random(seed); bm=bmesh.new()
    for _ in range(n):
        q=Vector((r.gauss(0,1),r.gauss(0,1),r.gauss(0,1))).normalized()*r.uniform(.86,1.1); m=max(abs(q.x),abs(q.y),abs(q.z))**.55; bm.verts.new((q.x/m,q.y/m*.82,q.z/m*flat))
    g=bmesh.ops.convex_hull(bm,input=bm.verts); bmesh.ops.delete(bm,geom=[e for e in set(g['geom_interior']+g['geom_unused']) if isinstance(e,bmesh.types.BMVert)],context='VERTS')
    me=bpy.data.meshes.new('h'); bm.to_mesh(me); bm.free(); o=bpy.data.objects.new('h',me); o.scale=(s,)*3
    b=o.modifiers.new('b','BEVEL'); b.width=soft; b.segments=5; b.limit_method='ANGLE'; b.angle_limit=math.radians(18); u=o.modifiers.new('s','SUBSURF'); u.levels=u.render_levels=2; me.polygons.foreach_set('use_smooth',[True]*len(me.polygons)); return o
WN=None
def walnut(seed,s):
    global WN
    d,f=ball(int(200*Q),int(130*Q)); r=random.Random(seed); of=Vector((r.random()*20,r.random()*20,0)); v=np.empty_like(d); c=np.empty_like(d)
    a,b,k=L3('#4f2206'),L3('#b8691d'),L3('#dba75c')
    for i,q in enumerate(d):
        x,y,z=q; w=Vector((x*2.1,y*2.1,z*1.6))+of; w+=noise.noise_vector(w*1.2)*.55; rg=1-abs(noise.noise(w*1.25))*2.6; rg=clamp(rg); groove=rg**3
        sp=math.exp(-(x/.10)**2); R=1+.16*fr(w*.8,3)-.26*groove-.22*sp; v[i]=(x*R*.95,y*R*1.12,z*R*.55+.10*(1-min(1,abs(x)*2))); t=clamp(1-groove*1.1-sp*.5); c[i]=a*(1-t)+(b*(1-t*.45)+k*t*.45)*t
    o=build('w',v*s,f,NUT,c); return o
def sprinkle(m,L=.105,r=.021):
    d,f=ball(14,14); v=d*r; v[:,2]+=np.where(d[:,2]>0,L/2,-L/2); return build('s',v,f,m)
KIND={'choc':dict(seed=11,a='#8f4a12',b='#d2892f',c='#ecb765'),'nut':dict(seed=31,a='#7a3c0a',b='#c07f26',c='#e2b160'),'party':dict(seed=53,a='#a5601a',b='#dba03f',c='#f3cf82')}
def surf(q,S):
    """една точка от бисквитата: посока -> място, пукнатина, тъмнина"""
    x,y,z=q; of,wob=S; ph=math.atan2(y,x); rx=1+.045*noise.noise(Vector((math.cos(ph)*1.3,math.sin(ph)*1.3,0))+of)+.02*noise.noise(Vector((math.cos(ph)*4,math.sin(ph)*4,3))+of)
    h=math.hypot(x,y); e=.72; R=math.copysign(abs(h)**e,1)*rx; Z=math.copysign(abs(z)**.80,z)*(.40 if z>0 else .26)
    p=Vector((x/h*R if h>1e-6 else 0,y/h*R if h>1e-6 else 0,Z)); w=p*2.05+of; w+=noise.noise_vector(w*1.1)*.34
    dd,_=noise.voronoi(w*Vector((1,1,1.25)).x); f1=dd[1]-dd[0]; up=ss(-.10,.10,Z); ck=math.exp(-(f1/.085)**2)*(.35+.65*clamp(noise.noise(w*.7)*1.6+.55))*up
    lump=.085*noise.noise(w*.9)+.050*noise.noise(w*2.1); d2,_=noise.voronoi(p*6.5+of*2+noise.noise_vector(p*5)*.25); fine=math.exp(-((d2[1]-d2[0])/.10)**2)*clamp(.5+noise.noise(p*2+of)*1.6)*up; gr=.034*fr(p*7+of,6)-.014*fine; ck=min(1,ck+.18*fine)
    nn=Vector((p.x*.75,p.y*.75,p.z*2.4)).normalized(); p=p+nn*(lump+gr-.120*ck); 
    if z<0: p.z=max(p.z,-.215+.01*noise.noise(p*6+of))
    return p,ck,lump
def cookie(kind,num,bite=False,cut=None):
    K=KIND[kind]; r=random.Random(K['seed']*100+num); of=Vector((r.random()*40,r.random()*40,r.random()*40)); S=(of,0); g=link(bpy.data.objects.new('g',None))
    d,f=ball(int(760*Q),int(420*Q)); a,b,cc=L3(K['a']),L3(K['b']),L3(K['c']); dk=L3('#4e2006')
    # къде стоят парчетата: гъсто отгоре и по ръба
    sp=[]; tries=0; want={'choc':19,'nut':15,'party':9}[kind]
    while len(sp)<want and tries<900:
        tries+=1; t=r.uniform(0,2*math.pi); h=min(.995,(math.sqrt(r.uniform(0,1.0))*.97)**(1/.72)); z=math.sqrt(1-h*h)*(1 if h<.93 or r.random()<.6 else -.6); q=Vector((h*math.cos(t),h*math.sin(t),z))
        if all((q-o).length>.36 for o,_ in sp): sp.append((q,r.uniform(.12,.22)))
    C=np.array([tuple(q) for q,_ in sp]); RR=np.array([s for _,s in sp]); V=np.empty_like(d); CO=np.empty_like(d)
    near=np.linalg.norm(d[:,None,:]-C[None],axis=2)/(RR[None]*1.15)
    for i,q in enumerate(d):
        p,ck,l=surf(q,S); m=near[i].min(); rim=math.exp(-((m-1.08)/.22)**2)*.030-(.045*(1-m) if m<1 else 0); nn=Vector((p.x*.75,p.y*.75,p.z*2.4)).normalized(); p=p+nn*rim
        t=clamp(.52+l*3.2+.55*fr(p*3.2+of,4)); col=a*(1-t)+b*t; edge=ss(.55,1.0,math.hypot(p.x,p.y))*ss(.2,-.15,p.z); col=col*(1-.55*edge)+dk*.55*edge; k2=clamp(ck*1.15)*(1-.5*edge); col=col*(1-k2)+cc*k2
        if kind=='choc' or kind=='nut': s=math.exp(-((m-1.0)/.16)**2)*.30; col=col*(1-s)+dk*s
        V[i]=p; CO[i]=col
    body=weld(link(build('c',V,f,DOUGH,CO))); body.parent=g; parts=[body]
    for i,(q,s) in enumerate(sp):
        p,_,_=surf(q,S); nn=Vector((p.x*.75,p.y*.75,p.z*2.4)).normalized(); melted=kind=='party' or r.random()<.35
        if kind=='nut' and i%3!=0: o=walnut(K['seed']+num*37+i,s*1.0)
        else: o=hull(K['seed']+num*31+i,s*1.2,.62,.34 if melted else .12); o.data.materials.append(WHITE if kind=='party' else MELT if melted else CHOC)
        link(o); o.parent=g; o.location=p+nn*(-s*(.34 if melted else .24)); o.rotation_euler=(nn.to_track_quat('Z','Y')@Vector((r.uniform(-.5,.5),r.uniform(-.5,.5),1)).normalized().to_track_quat('Z','Y')).to_euler(); o.rotation_euler.rotate_axis('Z',r.random()*6); parts.append(o)
    small=70 if kind!='party' else 24
    for i in range(small):      # дребни трошици и стружки
        z=r.uniform(-.1,.98); t=r.uniform(0,6.283); h=math.sqrt(1-z*z); p,_,_=surf((h*math.cos(t),h*math.sin(t),z),S); o=link(hull(900+i+num,r.uniform(.016,.042),.7,.3,9)); o.data.materials.append(CHOC if kind!='party' else WHITE); o.parent=g; o.location=p; o.rotation_euler=(r.random()*6,r.random()*6,r.random()*6); parts.append(o)
    if kind=='party':
        base=[sprinkle(m).data for m in SPR]
        for i in range(330):
            z=r.uniform(-.12,.995); t=r.uniform(0,6.283); h=math.sqrt(1-z*z); p,_,_=surf((h*math.cos(t),h*math.sin(t),z),S); nn=Vector((p.x*.75,p.y*.75,p.z*2.4)).normalized(); tg=nn.cross(Vector((r.uniform(-1,1),r.uniform(-1,1),r.uniform(-1,1)))).normalized(); tg=(tg+nn*r.uniform(-.25,.35)).normalized()
            o=link(bpy.data.objects.new('s',base[r.randrange(7)])); o.parent=g; o.location=p+nn*.012; o.rotation_euler=tg.to_track_quat('Z','Y').to_euler(); parts.append(o)
    else:
        bm=bmesh.new(); bmesh.ops.create_cube(bm,size=1); bmesh.ops.bevel(bm,geom=bm.edges[:],offset=.09,segments=2,affect='EDGES'); sm=bpy.data.meshes.new('salt'); bm.to_mesh(sm); bm.free(); sm.materials.append(SALT)
        for i in range(46):
            z=r.uniform(.45,.99); t=r.uniform(0,6.283); h=math.sqrt(1-z*z); p,_,_=surf((h*math.cos(t),h*math.sin(t),z),S); s=r.uniform(.016,.040); o=link(bpy.data.objects.new('sa',sm)); o.parent=g; o.location=p+Vector((0,0,s*.35)); o.scale=(s,s*r.uniform(.6,1.1),s*r.uniform(.45,.9)); o.rotation_euler=(r.random(),r.random(),r.random()*6); parts.append(o)
    cutters=[]
    if bite:      # отхапване отпред: три сфери с ронлива повърхност
        for x,y,z,rad in [(-.30,-1.10,.10,.50),(.16,-1.12,.06,.54),(.58,-1.04,.12,.44)]: cutters.append(crumbball(x,y,z,rad,int(x*50)+9))
    if cut is not None: cutters.append(crumbwall(cut))
    if cutters:
        for k in cutters:
            if kind!='party': k.data.materials[0]=CHOCIN
        for o in parts:
            if o.name.startswith(('c','h','w')):
                if o.modifiers.get('b'): pass
                for k in cutters: m=o.modifiers.new('cut','BOOLEAN'); m.object=k; m.operation='DIFFERENCE'; m.solver='EXACT'; m.material_mode='TRANSFER' if o is body else 'INDEX'
            else:
                w=o.location
                for k in cutters:
                    if k.get('wall') is None and (w-Vector(k['c'])).length<k['r']*1.02 or k.get('wall') is not None and w.x*k['wall']>-.02: o.hide_render=True
        vol=lambda me:(lambda b:(b.from_mesh(me),b.calc_volume(),b.free())[1])(bmesh.new())
        bpy.context.view_layer.update(); dg=bpy.context.evaluated_depsgraph_get()      # рязането се смята веднъж
        for o in parts:
            if not o.modifiers or o.hide_render: continue
            for sv,own in (('EXACT',False),('MANIFOLD',False),('EXACT',True),('FLOAT',False)) if o is body else ((None,False),):      # тестото: проверява обема и при счупен разрез пробва друг начин
                if sv and (sv,own)!=('EXACT',False):
                    for m in o.modifiers:
                        if m.type=='BOOLEAN': m.solver=sv; m.use_self=own
                    bpy.context.view_layer.update(); dg=bpy.context.evaluated_depsgraph_get()
                me=bpy.data.meshes.new_from_object(o.evaluated_get(dg),preserve_all_data_layers=True,depsgraph=dg); k_=vol(me)/vol(o.data) if o is body else 1
                if o is not body: break
                print('cut',sv,own,round(k_,3),'ok' if .3<k_<.99 else 'пак')
                if .3<k_<.99: break
            else: print('CUT Error')
            o['m']=1; o['k']=1; o.modifiers.clear(); o.data=me
    return g
def crumbball(x,y,z,rad,seed):
    d,f=ball(int(260*Q),int(180*Q)); of=Vector((seed*1.7,seed*.9,seed)); v=np.array([(1+.10*noise.noise(Vector(q)*3+of)+.13*fr(Vector(q)*7+of,5))*q*rad for q in d]); o=weld(link(build('k',v,f,CRUMB))); o.location=(x,y,z); o.hide_render=True; o['c']=(x,y,z); o['r']=rad; return o
def crumbwall(side):
    """стена от трохи в равнината x=0; side +1 реже дясното"""
    n=int(240*Q); v=[]; f=[]
    for j in range(n+1):
        for i in range(n+1):
            y=(i/n-.5)*3; z=(j/n-.5)*1.8; p=Vector((0,y*2.2,z*2.2)); x=.16*noise.noise(p*.9+Vector((3,1,4)))+.085*fr(p*2.6,6); v.append((x,y,z))
    m=len(v); v+=[(side*2.5,a[1],a[2]) for a in v]
    q=lambda i,j,o=0: o+j*(n+1)+i
    for j in range(n):
        for i in range(n): f.append((q(i,j),q(i+1,j),q(i+1,j+1),q(i,j+1))); f.append((q(i,j,m),q(i,j+1,m),q(i+1,j+1,m),q(i+1,j,m)))
    for i in range(n): f+=[(q(i,0),q(i,0,m),q(i+1,0,m),q(i+1,0)),(q(i,n),q(i+1,n),q(i+1,n,m),q(i,n,m)),(q(0,i),q(0,i+1),q(0,i+1,m),q(0,i,m)),(q(n,i),q(n,i,m),q(n,i+1,m),q(n,i+1))]
    if side>0: f=[t[::-1] for t in f]
    o=link(build('k',v,f,CRUMB)); o.hide_render=True; o['wall']=side; return o
def strand(p0,p1,r0,sag,thin):
    v=[];f=[];n,s=60,18
    P=[p0.lerp(p1,i/n)+Vector((0,.006*math.sin(i*.17),-sag*4*(i/n)*(1-i/n))) for i in range(n+1)]
    for i,p in enumerate(P):
        t=i/n; d=(P[min(n,i+1)]-P[max(0,i-1)]).normalized(); a=d.cross(Vector((0,0,1))).normalized(); b=d.cross(a); r=r0*(thin+(1-thin)*(abs(t*2-1)**2.4))
        for k in range(s): q=2*math.pi*k/s; v.append(p+(a*math.cos(q)+b*math.sin(q))*r)
    for i in range(n):
        for k in range(s): q=(k+1)%s; f.append((i*s+k,i*s+q,(i+1)*s+q,(i+1)*s+k))
    return link(build('st',[tuple(x) for x in v],f,MELT))
# ---------- светлина и камера ----------
def area(loc,to,sx,sy,e,c=(1,1,1)):
    l=bpy.data.lights.new('a','AREA'); l.shape='RECTANGLE'; l.size=sx; l.size_y=sy; l.energy=e; l.color=c; o=link(bpy.data.objects.new('a',l)); o.location=loc; o.rotation_euler=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler()
area((-3.4,-2.6,4.2),(0,0,0),2.2,2.2,300,(1,.95,.88)); area((4,-1.8,2.2),(0,0,0),1.2,3,95,(1,.93,.85)); area((0,3.6,3),(0,0,0),3,1.4,190,(1,.97,.92)); area((0,-5,1),(0,0,0),3.5,2,60)
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(1,.96,.9,1); w.node_tree.nodes['Background'].inputs[1].default_value=.42
cam=bpy.data.cameras.new('c'); co=link(bpy.data.objects.new('c',cam)); sc.camera=co
r=sc.render; r.engine='CYCLES'; r.resolution_percentage=100; r.film_transparent=True; r.image_settings.file_format='PNG'; r.image_settings.color_mode='RGBA'; r.image_settings.color_depth='16'
cy=sc.cycles; cy.samples=SPP; cy.use_adaptive_sampling=True; cy.adaptive_threshold=.006; cy.use_denoising=True; cy.denoiser='OPENIMAGEDENOISE'; cy.max_bounces=12; cy.diffuse_bounces=5; cy.glossy_bounces=8; cy.transmission_bounces=8; cy.sample_clamp_indirect=6; cy.caustics_reflective=False; cy.caustics_refractive=False
pr=bpy.context.preferences.addons['cycles'].preferences; pr.compute_device_type='METAL'; pr.get_devices()
for d_ in pr.devices: d_.use=(d_.type!='CPU')
cy.device='GPU'; sc.view_settings.view_transform='AgX'; sc.view_settings.look='AgX - Medium High Contrast'; sc.view_settings.exposure=.05
def view(scale,w,h,loc,to): r.resolution_x=int(w); r.resolution_y=int(h); cam.type='ORTHO'; cam.ortho_scale=scale; co.location=loc; co.rotation_euler=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler()
def wipe():
    for o in list(bpy.data.objects):
        if o.type not in('LIGHT','CAMERA'): bpy.data.objects.remove(o,do_unlink=True)
for J in JOBS:
    p=J.split(':'); path=f'{OUT}/'+(f'{int(p[1]):02d}' if p[0]=='break' else J.replace(':','-'))
    if os.path.exists(path+'.png') and not os.environ.get('FORCE'): continue
    if p[0]!='break': wipe()
    if p[0]=='cookie': g=cookie(p[1],int(p[2]),len(p)>3); g.rotation_euler=(0,0,0 if len(p)>3 else int(p[2])*1.3); view(2.5,WID,WID*.52,(0,-6,1.75),(0,0,.045))
    elif p[0]=='top': g=cookie(p[1],int(p[2])); view(2.3,WID,WID,(0,-.9,6),(0,0,0))
    elif p[0]=='piece':
        n=int(p[2])
        if p[1]=='choc': o=link(hull(200+n*7,.5,.45,.05,12)); o.data.materials.append(CHOC); o.rotation_euler=(.9+n*.7,.4*n,n)
        elif p[1]=='walnut': o=link(walnut(70+n,.52)); o.rotation_euler=(.9,.3*n-.3,.5+n)
        elif p[1]=='crumb': o=link(crumbball(0,0,0,.45,n+3)); o.hide_render=False
        else:
            rr=random.Random(n)
            for i in range(120): q=Vector([rr.gauss(0,1) for _ in range(3)]).normalized(); o=link(sprinkle(SPR[i%7],.17,.034)); o.location=q*rr.uniform(.12,.36); o.rotation_euler=(rr.random()*6,rr.random()*6,0)
        view(1.35,WID,WID,(0,-6,1.2),(0,0,0))
    elif p[0]=='break':       # половинките се раздалечават, шоколадът се тегли и се къса
        t=int(p[1])/(int(p[2])-1)
        if not bpy.data.objects.get('L'):
            wipe(); a=cookie('choc',7,cut=1); a.name='L'; b=cookie('choc',7,cut=-1); b.name='R'
        for o in [o for o in bpy.data.objects if o.name.startswith('st')]: bpy.data.objects.remove(o,do_unlink=True)
        e=ss(.04,1,t); dx=.02+.74*e; ang=-.16*e; yaw=.80*ss(.10,1,t); pa,pb=bpy.data.objects['L'],bpy.data.objects['R']
        for o,s in((pa,-1),(pb,1)): o.location=(s*dx,0,.05*math.sin(e*2.2)); o.rotation_euler=(0,s*ang,s*yaw)
        bpy.context.view_layer.update(); R_=random.Random(4)
        for i in range(8):
            y=-.62+.155*i+R_.uniform(-.05,.05); z=R_.uniform(-.12,.10); lim=.55+.9*R_.random(); r0=(.085,.05,.03,.07)[i%4]*R_.uniform(.85,1.15); A_=pa.matrix_world@Vector((-.04,y,z)); B_=pb.matrix_world@Vector((.04,y+R_.uniform(-.06,.06),z))
            if e<.02: continue
            if e<lim: strand(A_,B_,r0,.05*e+.16*R_.random()*e,max(.16,1-e/lim*.84))
            else: M=(A_+B_)/2; k=.22; strand(A_,A_.lerp(M,k*1.1)+Vector((0,0,-.13)),r0*.8,-.01,.12); strand(B_,B_.lerp(M,k)+Vector((0,0,-.12)),r0*.8,-.01,.12)
        view(4.1,WID,WID*.5625,(0,-6,2.6),(0,0,-.02))
    r.filepath=path+'.tmp.png'; bpy.ops.render.render(write_still=True); os.rename(path+'.tmp.png',path+'.png')
