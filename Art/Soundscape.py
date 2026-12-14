"""Deterministic mono foley and wildlife, rendered with the Python standard library."""
from math import sin, exp, pi
from pathlib import Path
from array import array
import random, wave, sys
from math import tanh
out=Path(__file__).parent/'Sounds'
out.mkdir(exist_ok=True)
rate=32000
r=random.Random(18407)
def emit(name,duration,signal):
    data=array('h')
    a=b=c=0
    for i in range(round(rate*duration)):
        t=i/rate
        n=r.uniform(-1,1)
        a+=.028*(n-a)
        b+=.43*(n-b)
        c+=.004*(n-c)
        v=signal(t,a-c,b-a,c)
        fade=min(1,t*125,(duration-t)*125)
        data.append(round(max(-.95,min(v,.95))*fade*32000))
    with wave.open(str(out/(name+'.wav')),'wb') as f:
        f.setparams((1,2,rate,0,'NONE',''))
        f.writeframes(data.tobytes())
def chirp(t,base,delta,span):
    if not 0<t<span: return 0
    p=2*pi*t*(base+delta*t)+.32*sin(2*pi*44*t)
    return sin(pi*t/span)**2*(sin(p)+.23*sin(2.02*p)+.09*sin(3*p))
def marsh(t,lo,hi,bass):
    rush=(lo*.41+bass*1.1+hi*.021)*(.68+.19*sin(t*2.25)+.13*sin(t*.9))
    insects=.008*(sin(t*24822)+sin(t*24850))*(1+sin(t*93))*(.5+.44*sin(t*1.24))
    birds=chirp(t%7.7-1.2,1680,910,.28)+chirp(t%7.7-1.55,1970,-770,.36)+chirp(t%8.5-4,542,-332,.43)
    return rush+insects+.047*birds
# Launching the generator with --combat-only keeps the original takes intact.
# Run Tools/Wild.py in the Unreal commandlet to import any new WAVs.
if '--combat-only' not in sys.argv and '--coast-only' not in sys.argv:
    emit('Marsh',24,marsh)
    emit('Pad',.29,lambda t,a,b,c: (a*1.3+.27*b+.3*sin(2*pi*t*(88-80*t)))*exp(-25*t))
    emit('Wade',.62,lambda t,a,b,c: (.99*a+.34*b)*exp(-9*t)+.1*chirp(t-.089,340,1380,.11))
    emit('Forage',.72,lambda t,a,b,c: (.94*a+.2*b)*(exp(-19*t)+exp(-24*abs(t-.19)))+.12*chirp(t-.22,370,210,.32))
    emit('Call',1.15,lambda t,a,b,c: .3*chirp(t,510,515,.42)+.27*chirp(t-.45,750,-340,.55))
    emit('Snarl',1.2,lambda t,a,b,c:(a*1.3+b*.06+.24*sin(t*536+6*sin(t*65))+.18*sin(t*805+3*sin(t*66)))*sin(pi*t/1.2)**1.4)
    emit('Focus',.81,lambda t,a,b,c: .19*chirp(t,498,-74,.62)+.08*chirp(t-.07,750,-74,.62))
    emit('Inherit',3.45,lambda t,a,b,c: sum(.135*sin(t*2*pi*f)*exp(-1.63*(t-d))*min(1,(t-d)*18) for f,d in [(196,0),(293.66,.19),(392,.38),(493.88,.57),(587.33,.76),(880,.95)] if t>d))

def decay(t,d,attack=.002):
    return 0 if t<0 else min(1,t/attack)*exp(-t/d)

def knocks(t,f,tail,air):
    # An inharmonic bony shell struck, with its stiffer ridges damping fastest.
    if t<0: return 0
    x=2*pi*t*f
    return (sin(x)*decay(t,tail)+.41*sin(x*2.32)*decay(t,tail*.55)
            +.18*sin(x*4.66)*decay(t,tail*.22)+air*.73*decay(t,.015))

