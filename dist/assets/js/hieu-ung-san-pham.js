/* =========================================================
   HIỆU ỨNG ĐỔI LƯỚI MÓN (trang Sản phẩm, trang danh mục) — GSAP Flip
   layout.js gọi HieuUng.swap(lưới, danh_sách_id_mới, hàm_vẽ_lại) khi bấm nút lọc hoặc đổi trang:
   1. Món không còn trong danh sách mới mờ đi và thu nhỏ.
   2. Vẽ lưới mới. Món vẫn còn thì trượt từ chỗ cũ sang chỗ mới, món mới hiện lên nối nhau.
   Giảm chuyển động hoặc GSAP/Flip không tải được: đổi lưới ngay, không hiệu ứng.
   Thông số: hieu-ung-config.js, mục doiLuoi.
   ========================================================= */
(function () {
  const H = window.HieuUng || (window.HieuUng = { cards() {}, refresh() {} });
  const C = (window.HIEU_UNG && window.HIEU_UNG.doiLuoi) || {};
  const hasFx = !!(window.gsap && window.Flip);
  if (hasFx) gsap.registerPlugin(Flip);
  const motion = () => !matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Đánh dấu thẻ mới để hiệu ứng "hiện dần khi cuộn" (hieu-ung-gsap.js) không ẩn chúng lần nữa
  const markDone = (grid) => [...grid.children].forEach((li) => { li.dataset.huDone = '1'; });
  let running = null, leavingTween = null;

  H.swap = function (grid, nextIds, update) {
    if (!hasFx || !motion()) { update(); markDone(grid); return; }
    // Bấm liên tục: cho lần trước chạy xong ngay rồi mới bắt đầu lần mới
    if (leavingTween) leavingTween.progress(1);
    if (running) running.progress(1);
    gsap.killTweensOf(grid.children);
    gsap.set(grid.children, { clearProps: 'opacity,transform' });

    const old = [...grid.children];
    const keep = new Set(nextIds);
    const leaving = old.filter((li) => !keep.has(li.dataset.flipId));
    const state = Flip.getState(old);

    const draw = () => {
      update();
      markDone(grid);
      running = Flip.from(state, {
        targets: grid.children,
        duration: C.duration ?? 0.6,
        ease: C.ease || 'power2.inOut',
        stagger: 0.02,
        onEnter: (els) => gsap.fromTo(els,
          { opacity: 0, y: C.y ?? 30, scale: 0.92 },
          { opacity: 1, y: 0, scale: 1, duration: C.enter ?? 0.5, ease: 'power2.out', stagger: C.stagger ?? 0.06, delay: 0.1, clearProps: 'opacity,transform' }),
        onComplete: () => { running = null; if (window.ScrollTrigger) ScrollTrigger.refresh(); },
      });
    };

    if (leaving.length) {
      leavingTween = gsap.to(leaving, {
        opacity: 0, scale: 0.9, y: -12, duration: C.leave ?? 0.22, ease: 'power1.in', stagger: 0.02,
        onComplete: () => { leavingTween = null; draw(); },
      });
    } else draw();
  };
})();
