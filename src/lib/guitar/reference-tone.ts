// Plays a clean reference pitch through the speaker — pure audio OUTPUT, no mic/permission
// needed, so it works even before the tuner's mic flow has started. A short, self-contained
// AudioContext per play call (these are infrequent button presses, not a hot loop) with a
// gentle attack/release envelope so it doesn't click.
export function playReferenceTone(frequency: number, durationSec = 1.3) {
  if (typeof window === "undefined") return;
  const AudioCtxCtor = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  const ctx = new AudioCtxCtor();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "sine";
  osc.frequency.value = frequency;

  const now = ctx.currentTime;
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.3, now + 0.03);
  gain.gain.setValueAtTime(0.3, now + durationSec - 0.3);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + durationSec + 0.05);
  osc.onended = () => ctx.close().catch(() => {});
}

// Membrane finding (2026-12-25, musictheory.net/teoria.com): ear-training drills
// (interval ID, chord ID) play a short sequence of notes, not a single sustained
// tone — reuses the same oscillator envelope as playReferenceTone, chained in time.
export function playNoteSequence(frequencies: number[], gapSec = 0.55, noteDurSec = 0.5) {
  if (typeof window === "undefined") return;
  const AudioCtxCtor = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  const ctx = new AudioCtxCtor();
  const now = ctx.currentTime;

  frequencies.forEach((freq, i) => {
    const t0 = now + i * gapSec;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(0.28, t0 + 0.03);
    gain.gain.setValueAtTime(0.28, t0 + noteDurSec - 0.15);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + noteDurSec);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + noteDurSec + 0.05);
  });

  const totalSec = (frequencies.length - 1) * gapSec + noteDurSec + 0.1;
  setTimeout(() => ctx.close().catch(() => {}), totalSec * 1000);
}

// Membrane finding (2026-12-25, guitartuna.app): a short confirmation chime on the
// moment a string locks in-tune reinforces the visual/numeric feedback with an
// audio cue — distinct from playReferenceTone (a sustained pitch for ear practice),
// this is a quick two-note rising "ding" fired once per lock, not a note to match.
export function playTunerLockChime() {
  if (typeof window === "undefined") return;
  const AudioCtxCtor = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  const ctx = new AudioCtxCtor();
  const now = ctx.currentTime;
  const notes = [{ freq: 1046.5, start: 0 }, { freq: 1568.0, start: 0.07 }]; // C6 -> G6
  const dur = 0.14;

  notes.forEach(({ freq, start }) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = freq;
    const t0 = now + start;
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(0.22, t0 + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  });

  setTimeout(() => ctx.close().catch(() => {}), (notes[notes.length - 1].start + dur + 0.1) * 1000);
}
