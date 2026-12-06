/* 홈: 소개문 출력 + 2×2 캐릭터 패널(호버/탭 확장) */
(function () {
  var S = window.HG_SITE; if (!S) return;

  /* 소개문 */
  var body = document.getElementById('about-body');
  function paras(arr) { return (arr || []).forEach(function (t) { var p = document.createElement('p'); p.className = 'reveal'; p.textContent = t; body.appendChild(p); }); }
  paras(S.project.about);
  document.getElementById('project-tagline').textContent = S.project.tagline;

  /* 패널 */
  var wrap = document.getElementById('panels');
  var rows = [['히어로명', 'hero'], ['이름', 'realName'], ['나이', 'age'], ['시대적 배경', 'era'], ['모티브 직업', 'motif'], ['성격', 'personality'], ['악당', 'villain']];
  var panels = [];

  S.characters.forEach(function (c) {
    var a = document.createElement('a');
    a.className = 'panel'; a.dataset.slug = c.slug; a.href = 'character/' + c.slug + '/index.html';
    a.setAttribute('aria-label', c.name + ' ' + c.en + ' 캐릭터 보기');
    var fr = document.createElement('div'); fr.className = 'p-img';
    var im = document.createElement('img'); im.src = 'assets/icons/' + c.slug + '.webp'; im.alt = ''; im.draggable = false; im.decoding = 'async';
    fr.appendChild(im);
    var info = document.createElement('div'); info.className = 'p-info';
    c.profiles.forEach(function (profile) {
      var block = document.createElement('section'); block.className = 'p-profile';
      block.innerHTML = '<h3 class="p-name"></h3><p class="p-en"></p><p class="p-catch"></p><dl></dl>';
      block.querySelector('.p-name').textContent = profile.name;
      block.querySelector('.p-en').textContent = profile.en;
      block.querySelector('.p-catch').textContent = profile.catchphrase;
      var dl = block.querySelector('dl');
      rows.forEach(function (r) {
        if (!profile[r[1]]) return;
        var dt = document.createElement('dt'), dd = document.createElement('dd');
        dt.textContent = r[0]; dd.textContent = profile[r[1]]; dl.appendChild(dt); dl.appendChild(dd);
      });
      info.appendChild(block);
    });
    var go = document.createElement('span'); go.className = 'p-go'; go.textContent = '캐릭터 보기 →'; info.appendChild(go);
    a.appendChild(fr); a.appendChild(info); wrap.appendChild(a);
    panels.push({ el: a, index: panels.length });
  });

  /* 활성 패널 */
  var mq = window.matchMedia('(hover: none), (max-width: 820px)');
  var current = null;
  function setActive(p) {
    if (current === p) return;
    current = p;
    panels.forEach(function (q) { q.el.classList.toggle('is-active', q === p); });
    wrap.classList.toggle('has-active', !!p);
    wrap.dataset.active = p ? String(p.index) : ''; 
  }
  panels.forEach(function (p) {
    p.el.addEventListener('mouseenter', function () { if (!mq.matches) setActive(p); });
    p.el.addEventListener('focus', function () { var kb = true; try { kb = p.el.matches(':focus-visible'); } catch (e) {} if (kb) setActive(p); });   // 터치로 인한 포커스는 제외(키보드 포커스만)
    p.el.addEventListener('click', function (e) {
      if (mq.matches && current !== p) { e.preventDefault(); setActive(p); }   // 첫 터치=확장, 두 번째 터치=이동
    });
  });
  wrap.addEventListener('mouseleave', function () { if (!mq.matches) setActive(null); });
  wrap.addEventListener('focusout', function (e) { if (!wrap.contains(e.relatedTarget)) setActive(null); });
  document.addEventListener('click', function (e) { if (mq.matches && !wrap.contains(e.target)) setActive(null); });
  mq.addEventListener && mq.addEventListener('change', function () { setActive(null); });

  /* 스크롤 페이드인 */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: .12 }) : null;
  document.querySelectorAll('.reveal').forEach(function (el) { io ? io.observe(el) : el.classList.add('in'); });
})();
