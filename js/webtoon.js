(function () {
  var c = window.HG_SITE.characters.find(function(x) { return x.slug === document.body.dataset.slug; });
  if (!c) return;
  var $ = function (id) { return document.getElementById(id); };
  $('wt-title').textContent = c.webtoonTitle || c.name;
  /* 웹툰 이미지: 간격 없이 연결, 첫 장 이후 지연 로딩, 가로/세로 속성으로 흔들림 방지 */
  var strip = $('strip');
  c.images.forEach(function (it, i) {
    var im = document.createElement('img');
    im.src = window.HG_WEBTOON_IMAGES[it[0]]; im.alt = i === 0 ? c.name + ' 웹툰' : '';
    if (it[1] && it[2]) { im.width = it[1]; im.height = it[2]; }
    im.decoding = 'async';
    if (i > 0) im.loading = 'lazy';
    strip.appendChild(im);
  });
  $('credit').textContent = c.credit || '';
  if (!c.credit) $('credit').style.display = 'none';

})();
