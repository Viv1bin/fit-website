/* ============================================================
   F.I.T 冠閤企業 — shared behaviour + content rendering
   Content is loaded from /content/*.json (edited via the CMS).
   ============================================================ */
(function () {
  'use strict';

  var ICON_ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/"/g, '&quot;'); }
  function $(id) { return document.getElementById(id); }
  function getJSON(url) {
    return fetch(url, { cache: 'no-store' }).then(function (r) {
      if (!r.ok) throw new Error(r.status); return r.json();
    }).catch(function () { return null; });
  }

  /* ---------- shared nav + footer ---------- */
  var NAV_LINKS = [
    { href: 'about.html', zh: '關於冠閤', en: 'About', key: 'about' },
    { href: 'news.html', zh: '最新消息', en: 'News', key: 'news' },
    { href: 'products.html', zh: '產品介紹', en: 'Products', key: 'products' },
    { href: 'download.html', zh: '檔案下載', en: 'Download', key: 'download' },
    { href: 'projects.html', zh: '工程實績', en: 'Projects', key: 'projects' },
    { href: 'contact.html', zh: '聯絡我們', en: 'Contact', key: 'contact' }
  ];
  var current = document.body.getAttribute('data-page') || '';

  function buildNav() {
    var host = $('site-nav'); if (!host) return;
    var links = NAV_LINKS.map(function (l) {
      var cur = (l.key === current || (current === 'product' && l.key === 'products') || (current === 'news' && l.key === 'news')) ? ' current' : '';
      return '<a class="' + cur.trim() + '" href="' + l.href + '" data-zh="' + l.zh + '" data-en="' + l.en + '">' + l.zh + '</a>';
    }).join('');
    var drawerLinks = NAV_LINKS.map(function (l, i) {
      return '<a href="' + l.href + '"><span>0' + (i + 1) + '</span><span data-zh="' + l.zh + '" data-en="' + l.en + '">' + l.zh + '</span></a>';
    }).join('');
    host.innerHTML =
      '<nav class="nav" id="nav">' +
        '<a class="nav__brand" href="index.html"><img src="assets/LOGO.png" alt="F.I.T 冠閤企業"></a>' +
        '<div class="nav__links">' + links + '</div>' +
        '<div class="nav__tools">' +
          '<form class="nav__search" action="#" onsubmit="return false">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>' +
            '<input type="text" data-zh-ph="搜尋…" data-en-ph="Search…" placeholder="搜尋…" aria-label="Search">' +
          '</form>' +
          '<div class="lang"><img src="assets/Icon-earth.png" alt="">' +
            '<button data-lang="zh" class="active">TW</button><button data-lang="en">EN</button></div>' +
          '<button class="burger" id="burger" aria-label="Menu"><span></span><span></span><span></span></button>' +
        '</div>' +
      '</nav>' +
      '<div class="drawer" id="drawer">' + drawerLinks +
        '<div class="lang" style="display:flex;margin-top:20px">' +
          '<button data-lang="zh" class="active">TW</button><button data-lang="en">EN</button></div>' +
      '</div>';
  }

  function buildFooter() {
    var host = $('site-footer'); if (!host) return;
    host.innerHTML =
      '<footer class="footer"><div class="wrap"><div class="footer__grid">' +
        '<div class="footer__brand"><img src="assets/foot-LOGO.png" alt="F.I.T 冠閤企業">' +
          '<p data-zh="冠閤企業股份有限公司 — 台灣第一間合撚紗製造商，台灣唯一生產建築用 PTFE 布膜的公司。" data-en="Guanhe Enterprise Co., Ltd. — Taiwan\'s first twisted-yarn maker and only architectural PTFE membrane manufacturer.">冠閤企業股份有限公司 — 台灣第一間合撚紗製造商，台灣唯一生產建築用 PTFE 布膜的公司。</p></div>' +
        '<div><h4>Products</h4><ul>' +
          '<li><a href="product-yarn.html" data-zh="玻璃纖維合撚紗" data-en="Twisted Yarn">玻璃纖維合撚紗</a></li>' +
          '<li><a href="product-ptfe.html" data-zh="建築用 PTFE 布膜" data-en="PTFE Membrane">建築用 PTFE 布膜</a></li>' +
          '<li><a href="projects.html" data-zh="工程實績" data-en="Projects">工程實績</a></li>' +
          '<li><a href="download.html" data-zh="檔案下載" data-en="Download">檔案下載</a></li></ul></div>' +
        '<div><h4>Company</h4><ul>' +
          '<li><a href="about.html" data-zh="關於冠閤" data-en="About">關於冠閤</a></li>' +
          '<li><a href="news.html" data-zh="最新消息" data-en="News">最新消息</a></li>' +
          '<li><a href="contact.html" data-zh="聯絡我們" data-en="Contact">聯絡我們</a></li></ul></div>' +
        '<div><h4>Contact</h4><ul class="footer__contact">' +
          '<li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg><a href="tel:05-3613396">05-3613396</a></li>' +
          '<li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg><a href="mailto:joe.shen@fit-glassfiber.com.tw">joe.shen@fit-glassfiber.com.tw</a></li>' +
          '<li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg><a href="https://www.google.com/maps/place/%E5%86%A0%E9%96%A4%E4%BC%81%E6%A5%AD%E8%82%A1%E4%BB%BD%E6%9C%89%E9%99%90%E5%85%AC%E5%8F%B8/@23.4942899,120.3315003,17z" target="_blank" rel="noopener"><span data-zh="嘉義縣太保市舊埤里新埤 1-1 號" data-en="No. 1-1, Xinpi, Taibao City, Chiayi County, Taiwan">嘉義縣太保市舊埤里新埤 1-1 號</span></a></li>' +
        '</ul></div>' +
      '</div></div>' +
      '<div class="footer__bottom">Copyright © 2026 冠閤企業股份有限公司 版權所有 · F.I.T Industrial Co., Ltd.</div></footer>' +
      '<button class="totop" id="totop" aria-label="Top"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 19V5M5 12l7-7 7 7"/></svg></button>';
  }

  /* ---------- renderers (fed by JSON) ---------- */
  function renderNews(items) {
    var host = $('news-grid'); if (!host) return;
    host.innerHTML = items.map(function (n, i) {
      var d = i % 3, dd = d ? ' data-d="' + d + '"' : '', url = 'news-article.html?id=' + n.id;
      return '<article class="ncard reveal"' + dd + '>' +
          '<a class="ncard__img" style="background-image:url(\'' + n.img + '\')" href="' + url + '" aria-label="' + esc(n.titleEn) + '"></a>' +
          '<div class="ncard__body">' +
            '<span class="ncard__tag" data-zh="' + esc(n.tagZh) + '" data-en="' + esc(n.tagEn) + '">' + n.tagZh + '</span>' +
            '<span class="ncard__date">' + n.date + (n.video ? ' · ▶' : '') + '</span>' +
            '<h3 data-zh="' + esc(n.titleZh) + '" data-en="' + esc(n.titleEn) + '">' + n.titleZh + '</h3>' +
            '<a class="ncard__link" href="' + url + '"><span data-zh="閱讀更多" data-en="Read more">閱讀更多</span>' + ICON_ARROW + '</a>' +
          '</div></article>';
    }).join('');
  }

  function renderHomeNews(items) {
    var host = $('home-news'); if (!host) return;
    host.innerHTML = items.slice(0, 5).map(function (n) {
      var url = 'news-article.html?id=' + n.id;
      return '<a class="news__item reveal" href="' + url + '">' +
          '<div class="news__date">' + n.date.replace(/\./g, ' / ') + '</div>' +
          '<div class="news__title" data-zh="' + esc(n.titleZh) + '" data-en="' + esc(n.titleEn) + '">' + n.titleZh + '</div>' +
          '<div class="news__go">' + ICON_ARROW + '</div></a>';
    }).join('');
  }

  function renderArticle(items) {
    var host = $('article'); if (!host) return;
    var id = parseInt((location.search.match(/[?&]id=(\d+)/) || [])[1], 10);
    var n = items.filter(function (x) { return x.id === id; })[0] || items[0];
    if (!n) return;
    var bg = $('article-bg'); if (bg) bg.style.backgroundImage = "url('" + n.img + "')";
    var meta = $('article-meta');
    if (meta) meta.innerHTML =
      '<span class="ncard__tag" data-zh="' + esc(n.tagZh) + '" data-en="' + esc(n.tagEn) + '">' + n.tagZh + '</span>' +
      '<span class="news__date" style="margin-left:12px">' + n.date + '</span>';
    var title = $('article-title');
    if (title) { title.setAttribute('data-zh', n.titleZh); title.setAttribute('data-en', n.titleEn); title.textContent = n.titleZh; }
    var wrapP = function (arr) { return (arr || []).map(function (p) { return '<p>' + p + '</p>'; }).join(''); };
    var body = $('article-body');
    if (body) { body.setAttribute('data-zh', wrapP(n.bodyZh)); body.setAttribute('data-en', wrapP(n.bodyEn)); }
    var src = $('article-source'); if (src) src.href = n.source || '#';
    document.title = n.titleZh + '｜冠閤企業 F.I.T';
  }

  var DL_ICONS = {
    doc: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M9 13h6M9 17h6"/>',
    box: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/>'
  };
  function renderDownloads(items) {
    var host = $('dl-list'); if (!host) return;
    host.innerHTML = items.map(function (f, i) {
      var d = i % 4, dd = d ? ' data-d="' + d + '"' : '';
      var ic = DL_ICONS[f.icon] || DL_ICONS.doc;
      return '<a class="dl glass reveal"' + dd + ' href="' + f.file + '" target="_blank" rel="noopener" download>' +
          '<div class="dl__ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' + ic + '</svg></div>' +
          '<div><div class="dl__name" data-zh="' + esc(f.nameZh) + '" data-en="' + esc(f.nameEn) + '">' + f.nameZh + '</div>' +
          '<div class="dl__meta" data-zh="' + esc(f.descZh) + ' · PDF · ' + esc(f.size) + '" data-en="' + esc(f.descEn) + ' · PDF · ' + esc(f.size) + '">' + f.descZh + ' · PDF · ' + f.size + '</div></div>' +
          '<span class="btn btn--brand dl__btn"><span data-zh="下載" data-en="Download">下載</span> ' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v12m0 0 4-4m-4 4-4-4M5 21h14"/></svg></span></a>';
    }).join('');
  }

  function renderProjects(items) {
    var host = $('gallery'); if (!host) return;
    host.innerHTML = items.map(function (p, i) {
      var d = i % 3, dd = d ? ' data-d="' + d + '"' : '';
      var tag = p.cat === 't' ? 'T-SERIES' : p.cat === 'm' ? 'M-SERIES' : 'S-SERIES';
      return '<div class="gitem reveal"' + dd + ' data-cat="' + p.cat + '"><img src="' + p.img + '" alt="">' +
          '<div class="gitem__cap"><div class="tag">' + tag + '</div>' +
          '<h3 data-zh="' + esc(p.titleZh) + '" data-en="' + esc(p.titleEn) + '">' + p.titleZh + '</h3></div></div>';
    }).join('');
  }

  /* ---------- i18n ---------- */
  var LANG_KEY = 'fit-lang';
  function getLang() { return localStorage.getItem(LANG_KEY) || 'zh'; }
  function applyLang(lang) {
    document.documentElement.lang = (lang === 'en') ? 'en' : 'zh-Hant';
    document.querySelectorAll('[data-zh]').forEach(function (el) {
      var v = el.getAttribute(lang === 'en' ? 'data-en' : 'data-zh'); if (v !== null) el.innerHTML = v;
    });
    document.querySelectorAll('[data-zh-ph]').forEach(function (el) {
      var v = el.getAttribute(lang === 'en' ? 'data-en-ph' : 'data-zh-ph'); if (v !== null) el.setAttribute('placeholder', v);
    });
    document.querySelectorAll('.lang button').forEach(function (b) { b.classList.toggle('active', b.dataset.lang === lang); });
    localStorage.setItem(LANG_KEY, lang);
  }

  /* ---------- behaviour ---------- */
  function setupChrome() {
    var nav = $('nav'), totop = $('totop');
    function onScroll() {
      var y = window.scrollY;
      if (nav) nav.classList.toggle('scrolled', y > 40);
      if (totop) totop.classList.toggle('show', y > 600);
    }
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
    if (totop) totop.onclick = function () { window.scrollTo({ top: 0, behavior: 'smooth' }); };

    var burger = $('burger'), drawer = $('drawer');
    if (burger && drawer) {
      var toggle = function () {
        burger.classList.toggle('open'); drawer.classList.toggle('open');
        document.body.classList.toggle('no-scroll');
      };
      burger.onclick = toggle;
      drawer.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () {
          burger.classList.remove('open'); drawer.classList.remove('open'); document.body.classList.remove('no-scroll');
        });
      });
    }

    document.addEventListener('click', function (e) {
      var b = e.target.closest('.lang button'); if (b && b.dataset.lang) applyLang(b.dataset.lang);
    });

    var slides = [].slice.call(document.querySelectorAll('.hero__slide'));
    var dots = [].slice.call(document.querySelectorAll('#dots button'));
    if (slides.length > 1) {
      var cur = 0, timer;
      var go = function (i) {
        slides[cur].classList.remove('active'); if (dots[cur]) dots[cur].classList.remove('active');
        cur = (i + slides.length) % slides.length;
        slides[cur].classList.add('active'); if (dots[cur]) dots[cur].classList.add('active');
      };
      var auto = function () { timer = setInterval(function () { go(cur + 1); }, 6000); };
      dots.forEach(function (d) { d.onclick = function () { clearInterval(timer); go(+d.dataset.i); auto(); }; });
      auto();
    }

    var form = $('contactForm');
    if (form) form.addEventListener('submit', function (e) {
      e.preventDefault();
      var note = $('formNote'), err = $('formErr'), btn = form.querySelector('button[type=submit]');
      if (note) note.style.display = 'none';
      if (err) err.style.display = 'none';
      if (btn) btn.disabled = true;
      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form).entries()))
      }).then(function (r) { return r.json(); }).then(function (d) {
        if (d && d.success) { if (note) note.style.display = 'block'; form.reset(); }
        else if (err) err.style.display = 'block';
      }).catch(function () { if (err) err.style.display = 'block'; })
        .then(function () { if (btn) btn.disabled = false; });
    });
  }

  function setupFilters() {
    var filters = document.querySelectorAll('.filter'); if (!filters.length) return;
    filters.forEach(function (f) {
      f.addEventListener('click', function () {
        var active = document.querySelector('.filter.active'); if (active) active.classList.remove('active');
        f.classList.add('active');
        var cat = f.dataset.cat;
        document.querySelectorAll('.gitem').forEach(function (g) {
          g.classList.toggle('hide', cat !== 'all' && g.dataset.cat !== cat);
        });
      });
    });
  }

  function setupReveal() {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.14 });
    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
  }

  /* ---------- init ---------- */
  buildNav();
  buildFooter();

  var needNews = $('news-grid') || $('home-news') || $('article');
  var jobs = [];
  if (needNews) jobs.push(getJSON('content/news.json').then(function (d) {
    var items = (d && d.items) || [];
    renderNews(items); renderHomeNews(items); renderArticle(items);
  }));
  if ($('dl-list')) jobs.push(getJSON('content/downloads.json').then(function (d) { renderDownloads((d && d.items) || []); }));
  if ($('gallery')) jobs.push(getJSON('content/projects.json').then(function (d) { renderProjects((d && d.items) || []); }));

  if ($('custom-page')) {
    var slug = (location.search.match(/[?&]slug=([\w-]+)/) || [])[1];
    if (slug) jobs.push(getJSON('content/pages/' + slug + '.json').then(function (p) {
      var host = $('custom-page'); if (!host) return;
      if (!p) { host.innerHTML = '<div class="wrap" style="padding:160px 0;text-align:center"><h1>404</h1><p data-zh="找不到頁面" data-en="Page not found">找不到頁面</p></div>'; return; }
      var t = $('custom-title');
      if (t) { t.setAttribute('data-zh', p.titleZh || ''); t.setAttribute('data-en', p.titleEn || ''); t.textContent = p.titleZh || ''; }
      host.setAttribute('data-zh', p.htmlZh || '');
      host.setAttribute('data-en', p.htmlEn || p.htmlZh || '');
      document.title = (p.titleZh || 'Page') + '｜冠閤企業 F.I.T';
    }));
  }

  Promise.all(jobs).then(function () {
    applyLang(getLang());
    setupChrome();
    setupFilters();
    setupReveal();
  });
})();
