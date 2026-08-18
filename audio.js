// PULSONEXO — audio: sonido del asterisco + narración de piezas (sin música de fondo)
(function () {

  /* ===================== SONIDO SINTETIZADO DEL ASTERISCO ===================== */
  var actx = null;
  function getCtx() {
    if (!actx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (AC) actx = new AC();
    }
    return actx;
  }
  function playBlip() {
    var ctx = getCtx();
    if (!ctx) return;
    if (ctx.state === 'suspended') ctx.resume();
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(440, ctx.currentTime + 0.12);
    gain.gain.setValueAtTime(0.06, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.16);
  }
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.pulse-mark').forEach(function (el) {
      el.addEventListener('mouseenter', playBlip);
      el.addEventListener('click', playBlip);
    });
  });

  /* ===================== NARRACIÓN DE PIEZAS (botón discreto que se expande) ===================== */
  document.addEventListener('DOMContentLoaded', function () {
    var fab = document.querySelector('.narr-fab');
    if (!fab) return;
    var src = fab.getAttribute('data-audio');
    if (!src) return;

    var audio = new Audio(src);
    var btn = fab.querySelector('.narr-btn');
    var fill = fab.querySelector('.bar-fill');
    var track = fab.querySelector('.bar-track');
    var playing = false;

    audio.addEventListener('timeupdate', function () {
      if (audio.duration) {
        fill.style.width = (audio.currentTime / audio.duration * 100) + '%';
      }
    });
    audio.addEventListener('ended', function () {
      playing = false;
      btn.textContent = '▶';
      fill.style.width = '0%';
    });

    btn.addEventListener('click', function () {
      fab.classList.add('expanded');
      if (playing) {
        audio.pause();
        btn.textContent = '▶';
      } else {
        audio.play().catch(function () {});
        btn.textContent = '❚❚';
      }
      playing = !playing;
    });

    track.addEventListener('click', function (e) {
      var rect = track.getBoundingClientRect();
      var pct = (e.clientX - rect.left) / rect.width;
      if (audio.duration) audio.currentTime = pct * audio.duration;
    });
  });

})();
