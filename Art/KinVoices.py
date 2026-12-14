"""Tidekin family voices. Run python -B Art/KinVoices.py from the project root.

Four original mono one-shots. Only the Python standard library and the
project's HighlandAudio utilities are needed to generate and check the WAVs.
"""
from array import array
from math import cos, exp, log10, pi, sin, tau
from random import Random
import sys
import wave

from HighlandAudio import OUT, RATE, add, emit, frames, puff, rms, texture


def ease(x):
    x = min(1., max(0., x))
    return x * x * (3 - 2*x)


def voice(rng, duration, contour, flutter, young=False):
    """One breath. Glide between pitch landmarks with continuous phase."""
    n = frames(duration)
    flow = texture(rng, duration, 1470 if young else 890, 690)
    throat = texture(rng, duration, 720 if young else 375, 280)
    phase = 0.
    offset = rng.uniform(0, tau)
    for i in range(n):
        t = i/RATE
        u = i/(n-1)
        k = min(len(contour)-2, int(u*(len(contour)-1)))
        bend = ease(u*(len(contour)-1)-k)
        hz = contour[k] + (contour[k+1]-contour[k])*bend
        # Pitch and air fluctuate at different speeds. Increase breath
        # noise as the call opens, then let the air outlast the voiced part.
        tremor = tau*flutter*t + .46*sin(19*t) + offset
        hz *= 1 + .012*sin(tremor) + .004*sin(146*t + .71*sin(53*t))
        phase += tau*hz/RATE
        jaw = .5 + .5*sin(pi*u-.57)
        tone = (sin(phase) + (.11 + .13*jaw)*sin(2*phase + .23*sin(tremor))
                + .08*jaw*sin(3*phase + .42) + .042*sin(4*phase - .47))
        if not young:
            tone += .14*sin(.5*phase + .5*sin(22*t))
        pressure = ease(u/.19)*ease((1-u)/.36)
        breath = .075*flow[i] + .085*throat[i]
        yield (pressure*(.9 + .08*cos(tremor) + .02*sin(32*t))*tone
               + breath*ease(u/.09)*ease((1-u)/.19))


def syllable(bed, rng, at, length, shape, flutter, gain, young=False):
    # A puff on the attack and two quiet returns from the bank.
    main = list(voice(rng, length, shape, flutter, young))
    add(bed, at-.014, puff(rng, .085, 1200 if young else 580, 520), gain*.09)
    for delay, factor in ((0, 1), (.041, .089), (.097, .045)):
        add(bed, at+delay, main, gain*factor)


def hatchling():
    # Two close, high peeps. The second opens out and curls back down.
    rng = Random(10918)
    b = array('d', [0.])*frames(.55)
    syllable(b, rng, .019, .135, (726, 1053, 1210, 1019), 27, .81, True)
    syllable(b, rng, .197, .240, (883, 1200, 1282, 1037, 911), 21, 1., True)
    return b


def bond():
    # A pair of adults settle on an open fifth. The little voice joins
    # their sustained coo an octave up, then all three die away together.
    rng = Random(13111)
    b = array('d', [0.])*frames(1.47)
    syllable(b, rng, .025, 1.190, (244, 288, 294, 295, 292, 272), 10, .81)
    syllable(b, rng, .248, 1.042, (394, 445, 440, 442, 438, 402), 12, .63)
    syllable(b, rng, .489, .324, (630, 787, 814, 776), 19, .30, True)
    syllable(b, rng, .844, .436, (801, 887, 879, 843, 780), 16, .41, True)
    add(b, .23, puff(rng, 1.19, 216, 160, 21), .11)
    return b


def west():
    # Two lower, falling calls. Leave a clear pause between the two.
    rng = Random(54180)
    b = array('d', [0.])*frames(1.15)
    syllable(b, rng, .024, .481, (427, 565, 497, 409, 365), 16, 1.)
    syllable(b, rng, .611, .413, (351, 406, 347, 319, 268), 12, .80)
    return b


def east():
    # Three climbing calls. Different spacing keeps the rhythm legible
    # even if gameplay changes the playback pitch or the camera is moving.
    rng = Random(86432)
    b = array('d', [0.])*frames(1.03)
    syllable(b, rng, .021, .176, (402, 522, 574, 512), 17, .77)
    syllable(b, rng, .252, .190, (503, 635, 686, 615), 16, .92)
    syllable(b, rng, .516, .380, (536, 705, 792, 840, 747), 14, .96)
    return b


def check(name, length, target):
    """Check the actual PCM on disk, including the attack and release."""
    with wave.open(str(OUT/(name+'.wav')), 'rb') as f:
        assert (f.getnchannels(), f.getsampwidth(), f.getframerate()) == (1, 2, RATE)
        assert f.getnframes() == length
        pcm = array('h', f.readframes(length))
    if sys.byteorder == 'big':
        pcm.byteswap()
    assert len(pcm) == length and not any(pcm[:32]) and not any(pcm[-32:])
    level = rms(pcm)/32768
    peak = max(map(abs, pcm))/32768
    mean = abs(sum(pcm)/length)/32768
    window = frames(.1)
    loudest = max(rms(pcm[k:k+window]) for k in range(0, length-window+1, window//4))/32768
    assert abs(target-level) < .00001 and peak < .36 and mean < .0005
    assert loudest < .14
    print(f'  mono {RATE} Hz, {length} frames, peak {20*log10(peak):.1f} dBFS, '
          f'100 ms RMS max {20*log10(loudest):.1f} dBFS, DC {mean:.6f}')


if __name__ == '__main__':
    OUT.mkdir(exist_ok=True)
    for name, render, level in (('Hatchling', hatchling, .052), ('KinBond', bond, .060),
                                ('WestAnswer', west, .064), ('EastAnswer', east, .061)):
        samples = render()
        emit(name, samples, level)
        check(name, len(samples), level)
