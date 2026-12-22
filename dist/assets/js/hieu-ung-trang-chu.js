/* =========================================================
   KHỐI "DANH MỤC SẢN PHẨM" (trang chủ)
   Máy tính (>= 900px): 4 dải ngang. Rê chuột / Tab tới dải nào thì dải đó rộng ra,
     hiện mô tả và món tiêu biểu. Màn cảm ứng cỡ lớn: chạm lần 1 mở dải, chạm lần 2 vào trang.
   Điện thoại, máy tính bảng: thẻ vuốt ngang kiểu app, chấm bên dưới chỉ thẻ đang xem.
   Cuộn tới: thẻ trượt lên nối nhau, nước trong ly dâng đầy (điện thoại: ly của thẻ vừa vuốt tới).

   Phần 1 chạy cả khi không có GSAP (đổi dải, chấm vị trí).
   Phần 2 chỉ chạy khi có GSAP và người dùng không bật "giảm chuyển động".
   Thông số: hieu-ung-config.js, mục danhMuc.
   ========================================================= */
(function () {
  const track = document.querySelector('[data-cpanels]');
  if (!track) return;
  const panels = [...track.querySelectorAll('[data-cpanel]')];
  const dots = [...document.querySelectorAll('[data-cdot]')];
  const C = (window.HIEU_UNG && window.HIEU_UNG.danhMuc) || {};
  const desk = matchMedia('(min-width: 900px)');
  const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Phần 1: tương tác cơ bản ---------- */
  const fx = { open: null };   // GSAP gắn hàm làm mượt vào đây (phần 2)
  let current = Math.max(0, panels.findIndex((p) => p.classList.contains('is-open')));

  function open(i) {
    if (i === current) return;
    panels[current].classList.remove('is-open');
    panels[i].classList.add('is-open');
    current = i;
    if (fx.open) fx.open(i);
  }

  let lastPointer = 'mouse';
  panels.forEach((p, i) => {
    p.addEventListener('pointerdown', (e) => { lastPointer = e.pointerType; });
    p.addEventListener('pointerenter', (e) => { if (desk.matches && e.pointerType === 'mouse') open(i); });
    p.addEventListener('focusin', () => { if (desk.matches) open(i); });
    // Màn cảm ứng cỡ máy tính bảng ngang: chạm dải đang đóng thì mở ra trước, chưa chuyển trang
    p.addEventListener('click', (e) => {
      if (desk.matches && lastPointer !== 'mouse' && i !== current) { e.preventDefault(); open(i); }
    });
  });

  // Chấm vị trí khi vuốt (điện thoại, máy tính bảng)
  const step = () => (panels[1] ? panels[1].offsetLeft - panels[0].offsetLeft : 1);
  function syncDots() {
    const i = Math.min(panels.length - 1, Math.round(track.scrollLeft / step()));
    dots.forEach((d, k) => d.setAttribute('aria-current', String(k === i)));
  }
  let tick = false;
  track.addEventListener('scroll', () => {
    if (tick) return; tick = true;
    requestAnimationFrame(() => { syncDots(); tick = false; });
  }, { passive: true });
  dots.forEach((d, k) => d.addEventListener('click', () => {
    track.scrollTo({ left: panels[k].offsetLeft - panels[0].offsetLeft, behavior: reduce() ? 'auto' : 'smooth' });
  }));

  /* ---------- Phần 2: hiệu ứng GSAP ---------- */
  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  const liquidOf = (p) => p.querySelector('.cup__liquid');
  const moreOf = (p) => p.querySelector('[data-more]');
  const GROW = C.grow ?? 2.6;

  gsap.matchMedia().add({
    isDesk: '(min-width: 900px)',
    motion: '(prefers-reduced-motion: no-preference)',
  }, (ctx) => {
    const { isDesk, motion } = ctx.conditions;
    let io = null;

    // Máy tính: dải rộng ra / thu lại mượt, chữ của dải mới hiện sau
    if (isDesk && motion) {
      gsap.set(panels, { flexGrow: (k) => (k === current ? GROW : 1) });
      fx.open = (i) => {
        gsap.to(panels, { flexGrow: (k) => (k === i ? GROW : 1), duration: C.openDuration ?? 0.6, ease: C.openEase || 'power3.inOut', overwrite: true });
        gsap.fromTo(moreOf(panels[i]), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.4, delay: 0.25, ease: 'power2.out', clearProps: 'opacity,transform' });
      };
    }

    if (motion) {
      const fill = (list) => gsap.to(list.map(liquidOf).filter(Boolean), {
        y: 0, duration: C.fill ?? 1.1, ease: C.fillEase || 'power2.out', stagger: C.stagger ?? 0.12, overwrite: true,
      });
      gsap.set(panels, { opacity: 0, y: C.y ?? 60 });
      gsap.set(panels.map(liquidOf), { y: 330 });   // nước nằm dưới đáy ly

      ScrollTrigger.create({
        trigger: track,
        start: C.start || 'top 85%',
        once: true,
        onEnter: () => {
          const tl = gsap.timeline();
          tl.to(panels, { opacity: 1, y: 0, duration: C.duration ?? 0.7, ease: C.ease || 'power3.out', stagger: C.stagger ?? 0.12, clearProps: 'transform' });
          if (isDesk) {
            tl.add(fill(panels), '-=0.45');
          } else {
            // Điện thoại: chỉ đổ nước ly đang thấy; các ly khác đổ khi vuốt tới
            const box = track.getBoundingClientRect();
            const seen = panels.filter((p) => p.getBoundingClientRect().left < box.right - 40);
            tl.add(fill(seen), '-=0.45');
            const rest = panels.filter((p) => !seen.includes(p));
            io = new IntersectionObserver((entries) => entries.forEach((e) => {
              if (!e.isIntersecting) return;
              io.unobserve(e.target);
              fill([e.target]);
            }), { root: track, threshold: 0.6 });
            rest.forEach((p) => io.observe(p));
          }
        },
      });
    }

    // Đổi cỡ màn hình hoặc bật giảm chuyển động: GSAP tự trả mọi thứ về CSS
    return () => { fx.open = null; if (io) io.disconnect(); };
  });
})();
