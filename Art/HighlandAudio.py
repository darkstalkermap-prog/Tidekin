"""Original Tidekin highland ambience and nearby sounds. Run with Python 3.

Mono output keeps the two short cues usable as positional sounds. The beds have
a two-second equal-power overlap baked in, so they can loop at the file bounds.
"""
from array import array
from math import cos, exp, pi, sin, sqrt, tau
from pathlib import Path
from random import Random
import sys
import wave

RATE = 32000
OUT = Path(__file__).resolve().parent / 'Sounds'


def frames(seconds):
    return round(seconds * RATE)


def rms(samples):
    return sqrt(sum(v * v for v in samples) / len(samples))


def texture(rng, seconds, center, width):
    """Band-limited air or a softly resonating cavity excited by wind."""
    n = frames(seconds)
    radius = exp(-pi * width / RATE)
    c1, c2 = 2 * radius * cos(tau * center / RATE), -radius * radius
    prev = older = 0.
    buffer = array('d')
    for _ in range(n):
        value = c1 * prev + c2 * older + rng.random() - .5
        # Difference cancels DC and softens the lowest octave.
        buffer.append(value - older)
        older, prev = prev, value
    level = rms(buffer)
    return array('d', (x / level for x in buffer))


def add(bed, at, sound, gain=1.):
    start = frames(at)
    for i, value in enumerate(sound, start):
        if i >= len(bed):
            break
        bed[i] += gain * value


def puff(rng, span, center, width, flutter=0):
    air = texture(rng, span, center, width)
    for i, x in enumerate(air):
        t = i / RATE
        pulse = .77 + .23 * cos(tau * flutter * t + .5 * sin(39 * t)) if flutter else 1.
        yield x * sin(pi * t / span) ** 2 * pulse


def call(span, hz, bend, rasp):
    for i in range(frames(span)):
        t = i / RATE
        unit = t / span
        phase = tau * t * (hz + bend * unit * .5) + .44 * sin(95 * t)
        yield (sin(phase) + rasp * sin(phase * 1.996)) * sin(pi * unit) ** 2


def drop(hz, decay, rise):
    for i in range(frames(decay * 7)):
        t = i / RATE
        angle = tau * hz * (t + .5 * rise * t * t)
        env = min(1., t * 850) * exp(-t / decay)
        yield env * (sin(angle) + .18 * sin(angle * 1.82))


def grove(grove_mode):
    rng = Random(13701 if grove_mode else 18121)
    duration, overlap = 22, 2
    length = duration + overlap
    bed = texture(rng, length, 166 if grove_mode else 112, 146)
    branches = texture(rng, length, 540 if grove_mode else 360, 420)
    air = texture(rng, length, 1450 if grove_mode else 1860, 1480)
    for i in range(len(bed)):
        t = i / RATE
        gust = .65 + .16 * sin(1.28 * t + sin(.87 * t)) + .13 * sin(.64 * t + 3)
        hush = .58 + .21 * cos(.98 * t + 1.4 * sin(2.5 * t))
        bed[i] = gust * bed[i] + (.32 * hush + .14) * branches[i] + .26 * hush * air[i]
    if grove_mode:
        # Pairs of distant hollow insect calls, irregularly spaced among broad leaves.
        for start in (.88, 5.83, 9.47, 15.23, 19.60, 23.2):
            base = rng.uniform(770, 1130)
            for j in range(rng.randint(3, 6)):
                at = start + j * .081 + rng.uniform(0, .013)
                chirp = list(call(.055, base + j * 11, -126, .24))
                add(bed, at, chirp, .49)
                add(bed, at + .117, chirp, .10)
        for at in (2.54, 4.7, 8.17, 8.32, 13.24, 17.57, 21.19):
            bead = list(drop(rng.uniform(395, 810), .047, 4))
            add(bed, at, bead, 1.18)
            add(bed, at + .128, bead, .18)
        for _ in range(25):
            add(bed, rng.uniform(0, 23), puff(rng, rng.uniform(.4, 1.3), 957, 1010, 12), .36)
    else:
        # Air passing slots in sandstone. These low whistles carry with the gust.
        for at, span, pitch in ((.75, 4.2, 282), (7.81, 3.83, 235), (15.41, 5.17, 293)):
            add(bed, at, puff(rng, span, pitch, 15), .48)
        for _ in range(65):
            add(bed, rng.uniform(0, 23), puff(rng, rng.uniform(.16, .84),
                rng.uniform(1280, 2900), 1340, rng.uniform(7, 22)), .33)
        for at, span, hz, sweep in ((4.61, .31, 992, 288), (5., .43, 1112, -248),
                                   (16.13, .44, 775, -119), (16.72, .24, 691, 121)):
            note = list(call(span, hz, sweep, .07))
            add(bed, at, note, .84)
            add(bed, at + .155, note, .17)
    # At output sample zero the continuation from sample N dominates entirely.
    n = frames(duration)
    for i in range(frames(overlap)):
        angle = .5 * pi * i / frames(overlap)
        bed[i] = bed[n + i] * cos(angle) + bed[i] * sin(angle)
    return bed[:n]


def nectar():
    rng = Random(599)
    bed = array('d', [0.]) * frames(.89)
    add(bed, .02, puff(rng, .36, 640, 670, 18), .56)
    add(bed, .04, puff(rng, .44, 264, 202), .53)
    # A short gulp, then two diminishing beads falling from the lip.
    for start, hz, gain in ((.076, 343, 1.), (.119, 440, .8), (.19, 320, .83),
                            (.26, 258, 1.36), (.416, 601, 1.65), (.649, 828, .73)):
        add(bed, start, drop(hz, .029, 7), gain)
    return bed


def flutter():
    rng = Random(2388)
    bed = array('d', [0.]) * frames(.56)
    for at, gain, center in ((.019, .48, 624), (.134, .85, 727),
                             (.239, 1., 660), (.355, .74, 580), (.455, .36, 506)):
        add(bed, at, puff(rng, .074, center, 571), gain)
        add(bed, at + .019, puff(rng, .056, 1880, 1430), .29 * gain)
        add(bed, at + .042, puff(rng, .052, 252, 294), .61 * gain)
    return bed


def emit(name, raw, target):
    scale = target * 32768 / rms(raw)
    pcm = array('h', (round(x * scale) for x in raw))
    level = rms(pcm) / 32768
    peak = max(map(abs, pcm)) / 32768
    assert peak < .85
    if len(pcm) > RATE:
        step = rms(array('d', (pcm[i] - pcm[i-1] for i in range(len(pcm)))))
        assert abs(pcm[0] - pcm[-1]) < 4 * step
    else:
        assert pcm[0] == pcm[-1] == 0
    if sys.byteorder == 'big':
        pcm.byteswap()
    with wave.open(str(OUT / (name + '.wav')), 'wb') as wav:
        wav.setparams((1, 2, RATE, 0, 'NONE', ''))
        wav.writeframes(pcm.tobytes())
    print(f'{name} {len(raw)/RATE:.2f}s   RMS {level:.5f}   peak {peak:.5f}')


if __name__ == '__main__':
    OUT.mkdir(exist_ok=True)
    emit('DawnWind', grove(False), .027)
    emit('NightGrove', grove(True), .026)
    emit('Nectar', nectar(), .056)
    emit('WingRustle', flutter(), .045)