def bite(t,lo,hi,bass):
    # The low warning breath forms the anticipation. The short hard closure
    # starts exactly 400 ms later, in time with frame 25 of HunterBite.
    rasp=sin(2*pi*t*(83+38*t)+1.25*sin(2*pi*36*t))
    breath=min(1,t/.09)*max(0,min(1,(.36-t)/.085))
    flutter=.76+.24*sin(2*pi*30*t+1.9*sin(t*24))
    lead=breath*flutter*(.19*rasp+.108*sin(2*pi*247*t+rasp*2.3)+1.18*lo+.058*hi)
    closing=t-.40
    slip=exp(-((t-.364)/.043)**2)*(lo+.31*hi)
    jaw=.55*knocks(closing,219,.043,hi)+.38*knocks(closing-.021,328,.032,hi)
    chest=.46*sin(2*pi*closing*(103-96*closing))*decay(closing,.108)
    return .93*tanh(1.37*(lead+slip+jaw+chest))

def deflect(t,lo,hi,bass):
    scrape=exp(-((t-.083)/.044)**2)*(.21*hi+.55*lo)
    plates=sum(g*knocks(t-delay,f,tail,hi) for delay,g,f,tail in
               ((.009,.52,526,.087),(.028,.38,711,.059),(.105,.23,919,.055),(.182,.13,462,.083)))
    hollow=.39*sin(2*pi*151*t)*decay(t-.009,.085)
    return .93*tanh(1.39*(plates+scrape+hollow))

def evade(t,lo,hi,bass):
    push=(.91*lo+.12*hi+.37*sin(t*2*pi*(133-155*t)))*decay(t,.039)
    plant=(1.3*lo+.12*hi+.27*sin(t*2*pi*102))*decay(t-.316,.075)
    passing=exp(-((t-.186)/.107)**2)*(.61+.14*sin(2*pi*18*t)+.19*sin(2*pi*5*t))
    wind=passing*(lo*2.4+bass*3.7+hi*.19+.061*sin(t*2*pi*(448-363*t)))
    return .93*tanh(1.32*(push+plant+wind))

def hurt(t,lo,hi,bass):
    # Related to the Reedrunner call, but with an abrupt breathy onset,
    # downward bend and a strained second syllable.
    def yelp(q,base,drop,length):
        if q<0 or q>length: return 0
        pitch=2*pi*q*(base-q*drop)+.48*sin(q*163)+.23*sin(q*80)
        env=min(1,q/.026)*(1-q/length)**1.31
        return env*(sin(pitch)+.23*sin(2.014*pitch)+.14*sin(pitch*.5)+lo*1.7+.086*hi)
    thump=(.39*sin(2*pi*t*(117-135*t))+1.8*lo+.19*hi)*decay(t,.058)
    return .93*tanh(1.22*(thump+.47*yelp(t-.023,688,676,.327)+.21*yelp(t-.248,412,345,.321)))

cues={'Bite':(.85,bite), 'Deflect':(.63,deflect), 'Evade':(.65,evade), 'Hurt':(.70,hurt)}
for index,(cue,(seconds,synth)) in enumerate(cues.items()):
    r.seed(25347+index)
    if '--coast-only' not in sys.argv:
        emit(cue,seconds,synth)

def skimmer(t,lo,hi,bass):
    return .24*chirp(t,966,1233,.223)+.22*chirp(t-.172,1600,-733,.36)+.18*chirp(t-.631,1210,204,.155)+.09*chirp(t-.89,1220,-550,.25)
def rain(t,lo,hi,bass):
    onset=min(1,t/.5,(6.3-t)/.5)
    drift=.63+.075*sin(3*t)+.084*sin(5.9*t)
    return onset*drift*(1.37*lo+.16*hi+1.1*bass+.08*chirp(t%1.4-.3,640,810,.08))
def weave(t,lo,hi,bass):
    strokes=sum(knocks(t-delay,f,.054,hi)*.3 for delay,f in ((0,411),(.19,633),(.48,372)))
    return strokes+exp(-((t-.33)/.21)**2)*(.73*lo+.1*hi)+.125*chirp(t-.58,815,98,.41)
if '--combat-only' not in sys.argv:
    r.seed(71)
    emit('SkimmerSong',1.2,skimmer)
    emit('Rainfall',6.3,rain)
    emit('Weave',1.04,weave)
