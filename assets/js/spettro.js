/* Sottofondo spettrale generato dal browser (Web Audio): nessun file audio. Parte al primo tocco/clic/tasto. */
(function () {
  var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
  var ctx, master, on = false, KEY = 'gt_audio';
  function pref(v) { try { if (v === undefined) return localStorage.getItem(KEY); localStorage.setItem(KEY, v); } catch (e) {} }
  function osc(freq, vol, lfo) {
    var o = ctx.createOscillator(), g = ctx.createGain(), l = ctx.createOscillator(), lg = ctx.createGain();
    o.type = 'sine'; o.frequency.value = freq; g.gain.value = vol;
    l.frequency.value = lfo; lg.gain.value = vol * 0.7; l.connect(lg); lg.connect(g.gain);
    o.connect(g); g.connect(master); o.start(); l.start();
  }
  function vento() {
    var buf = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate), d = buf.getChannelData(0);
    for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    var s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(), l = ctx.createOscillator(), lg = ctx.createGain();
    s.buffer = buf; s.loop = true; f.type = 'bandpass'; f.frequency.value = 420; f.Q.value = 6; g.gain.value = 0.12;
    l.frequency.value = 0.07; lg.gain.value = 220; l.connect(lg); lg.connect(f.frequency);
    s.connect(f); f.connect(g); g.connect(master); s.start(); l.start();
  }
  function campana() {
    if (on) [220, 523, 622].forEach(function (f) {
      var o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime;
      o.frequency.value = f; g.gain.setValueAtTime(0.05, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 7);
      o.connect(g); g.connect(master); o.start(t); o.stop(t + 7);
    });
    setTimeout(campana, 14000 + Math.random() * 12000);
  }
  function play() {
    if (!ctx) {
      ctx = new AC(); master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);
      osc(55, 0.22, 0.05); osc(58.3, 0.16, 0.08); osc(110.6, 0.07, 0.03); osc(155.6, 0.03, 0.11); vento(); setTimeout(campana, 5000);
    }
    ctx.resume(); on = true; master.gain.setTargetAtTime(0.7, ctx.currentTime, 1.5); paint();
  }
  function stop() { on = false; if (ctx) master.gain.setTargetAtTime(0, ctx.currentTime, 0.3); paint(); }
  var b = document.createElement('button');
  function paint() {
    var en = document.documentElement.lang.indexOf('en') === 0;
    b.textContent = on ? (en ? 'Sound off' : 'Spegni audio') : (en ? 'Sound on' : 'Accendi audio');
    b.setAttribute('aria-pressed', on);
  }
  document.addEventListener('DOMContentLoaded', function () {
    b.type = 'button';
    b.style.cssText = 'position:fixed;left:16px;bottom:16px;z-index:9999;background:#000;color:#e8e4da;border:1px solid #9b1c1c;padding:.5rem .9rem;cursor:pointer;font:15px Georgia,serif';
    b.onclick = function () { if (on) { pref('off'); stop(); } else { pref('on'); play(); } };
    document.body.appendChild(b); paint();
    function primo(e) {
      if (e.target === b) return;
      ['click', 'touchend', 'keydown'].forEach(function (n) { document.removeEventListener(n, primo); });
      if (pref() !== 'off' && !on) play();
    }
    ['click', 'touchend', 'keydown'].forEach(function (n) { document.addEventListener(n, primo); });
    document.addEventListener('visibilitychange', function () { if (ctx) { document.hidden ? ctx.suspend() : ctx.resume(); } });
  });
})();
