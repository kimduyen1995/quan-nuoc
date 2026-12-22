/* =========================================================
   HEADER, FOOTER, THẺ MÓN & TƯƠNG TÁC
   File này chạy ở 2 nơi:
   - build.js (Node): dựng sẵn HTML từng trang -> tốt cho SEO
   - trình duyệt: menu điện thoại, banner trượt, popup chi tiết món, phân trang
   ========================================================= */
const UI = (() => {
  const catBySlug = Object.fromEntries(CATEGORIES.map((c) => [c.slug, c]));
  const byId = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));
  const tel = 'tel:' + SITE.phone.replace(/\D/g, '');

  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const normalize = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'd').toLowerCase().trim();
  const slugify = (s) => normalize(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const money = (n) => n.toLocaleString('vi-VN').replace(/,/g, '.') + 'đ';

  const url = {
    category: (c) => `danh-muc-${c.slug}.html`,
    product: (p) => `san-pham.html#mon-${p.id}`,
  };
  // Ảnh thật nếu có, không thì ly minh hoạ do build.js vẽ
  const img = { product: (p) => (p.images && p.images.length ? p.images[0] : `assets/img/gen/${p.id}.svg`) };

  // Chính sách: id phải trùng id các mục trong trang chinh-sach.html
  const POLICIES = [
    ['dat-hang', 'Cách đặt món'],
    ['giao-hang', 'Giao hàng và phí giao'],
    ['doi-tra', 'Đổi món, hoàn tiền'],
    ['thanh-toan', 'Thanh toán'],
  ];

  // Logo: ly nước rau má trong vòng tròn xanh
  const logo = `<svg class="brand__mark" viewBox="0 0 44 44" aria-hidden="true">
      <circle cx="22" cy="22" r="21" fill="var(--brand)"/>
      <path d="M25 15.5 L29.5 6.5" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M12.5 15h19l-2.3 19.4a2 2 0 0 1-2 1.8h-10.4a2 2 0 0 1-2-1.8z" fill="#fff"/>
      <path d="M14.2 22h15.6l-1.4 12a1.6 1.6 0 0 1-1.6 1.4h-9.6a1.6 1.6 0 0 1-1.6-1.4z" fill="var(--brand-dark)"/>
      <path d="M14.2 22h15.6v2.6q-3.9 1.6-7.8 0t-7.8 0z" fill="var(--accent)"/>
    </svg>`;

  const icons = {
    phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" fill="currentColor"/></svg>',
    home: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 1 7 7c0 5-7 13-7 13S5 14 5 9a7 7 0 0 1 7-7zm0 4.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z" fill="currentColor"/></svg>',
    clock: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20zm1 5h-2v6l5 3 1-1.7-4-2.3z" fill="currentColor"/></svg>',
    mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm9 7.2L4 7.3V17h16V7.3z" fill="currentColor"/></svg>',
    zalo: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C6.5 2 2 5.9 2 10.7c0 2.7 1.4 5.1 3.7 6.7L5 21.5l4-2.1c.9.2 1.9.3 3 .3 5.5 0 10-3.9 10-8.7S17.5 2 12 2zm-4.6 11.6H5.2l2.3-3.1H5.3V9.6h3.4v.6l-2.3 3.1h2.2zm2.4 0H9V9.6h.8zm4.3 0h-.7l-.1-.3a1.6 1.6 0 1 1 0-2.5v-.3h.8zm3.2-.1a1.6 1.6 0 1 1 0-3.2 1.6 1.6 0 0 1 0 3.2z" fill="currentColor"/></svg>',
    fb: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8V6.3c0-.8.2-1.3 1.4-1.3H17V2h-2.6C11.3 2 10 3.6 10 6.3V8H8v3h2v11h4V11h2.7l.3-3z" fill="currentColor"/></svg>',
    prev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
  };

  /* page: home | products | category | about | menu | contact | policy | 404 */
  function header(page) {
    const cur = (on) => (on ? ' aria-current="page"' : '');
    const solid = page === 'menu' ? ' nav--solid is-scrolled' : '';
    return `<a class="skip" href="#main">Bỏ qua đến nội dung</a>
  <div class="masthead">
    <header class="nav${solid}" id="nav">
      <div class="wrap nav__in">
        <a class="brand" href="index.html" aria-label="${SITE.name}, về trang chủ">
          ${logo}<span class="brand__name">${SITE.name}</span>
        </a>
        <button class="nav__toggle" aria-expanded="false" aria-controls="nav-menu">
          <span class="nav__bars" aria-hidden="true"></span><span class="sr">Mở menu</span>
        </button>
        <nav id="nav-menu" class="nav__menu" aria-label="Điều hướng chính">
          <ul class="nav__list">
            <li><a href="ve-chung-toi.html"${cur(page === 'about')}>Về chúng tôi</a></li>
            <li><a href="thuc-don.html"${cur(page === 'menu')}>Menu</a></li>
            <li><a href="san-pham.html"${cur(page === 'products' || page === 'category')}>Sản phẩm</a></li>
            <li><a href="lien-he.html"${cur(page === 'contact')}>Liên hệ</a></li>
          </ul>
          <a class="nav__order" href="${SITE.zalo}" target="_blank" rel="noopener">${icons.zalo}Nhắn Zalo đặt món</a>
        </nav>
      </div>
    </header>
  </div>`;
  }

  function footer() {
    return `<footer class="footer">
    <div class="wrap footer__in">
      <div class="footer__brand">
        <p class="footer__name">${SITE.name}</p>
        <p class="footer__tag">${SITE.tagline}. Giao quanh ${SITE.areas.join(', ')}.</p>
        <div class="footer__btns">
          <a class="btn btn--order" href="${SITE.zalo}" target="_blank" rel="noopener">${icons.zalo}Nhắn Zalo đặt món</a>
          <a class="btn btn--line" href="${tel}">${icons.phone}Gọi ${SITE.phone}</a>
        </div>
      </div>
      <ul class="footer__info">
        <li>${icons.home}<address>${SITE.address}</address></li>
        <li>${icons.clock}<span>Mở cửa ${SITE.hours}</span></li>
        <li>${icons.mail}<a href="mailto:${SITE.email}">${SITE.email}</a></li>
        <li>${icons.fb}<a href="${SITE.facebook}" target="_blank" rel="noopener">Facebook ${SITE.name}</a></li>
      </ul>
      <nav class="footer__links" aria-label="Chính sách">
        <p class="footer__head">Chính sách</p>
        <ul>${POLICIES.map(([id, name]) => `<li><a href="chinh-sach.html#${id}">${name}</a></li>`).join('')}</ul>
      </nav>
    </div>
    <div class="wrap footer__bottom">
      <span>© ${new Date().getFullYear()} ${SITE.legalName}</span>
      <span>Làm web: ${SITE.developer}</span>
    </div>
  </footer>`;
  }

  /* ---------- Thẻ món: bấm để mở popup chi tiết ---------- */
  function productCard(p, lazy = true) {
    const cat = catBySlug[p.cat];
    return `<li class="pcard" data-flip-id="${p.id}">
      <a href="${url.product(p)}" data-pid="${p.id}">
        <span class="pcard__media"><img src="${img.product(p)}" alt="Ly ${esc(p.name.toLowerCase())}" width="400" height="500"${lazy ? ' loading="lazy"' : ''}></span>
        <span class="pcard__name">${p.name}</span>
        <span class="pcard__cat">${cat.name}</span>
        <span class="sr">. Nguyên liệu: ${p.ingredients.join(', ')}</span>
      </a>
    </li>`;
  }

  function pagerHtml(pageNo, pages) {
    if (pages <= 1) return '';
    let html = `<button class="pg pg--edge" data-page="${pageNo - 1}" ${pageNo === 1 ? 'disabled' : ''} aria-label="Trang trước">${icons.prev}</button>`;
    for (let i = 1; i <= pages; i++) {
      html += `<button class="pg" data-page="${i}" ${i === pageNo ? 'aria-current="page"' : ''} aria-label="Trang ${i}">${i}</button>`;
    }
    return html + `<button class="pg pg--edge" data-page="${pageNo + 1}" ${pageNo === pages ? 'disabled' : ''} aria-label="Trang sau">${icons.next}</button>`;
  }

  const PER_PAGE = 8;
  function firstPage(items) {
    return {
      grid: items.slice(0, PER_PAGE).map((p) => productCard(p)).join(''),
      pager: pagerHtml(1, Math.ceil(items.length / PER_PAGE)),
      count: `${items.length} thức uống`,
    };
  }

  /* ===== Phần chạy trên trình duyệt ===== */
  const reduce = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Lưới món: lọc danh mục tại chỗ + phân trang (?page=2)
     - Bấm nút lọc: không tải lại trang, đổi lưới, tiêu đề, số món, banner; địa chỉ đổi sang
       danh-muc-<slug>.html (trang này có thật, gửi link cho người khác vẫn mở đúng).
     - Hiệu ứng đổi lưới do hieu-ung-san-pham.js lo (HieuUng.swap). Không có file đó: đổi ngay. */
  function listing(grid, pager) {
    const chips = [...document.querySelectorAll('[data-filter]')];
    const h1 = document.getElementById('h-list');
    const count = document.querySelector('.listhead .count');
    const hero = document.querySelector('.hero[data-slider]');
    let cat = grid.dataset.cat || '';
    let pageNo = Math.max(1, parseInt(new URLSearchParams(location.search).get('page') || '1', 10));
    const itemsOf = () => (cat ? PRODUCTS.filter((p) => p.cat === cat) : PRODUCTS);
    const fileOf = (slug) => (slug ? url.category(catBySlug[slug]) : 'san-pham.html');

    function render({ scroll = false, animate = true } = {}) {
      const items = itemsOf();
      const pages = Math.max(1, Math.ceil(items.length / PER_PAGE));
      pageNo = Math.min(pageNo, pages);
      const show = items.slice((pageNo - 1) * PER_PAGE, pageNo * PER_PAGE);
      const update = () => {
        grid.innerHTML = show.map((p) => productCard(p, false)).join('');
        pager.innerHTML = pagerHtml(pageNo, pages);
      };
      const fx = window.HieuUng;
      if (animate && fx && fx.swap) fx.swap(grid, show.map((p) => p.id), update);
      else { update(); if (fx && fx.cards) fx.cards(grid); }

      // Tiêu đề, số món, nút lọc, tab trình duyệt, banner theo danh mục
      const c = catBySlug[cat];
      if (h1) h1.textContent = c ? c.name : 'Tất cả thức uống';
      if (count) count.textContent = `${items.length} thức uống`;
      chips.forEach((a) => (a.dataset.filter === cat ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
      showChip();
      document.title = c ? `${c.name} giao tận nơi | ${SITE.name}` : `${SITE.seo.productsTitle} | ${SITE.name}`;
      if (hero && c) hero.dispatchEvent(new CustomEvent('slider:go', { detail: CATEGORIES.indexOf(c) }));
      if (scroll) grid.closest('section').scrollIntoView({ behavior: reduce() ? 'auto' : 'smooth' });
    }

    // Điện thoại: hàng nút lọc trượt ngang, kéo nút đang chọn vào giữa cho thấy
    function showChip(instant) {
      const on = chips.find((a) => a.dataset.filter === cat);
      const bar = on && on.parentElement;
      if (!bar || bar.scrollWidth <= bar.clientWidth) return;
      bar.scrollTo({ left: on.offsetLeft - bar.clientWidth / 2 + on.offsetWidth / 2, behavior: instant || reduce() ? 'auto' : 'smooth' });
    }

    function setUrl(push) {
      const u = new URL(fileOf(cat), location.href);
      if (pageNo > 1) u.searchParams.set('page', pageNo);
      history[push ? 'pushState' : 'replaceState']({ cat, pageNo }, '', u);
    }

    pager.addEventListener('click', (e) => {
      const b = e.target.closest('[data-page]');
      if (!b || b.disabled) return;
      pageNo = +b.dataset.page;
      render({ scroll: true });
      setUrl(false);
    });
    chips.forEach((a) => a.addEventListener('click', (e) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;   // mở tab mới: để trình duyệt tự làm
      e.preventDefault();
      if (a.dataset.filter === cat) return;
      cat = a.dataset.filter; pageNo = 1;
      const head = grid.closest('section');
      if (head.getBoundingClientRect().top < 0) head.scrollIntoView({ behavior: reduce() ? 'auto' : 'smooth' });
      render();
      setUrl(true);
    }));
    // Nút Quay lại / Tiếp của trình duyệt
    window.addEventListener('popstate', (e) => {
      const s = e.state || {};
      cat = s.cat ?? (location.pathname.match(/danh-muc-([a-z-]+)\.html/) || [])[1] ?? '';
      pageNo = s.pageNo || 1;
      render();
    });
    history.replaceState({ cat, pageNo }, '', location.href);
    showChip(true);
    if (pageNo > 1) render({ animate: false });
  }

  /* Banner trượt & ảnh trượt: [data-slider] chứa [data-slide], [data-dot], [data-prev], [data-next]
     data-auto="5000": tự chuyển (tắt khi người dùng giảm chuyển động, khi rê chuột hoặc đang dùng bàn phím) */
  function slider(root) {
    const slides = [...root.querySelectorAll('[data-slide]')];
    const dots = [...root.querySelectorAll('[data-dot]')];
    if (slides.length < 2) return;
    let i = slides.findIndex((s) => s.classList.contains('is-on'));
    if (i < 0) i = 0;
    let timer = null, paused = false;
    function go(n) {
      n = (n + slides.length) % slides.length;
      slides[i].classList.remove('is-on'); slides[i].setAttribute('aria-hidden', 'true'); slides[i].inert = true;
      slides[n].classList.add('is-on'); slides[n].removeAttribute('aria-hidden'); slides[n].inert = false;
      dots.forEach((d, k) => d.setAttribute('aria-current', String(k === n)));
      if ('color' in root.dataset) root.style.setProperty('--slide', slides[n].dataset.color);
      i = n;
    }
    // Trang khác có thể đổi slide: root.dispatchEvent(new CustomEvent('slider:go', { detail: số_slide }))
    root.addEventListener('slider:go', (e) => { if (e.detail !== i) { go(e.detail); restart(); } });
    const auto = +root.dataset.auto || 0;
    const tick = () => { if (!paused && !document.hidden) go(i + 1); };
    if (auto && !reduce()) timer = setInterval(tick, auto);
    const restart = () => { if (timer) { clearInterval(timer); timer = setInterval(tick, auto); } };
    root.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') paused = true; });
    root.addEventListener('pointerleave', () => { paused = false; });
    root.addEventListener('focusin', () => { paused = true; });
    root.addEventListener('focusout', () => { paused = false; });
    root.querySelector('[data-prev]')?.addEventListener('click', () => { go(i - 1); restart(); });
    root.querySelector('[data-next]')?.addEventListener('click', () => { go(i + 1); restart(); });
    dots.forEach((d, k) => d.addEventListener('click', () => { go(k); restart(); }));
    root.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') { go(i - 1); restart(); }
      if (e.key === 'ArrowRight') { go(i + 1); restart(); }
    });
    // vuốt ngang trên điện thoại
    let x0 = null;
    root.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    root.addEventListener('touchend', (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 50) { go(dx < 0 ? i + 1 : i - 1); restart(); }
    });
    slides.forEach((s, k) => { if (k !== i) { s.setAttribute('aria-hidden', 'true'); s.inert = true; } });
  }

  /* Popup chi tiết món: mọi link có data-pid, hoặc mở trang với #mon-<id> */
  function popup() {
    const dlg = document.createElement('dialog');
    dlg.className = 'pop';
    dlg.setAttribute('aria-labelledby', 'pop-title');
    document.body.appendChild(dlg);
    let lastFocus = null;

    function open(id, push = true) {
      const p = byId[id];
      if (!p) return;
      const c = catBySlug[p.cat];
      dlg.innerHTML = `<div class="pop__in">
        <button class="pop__close" type="button" data-close aria-label="Đóng">${icons.close}</button>
        <figure class="pop__img"><img src="${img.product(p)}" alt="Ly ${esc(p.name.toLowerCase())}" width="400" height="500"></figure>
        <div class="pop__body">
          <a class="pop__cat" href="${url.category(c)}"><span class="swatch" style="--sw:${c.color}"></span>${c.name}</a>
          <h2 id="pop-title">${p.name}</h2>
          <p class="pop__desc">${p.desc}</p>
          <h3>Nguyên liệu</h3>
          <ul class="pop__ing">${p.ingredients.map((x) => `<li>${x}</li>`).join('')}</ul>
          <p class="pop__price">${money(p.price)} <small>ly size M</small></p>
          <div class="pop__cta">
            <a class="btn btn--order" href="${SITE.zalo}" target="_blank" rel="noopener">${icons.zalo}Nhắn Zalo đặt món</a>
            <a class="btn btn--line" href="${tel}">${icons.phone}Gọi ${SITE.phone}</a>
          </div>
        </div>
      </div>`;
      lastFocus = document.activeElement;
      if (!dlg.open) dlg.showModal();
      dlg.querySelector('.pop__close').focus();
      if (push) history.replaceState(history.state, '', `#mon-${id}`);
    }
    function close() {
      if (dlg.open) dlg.close();
    }
    dlg.addEventListener('close', () => {
      if (/^#mon-/.test(location.hash)) history.replaceState(history.state, '', location.pathname + location.search);
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    });
    dlg.addEventListener('click', (e) => {
      if (e.target === dlg || e.target.closest('[data-close]')) close();
    });
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[data-pid]');
      if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      open(a.dataset.pid);
    });
    const fromHash = () => { const m = location.hash.match(/^#mon-(.+)$/); if (m) open(m[1], false); };
    window.addEventListener('hashchange', fromHash);
    fromHash();
  }

  /* Dải logo nguyên liệu: nút mũi tên cuộn ngang */
  function scroller(root) {
    const track = root.querySelector('[data-track]');
    const step = (dir) => track.scrollBy({ left: dir * track.clientWidth * 0.8, behavior: reduce() ? 'auto' : 'smooth' });
    root.querySelector('[data-prev]')?.addEventListener('click', () => step(-1));
    root.querySelector('[data-next]')?.addEventListener('click', () => step(1));
    const sync = () => {
      const end = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
      root.querySelector('[data-next]').disabled = end;
      root.querySelector('[data-prev]').disabled = track.scrollLeft <= 4;
    };
    track.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    sync();
  }

  /* Số chạy từ 0 lên khi khối con số lướt vào màn hình (chạy 1 lần).
     Tắt khi người dùng chọn giảm chuyển động: số đứng yên như trong HTML. */
  function countUp(els) {
    if (reduce() || !('IntersectionObserver' in window)) return;
    const run = (el) => {
      const to = +el.dataset.count, suffix = el.dataset.suffix || '', dur = 1400, t0 = performance.now();
      const step = (t) => {
        const k = Math.min(1, (t - t0) / dur);
        el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))) + suffix;
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      run(e.target);
    }), { threshold: 0.6 });
    els.forEach((el) => {
      // giữ bề rộng của số cuối cùng, để chữ bên cạnh không bị xô khi số đang chạy
      el.style.minWidth = el.getBoundingClientRect().width + 'px';
      el.textContent = '0' + (el.dataset.suffix || '');
      io.observe(el);
    });
  }

  function mount() {
    const nav = document.getElementById('nav');
    if (nav) {
      const toggle = nav.querySelector('.nav__toggle');
      const solid = nav.classList.contains('nav--solid');
      toggle.addEventListener('click', () => {
        const open = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded', String(!open));
        nav.classList.toggle('is-open', !open);
        toggle.querySelector('.sr').textContent = open ? 'Mở menu' : 'Đóng menu';
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && nav.classList.contains('is-open')) { toggle.click(); toggle.focus(); }
      });
      const onScroll = () => nav.classList.toggle('is-scrolled', solid || window.scrollY > 10);
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }
    document.querySelectorAll('[data-slider]').forEach(slider);
    document.querySelectorAll('[data-scroller]').forEach(scroller);
    const counts = document.querySelectorAll('[data-count]');
    // đợi font tải xong mới đo bề rộng số
    if (counts.length) (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => countUp(counts));
    const grid = document.querySelector('[data-grid]');
    if (grid) listing(grid, document.querySelector('[data-pager]'));
    if (document.querySelector('a[data-pid]') || /^#mon-/.test(location.hash)) popup();
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
    else mount();
  }

  return { header, footer, productCard, firstPage, catBySlug, byId, icons, url, img, esc, tel, money, slugify, POLICIES };
})();
