"""Four original Tidekin cues, synthesized with the Python 3 standard library.
Run python Art/SkyAudio.py from the project root. Uses HighlandAudio.py's mono
32 kHz PCM export and spectral noise functions. No sampled music or recordings.
"""
from array import array
from math import sin, cos, exp, pi, tau, tanh
from concurrent.futures import ProcessPoolExecutor
from random import Random
from HighlandAudio import RATE, OUT, frames, rms, emit, puff, texture, drop, add


def wrap(bed, at, sound, gain):
    n = len(bed)
    for i, sample in enumerate(sound, frames(at)):
        bed[i % n] += sample * gain


def air(rng, span, hz, width, freq):
    # Equal-power tail folded onto the front. Both gain curves reach
    # horizontal tangents at the endpoints of the crossfade.
    data = texture(rng, span + 2, hz, width)
    n, fade = frames(span), frames(2)
    for i in range(fade):
        theta = .25*pi*(1-cos(pi*i/fade))
        data[i] = sin(theta)*data[i] + cos(theta)*data[n+i]
    for i in range(n):
        q = tau*i/n
        data[i] *= .73 + .18*sin(freq*q+.92*sin(3*q)) + .09*cos(7*q)
    return data[:n]


def pad(span, pitch, brightness):
    for i in range(frames(span)):
        t = i/RATE
        a = tau*t*pitch
        # A second oscillator breathes slightly out of unison.
        yield sin(pi*t/span)**2 * (
            sin(a+.12*sin(t*1.7)) + .43*sin(a*1.0019+.53)
            + brightness*(.17*sin(2*a+.33*sin(t*1.9)) + .09*sin(3*a)))


def bell(pitch, decay):
    for i in range(frames(decay*9)):
        t = i/RATE
        a = tau*t*pitch
        yield (1-exp(-80*t))*exp(-t/decay)*(
            sin(a)+.22*sin(2.015*a+.2)+.085*sin(3.81*a))


def stars():
    # Overlapping D, Bm, G and suspended A voicings. The first and last
    # swells interleave over the loop boundary like any other chord pair.
    b = array('d', [0.])*frames(40)
    for k, notes in enumerate(((38,57,64,66,73), (35,54,62,69,76),
                               (31,50,59,66,69), (33,52,59,62,71))):
        for j, midi in enumerate(notes):
            tone = 440*2**((midi-69)/12)
            wrap(b, 10*k+j*.67-8, pad(18+j*.9, tone, .6), (1.,.68,.52,.41,.23)[j])
    for at, midi in ((1,78),(4.5,81),(13,76),(14,74),(25,71),(27.3,78),(37,76)):
        note = list(bell(440*2**((midi-69)/12), 1.71))
        for delay, gain in ((0,.21),(.59,.074),(1.31,.042),(2.11,.027)):
            wrap(b, at+delay, note, gain)
    return b


def frost():
    rng = Random(61207)
    b = air(rng, 24, 240, 183, 3)
    for pitch, width, gain, speed in ((114,100,.68,4),(843,620,.44,6),(2982,2150,.15,5)):
        add(b,0,air(rng,24,pitch,width,speed),gain)
    for at, pitch in ((1.,405),(9.5,492),(17.4,361)):
        wrap(b, at,puff(rng,5.8,pitch,14),.43)
    for at, pitch in ((3.4,740),(4.25,986),(5.7,1108),(13.2,1479),
                      (15.55,831),(15.8,986),(22.5,622)):
        note = list(bell(pitch, rng.uniform(.58,1.2)))
        wrap(b,at,note,.46)
        wrap(b,at+.233,note,.15)
    return b


def river():
    rng = Random(2182)
    b = air(rng, 22, 345, 294, 4)
    for pitch, width, gain, speed in ((163,138,.69,3),(1100,912,.74,5),(3240,2680,.43,9)):
        add(b,0,air(rng,22,pitch,width,speed),gain)
    for _ in range(83):
        wrap(b,rng.uniform(0,22),puff(rng,rng.uniform(.14,.87),
             rng.uniform(570,2200),888,12),rng.uniform(.12,.48))
    # Little rising tones of collapsing bubbles.
    for _ in range(560):
        pitch = rng.uniform(280,1950)
        wrap(b,rng.uniform(0,22),drop(pitch,rng.uniform(.008,.032),
             rng.uniform(2,12)),rng.uniform(.18,.96))
    return b


def ray():
    rng=Random(4977)
    b = array('d',[0.])*frames(1.85)
    angle=0.
    for i in range(len(b)):
        t=i/RATE
        # A rising and falling song with a pitch drop as it passes overhead.
        hz=488+72*sin(t*4.8)-78*tanh((t-.91)*6)+8*sin(43*t)
        angle+=tau*hz/RATE
        gate=sin(pi*t/1.85)**2*(.69+.31*cos(9*t+1))
        b[i] = gate*(sin(angle)+.29*sin(2*angle)+.14*sin(3*angle)+.28*sin(.5*angle))
    add(b,.22,puff(rng,1.31,835,692,8),.067)
    add(b,.49,puff(rng,.63,194,202,12),.11)
    return b


def make(cue):
    name, fn, level=cue
    data=fn()
    step=rms(array('d',(x-data[i-1] for i,x in enumerate(data))))
    seam=abs(data[0]-data[-1])/step
    print(f'{name} seam / RMS adjacent step = {seam:.3f}')
    assert seam < 3.
    emit(name,data,level)


if __name__=='__main__':
    OUT.mkdir(exist_ok=True)
    with ProcessPoolExecutor(max_workers=4) as pool:
        list(pool.map(make,[('StarSong',stars,.026),('FrostWind',frost,.026),
                            ('RiverRun',river,.025),('Windray',ray,.052)]))
