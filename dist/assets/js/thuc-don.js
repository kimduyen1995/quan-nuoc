/* =========================================================
   TRANG THỰC ĐƠN TOÀN MÀN HÌNH — tương tác
   .mscroll cao hơn màn hình; .mpanel dính lại, chiếm đúng 1 màn hình.
   Mỗi đoạn cuộn dài bằng nhau ứng với 1 nhóm món: cuộn tới đoạn nào,
   cột giữa chỉ hiện món của nhóm đó, ảnh bên phải đổi theo.
   Dùng cuộn trang thật (không chặn bánh xe chuột) nên chạy được với
   chuột, bàn di, vuốt điện thoại, phím mũi tên, thanh cuộn.
   ========================================================= */
(function () {
  function init(root) {
    const panel = root.querySelector('.mpanel');
    const box = root.querySelector('.mgroups');
    const groups = [...root.querySelectorAll('.mgroup')];
    const cats = [...root.querySelectorAll('.mcats li a')];
    const pics = [...root.querySelectorAll('.mpic__img')];
    const cap = root.querySelector('.mpic__cap');
    const n = groups.length;
    if (!n) return;
    const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
    const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    const picked = groups.map((g) => g.querySelector('.dish')); // món đang chọn của từng nhóm
    let active = 0, front = 0, shown = picked[0];

    function showDish(btn) {
      if (!btn || btn === shown) return;
      const g = groups.indexOf(btn.closest('.mgroup'));
      picked[g].classList.remove('is-on'); picked[g].setAttribute('aria-pressed', 'false');
      picked[g] = btn; shown = btn;
      btn.classList.add('is-on'); btn.setAttribute('aria-pressed', 'true');
      // 2 lớp ảnh chồng nhau, lớp mới hiện dần lên
      const back = pics[1 - front];
      back.src = btn.dataset.img; back.alt = btn.dataset.name;
      back.classList.add('is-on'); pics[front].classList.remove('is-on'); pics[front].alt = '';
      front = 1 - front;
      cap.innerHTML = `<b>${esc(btn.dataset.name)}</b><span>${esc(btn.dataset.desc || '')}</span>` +
        (btn.dataset.price ? `<em>${esc(btn.dataset.price)}</em>` : '');
    }

    function setGroup(i) {
      if (i === active) return;
      box.dataset.dir = i > active ? 'down' : 'up';
      groups[active].classList.remove('is-on');
      groups[i].classList.add('is-on');
      cats[active] && cats[active].removeAttribute('aria-current');
      cats[i] && cats[i].setAttribute('aria-current', 'true');
      active = i;
      const btn = picked[i]; shown = null;
      btn.classList.remove('is-on'); showDish(btn);
      // thanh nhóm trên điện thoại: kéo nút đang chọn vào giữa
      const bar = cats[i] && cats[i].closest('ul');
      if (bar && bar.scrollWidth > bar.clientWidth) {
        bar.scrollTo({ left: cats[i].offsetLeft - bar.clientWidth / 2 + cats[i].offsetWidth / 2, behavior: reduce() ? 'auto' : 'smooth' });
      }
    }

    function onScroll() {
      const top = parseFloat(getComputedStyle(panel).top) || 0;
      const seg = n > 1 ? (root.offsetHeight - panel.offsetHeight) / (n - 1) : 1;
      const p = top - root.getBoundingClientRect().top;
      setGroup(Math.max(0, Math.min(n - 1, Math.round(p / seg))));
    }

    let ticking = false;
    window.addEventListener('scroll', () => {
      if (ticking) return; ticking = true;
      requestAnimationFrame(() => { onScroll(); ticking = false; });
    }, { passive: true });
    window.addEventListener('resize', onScroll);

    // Chọn món: bấm (điện thoại) hoặc rê chuột (máy tính)
    root.querySelectorAll('.dish').forEach((btn) => {
      btn.addEventListener('click', () => showDish(btn));
      btn.addEventListener('mouseenter', () => { if (matchMedia('(hover: hover)').matches) showDish(btn); });
    });
    onScroll();
  }

  function mount() { document.querySelectorAll('[data-menu]').forEach(init); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
