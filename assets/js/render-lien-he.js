/* =========================================================
   DỰNG HTML TRANG "LIÊN HỆ" TỪ DỮ LIỆU
   Chạy được cả ở Node (build.js, sinh HTML tĩnh cho SEO) lẫn trình duyệt (demo).

   renderLienHe({ ... }) -> chuỗi HTML <div class="lh">…</div>
   - title      tiêu đề trang (h1), mặc định "Liên hệ"
   - titleHtml  (tuỳ chọn) HTML tiêu đề tự làm, thay cho <h1> mặc định (vd. tiêu đề có hoạ tiết của website)
   - intro      (tuỳ chọn) 1–2 câu mở đầu
   - name       tên cửa hàng (h2 của khối thông tin)
   - image, imageAlt  (tuỳ chọn) ảnh cửa hàng, tỉ lệ 4:3. Không có ảnh thì khối thông tin chiếm cả hàng
   - address    địa chỉ đầy đủ
   - mapQuery   (tuỳ chọn) chuỗi tìm trên Google Maps, mặc định = name + address
   - phone      số hiển thị "0900 000 000"; link tel: tự tạo từ số này
   - phone2     (tuỳ chọn) số thứ hai, vd hotline đặt sỉ: { label: 'Đặt sỉ', phone: '...' }
   - email, hours (chuỗi, vd "7:30 đến 21:00 mỗi ngày")
   - zalo, facebook, messenger  (tuỳ chọn) link đầy đủ; có link nào hiện nút đó
   - branches   (tuỳ chọn) nhiều cửa hàng: [{ name, address, mapQuery, phone, hours }]
                Có từ 2 chi nhánh: hiện danh sách, bấm "Xem bản đồ" thì bản đồ đổi sang chi nhánh đó.
   - note       (tuỳ chọn) ghi chú dưới nút, vd "Nhắn Zalo được trả lời nhanh nhất"
   Chữ trong dữ liệu được chèn nguyên văn (cho phép <strong>): chỉ dùng dữ liệu của chính website.
   ========================================================= */
