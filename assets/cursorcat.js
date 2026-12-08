/* =========================================================
   猫咪光标 · 跟随动效 + 可跳转图片的抖动提醒
   - 鼠标指针换成手绘小猫，随鼠标带惯性跟随，移动时轻微侧倾
   - 悬停在「五个板块」里可跳转的作品图上时，小猫会左右抖动提醒
   - 触屏设备 / 减少动效偏好下自动降级
   ========================================================= */
(function () {
  'use strict';
  if (window.__CURCAT__) return;
  window.__CURCAT__ = true;

  var script = document.currentScript;
  var scope = script ? script.getAttribute('data-scope') : null;
  // data-scope="site"：只在正式站（body.site-home）里启用，效果板本身保持系统指针
  if (scope === 'site' && !(document.body &&
        (document.body.classList.contains('site-home') || document.body.classList.contains('pure')))) return;
  if (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) return;

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var base = (script && script.src) ? script.src.replace(/[^/]*$/, '') : 'assets/';

  var CSS = [
    'body.cur-on,body.cur-on *{cursor:none !important}',
    '.cur-cat{position:fixed;left:0;top:0;width:30px;pointer-events:none;z-index:99999;',
    'will-change:transform;transform:translate3d(-80px,-80px,0);opacity:0;transition:opacity .22s ease}',
    '.cur-cat.show{opacity:1}',
    '.cur-cat img{width:100%;height:auto;display:block;filter:drop-shadow(0 3px 7px rgba(30,25,20,.26))}',
    '.cur-cat.shake img{animation:curCatShake .42s ease-in-out infinite}',
    '@keyframes curCatShake{0%,100%{transform:rotate(0deg) scale(1)}',
    '28%{transform:rotate(-16deg) scale(1.16)}58%{transform:rotate(16deg) scale(1.16)}}',
    /* 命中提示：文字链接变色、按钮描边、图片描边、索引行高亮 */
    'a.cur-hot:not(.s-cta):not(.more){color:var(--accent,#8b6a52)!important;opacity:1!important}',
    'a.s-cta.cur-hot{outline:2px solid var(--accent,#8b6a52);outline-offset:4px;border-radius:999px}',
    'button.cur-hot{outline:2px solid var(--accent,#8b6a52);outline-offset:3px}',
    'li.cur-hot{background:rgba(139,106,82,.05)}',
    'li.cur-hot .go{transform:translateX(8px)}',
    'figure.cur-hot img{outline:2px solid var(--accent,#8b6a52);outline-offset:3px;border-radius:16px}',
    '.cur-cat.shake+*{transition:none}'
  ].join('');

  var st = document.createElement('style');
  st.textContent = CSS;
  document.head.appendChild(st);

  var el = document.createElement('div');
  el.className = 'cur-cat';
  var img = document.createElement('img');
  img.src = base + 'cat-cursor.png';
  img.alt = '';
  el.appendChild(img);
  document.body.appendChild(el);
  document.body.classList.add('cur-on');

  var tx = -80, ty = -80, cx = -80, cy = -80, tilt = 0, tTilt = 0, raf = null;

  function frame() {
    var k = reduce ? 1 : 0.24;
    cx += (tx - cx) * k;
    cy += (ty - cy) * k;
    tilt += (tTilt - tilt) * (reduce ? 1 : 0.16);
    el.style.transform = 'translate3d(' + (cx - 15) + 'px,' + (cy - 15) + 'px,0) rotate(' + tilt + 'deg)';
    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);

  /* 所有可跳转 / 可点击的目标：链接、按钮、作品图、作品索引行 */
  var HOT_SEL = 'a[href],button,[data-href],[data-ch],[data-open-works],figure';
  var hotEl = null;

  function setHot(target) {
    if (target === hotEl) return;
    if (hotEl) hotEl.classList.remove('cur-hot');
    hotEl = target || null;
    if (hotEl) hotEl.classList.add('cur-hot');
    el.classList.toggle('shake', !!hotEl);
  }

  document.addEventListener('mousemove', function (e) {
    tx = e.clientX; ty = e.clientY;
    el.classList.add('show');
    if (!reduce) {
      var dx = e.clientX - cx;
      tTilt = Math.max(-18, Math.min(18, dx * 0.55));
    }
    // 命中检测：任何可跳转的地方都提醒
    var under = document.elementFromPoint(e.clientX, e.clientY);
    var target = under && under.closest ? under.closest(HOT_SEL) : null;
    setHot(target);
  }, { passive: true });

  document.addEventListener('mouseleave', function () { el.classList.remove('show'); });
  document.addEventListener('mouseenter', function () { el.classList.add('show'); });
  window.addEventListener('blur', function () { el.classList.remove('show'); });
})();
