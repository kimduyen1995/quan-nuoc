/* =========================================================
   TRANG CHÍNH SÁCH: tô sáng mục lục theo mục đang đọc
   - Cuộn tới mục nào thì link mục đó trong mục lục được tô màu (aria-current="true").
   - Trên điện thoại (mục lục là hàng nút trượt ngang), nút đang sáng tự kéo vào tầm nhìn.
   - Mở trang với #doi-tra (vd link từ footer): sáng đúng mục ngay.
   Không có JavaScript: mục lục vẫn là link bình thường, chỉ không tô sáng.
   ========================================================= */
(function () {
  const toc = document.querySelector('.csach__toc');
  if (!toc) return;
  const links = [...toc.querySelectorAll('a[href^="#"]')];
  const secs = links.map((a) => document.getElementById(a.getAttribute('href').slice(1))).filter(Boolean);
  if (!secs.length) return;

  let cur = null;
  function mark(id) {
    if (id === cur) return;
    cur = id;
    links.forEach((a) => {
      const on = a.getAttribute('href') === '#' + id;
      on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current');
      if (on) {
        const row = a.parentElement;
        if (row.scrollWidth > row.clientWidth) row.scrollTo({ left: a.offsetLeft - 16, behavior: 'smooth' });
      }
    });
  }

  // Mục đang đọc = mục cuối cùng có tiêu đề đã đi qua vạch 35% chiều cao màn hình
  function update() {
    const line = innerHeight * 0.35;
    let id = secs[0].id;
    for (const s of secs) if (s.getBoundingClientRect().top <= line) id = s.id;
    // Cuộn sát đáy trang: sáng mục cuối
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) id = secs[secs.length - 1].id;
    mark(id);
  }

  let ticking = false;
  addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { ticking = false; update(); });
  }, { passive: true });
  addEventListener('resize', update);
  addEventListener('hashchange', () => { const id = location.hash.slice(1); if (secs.some((s) => s.id === id)) mark(id); });
  update();
})();
