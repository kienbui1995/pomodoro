/** Soft completion chime via Web Audio API — no external assets. */
export function playCompleteChime() {
  try {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!Ctx) return;

    const ctx = new Ctx();
    const now = ctx.currentTime;

    const notes = [
      { freq: 523.25, start: 0, dur: 0.35 }, // C5
      { freq: 659.25, start: 0.18, dur: 0.4 }, // E5
      { freq: 783.99, start: 0.36, dur: 0.55 }, // G5
    ];

    for (const note of notes) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = note.freq;
      gain.gain.setValueAtTime(0, now + note.start);
      gain.gain.linearRampToValueAtTime(0.12, now + note.start + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, now + note.start + note.dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + note.start);
      osc.stop(now + note.start + note.dur + 0.05);
    }

    window.setTimeout(() => {
      void ctx.close();
    }, 1200);
  } catch {
    // Audio may be blocked; fail silently
  }
}
