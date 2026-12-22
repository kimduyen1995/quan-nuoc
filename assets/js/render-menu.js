/* =========================================================
   DỰNG HTML TRANG THỰC ĐƠN TỪ DỮ LIỆU
   Chạy được cả ở Node (build.js, sinh HTML tĩnh cho SEO) lẫn trình duyệt (demo).

   renderMenu({ groups, dishes, zalo, tel, phone, title })
   - groups: [{ slug: 'com-phan', name: 'Cơm phần' }, ...]   (thứ tự = thứ tự cuộn)
   - dishes: [{ group: 'com-phan', name, desc, price, image }, ...]
             price: số (đồng) hoặc chuỗi; image: đường dẫn ảnh (dọc 4:5)
   Trả về chuỗi HTML của khối <div class="mscroll" data-menu>…</div>
   ========================================================= */
function renderMenu({ groups, dishes, zalo = '', tel = '', phone = '', title = 'Thực đơn', zaloIcon = '', phoneIcon = '' }) {
  const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const money = (p) => (typeof p === 'number' ? p.toLocaleString('vi-VN').replace(/,/g, '.') + 'đ' : (p || ''));
  const list = groups.filter((g) => dishes.some((d) => d.group === g.slug));
  const first = dishes.find((d) => d.group === list[0].slug);

  const stops = list.map((g, i) => `<span class="mstop" id="${g.slug}" style="--i:${i}"></span>`).join('\n  ');
  const cats = list.map((g, i) => `<li><a href="#${g.slug}"${i === 0 ? ' aria-current="true"' : ''}>${esc(g.name)}</a></li>`).join('\n        ');
  const panels = list.map((g, i) => {
    const next = list[i + 1];
    const items = dishes.filter((d) => d.group === g.slug).map((d, k) => {
      const on = i === 0 && k === 0;
      return `<li><button type="button" class="dish${on ? ' is-on' : ''}" aria-pressed="${on}" data-img="${esc(d.image)}" data-name="${esc(d.name)}" data-desc="${esc(d.desc)}" data-price="${esc(money(d.price))}">
          <img class="dish__thumb" src="${esc(d.image)}" alt="" width="160" height="200" loading="lazy">
          <span class="dish__text"><span class="dish__name">${esc(d.name)}</span><span class="dish__desc">${esc(d.desc)}</span></span>
          <span class="dish__price">${esc(money(d.price))}</span>
        </button></li>`;
    }).join('\n        ');
    return `<section class="mgroup${i === 0 ? ' is-on' : ''}" aria-labelledby="h-${g.slug}">
      <h2 id="h-${g.slug}">${esc(g.name)}</h2>
      <ul class="dishes">
        ${items}
      </ul>
      <p class="mgroup__next">${next
        ? `Cuộn xuống để xem <a href="#${next.slug}">${esc(next.name)}</a>`
        : (zalo ? `Hết thực đơn. <a href="${esc(zalo)}" target="_blank" rel="noopener">Nhắn Zalo đặt món</a>` : 'Hết thực đơn.')}</p>
    </section>`;
  }).join('\n    ');

  const cta = zalo || tel ? `<div class="mcats__cta">
      <p>Chọn xong, gửi tên món và địa chỉ cho quán:</p>
      ${zalo ? `<a class="btn btn--primary" href="${esc(zalo)}" target="_blank" rel="noopener">${zaloIcon}Nhắn Zalo đặt món</a>` : ''}
      ${tel ? `<a class="btn btn--ghost" href="${esc(tel)}">${phoneIcon}Gọi ${esc(phone)}</a>` : ''}
    </div>` : '';

  return `<div class="mscroll" data-menu style="--n:${list.length}">
  ${stops}
  <div class="mpanel">
    <nav class="mcats" aria-label="Nhóm món">
      <h1 class="mcats__title">${esc(title)}</h1>
      <ul>
        ${cats}
      </ul>
      ${cta}
    </nav>
    <div class="mgroups" data-dir="down">
    ${panels}
    </div>
    <figure class="mpic">
      <img class="mpic__img is-on" src="${esc(first.image)}" alt="${esc(first.name)}" width="800" height="1000">
      <img class="mpic__img" src="${esc(first.image)}" alt="" width="800" height="1000">
      <figcaption class="mpic__cap" aria-live="polite"><b>${esc(first.name)}</b><span>${esc(first.desc)}</span><em>${esc(money(first.price))}</em></figcaption>
    </figure>
  </div>
</div>`;
}

if (typeof module !== 'undefined') module.exports = { renderMenu };
