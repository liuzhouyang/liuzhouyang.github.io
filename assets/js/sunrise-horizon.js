(function () {
  var root = document.getElementById('sunrise-horizon');
  if (!root) return;

  var bands = [
    root.querySelector('.sunrise-band-1'),
    root.querySelector('.sunrise-band-2'),
    root.querySelector('.sunrise-band-3'),
    root.querySelector('.sunrise-band-4'),
    root.querySelector('.sunrise-band-5'),
    root.querySelector('.sunrise-band-6')
  ];
  var sun = root.querySelector('.sunrise-sun');

  var start = [
    [24, 48, 71],
    [49, 75, 97],
    [124, 103, 112],
    [192, 127, 100],
    [83, 115, 132],
    [52, 79, 99]
  ];

  var mid = [
    [57, 87, 111],
    [89, 119, 139],
    [181, 143, 139],
    [229, 162, 105],
    [111, 145, 158],
    [70, 107, 127]
  ];

  var end = [
    [124, 171, 193],
    [174, 204, 214],
    [229, 194, 172],
    [242, 184, 113],
    [143, 181, 192],
    [99, 147, 163]
  ];

  var sunStart = [235, 135, 74];
  var sunMid = [247, 174, 91];
  var sunEnd = [255, 205, 119];

  function lerp(a, b, t) {
    return Math.round(a + (b - a) * t);
  }

  function mixColor(a, b, t) {
    return 'rgb(' +
      lerp(a[0], b[0], t) + ', ' +
      lerp(a[1], b[1], t) + ', ' +
      lerp(a[2], b[2], t) + ')';
  }

  function stagedColor(a, b, c, p) {
    if (p <= 0.5) return mixColor(a, b, p * 2);
    return mixColor(b, c, (p - 0.5) * 2);
  }

  var ticking = false;

  function update() {
    ticking = false;
    var doc = document.documentElement;
    var maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
    var p = Math.max(0, Math.min(1, window.scrollY / maxScroll));

    for (var i = 0; i < bands.length; i++) {
      if (bands[i]) bands[i].style.backgroundColor = stagedColor(start[i], mid[i], end[i], p);
    }

    if (sun) {
      var y = 64 - p * 34;
      var x = 73 - p * 5;
      sun.style.top = y.toFixed(2) + '%';
      sun.style.left = x.toFixed(2) + '%';
      sun.style.backgroundColor = stagedColor(sunStart, sunMid, sunEnd, p);
      sun.style.opacity = String(0.88 + p * 0.10);
    }
  }

  function requestUpdate() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(update);
  }

  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate, { passive: true });
  update();
})();
