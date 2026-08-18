// PULSONEXO — efectos premium
(function () {

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ===================== SPLASH DE CARGA ===================== */
  document.addEventListener('DOMContentLoaded', function () {
    var splash = document.querySelector('.splash');
    if (!splash) return;
    var done = function () {
      splash.classList.add('hide');
      setTimeout(function () { splash.remove(); }, 700);
    };
    if (document.readyState === 'complete') {
      setTimeout(done, 350);
    } else {
      window.addEventListener('load', function () { setTimeout(done, 350); });
      setTimeout(done, 1800); // seguro: nunca se queda atorado
    }
  });

  /* ===================== MODO OSCURO / CLARO ===================== */
  var THEME_KEY = 'pulsonexo_theme';
  function applyTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
  }
  (function () {
    var saved = null;
    try { saved = localStorage.getItem(THEME_KEY); } catch (e) {}
    if (saved) applyTheme(saved);
  })();
  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.getElementById('themeToggle');
    if (!btn) return;
    var current = document.documentElement.getAttribute('data-theme') || 'light';
    btn.textContent = current === 'dark' ? 'CLARO' : 'OSCURO';
    btn.addEventListener('click', function () {
      current = current === 'dark' ? 'light' : 'dark';
      applyTheme(current);
      try { localStorage.setItem(THEME_KEY, current); } catch (e) {}
      btn.textContent = current === 'dark' ? 'CLARO' : 'OSCURO';
    });
  });

  /* ===================== CURSOR PERSONALIZADO ===================== */
  document.addEventListener('DOMContentLoaded', function () {
    if (window.matchMedia('(hover:none)').matches) return;
    if (window.matchMedia('(max-width:900px)').matches) return;

    var dot = document.createElement('div');
    dot.className = 'cursor-dot';
    dot.textContent = '✳︎';
    document.body.appendChild(dot);
    document.documentElement.classList.add('custom-cursor-on');

    var x = 0, y = 0;
    document.addEventListener('mousemove', function (e) {
      x = e.clientX; y = e.clientY;
      dot.style.transform = 'translate(' + x + 'px,' + y + 'px)';
      dot.classList.add('active');
    });
    document.addEventListener('mouseleave', function () { dot.classList.remove('active'); });

    document.querySelectorAll('a, button').forEach(function (el) {
      el.addEventListener('mouseenter', function () { dot.style.fontSize = '30px'; });
      el.addEventListener('mouseleave', function () { dot.style.fontSize = '20px'; });
    });
  });

  /* ===================== BOTONES MAGNÉTICOS ===================== */
  document.addEventListener('DOMContentLoaded', function () {
    if (reduceMotion || window.matchMedia('(hover:none)').matches) return;
    document.querySelectorAll('.btn, .nav-links a').forEach(function (el) {
      el.classList.add('magnetic');
      el.addEventListener('mousemove', function (e) {
        var r = el.getBoundingClientRect();
        var relX = e.clientX - (r.left + r.width / 2);
        var relY = e.clientY - (r.top + r.height / 2);
        el.style.transform = 'translate(' + (relX * 0.22) + 'px,' + (relY * 0.35) + 'px)';
      });
      el.addEventListener('mouseleave', function () {
        el.style.transform = 'translate(0,0)';
      });
    });
  });

  /* ===================== TEXTO QUE SE DESCIFRA ===================== */
  var CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ✳';
  function scramble(el) {
    if (reduceMotion) return;
    // Recolecta solo los nodos de texto, preservando <br>, <em>, etc.
    var textNodes = [];
    (function walk(node) {
      node.childNodes.forEach(function (child) {
        if (child.nodeType === 3 && child.textContent.trim().length) {
          textNodes.push({ node: child, final: child.textContent });
        } else if (child.nodeType === 1) {
          walk(child);
        }
      });
    })(el);
    if (!textNodes.length) return;

    var frame = 0;
    var totalFrames = 24;
    var interval = setInterval(function () {
      frame++;
      var revealed = frame / totalFrames;
      textNodes.forEach(function (tn) {
        var final = tn.final;
        var revealCount = Math.floor(revealed * final.length);
        var out = '';
        for (var i = 0; i < final.length; i++) {
          if (final[i] === ' ') { out += ' '; continue; }
          out += i < revealCount ? final[i] : CHARS[Math.floor(Math.random() * CHARS.length)];
        }
        tn.node.textContent = out;
      });
      if (frame >= totalFrames) {
        textNodes.forEach(function (tn) { tn.node.textContent = tn.final; });
        clearInterval(interval);
      }
    }, 35);
  }
  document.addEventListener('DOMContentLoaded', function () {
    var targets = document.querySelectorAll('[data-scramble]');
    if (!targets.length) return;
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            scramble(entry.target);
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.4 });
      targets.forEach(function (t) { io.observe(t); });
    }
  });

  /* ===================== TIPOGRAFÍA CINÉTICA (hero) ===================== */
  document.addEventListener('DOMContentLoaded', function () {
    var kinetic = document.querySelector('[data-kinetic]');
    if (!kinetic || reduceMotion) return;
    var lastY = window.scrollY;
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        var y = window.scrollY;
        var speed = Math.min(Math.abs(y - lastY), 40);
        var spacing = -0.01 - (speed * 0.0025);
        var scale = 1 - Math.min(speed * 0.0015, 0.06);
        kinetic.style.letterSpacing = spacing + 'em';
        kinetic.style.transform = 'scaleY(' + scale + ')';
        lastY = y;
        ticking = false;
      });
    }, { passive: true });
  });

  /* ===================== BARRA DE PROGRESO DE LECTURA ===================== */
  document.addEventListener('DOMContentLoaded', function () {
    var body = document.querySelector('.article-body');
    if (!body) return;
    var bar = document.createElement('div');
    bar.className = 'read-progress';
    document.body.appendChild(bar);
    window.addEventListener('scroll', function () {
      var rect = body.getBoundingClientRect();
      var total = body.offsetHeight - window.innerHeight;
      var scrolled = -rect.top;
      var pct = Math.max(0, Math.min(100, (scrolled / total) * 100));
      bar.style.width = pct + '%';
    }, { passive: true });

    /* ===================== MODO LECTURA: resaltado línea por línea ===================== */
    body.classList.add('reading-mode');
    var paras = body.querySelectorAll('p, blockquote, .q, .a');
    if ('IntersectionObserver' in window && paras.length) {
      var io2 = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          entry.target.classList.toggle('reading-active', entry.isIntersecting);
        });
      }, { threshold: 0.5, rootMargin: '-35% 0px -35% 0px' });
      paras.forEach(function (p) { io2.observe(p); });
    }
  });

  /* ===================== TRANSICIONES TIPO APP ENTRE PÁGINAS ===================== */
  // Fundido manual universal (funciona en todos los navegadores, no depende de
  // la View Transitions API nativa, que aún no soporta navegación completa en todos lados).
  document.addEventListener('DOMContentLoaded', function () {
    requestAnimationFrame(function () {
      document.body.classList.remove('page-enter');
    });
  });
  document.addEventListener('DOMContentLoaded', function () {
    if (reduceMotion) return;
    document.querySelectorAll('a[href$=".html"]').forEach(function (link) {
      link.addEventListener('click', function (e) {
        var url = link.getAttribute('href');
        if (link.target === '_blank' || e.metaKey || e.ctrlKey || !url) return;
        e.preventDefault();
        document.body.classList.add('page-exit');
        setTimeout(function () { window.location.href = url; }, 320);
      });
    });
  });

  /* ===================== CONTADOR NUMÉRICO ANIMADO ===================== */
  document.addEventListener('DOMContentLoaded', function () {
    var counters = document.querySelectorAll('[data-count-to]');
    if (!counters.length) return;
    function run(el) {
      var to = parseInt(el.getAttribute('data-count-to'), 10);
      var from = parseInt(el.getAttribute('data-count-from') || '0', 10);
      var prefix = el.getAttribute('data-count-prefix') || '';
      var suffix = el.getAttribute('data-count-suffix') || '';
      if (reduceMotion) { el.textContent = prefix + to + suffix; return; }
      var duration = 1400;
      var start = null;
      function step(ts) {
        if (!start) start = ts;
        var progress = Math.min((ts - start) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        var val = Math.round(from + (to - from) * eased);
        el.textContent = prefix + val + suffix;
        if (progress < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }
    if ('IntersectionObserver' in window) {
      var io3 = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { run(entry.target); io3.unobserve(entry.target); }
        });
      }, { threshold: 0.5 });
      counters.forEach(function (c) { io3.observe(c); });
    } else {
      counters.forEach(run);
    }
  });


  /* ===================== GLITCH / ABERRACIÓN CROMÁTICA EN HOVER ===================== */
  document.addEventListener('DOMContentLoaded', function () {
    if (reduceMotion || window.matchMedia('(hover:none)').matches) return;
    document.querySelectorAll('.piece-card .img-wrap').forEach(function (wrap) {
      var img = wrap.querySelector('img');
      if (!img) return;
      ['glitch-ghost glitch-r', 'glitch-ghost glitch-b'].forEach(function (cls) {
        var ghost = img.cloneNode(true);
        ghost.className = cls;
        ghost.removeAttribute('data-parallax');
        ghost.alt = '';
        wrap.appendChild(ghost);
      });
      wrap.addEventListener('mouseenter', function () {
        wrap.classList.add('glitching');
        setTimeout(function () { wrap.classList.remove('glitching'); }, 420);
      });
    });
  });


  /* ===================== PARALLAX SUTIL (fotos del Inicio) ===================== */
  document.addEventListener('DOMContentLoaded', function () {
    var collage = document.getElementById('megaCollage');
    if (!collage || reduceMotion) return;
    if (window.matchMedia('(hover:none)').matches) return;

    var photos = collage.querySelectorAll('.sp-photo');
    collage.addEventListener('mousemove', function (e) {
      var r = collage.getBoundingClientRect();
      var cx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      var cy = ((e.clientY - r.top) / r.height - 0.5) * 2;
      photos.forEach(function (p) {
        var depth = parseFloat(p.getAttribute('data-depth')) || 10;
        p.style.transform = 'translate(' + (cx * depth) + 'px,' + (cy * depth) + 'px)';
      });
    });
    collage.addEventListener('mouseleave', function () {
      photos.forEach(function (p) { p.style.transform = 'translate(0,0)'; });
    });
  });


  /* ===================== INTRO: respiración de color + aceleración (solo Inicio) ===================== */
  // Seguro por diseño: 3 cambios de color (oscuro→claro→oscuro→claro) cada 480ms
  // (~2.1 veces por segundo), por debajo del límite de 3 destellos/segundo de las
  // guías de accesibilidad — no es un estroboscopio. Respeta prefers-reduced-motion.
  document.addEventListener('DOMContentLoaded', function () {
    var stage = document.getElementById('titleBandStage');
    if (!stage || reduceMotion) return;

    var htmlEl = document.documentElement;
    var btn = document.getElementById('themeToggle');
    function setTheme(theme) {
      htmlEl.setAttribute('data-theme', theme);
      if (btn) btn.textContent = theme === 'dark' ? 'CLARO' : 'OSCURO';
    }

    var step = 480;
    var cleanupAt = step * 4 + 650;

    htmlEl.classList.add('theme-breathing');
    stage.classList.add('accelerate');
    setTheme('dark');

    setTimeout(function () { setTheme('light'); }, step * 1);
    setTimeout(function () { setTheme('dark'); }, step * 2);
    setTimeout(function () { setTheme('light'); }, step * 3);

    setTimeout(function () {
      stage.classList.remove('accelerate');
      htmlEl.classList.remove('theme-breathing');
    }, cleanupAt);
  });

})();
