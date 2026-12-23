#!/usr/bin/env python3
"""Generate the brown noise sample, so that its origin and licence are clear.

Brown noise is a running sum of white noise. The small leak keeps it from drifting
and cuts the lowest rumble that phone speakers cannot play anyway.
The seed is fixed: the script always writes the same file.
"""
import array
import math
import random
import sys
import wave
from pathlib import Path

RATE = 22050
SECONDS = 10
TARGET_RMS = 0.036  # same as the fan sample, so switching sounds is never a jump in volume
OUT = Path(__file__).resolve().parents[1] / "assets/audio/brown-noise.wav"


def main() -> None:
    rng = random.Random(20261223)
    level, samples = 0.0, []
    for _ in range(RATE * (SECONDS + 1)):
        level = 0.985 * level + rng.gauss(0, 1)
        samples.append(level)
    samples = samples[RATE:]  # skip the start, where the level is still settling
    mean = sum(samples) / len(samples)
    rms = math.sqrt(sum((s - mean) ** 2 for s in samples) / len(samples))
    pcm = array.array("h", (
        int(max(-1.0, min(1.0, (s - mean) / rms * TARGET_RMS)) * 32767) for s in samples
    ))
    if sys.byteorder == "big":
        pcm.byteswap()
    with wave.open(str(OUT), "wb") as out:
        out.setnchannels(1)
        out.setsampwidth(2)
        out.setframerate(RATE)
        out.writeframes(pcm.tobytes())
    print(f"Wrote {OUT.name}: {SECONDS} s, RMS {TARGET_RMS}")


if __name__ == "__main__":
    main()
