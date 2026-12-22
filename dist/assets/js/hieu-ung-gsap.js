/* =========================================================
   HIỆU ỨNG TRANG SẢN PHẨM BẰNG GSAP 3 + ScrollTrigger
   Cần nạp theo thứ tự (cuối <body>):
     gsap.min.js -> ScrollTrigger.min.js -> hieu-ung-config.js -> hieu-ung-gsap.js
   - Thẻ sản phẩm hiện dần từ dưới lên khi cuộn tới (mỗi thẻ chạy 1 lần).
   - Header thu nhỏ khi cuộn quá ngưỡng: thanh trên trượt khuất, logo nhỏ lại, hiện bóng.
   - Chỉ đổi transform (y, scale) và opacity -> mượt, không làm xô lệch bố cục.
   - Người dùng bật "giảm chuyển động": không chạy gì, mọi thứ hiện sẵn.
   - GSAP không tải được (mất mạng, CDN lỗi): không ẩn gì, trang vẫn bình thường.
   Thẻ được thêm sau khi tải trang (tìm kiếm, phân trang): gọi HieuUng.cards(khung_chứa).
   Hiện lại vùng đang ẩn (vd. xoá ô tìm kiếm, các nhóm bánh hiện lại): gọi HieuUng.refresh().
   ========================================================= */
(function () {
  const C = window.HIEU_UNG || {};
  const noop = { cards() {}, refresh() {} };
  if (!window.gsap || !window.ScrollTrigger) { window.HieuUng = noop; return; }   // CDN lỗi: không làm gì
  gsap.registerPlugin(ScrollTrigger);

  const mm = gsap.matchMedia();
  let api = noop;

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    /* ---------- Thẻ sản phẩm ---------- */
    const card = C.card || {};
    const sel = card.selector || '.pcard';

    function cards(root) {
      const list = [...(root || document).querySelectorAll(sel)].filter((el) => !el.dataset.huDone);
      if (!list.length) return;
      list.forEach((el) => { el.dataset.huDone = '1'; });
      gsap.set(list, { opacity: 0, y: card.y ?? 40 });
      ScrollTrigger.batch(list, {
        start: card.start || 'top 96%',
        once: true,
        onEnter: (batch) => gsap.to(batch, {
          opacity: 1, y: 0,
          duration: card.duration ?? 0.6,
          ease: card.ease || 'power2.out',
          stagger: card.stagger ?? 0.1,
          overwrite: true,
          clearProps: 'transform',   // trả lại transform cho CSS (vd. hover) sau khi xong
        }),
      });
      ScrollTrigger.refresh();
    }
    cards(document);
    api = { cards };

    /* ---------- Header thu nhỏ ---------- */
    const h = C.header || {};
    const head = h.selector && document.querySelector(h.selector);
    let shadow = null;
    if (head) {
      const hide = h.hide ? head.querySelector(h.hide) : null;
      const logo = h.logo ? head.querySelector(h.logo) : null;
      if (h.shadow !== false) {
        shadow = document.createElement('div');
        shadow.setAttribute('aria-hidden', 'true');
        shadow.style.cssText = 'position:absolute;left:0;right:0;bottom:0;height:12px;pointer-events:none;opacity:0;' +
          'transform:translateY(100%);background:linear-gradient(rgba(0,0,0,.12),transparent)';
        if (getComputedStyle(head).position === 'static') head.style.position = 'relative';
        head.appendChild(shadow);
      }
      const opt = { duration: h.duration ?? 0.35, ease: h.ease || 'power2.out', overwrite: 'auto' };
      const shrink = (on) => {
        // Class trên <html> để CSS của website chỉnh thứ khác theo (vd. thanh dính bên dưới header)
        document.documentElement.classList.toggle('hu-thu-nho', on);
        // Đẩy cả header lên đúng bằng chiều cao phần cần ẩn (đo lại mỗi lần vì điện thoại/máy tính khác nhau)
        if (hide) gsap.to(head, { ...opt, y: on ? -hide.offsetHeight : 0 });
        if (logo) gsap.to(logo, { ...opt, scale: on ? (h.logoScale ?? 0.82) : 1, transformOrigin: 'left center' });
        if (shadow) gsap.to(shadow, { ...opt, opacity: on ? 1 : 0 });
      };
      ScrollTrigger.create({
        start: h.threshold ?? 100,     // số px đã cuộn
        end: 'max',
        onToggle: (self) => shrink(self.isActive),
      });
    }

    // Người dùng bật giảm chuyển động giữa chừng: GSAP tự trả mọi thứ về như cũ
    return () => {
      document.querySelectorAll('[data-hu-done]').forEach((el) => delete el.dataset.huDone);
      if (shadow) shadow.remove();
      document.documentElement.classList.remove('hu-thu-nho');
      api = noop;
    };
  });

  window.HieuUng = {
    cards: (root) => api.cards(root),
    // Gọi sau khi hiện lại một vùng đang bị ẩn (hidden/display:none) để tính lại vị trí cuộn
    refresh: () => ScrollTrigger.refresh(),
  };
})();
