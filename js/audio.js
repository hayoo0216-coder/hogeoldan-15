(function () {
  var c = window.HG_SITE.characters.find(function(x) { return x.slug === document.body.dataset.slug; });
  if (!c) return;
  var $ = function (id) { return document.getElementById(id); };
  var ROOT = document.body.dataset.reader ? '../../../' : '../../';
  /* 배경음 */
  var btn = $('snd'), audio = null, userOff = false, ready = false;
  try { userOff = sessionStorage.getItem('hg-sound') === 'off'; } catch (e) {}
  function label() { btn.textContent = (audio && !audio.paused) ? 'SOUND ON' : 'SOUND OFF'; btn.setAttribute('aria-pressed', (audio && !audio.paused) ? 'true' : 'false'); }
  if (c.audio) {
    audio = new Audio(); audio.loop = true; audio.preload = 'auto';
    audio.addEventListener('canplay', function () { if (ready) return; ready = true; btn.classList.add('show'); label(); tryPlay(); });
    audio.addEventListener('error', function () { btn.classList.remove('show'); audio = null; });
    audio.addEventListener('play', label); audio.addEventListener('pause', label);
    audio.src = ROOT + c.audio;
  }
  function tryPlay() {
    if (!audio || userOff || !audio.paused) return;
    var p = audio.play();
    if (p && p.catch) p.catch(function () {
      var once = function () { ['pointerdown', 'touchend', 'keydown', 'click'].forEach(function (t) { window.removeEventListener(t, once, true); }); if (!userOff) tryPlay(); };
      ['pointerdown', 'touchend', 'keydown', 'click'].forEach(function (t) { window.addEventListener(t, once, true); });
    });
  }
  btn.addEventListener('click', function () {
    if (!audio) return;
    if (audio.paused) { userOff = false; try { sessionStorage.setItem('hg-sound', 'on'); } catch (e) {} audio.play().catch(function () {}); }
    else { userOff = true; try { sessionStorage.setItem('hg-sound', 'off'); } catch (e) {} audio.pause(); }
    label();
  });

})();
