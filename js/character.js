(function () {
  var c = window.HG_SITE.characters.find(function(x) { return x.slug === document.body.dataset.slug; });
  if (!c) return;
  var $ = function(id) { return document.getElementById(id); };
  $('cp-name').textContent = c.name;
  $('cp-en').textContent = c.en;
  var po = $('d-poster'); po.src = '../../' + c.poster; po.alt = c.name + ' 실루엣 포스터';
  c.profiles.forEach(function(p) {
    var profile = document.createElement('article'); profile.className = 'd-profile';
    if (c.profiles.length > 1) {
      var h = document.createElement('h2'); h.className = 'd-profile-name'; h.textContent = p.name + ' ' + p.en; profile.appendChild(h);
    }
    var catchphrase = document.createElement('p'); catchphrase.className = 'd-catch'; catchphrase.textContent = p.catchphrase; profile.appendChild(catchphrase);
    [['캐릭터 서사','STORY','story'], ['캐릭터 디자인','DESIGN','design'], ['주요 능력','ABILITY','ability']].forEach(function(r) {
      var block = document.createElement('section'); block.className = 'd-block';
      var heading = document.createElement('h3'); heading.textContent = r[0]; var small = document.createElement('small'); small.textContent = r[1]; heading.appendChild(small); block.appendChild(heading);
      var rule = document.createElement('div'); rule.className = 'd-rule'; block.appendChild(rule);
      if (r[2] === 'ability') {
        var ul = document.createElement('ul'); ul.className = 'ability-list';
        p.ability.forEach(function(t) { var li = document.createElement('li'); var split = t.indexOf(' — '); var strong = document.createElement('strong'); strong.textContent = t.slice(0,split); li.appendChild(strong); li.appendChild(document.createTextNode(t.slice(split))); ul.appendChild(li); }); block.appendChild(ul);
      } else {
        p[r[2]].forEach(function(t) { var para = document.createElement('p'); para.textContent = t; block.appendChild(para); });
      }
      profile.appendChild(block);
    });
    $('profiles').appendChild(profile);
  });
  document.querySelectorAll('.reveal').forEach(function(el) { el.classList.add('in'); });
  // At the bottom, reveal the cue. Only a NEW downward gesture can enter the reader.
  var link = $('reader-link'), cue = $('reader-cue'), navigating = false;
  var reachedAt = null, lastWheel = -Infinity, touch = null;
  var quiet = 320;
  function atEnd() { return window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4; }
  function sync() {
    if (atEnd()) {
      if (reachedAt === null) reachedAt = performance.now();
      cue.classList.add('is-ready');
    } else {
      reachedAt = null; cue.classList.remove('is-ready');
    }
  }
  function enter() {
    if (navigating) return; navigating = true;
    document.body.classList.add('reader-leaving');
    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setTimeout(function() { location.assign(link.href); }, reduced ? 0 : 220);
  }
  function ready(now) { return atEnd() && reachedAt !== null && now - reachedAt >= quiet; }
  window.addEventListener('scroll', sync, {passive:true});
  window.addEventListener('resize', sync, {passive:true});
  window.addEventListener('wheel', function(e) {
    var now = performance.now(), fresh = now - lastWheel >= quiet; lastWheel = now;
    if (e.ctrlKey || e.deltaY <= 0) return;
    if (fresh && ready(now)) enter();
    else sync();
  }, {passive:true});
  window.addEventListener('touchstart', function(e) {
    if (e.touches.length !== 1) { touch = null; return; }
    touch = { y:e.touches[0].clientY, x:e.touches[0].clientX, eligible:ready(performance.now()) };
  }, {passive:true});
  window.addEventListener('touchcancel', function() { touch = null; }, {passive:true});
  window.addEventListener('touchend', function(e) {
    if (!touch) return;
    var t = touch; touch = null; var end = e.changedTouches[0];
    if (t.eligible && atEnd() && t.y - end.clientY > 40 && t.y - end.clientY > Math.abs(t.x - end.clientX)) enter();
    else sync();
  }, {passive:true});
  window.addEventListener('keydown', function(e) {
    if (e.repeat || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || !['ArrowDown','PageDown','End',' '].includes(e.key) || ['BUTTON','A','INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName)) return;
    if (ready(performance.now())) { e.preventDefault(); enter(); }
  });
  link.addEventListener('click', function(e) { if (!e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey) { e.preventDefault(); enter(); } });
  window.addEventListener('pageshow', function() { navigating = false; reachedAt = null; lastWheel = -Infinity; document.body.classList.remove('reader-leaving'); sync(); });
  sync();
  // Preserve old #webtoon bookmarks.
  if (location.hash === '#webtoon') location.replace(link.href);
})();
