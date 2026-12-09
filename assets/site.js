/* =========================================================
   Chloe 王岚 · 作品集 — 站点交互
   内容全部来自 assets/data.js，样式在 assets/site.css
   ========================================================= */
(function () {
  'use strict';

  var D = window.SITE_DATA || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };

  /* ---------- 工具 ---------- */
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  /* 只放行相对路径与 mailto/tel/锚点，避免内容层被塞进危险协议 */
  function safeHref(h) {
    h = String(h == null ? '' : h).trim();
    if (/^(mailto:|tel:|#|\.{0,2}\/|[a-z0-9_\-]+\/)/i.test(h)) return h;
    return '#';
  }
  function mailHref(email) { return 'mailto:' + email; }
  function telHref(phone) { return 'tel:+86' + String(phone).replace(/\D/g, ''); }

  /* =========================================================
     一、渲染首页
     ========================================================= */
  function renderNav() {
    var d = D.nav || {};
    $('#nav').innerHTML =
      '<div class="s-nav">' +
        '<div class="s-sig">' + esc(d.sig) + '</div>' +
        '<div class="s-links">' + (d.links || []).map(function (l) {
          return '<a href="' + esc(safeHref(l.h)) + '"' +
                 (l.works ? ' data-open-works="1"' : '') + '>' + esc(l.t) + '</a>';
        }).join('') + '</div>' +
      '</div>';
  }

  function renderHero() {
    var d = D.hero || {};
    var p = d.portrait || {};
    $('#hero').innerHTML =
      '<div class="s-hero-main">' +
        '<div class="s-label">' + esc(d.label) + '</div>' +
        '<h1>' + esc(d.title) + '</h1>' +
        '<div class="en">' + esc(d.en) + '</div>' +
        (d.lines || []).map(function (l) { return '<p class="s-quiet">' + esc(l) + '</p>'; }).join('') +
        '<div class="s-motto">' + esc(d.motto) + '</div>' +
        '<div class="s-herofoot">' +
          '<div class="l">' +
            esc(d.based) + '<br>' +
            '<a href="' + esc(mailHref(d.email)) + '">' + esc(d.email) + '</a>' +
            '　·　' +
            '<a href="' + esc(telHref(d.phoneText)) + '">' + esc(d.phoneText) + '</a>' + '<br>' +
            '<a class="s-cta" href="' + esc(mailHref(d.email)) + '">' + esc(d.cta) + '</a>' +
          '</div>' +
          '<div style="text-align:right">' +
            '<div class="s-label">' + esc(d.dateLabel) + '</div>' +
            '<div class="s-datebig">' + esc(d.dateBig) + '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="s-hero-side">' +
        '<figure>' +
          '<img src="' + esc(p.src) + '" alt="' + esc(p.alt) + '" fetchpriority="high" decoding="async">' +
          '<figcaption>' + esc(p.cap) + '</figcaption>' +
        '</figure>' +
      '</div>';
  }

  function renderStats() {
    $('#stats').innerHTML = (D.stats || []).map(function (s) {
      return '<div><b>' + esc(s.v) + '</b><span>' + s.t + '</span></div>';
    }).join('');
  }

  function renderAbout() {
    var d = D.about || {};
    $('#about').innerHTML =
      '<div class="s-sec-head">' +
        '<div class="st">' +
          '<div class="s-marker">' + esc(d.marker) + '</div>' +
          '<h2 class="s-h2">' + d.h2 + '</h2>' +
          '<div class="s-h2-en">' + esc(d.h2en) + '</div>' +
        '</div>' +
        '<div class="sd">' +
          (d.desc || []).map(function (p) { return '<p class="s-quiet">' + esc(p) + '</p>'; }).join('') +
        '</div>' +
      '</div>' +
      '<div class="s-about">' +
        '<div class="s-about-l">' +
          '<ul class="s-points">' +
            (d.points || []).map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') +
          '</ul>' +
        '</div>' +
        '<div class="s-about-r">' +
          '<div class="s-contact">' +
            (d.contact || []).map(function (c) {
              return '<div><span class="k">' + esc(c.k) + '</span>' + esc(c.v) + '</div>';
            }).join('') +
          '</div>' +
        '</div>' +
      '</div>';
  }

  function renderIndex() {
    var d = D.index || {};
    $('#work').innerHTML =
      '<div class="s-sec-head">' +
        '<div class="st">' +
          '<div class="s-marker">' + esc(d.marker) + '</div>' +
          '<h2 class="s-h2">' + d.h2 + '</h2>' +
        '</div>' +
        '<div class="sd">' +
          (d.desc || []).map(function (p) { return '<p class="s-quiet">' + p + '</p>'; }).join('') +
        '</div>' +
      '</div>' +
      '<ol class="s-idx">' +
        (d.rows || []).map(function (r) {
          return '<li data-ch="' + r.ch + '">' +
            '<span class="no">' + esc(r.no) + '</span>' +
            '<div class="t"><h3>' + esc(r.title) + '</h3><div class="en">' + esc(r.en) + '</div></div>' +
            '<div class="k">' + (r.k || []).map(function (k) { return '<span>' + esc(k) + '</span>'; }).join('') + '</div>' +
            '<span class="go">→</span>' +
          '</li>';
        }).join('') +
      '</ol>';
  }

  function renderWriting() {
    var d = D.writing || {};
    $('#writing').innerHTML =
      '<div class="s-sec-head">' +
        '<div class="st">' +
          '<div class="s-marker">' + esc(d.marker) + '</div>' +
          '<h2 class="s-h2">' + esc(d.h2) + '</h2>' +
        '</div>' +
      '</div>' +
      '<div class="s-writing">' +
        (d.items || []).map(function (a) {
          return '<article>' +
            '<div class="s-label">' + esc(a.label) + '</div>' +
            '<h4>' + esc(a.title) + '</h4>' +
            '<div class="en">' + esc(a.en) + '</div>' +
            '<span class="q">' + esc(a.quote) + '</span>' +
            '<p>' + esc(a.text) + '</p>' +
            '<a class="more" href="' + esc(safeHref(a.href)) + '">' + esc(a.more) + '</a>' +
          '</article>';
        }).join('') +
      '</div>';
  }

  function renderBand() {
    var d = D.band || {};
    $('#band').innerHTML =
      '<div class="s-marker">' + esc(d.marker) + '</div>' +
      '<h2 class="s-h2">' + esc(d.h2) + '</h2>' +
      '<div class="s-h2-en">' + esc(d.h2en) + '</div>' +
      '<div class="s-stripwrap">' +
        '<div class="s-strip">' +
          (d.photos || []).map(function (p) {
            return '<figure><img src="' + esc(p.src) + '"' +
                   (p.w ? ' srcset="' + esc(p.src.replace(/\.webp$/, '-480.webp')) + ' 480w, ' +
                                      esc(p.src) + ' ' + p.w + 'w" sizes="(max-width: 640px) 92vw, 190px"' : '') +
                   ' alt="' + esc(p.alt) + '" loading="lazy" decoding="async" fetchpriority="low">' +
                   '<figcaption>' + esc(p.cap) + '</figcaption></figure>';
          }).join('') +
        '</div>' +
      '</div>';
  }

  function renderFoot() {
    var d = D.foot || {};
    $('#contact').innerHTML =
      '<div><div class="en">' + esc(d.en) + '</div></div>' +
      '<div class="s-foot-links">' +
        (d.links || []).map(function (a) {
          return '<a href="' + esc(safeHref(a.h)) + '">' + esc(a.t) + '</a>';
        }).join('') +
      '</div>' +
      '<div class="cr">' +
        (d.cr || []).map(function (c) { return '<span>' + esc(c) + '</span>'; }).join('') +
      '</div>';
  }

  /* =========================================================
     二、作品抽屉
     ========================================================= */
  function figureHTML(f) {
    var img = '<img' + (f.imgCls ? ' class="' + esc(f.imgCls) + '"' : '') +
               ' src="' + esc(f.src) + '" alt="' + esc(f.alt) + '"' +
               ' loading="lazy" decoding="async" fetchpriority="low">';
    if (f.wrap) img = '<div class="' + esc(f.wrap) + '">' + img + '</div>';
    return '<figure' + (f.cls ? ' class="' + esc(f.cls) + '"' : '') +
           (f.href ? ' data-href="' + esc(safeHref(f.href)) + '"' : '') + '>' +
           img +
           '<figcaption>' + esc(f.cap) + (f.em ? '<em>查看案例 →</em>' : '') + '</figcaption>' +
           '</figure>';
  }

  function workHTML() {
    return '<ol class="s-work">' + (D.work || []).map(function (s) {
      return '<li class="s-work-item">' +
        '<div class="s-work-no">' + esc(s.no) + '</div>' +
        '<div class="s-work-t">' +
          '<h3>' + esc(s.title) + '</h3>' +
          '<div class="en">' + esc(s.en) + '</div>' +
          '<div class="s-work-tags">' +
            (s.tags || []).map(function (g) { return '<span>' + esc(g) + '</span>'; }).join('') +
          '</div>' +
          '<p>' + esc(s.desc) + '</p>' +
          '<div class="s-work-lead">' + esc(s.lead) + '</div>' +
          '<div class="s-work-k">' +
            (s.metrics || []).map(function (m) {
              return '<div><b>' + esc(m.v) + '</b><span>' + esc(m.k) + '</span></div>';
            }).join('') +
          '</div>' +
        '</div>' +
        '<div class="s-work-img ' + esc(s.imgCls) + '">' +
          (s.figures || []).map(figureHTML).join('') +
        '</div>' +
      '</li>';
    }).join('') + '</ol>';
  }

  var drawer = null, drawerBody = null, drawerMask = null, drawerTab = null;
  var CHAPTERS = ['01 小红书', '02 社媒活动', '03 美食编辑', '04 工作流', '05 个人作品'];

  function buildDrawer() {
    if (drawer) return;
    drawer = document.createElement('div');
    drawer.className = 's-drawer';
    drawer.setAttribute('id', 'workdrawer');
    drawer.innerHTML =
      '<div class="s-drawer-head"><div><div class="s-marker">· selected work</div>' +
      '<h2 class="s-h2">五个板块，<br>一件件做过的事。</h2></div>' +
      '<button class="s-drawer-close" type="button">关闭 ESC</button></div>' +
      '<div class="s-drawer-nav"></div><div class="s-drawer-body"></div>';
    document.body.appendChild(drawer);
    drawerBody = drawer.querySelector('.s-drawer-body');

    drawerMask = document.createElement('div');
    drawerMask.className = 's-drawer-mask';
    document.body.appendChild(drawerMask);

    drawerTab = document.createElement('button');
    drawerTab.type = 'button';
    drawerTab.className = 's-drawer-tab';
    drawerTab.innerHTML = '<span>WORKS</span><span>' + String((D.work || []).length).padStart(2, '0') + '</span>';
    document.body.appendChild(drawerTab);

    drawer.querySelector('.s-drawer-close').addEventListener('click', closeDrawer);
    drawerMask.addEventListener('click', closeDrawer);
    drawerTab.addEventListener('click', function () { openDrawer(-1); });

    var nav = drawer.querySelector('.s-drawer-nav');
    CHAPTERS.forEach(function (l, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = l;
      b.addEventListener('click', function () { scrollChapter(i); });
      nav.appendChild(b);
    });

    drawerBody.innerHTML = workHTML();
  }

  function openDrawer(ch) {
    buildDrawer();
    drawer.classList.add('on');
    drawerMask.classList.add('on');
    document.documentElement.style.overflow = 'hidden';
    if (ch >= 0) setTimeout(function () { scrollChapter(ch); }, 640);
    else drawerBody.scrollTop = 0;
  }

  function closeDrawer() {
    if (!drawer) return;
    drawer.classList.remove('on');
    drawerMask.classList.remove('on');
    document.documentElement.style.overflow = '';
    /* 关闭后清掉 #work-N 路由，刷新页面不会又弹出来 */
    if (/^#work-?\d*$/.test(location.hash)) {
      try { history.replaceState(null, '', location.pathname + location.search); }
      catch (e) { /* file:// 下部分浏览器禁止，忽略即可 */ }
    }
  }

  function scrollChapter(i) {
    var items = drawerBody.querySelectorAll('.s-work-item');
    if (!items[i]) return;
    var top = items[i].getBoundingClientRect().top -
              drawerBody.getBoundingClientRect().top + drawerBody.scrollTop - 12;
    drawerBody.scrollTo({ top: top, behavior: 'smooth' });
  }

  /* =========================================================
     三、灯箱
     ========================================================= */
  var lbEl = null;
  function buildLb() {
    if (lbEl) return;
    lbEl = document.createElement('div');
    lbEl.className = 'lb';
    lbEl.innerHTML = '<span class="lb-close">点击空白处关闭 · ESC</span>' +
                     '<figure><img alt=""><figcaption></figcaption></figure>';
    document.body.appendChild(lbEl);
    lbEl.addEventListener('click', function (e) {
      if (e.target === lbEl || e.target.tagName === 'IMG') closeLb();
    });
  }
  function openLb(src, cap) {
    buildLb();
    lbEl.querySelector('img').src = src;
    lbEl.querySelector('figcaption').innerHTML =
      '<b>' + esc(cap || '作品截图') + '</b>' +
      '<a href="' + esc(src) + '" target="_blank" rel="noopener">打开原图</a>';
    lbEl.classList.add('on');
  }
  function closeLb() { if (lbEl) lbEl.classList.remove('on'); }

  /* =========================================================
     四、交互
     ========================================================= */
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;

    /* 导航里的 work → 打开抽屉 */
    var ow = t.closest('[data-open-works]');
    if (ow) { e.preventDefault(); openDrawer(-1); return; }

    /* 首页五行索引 → 打开抽屉并定位到对应板块 */
    var row = t.closest('.s-idx li[data-ch]');
    if (row) { e.preventDefault(); openDrawer(parseInt(row.getAttribute('data-ch'), 10)); return; }

    /* 作品图：同标签页跳到案例页 */
    var img = t.closest('.site img, .s-drawer-body img');
    if (img) {
      var linkFig = img.closest('[data-href]');
      if (linkFig) {
        e.preventDefault();
        window.location.href = linkFig.getAttribute('data-href');
        return;
      }
      var cap = '';
      var fig2 = img.closest('figure');
      if (fig2 && fig2.querySelector('figcaption')) cap = fig2.querySelector('figcaption').textContent.trim();
      openLb(img.getAttribute('src'), cap);
      return;
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeLb(); closeDrawer(); }
  });

  /* 路由：#work-N（0 起）打开抽屉并定位板块；#drawer 只打开抽屉 */
  function applyHash() {
    var h = location.hash || '';
    var m = h.match(/^#work-(\d+)$/);
    if (m) { openDrawer(parseInt(m[1], 10)); return true; }
    if (h === '#drawer') { openDrawer(-1); return true; }
    return false;
  }

  /* =========================================================
     五、启动
     ========================================================= */
  function init() {
    renderNav();
    renderHero();
    renderStats();
    renderAbout();
    renderIndex();
    renderWriting();
    renderBand();
    renderFoot();
    buildDrawer();
    if (!applyHash()) {
      window.addEventListener('hashchange', applyHash);
    }
    document.body.classList.add('site-ready');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
