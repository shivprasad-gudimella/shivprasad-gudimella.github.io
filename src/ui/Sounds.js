// Brief, locally synthesized cues keep link and button feedback independent of downloads.
export function mountSounds(toggle) {
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) {
    toggle.hidden = true;
    return;
  }
  let enabled = true;
  let context;
  const key = 'casebook.sound';
  try { enabled = localStorage.getItem(key) !== 'off'; } catch { /* Session-only preference. */ }
  function updateToggle() {
    toggle.setAttribute('aria-pressed', String(enabled));
    toggle.textContent = enabled ? 'Sound on' : 'Sound off';
  }

  async function play(stamp) {
    try {
      context ??= new Audio();
      if (context.state !== 'running') await context.resume();
      if (!enabled) return;
      const start = context.currentTime;
      const duration = stamp ? .12 : .055;
      const tone = context.createOscillator();
      const envelope = context.createGain();
      tone.type = 'triangle';
      tone.frequency.setValueAtTime(stamp ? 170 : 690, start);
      tone.frequency.exponentialRampToValueAtTime(stamp ? 55 : 350, start + duration);
      envelope.gain.setValueAtTime(.0001, start);
      envelope.gain.exponentialRampToValueAtTime(.065, start + .004);
      envelope.gain.exponentialRampToValueAtTime(.0001, start + duration);
      tone.connect(envelope).connect(context.destination);
      tone.onended = () => { tone.disconnect(); envelope.disconnect(); };
      tone.start(start);
      tone.stop(start + duration);
    } catch { /* Controls remain usable when the browser blocks audio. */ }
  }

  updateToggle();
  document.addEventListener('click', event => {
    const control = event.target.closest('button, a[href], summary');
    if (!event.isTrusted || !control || control.matches(':disabled,[aria-disabled=true]')) return;
    if (control === toggle) {
      enabled = !enabled;
      try { localStorage.setItem(key, enabled ? 'on' : 'off'); } catch { /* Session-only preference. */ }
      updateToggle();
    }
    if (enabled) void play(control.matches('.review-file, #contain-host'));
  }, true);
}
