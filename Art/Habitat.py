"""Deterministic habitat assets. Blender 5.3 background script. Geometry in centimeters."""
from pathlib import Path
from math import sin,cos,pi,tau,exp,radians,sqrt,atan2
import bpy, random, sys
import numpy as np
from mathutils import Vector as V, noise
from struct import pack

ROOT=Path(__file__).parent
OUT=ROOT/'Habitat'
OUT.mkdir(exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
scene=bpy.context.scene
scene.unit_settings.system='METRIC'
scene.unit_settings.scale_length=.01
scene.unit_settings.length_unit='CENTIMETERS'
bpy.context.preferences.filepaths.save_version=0
random.seed(815)
noise.seed_set(533)
R=random.uniform
angle=lambda:R(-pi,pi)
up=V((0,0,1))
axis=V((1,0,0))
def pol(a,r,z=0):return V((cos(a)*r,sin(a)*r,z))
def sat(x):return min(1,max(0,x))
def mix(a,b,t):return a+(b-a)*sat(t)
def rgb(h):return V(tuple(int(h[i:i+2],16)/255 for i in (0,2,4)))
def n(p,s):return noise.noise(p/s,noise_basis='PERLIN_NEW')
def ramp(a,b,t):return mix(rgb(a),rgb(b),t)

def tile():
    # Three independent seamless noise fields. Mountain-scale strata, sand grains,
    # gritty ridges, and coarse silt riffles. Each tile repeats at 2.75 meters.
    g=np.random.default_rng(241)
    N=1024
    def plane(freq):
        v=g.uniform(-1,1,(freq,freq)).astype('f')
        u=np.linspace(0,freq,N,endpoint=False,dtype='f')
        i=u.astype('i')
        k=u-i
        k=k*k*(3-2*k)
        for d in (0,1):
            v=(1-k)*v[:,i]+k*v[:,(i+1)%freq]
            v=v.T
        return v
    f=[plane(2**k) for k in range(2,11)]
    coarse=sum(z*(.73**i) for i,z in enumerate(f))
    grains=sum(z*(.92**i) for i,z in enumerate(f[3:]))
    height=f[-2]*.38+f[-1]*.41+grains*.37+abs(f[-4]+.45*f[-5])
    speckled=grains*0.137 + .32*np.maximum(0,abs(f[-2]+f[-1])-1.3)
    data=np.array([speckled,coarse*.19,height*.21]).transpose(1,2,0)
    data=np.uint8(np.clip(128+data*255,0,255))
    with open(OUT/'Silt.tga','wb') as fp:
        fp.write(pack('<BBBHHBHHHHBB',0,0,2,0,0,0,0,0,N,N,24,32))
        fp.write(data.tobytes())

class Mesh:
    def __init__(self,name):
        self.name=name
        self.v=[];self.f=[];self.cols=[]
    def pt(self,pos,col):
        self.v.append(pos[:])
        # Alpha stores exposed blade weight for the vertex wind material.
        wave=sat((pos.z-4)/88)
        if self.name in ('Mangrove','Russet','Redspire'):wave=sat((pos.z-320)/550)
        self.cols.append((*[sat(c)**2.2 for c in col],wave))
        return len(self.v)-1
    def strip(self,a,b,closed=True):
        for j in range(len(a) if closed else len(a)-1):
            k=(j+1)%len(a)
            self.f.append((a[j],a[k],b[k],b[j]))
    def stem(self,path,radii,base,tip,steps=6,rough=0,flatten=1):
        lines=[]
        shade=[R(.74,1.10) for _ in range(steps)]
        for j,(p,r) in enumerate(zip(path,radii)):
            d=(path[min(j+1,len(path)-1)]-path[max(j-1,0)]).normalized()
            e=d.orthogonal().normalized() if j==0 else (e-d*e.dot(d)).normalized()
            f=d.cross(e)
            t=j/(len(path)-1);c=mix(base,tip,t)
            line=[]
            for i in range(steps):
                a=i*tau/steps
                q=p+(e*cos(a)+f*(sin(a)*flatten))*(r*(1+rough*R(-1,1)))
                line.append(self.pt(q,c*(shade[i]*R(.9,1.1))))
            if lines:self.strip(lines[-1],line)
            lines.append(line)
        self.f.append(tuple(reversed(lines[0])))
        self.f.append(tuple(lines[-1]))
    def leaf(self,p,a,reach,h,drop,width,c0,c1,steps=5,curl=0.18,twist=0,crease=.2):
        # Fold around a central midrib. Tend the blade downward toward the tip.
        prev=None
        for i in range(steps+1):
            t=i/steps
            mid=p+pol(a,reach*t, h*t-drop*t*t)+pol(a+pi/2,curl*reach*t*t)
            norm=pol(a,-(h-2*drop*t),reach).normalized()
            side=pol(a+pi/2,1)
            side=(side+norm*twist*t).normalized()
            w=width*(.02+sin(pi*(.13+t*.87))**.78)
            c=mix(c0,c1,t**.8)
            line=[self.pt(mid+side*w,c),self.pt(mid+norm*(w*crease),c*1.27),self.pt(mid-side*w,c*.90)]
            if prev:self.strip(prev,line,False)
            prev=line
    def save(self):
        m=bpy.data.meshes.new(self.name)
        m.from_pydata(self.v,[],self.f)
        m.update()
        m.polygons.foreach_set('use_smooth', np.ones(len(m.polygons),dtype=bool))
        attr=m.color_attributes.new(name='Pigment',type='FLOAT_COLOR',domain='POINT')
        attr.data.foreach_set('color',np.asarray(self.cols,dtype=np.float32).ravel())
        uv=m.uv_layers.new(name='UVMap')
        idx=np.empty(len(m.loops),dtype=np.int32)
        m.loops.foreach_get('vertex_index',idx)
        xy=np.array(self.v,dtype=np.float32)@np.array([[.01,.002],[.002,.01],[.004,.006]],dtype=np.float32)
        if self.name in ('Valley','Lagoon','MineralPool'):
            xy=np.array(self.v,dtype=np.float32)[:,:2]/128.0
        if self.name in ('Gate','Rib'):
            # Unroll the rock tube across its seam to prevent tangent flips.
            width=42 if self.name=='Gate' else 24
            u=(idx%width).reshape((-1,4))
            u[(u[:,0]==width-1),1:3]=width
            w=np.stack((u.ravel()/width,(idx//width)/width),axis=1)
            uv.data.foreach_set('uv',w.astype(np.float32).ravel())
        else:uv.data.foreach_set('uv',xy[idx].ravel())
        obj=bpy.data.objects.new(self.name,m)
        scene.collection.objects.link(obj)
        bpy.ops.object.select_all(action='DESELECT')
        obj.select_set(True)
        bpy.context.view_layer.objects.active=obj
        bpy.ops.export_scene.fbx(filepath=str(OUT/(obj.name+'.fbx')),use_selection=True,
            object_types={'MESH'},axis_forward='Y',axis_up='Z',colors_type='SRGB',
            apply_unit_scale=True,apply_scale_options='FBX_SCALE_UNITS',mesh_smooth_type='FACE',
            bake_anim=False,use_triangles=True)
        print(self.name,len(self.v),len(self.f))

def sunfruit():
    m=Mesh('Sunleaf')
    for i in range(25):
        t=i/25
        m.leaf(V((0,0,-1)),i*2.4,48-30*t,R(41,59)+15*t,46-27*t,R(5,10),
               rgb('20381e'),ramp('437249','95a449',R(0,1)),8,R(-.4,.4),R(-.8,.8),.34)
    # A tall, asymmetrical, forked candelabra of individually seeded fruit.
    f=Mesh('Sunfruit')
    for j in range(5):
        a=j*2.4
        end=pol(a,13 if j else 2, R(41,53) if j else 61)
        m.stem([V((0,0,-5)),end*.41,end*.9+up*3,end],[3,2,1.7,1.4],rgb('44461d'),rgb('968437'))
        for k in range(5):
            m.leaf(end-up*3,a+k*tau/5,10,17,13,3,rgb('51622b'),rgb('b49333'),4)
        for k in range(8):
            b=k*2.4
            p=end+pol(b,4 if k else 0,3*k-2)
            color=ramp('ef5314','ffc126',k/8)
            f.stem([p+up*t for t in (-1,2,6,10,12)],[.7,4.2,4.7,3,.3],
                   rgb('9c2c0c'),color,8,.05)
            for v in range(3):
                f.leaf(p+up*8,b+v*tau/3,4,8,2,1.7,color,rgb('ffdf70'),3)
    m.save()
    f.save()

tile()
sunfruit()


def shore(a):
    return 788 + 37*sin(3*a+1)+26*sin(7*a)-12*cos(13*a+.6)+7*sin(23*a+.5)
def valley():
    # The ring spacing is tight along the playable shore, widening at distant peaks.
    m=Mesh('Valley')
    N=256
    rings=[i*100 for i in range(1,6)]+[580,630,680,720,740,758,772,781,789,797,809,825,843,864,886,910,937,966]
    rings+=[1000+31*i for i in range(132)]+[5130+i*50 for i in range(94)]+[9900+95*i for i in range(62)]+[15800+150*i for i in range(95)]
    prev=[]
    for r in rings:
        line=[]
        for i in range(N):
            a=(i+R(-.05,.05))*tau/N
            rr=r+R(-1,1)*(3 if r<1000 else 4 if r<5000 else 17)
            coast=shore(a)
            rr+=(coast-788)*sat(1-abs(r-788)/230)
            p=pol(a,rr)
            d=rr-coast
            if r<9850:
                path=sat((-p.x-650)/400)*sat(1-abs(p.y+sin(p.x*.005)*100)/740)
                f=n(p,675)+.56*n(p,210)+.31*n(p,67)
                earth=ramp('80634f','b3966c',f+.54)
                grass=ramp('45482d','747335',.5+f)
                c=mix(earth,grass,sat(1-path*.8+f)*sat((d-40)/330))
                c=mix(rgb('5e5544'),c,sat(d/109))
                c*=R(.93,1.08)
                z=1.6*sat(d/22)+(n(p,165)*1.32+R(-.55,.4))*sat(d/100)
                z+=max(-4,min(0,d*.092))
                if d<0:c=mix(rgb('24483d'),rgb('7a7045'),1+d/53)
                if r>4310:
                    # The FBX axis conversion mirrors Blender Y. Copper woodland
                    # lies south in this file, north on the game map.
                    edge=sat((r-4310)/1170)
                    trail=sat(1-abs(p.x+170*sin(p.y*.003))/480)
                    rust=ramp('422c21','a5552e',.55+f*.8)
                    fen=ramp('344940','748968',.52+.8*f)
                    slate=ramp('70564c','ab8652',.63+f)
                    c=mix(c,slate,edge*.51)
                    c=mix(c,rust,edge*sat((-p.y-3050)/1270))
                    c=mix(c,fen,edge*sat((p.y-3050)/1270))
                    c=mix(c,earth,.45*trail)
                    # Three wetland pools have mineral-rich silvery margins.
                    for x,y,radius in [(0,6600,1050),(-2380,6110,420),(2460,6850,460)]:
                        dist=sqrt((p.x-x)**2+(p.y-y)**2)-radius
                        if dist<470:
                            c=mix(c,ramp('63726c','adb2a0',.43+f),sat((450-dist)/380))
                            z=min(z,1.2+.42*sat((dist+80)/160)+n(p,190)*.5)
                            c=mix(c,rgb('35555b'),sat((100-dist)/160))
            else:
                # Two rugged ridges undercut by eroding stream beds, with ironstone bands.
                near=exp(-((r-13200)/2270)**2)
                far=exp(-((r-24300)/4200)**2)
                wave=n(p,3400)+.60*n(p,1500)+.32*n(p,740)+.20*n(p,366)+.06*n(p,175)
                peaks=abs(sin(a*5.7+2.2*cos(a*5)))*.50+abs(sin(a*10.4))*.32
                z=(near*2100+far*4340)*(0.59+.56*peaks+.85*wave)
                z*=sat((r-9920)/3400)**1.4
                z=max(0,z)+R(-8,9)
                strata=sin(z*.049+16*n(p,2300))*.10+sin(z*.016+22*n(p,5300))*.10
                stone=ramp('555249','ad8960',.55+wave*.5+strata)
                c=mix(rgb('454e31'),stone,sat((z-440)/560+n(p,520)))
                c=mix(c,rgb('b5b6b0'),(z-2290+n(p,760)*440)/900)
                c=mix(c,rgb('667a82'),(r-13500)/18400)*R(.9,1.03)
            p.z=z
            line.append(m.pt(p,c))
        if prev:m.strip(line,prev)
        prev=line
    m.save()
    pool('Lagoon',False)
    pool('MineralPool',True)

def pool(name,fen):
    m=Mesh(name)
    prev=[]
    for r in [10]+[i*20 for i in range(1,39)]+[771,780,789,797,804,820,833]:
        line=[]
        for i in range(128):
            a=i*tau/128
            rr=r*shore(a)/788 if not fen else r*(.944+.023*sin(5*a)+.013*cos(11*a))
            p=pol(a,rr)
            band=n(p,173)
            c=mix(rgb('1e5556'),rgb('519487'),r/677+.35*band)
            c=mix(c,rgb('7c9c71'),(r-650)/155+.2*band)
            c=mix(c,rgb('bbcc9b'),(r-750+10*band)/57)
            p.z=.91+.15*sin(p.x*.16+p.y*.032)+.21*n(p,25)
            if fen:
                c=ramp('18434e','78ab9f',(r-141)/625+.21*band)
                c=mix(c,rgb('adc3be'),(r-729+26*band)/135)
                p.z=2.28+.12*sin(p.x*.16+p.y*.032)+.16*n(p,25)
            line.append(m.pt(p,c))
        if prev:m.strip(line,prev)
        else:m.f.append(tuple(line))
        prev=line
    m.save()

valley()


random.seed(23698)

def boulder(name,steps,rings,flint):
    m=Mesh(name)
    ridge=[R(.76,1.15) for i in range(steps)]
    prev=None
    for j in range(rings):
        t=j/(rings-1)
        radius=.15+.87*(sin(t*pi)**.38)
        line=[]
        for k in range(steps):
            a=k*tau/steps
            shape=radius*ridge[k]*(1+.119*sin(a*3+1)+R(-.08,.094))
            p=pol(a,shape*49,(t-.42)*86+R(-1.8,1.8))
            p.x+=23*t-11
            p.y+=9*cos(t*4.2)
            stone=ramp('554138','9b7360',.42+.31*sin(j*3.1)+.24*cos(j*1.3)) if flint else ramp('675241','aaa083',.5+.22*cos(j*3.3))
            lichen=ramp('566332','777643',.5+.25*cos(a*3.3))
            c=mix(stone,lichen,(t-.68)*3+n(p,26))
            line.append(m.pt(p,c*(R(.8,1.07)*(.58+t*.44))))
        if prev:m.strip(prev,line)
        else:m.f.append(tuple(reversed(line)))
        prev=line
    m.f.append(tuple(line))
    m.save()

def gate():
    m=Mesh('Gate')
    center=V((6600,0,-45))
    prev=None
    N=42
    rough=[R(.72,1.10) for i in range(N)]
    for j in range(105):
        a=j/104*3.4-.14
        st=sin(a)
        base=center+V((111*cos(a*2.5),cos(a)*978,1342*st))
        width=(1.-.4*st+.09*sin(9*a)+.061*sin(a*5)+.023*sin(a*21))
        line=[]
        for k in range(N):
            b=tau*k/N
            p=base+V((558*cos(b),cos(a)*586*sin(b),416*st*sin(b)))*width*rough[k]
            p+=V((R(-13,13),R(-28,28),R(-15,15)))
            # Erosion lines pass through both sides of the arch.
            layer=cos(.057*p.z+2*n(p,430))*.14+.5*sin(.026*p.z+1.2*n(p,730))
            p.x-=31*layer
            c=ramp('684334','b38a61',.45+layer*.58+n(p,211)*.24)
            c=mix(c,rgb('615a30'),(p.z-1430)/108+n(p,160))
            line.append(m.pt(p,c*(R(.8,1.08)*(.76+.23*sin(b)))))
        if prev:m.strip(prev,line)
        prev=line
    m.save()

def tussock(name,dry):
    m=Mesh(name)
    for j in range(15):
        a=angle()
        p=pol(a,R(0,14),-.5)
        h=R(13,34)
        end=ramp('6e8138','bcaf52',R(0,1)) if not dry else ramp('a59b43','e0c788',R(0,1))
        m.leaf(p,a,R(4,17),h,R(3,12),R(.55,1.62),rgb('45411f') if dry else rgb('303817'),end,2,R(-.24,.27),R(-1.5,1.5))
    m.save()

def sedge():
    m=Mesh('Sedge')
    for k in range(30):
        a=angle()
        p=pol(a,R(0,20),-3)
        end=ramp('497439','94aa4b',R(.1,1))
        m.leaf(p,a,R(6,33),R(46,92),R(12,37),R(.78,1.85),rgb('1d3125'),end,4,R(-.25,.2),R(-1.6,1.6))
    for k in range(5):
        a=angle()
        p=pol(a,R(0,21),-4)
        h=R(62,98)
        d=pol(a,R(6,18),h)
        m.stem([p,p+d*.51,p+d],[.98,.81,.53],rgb('4e5222'),rgb('c6ad51'),4)
        for j in range(7):
            m.leaf(p+d+up*j*1.6,j*2.4,R(1.4,4),7,1,1.3,rgb('965528'),rgb('edad58'),2)
    m.save()

def fern():
    m=Mesh('Fern')
    for j in range(9):
        a=j*2.4
        l=R(33,63);h=R(24,66)
        p=pol(a,R(2,12),0)
        def spine(t):
            return p+pol(a,t*l,h*(1.79*t-1.27*t*t))
        m.stem([spine(k/4) for k in range(5)],[1.21,1.05,.88,.51,.25],rgb('354524'),rgb('aeb147'),4)
        c=ramp('54733a','8da845',R(.2,1))
        for k in range(7):
            t=(k+2)/9
            for side in (-1,1):
                w=(1.2-.8*t)*l*.39
                m.leaf(spine(t),a+side*(1.5-t),w,10,6+6*t,w*.24,rgb('254530'),c,3,.1,.2*side)
    m.save()

def pads():
    m=Mesh('Raft')
    for j in range(9):
        p=pol(j*2.4,sqrt(j)*11,1.6)
        width=R(6,14)
        prev=None
        for k in range(4):
            line=[]
            for i in range(11):
                a=j*2.3+(.3+5.72*i/10)
                q=p+pol(a,width*(k+.15)/3,.22*sin(i*3.1+j)+k**2*.19)
                col=ramp('265742','8f9944',k/3)
                line.append(m.pt(q,col*R(.85,1.06)))
            if prev:m.strip(line,prev,False)
            prev=line
        if j%4==1:
            for z in range(14):
                m.leaf(p,z*2.4,8-z*.4,10,6-z*.24,1.58,rgb('ce8550'),rgb('ffedd2'),4)
    m.save()

boulder('Flint',15,11,True)
boulder('Boulder',13,9,False)
boulder('Pebble',7,4,False)
gate()
tussock('Grass',False)
tussock('Straw',True)
sedge()
fern()
pads()

def mangrove(amber):
    m=Mesh('Russet' if amber else 'Mangrove')
    bark=rgb('3c2a1f')
    sap=rgb('8a7351')
    tilt=pol(angle(),R(87,177))
    def bole(t):
        return up*(t*683)+tilt*t+pol(t*6.8,54)
    m.stem([bole(t/10) for t in range(11)],[126,85,66,58,50,47,41,34,31,19,11],bark,sap,18,.21)
    # Root arches and smaller buttresses.
    for i in range(12):
        a=i*2.4
        top=bole(R(.18,.54))
        bot=pol(a,R(147,336),-44)
        m.stem([top,mix(top,bot,.49)+up*R(8,96),mix(top,bot,.84)+up*22,bot],
               [28,35,26,47],sap,bark,7,.21)
    for i in range(11):
        a=i*2.4+R(-.38,.38)
        t=.36+.055*i
        top=bole(t)
        length=R(220,423)*(1.3-.6*t)
        end=top+pol(a,length,R(124,255))
        fork=mix(top,end,.62)+pol(a+1.8,43,18)
        m.stem([top,top+pol(a,length*.26,82),fork,end],[36,27,18,5],bark,sap,8,.16)
        for j in range(4):
            branch=mix(fork,end,j/3)
            heading=a+(-1 if j%2 else 1)*R(.51,2.6)
            tip=branch+pol(heading,R(70,143),R(47,112))
            m.stem([branch,mix(branch,tip,.38)-up*18,tip],[11,9,3],bark,sap,5,.2)
            # Long stringy epiphytes hanging from older growth.
            if R(0,1)<.20:
                for q in range(5):
                    root=mix(branch,tip,R(.2,1))
                    m.leaf(root,heading,R(9,28),-R(130,294),18,4,rgb('354329'),rgb('536632'),5)
            # Layered crowns of bronze and green fan fronds.
            palette=('98502e','ea973e') if amber else ('294731','809738')
            for q in range(23):
                b=q*2.4+heading
                h=R(68,152)
                spread=R(74,167)
                origin=tip+pol(b,R(-15,15))
                tipcol=ramp(*palette,R(.20,1))
                m.leaf(origin,b,spread,h,R(38,151),R(14,33),
                       rgb('522f1b' if amber else '1f3427'),tipcol,4,R(-.43,.5),R(-.85,.88),R(.2,.65))
    m.save()

def timber():
    m=Mesh('Timber')
    for i in range(10):
        base=V((R(-48,47),R(-8,8),-.3))
        v=V((R(-34,57),R(-30,31),R(5,13)))
        m.stem([base,base+v*.76,base+v],[3,2,.27],rgb('453221'),rgb('8a6e42'),4,.23)
    m.save()

mangrove(False)
mangrove(True)
timber()

# Rustwood's cinder cups have deeply fluted gills and wavy fringes.
def cup(m,p,h,r,N):
    lean=pol(angle(),h*.11)
    tip=p+up*h+lean
    m.stem([p-up*5,p+up*(h*.22)-lean*.2,p+up*(h*.65)+lean*.47,tip-up*(h*.13),tip],
           [r*.33,r*.21,r*.13,r*.23,r*.49],rgb('664133'),rgb('f8bb70'),10,.15)
    spine=angle()
    prev=None
    for j,(fraction,z) in enumerate([(.18,-.16),(.47,-.02),(.78,.05),(.97,.2),
                                      (1,.26),(.96,.29),(.79,.23),(.58,.17),(.32,.13),(.08,.08)]):
        line=[]
        for i in range(N):
            a=i*tau/N
            reach=fraction*r*(.96+.053*cos(a*9)+.06*sin(a*3+spine))
            height=z*r+r*fraction*(.12*cos(a*3)+.085*sin(5*a+spine))
            if j<4:
                c=ramp('873a1e','ffc56a',.7*(i%2)+.19)
                height+=r*(.033 if i%2 else -.03)
            elif j==4:c=rgb('ffd372')
            else:c=ramp('772036','d56025',.76-.09*(j-5)+.19*sin(5*a))
            line.append(m.pt(tip+pol(a,reach,height),c*R(.87,1.12)))
        if prev:m.strip(prev,line)
        prev=line
    m.f.append(tuple(line))
def mushrooms():
    m=Mesh('CinderCap')
    cup(m,V((0,0,0)),270,172,56)
    for j in range(11):
        p=pol(j*2.4,R(22,99))
        cup(m,p,R(51,149),R(29,65),18)
    m.save()
    m=Mesh('CinderBed')
    for j in range(4):
        cup(m,pol(j*2.4,j*10),R(17,41),R(11,22),10)
    m.save()

def redspire():
    m=Mesh('Redspire')
    bark=rgb('3c241c')
    wood=rgb('855536')
    def bole(t):
        return up*(976*t)+pol(7*t,68*t)
    m.stem([bole(i/16) for i in range(17)],
           [142,94,75,68,65,61,60,58,53,47,43,38,29,22,16,12,7],bark,wood,16,.18)
    for i in range(9):
        a=i*2.4
        m.stem([bole(.25),pol(a,65,115),pol(a,142,31),pol(a,214,-12)],
               [21,41,31,17],wood,bark,8,.22)
        # Small shelves run up the trunk in shaded vertical patches.
        for j in range(4):
            p=up*(36+19*j)+pol(a+.12*j,65)
            for k in range(6):
                m.leaf(p,a+k*.41-1,44,19,9,12,rgb('873824'),rgb('e59650'),3)
    for i in range(15):
        t=.23+.051*i
        a=i*2.4+.22
        p=bole(t)
        reach=R(310,435)*(1-.51*t)
        q=p+pol(a,reach,165+R(-62,49))
        elbow=p+pol(a+.29,reach*.48,67)
        m.stem([p,elbow,q],[31,20,4],bark,wood,8,.13)
        for j in range(4):
            start=mix(elbow,q,j/3)
            b=a+(-1 if j%2 else 1)*R(.35,1.86)
            end=start+pol(b,R(60,141),R(29,87))
            m.stem([start,mix(start,end,.47)-up*11,end],[11,6,2],bark,wood,5,.12)
            # Ragged smoke-red leaves turn amber toward the crown.
            color=ramp('8a2c20','e48b39',t+.5*R(-.54,.54))
            for k in range(15):
                m.leaf(end,k*2.4+b,R(82,153),R(51,130),R(64,197),R(18,42),
                       rgb('512222'),color*R(.78,1.17),4,R(-.46,.44),R(-1.18,1.34),.32)
            if j==1:
                for k in range(7):
                    m.leaf(start+pol(k*1.4,16),k*2.4,R(5,30),-R(67,177),22,4,
                           rgb('664026'),rgb('dc994e'),4)
    m.save()

# Pale quartz ribs bridge the wetland pools. The two feet are at local X=+/-440.
def rib():
    m=Mesh('Rib')
    N=24
    prev=None
    ridge=[R(.8,1.1) for i in range(N)]
    for j in range(61):
        a=pi*(j/60)
        h=sin(a)
        mid=V((440*cos(a),67*h*cos(a)*2,633*h-34))
        normal=V((633*cos(a),0,440*h)).normalized()
        line=[]
        for k in range(N):
            b=tau*k/N
            width=(1.09-.53*h+.09*cos(9*a))*ridge[k]
            p=mid+(normal*106*cos(b)+V((0,117*sin(b),0)))*width
            p+=V((R(-3,3),R(-7,7),R(-4,4)))
            stripe=sat(.43+.32*cos(32*a+3*n(p,160))+.28*n(p,57))
            c=ramp('638688','e2debd',stripe)*(.82+.26*cos(b))
            c=mix(rgb('425046'),c,p.z/146)
            line.append(m.pt(p,c))
        if prev:m.strip(prev,line)
        prev=line
    m.save()

def waterflower():
    m=Mesh('SilkRush')
    for j in range(24):
        a=j*2.4
        p=pol(a,R(0,12),-5)
        m.leaf(p,a,R(12,47),R(56,104),R(25,59),R(1.1,3.9),
               rgb('193a31'),ramp('4f8573','85a778',R(0,1)),5,R(-.65,.45),R(-.8,.62))
    for j in range(5):
        end=pol(j*2.4,R(7,32),R(61,123))
        m.stem([V((0,0,-5)),end*.55+up*3,end],[1.7,1.1,.68],rgb('365349'),rgb('8f9984'),5)
        for k in range(10):
            m.leaf(end,k*2.4,R(3,17),R(15,23),R(6,16),3.1,
                   rgb('72a1b2'),rgb('ebf7ed'),4,R(-.45,.56),R(-.5,.5))
        m.stem([end,end+up*10,end+up*19],[2,3,.3],rgb('557d8a'),rgb('ffc968'),6)
    m.save()
    m=Mesh('Litter')
    for i in range(15):
        a=angle()
        p=pol(angle(),R(3,63),1.8)
        m.leaf(p,a,R(6,27),6,R(4,8),R(2,6),rgb('492c22'),
               ramp('a94d25','de9449',R(.05,1)),3,.1,.26,.18)
    m.save()

mushrooms()
redspire()
rib()
waterflower()
bpy.ops.wm.save_as_mainfile(filepath=str(ROOT/'Habitat.blend'))

