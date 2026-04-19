// レトロゲーム風効果音（Web Audio API）
(function() {
  let ctx = null;
  function getCtx() {
    if (!ctx) {
      try { ctx = new (window.AudioContext || window.webkitAudioContext)(); }
      catch(e) { return null; }
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function beep(freq, duration, type = 'square', volume = 0.08) {
    const c = getCtx();
    if (!c) return;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(volume, c.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + duration);
    osc.connect(gain).connect(c.destination);
    osc.start();
    osc.stop(c.currentTime + duration);
  }

  function blip() { beep(880, 0.08, 'square', 0.06); }
  function click() { beep(440, 0.05, 'square', 0.05); }
  function success() {
    beep(523, 0.1, 'square', 0.07);
    setTimeout(() => beep(659, 0.1, 'square', 0.07), 80);
    setTimeout(() => beep(784, 0.15, 'square', 0.07), 160);
  }
  function coin() {
    beep(988, 0.06, 'square', 0.06);
    setTimeout(() => beep(1319, 0.12, 'square', 0.06), 50);
  }
  function paint() { beep(220 + Math.random()*660, 0.04, 'square', 0.03); }

  window.SFX = { beep, blip, click, success, coin, paint };
})();