(function (root) {
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  const tel = (p) => 'tel:' + String(p).replace(/[^\d+]/g, '');
  const embed = (q) => `https://www.google.com/maps?q=${encodeURIComponent(q)}&output=embed`;
  const directions = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

  // Biểu tượng nét, dùng currentColor để ăn màu của website
  const ic = (d) => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const ICON = {
    pin: ic('<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>'),
    phone: ic('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>'),
    mail: ic('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'),
    clock: ic('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
    chat: ic('<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8M8 13h5"/>'),
    fb: ic('<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z"/>'),
    route: ic('<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8a3 3 0 0 0 0-6H8a3 3 0 0 1 0-6h8"/>'),
  };

  function row(icon, label, value) {
    return `<li>${ICON[icon]}<span><b>${label}</b>${value}</span></li>`;
  }

  function renderLienHe(o) {
    const {
      title = 'Liên hệ', titleHtml = '', intro = '', name, image = '', imageAlt = '',
      address, phone, phone2, email, hours, zalo, facebook, messenger, branches = [], note = '',
    } = o;
    const many = branches.length > 1;
    const first = many ? branches[0] : { name, address, mapQuery: o.mapQuery };
    const q = (b) => b.mapQuery || `${b.name || name}, ${b.address}`;

    const list = [
      !many && address && row('pin', 'Địa chỉ', `<address>${address}</address>`),
      phone && row('phone', 'Số điện thoại', `<a href="${tel(phone)}">${phone}</a>`),
      phone2 && row('phone', phone2.label || 'Số điện thoại 2', `<a href="${tel(phone2.phone)}">${phone2.phone}</a>`),
      email && row('mail', 'Email', `<a href="mailto:${esc(email)}">${email}</a>`),
      !many && hours && row('clock', 'Giờ mở cửa', hours),
    ].filter(Boolean).join('\n          ');

    // Nút ghi rõ việc sẽ xảy ra; nút chính là kênh khách hay dùng nhất (Zalo, nếu có)
    const btns = [
      zalo && `<a class="lh__btn lh__btn--main" href="${esc(zalo)}" target="_blank" rel="noopener">${ICON.chat}Nhắn Zalo</a>`,
      phone && `<a class="lh__btn${zalo ? '' : ' lh__btn--main'}" href="${tel(phone)}">${ICON.phone}Gọi ${phone}</a>`,
      messenger && `<a class="lh__btn" href="${esc(messenger)}" target="_blank" rel="noopener">${ICON.chat}Nhắn Messenger</a>`,
      facebook && `<a class="lh__btn" href="${esc(facebook)}" target="_blank" rel="noopener">${ICON.fb}Trang Facebook</a>`,
    ].filter(Boolean).join('\n            ');

    const branchList = many ? `
    <section class="lh__branches" aria-labelledby="lh-branches-h">
      <h2 id="lh-branches-h">Hệ thống cửa hàng</h2>
      <ul>
        ${branches.map((b, i) => `<li class="lh__branch"${i ? '' : ' aria-current="true"'}>
          <h3>${b.name}</h3>
          <address>${b.address}</address>
          ${b.phone ? `<p>${ICON.phone}<a href="${tel(b.phone)}">${b.phone}</a></p>` : ''}
          ${b.hours ? `<p>${ICON.clock}${b.hours}</p>` : ''}
          <a class="lh__branch-map" href="${directions(q(b))}" data-embed="${esc(embed(q(b)))}" data-name="${esc(b.name)}" target="_blank" rel="noopener">${ICON.pin}Xem bản đồ</a>
        </li>`).join('\n        ')}
      </ul>
    </section>` : '';

    return `<div class="lh">
    <header class="lh__head">
      ${titleHtml || `<h1>${title}</h1>`}
      ${intro ? `<p class="lh__intro">${intro}</p>` : ''}
    </header>

    <div class="lh__main${image ? '' : ' lh__main--solo'}">
      ${image ? `<img class="lh__img" src="${esc(image)}" alt="${esc(imageAlt)}" width="800" height="600" loading="lazy">` : ''}
      <div class="lh__info">
        <h2>${name}</h2>
        <ul class="lh__list">
          ${list}
        </ul>
        ${btns ? `<div class="lh__btns">
            ${btns}
        </div>` : ''}
        ${note ? `<p class="lh__note">${note}</p>` : ''}
      </div>
    </div>
    ${branchList}
    <div class="lh__map" id="ban-do">
      <iframe src="${esc(embed(q(first)))}" title="Bản đồ đường đến ${esc(first.name || name)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
    </div>
    <p class="lh__dir"><a href="${directions(q(first))}" target="_blank" rel="noopener">${ICON.route}<span>Mở chỉ đường tới <strong>${first.name || name}</strong> trên Google Maps</span></a></p>
  </div>`;
  }

  /* JSON-LD cho trang liên hệ: ContactPage + cửa hàng (LocalBusiness/Store).
     lienHeLd({ url, pageUrl, name, type, phone, email, image, priceRange,
                address: { street, ward, city, country }, hours: { days, opens, closes }, sameAs })
     - type: 'Store' (mặc định), 'Bakery', 'Restaurant', 'CafeOrCoffeeShop', 'FurnitureStore'...
     - hours.days: ['Monday', ...]; bỏ trống = cả tuần. opens/closes dạng "07:30".
     - Tên, địa chỉ, số điện thoại phải giống hệt Google Business Profile. */
  function lienHeLd(o) {
    const allWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const a = o.address || {};
    const biz = {
      '@type': o.type || 'Store',
      '@id': o.url.replace(/\/$/, '') + '/#store',
      name: o.name,
      url: o.url,
      telephone: o.phone ? o.phone.replace(/[^\d+]/g, '') : undefined,
      email: o.email,
      image: o.image,
      priceRange: o.priceRange,
      address: {
        '@type': 'PostalAddress',
        streetAddress: a.street,
        addressLocality: a.ward,
        addressRegion: a.city,
        addressCountry: a.country || 'VN',
      },
      openingHoursSpecification: o.hours ? [{
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: o.hours.days || allWeek,
        opens: o.hours.opens,
        closes: o.hours.closes,
      }] : undefined,
      sameAs: (o.sameAs || []).filter(Boolean),
    };
    // Trả về mảng 2 nút. Bộ khung: head({ ld: [..., ...lienHeLd(...)] }).
    // Trang tự viết: <script type="application/ld+json">{"@context":"https://schema.org","@graph": <mảng này>}</script>
    return [
      { '@type': 'ContactPage', url: o.pageUrl, name: `Liên hệ ${o.name}`, mainEntity: { '@id': biz['@id'] } },
      biz,
    ];
  }

  const api = { renderLienHe, lienHeLd };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else Object.assign(root, api);
})(typeof globalThis !== 'undefined' ? globalThis : this);
