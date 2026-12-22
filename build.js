/* =========================================================
   BUILD WEBSITE TƯƠI MÁT — chạy:  node build.js
   Đọc khuôn mẫu trong src/pages + dữ liệu trong assets/js/data.js,
   tạo ra website HTML tĩnh hoàn chỉnh trong thư mục dist/ (để đưa lên hosting).
   ========================================================= */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = __dirname;
const PAGES = path.join(ROOT, 'src', 'pages');
const OUT = path.join(ROOT, 'dist');

/* ---------- 1. Nạp dữ liệu và hàm dựng giao diện ---------- */
const files = ['data.js', 'art.js', 'layout.js', 'render-menu.js', 'render-lien-he.js', 'render-chinh-sach.js', 'noi-dung-chinh-sach.js'];
const code = files.map((f) => fs.readFileSync(path.join(ROOT, 'assets', 'js', f), 'utf8')).join('\n;\n') +
  '\n;({ SITE, CATEGORIES, PRODUCTS, SUPPLIERS, Art, UI, renderMenu, renderLienHe, lienHeLd, renderChinhSach, chinhSachQuanNuoc })';
const ctx = vm.createContext({ URLSearchParams });
const { SITE, CATEGORIES, PRODUCTS, SUPPLIERS, Art, UI, renderMenu, renderLienHe, lienHeLd, renderChinhSach, chinhSachQuanNuoc } = vm.runInContext(code, ctx);
const { esc, url, img } = UI;

const BASE = SITE.url.replace(/\/$/, '');
const abs = (p) => (/^https?:/.test(p) ? p : `${BASE}/${p === 'index.html' ? '' : p}`);
const today = new Date().toISOString().slice(0, 10);
// Số phiên bản gắn vào link CSS/JS: mỗi lần build trình duyệt tải bản mới, không dùng bản cũ trong cache
const V = Date.now().toString(36);

/* ---------- 2. Chuẩn bị thư mục dist ---------- */
// Xoá nội dung cũ (giữ thư mục dist để server đang chạy không lỗi trên Windows)
fs.mkdirSync(OUT, { recursive: true });
for (const f of fs.readdirSync(OUT)) fs.rmSync(path.join(OUT, f), { recursive: true, force: true });
fs.mkdirSync(path.join(OUT, 'assets', 'img', 'gen'), { recursive: true });
for (const dir of ['css', 'img']) fs.cpSync(path.join(ROOT, 'assets', dir), path.join(OUT, 'assets', dir), { recursive: true });
fs.mkdirSync(path.join(OUT, 'assets', 'js'), { recursive: true });
for (const f of ['data.js', 'layout.js', 'thuc-don.js', 'chinh-sach.js', 'hieu-ung-config.js', 'hieu-ung-gsap.js', 'hieu-ung-trang-chu.js', 'hieu-ung-san-pham.js']) {
  fs.copyFileSync(path.join(ROOT, 'assets', 'js', f), path.join(OUT, 'assets', 'js', f));
}

/* Ảnh minh hoạ cho món chưa có ảnh thật + ảnh trang Về chúng tôi */
const gen = (file, svg) => fs.writeFileSync(path.join(OUT, 'assets', 'img', 'gen', file), svg);
for (const p of PRODUCTS) if (!(p.images && p.images.length)) gen(`${p.id}.svg`, Art.product(p, UI.catBySlug[p.cat]));
// Thứ tự "Sản phẩm nổi bật" theo phác thảo trang chủ
const hot = ['sua-gao-lut', 'sua-bap-matcha', 'bo-gia-dua', 'rau-ma-mu-dua'].map((id) => UI.byId[id]).filter((p) => p && p.isHot)
  .concat(PRODUCTS.filter((p) => p.isHot)).filter((p, i, a) => a.indexOf(p) === i);
const lineup = ['tra-sua-dau-tay', 'sua-gao-lut', 'rau-ma-mu-dua', 'sua-bap-matcha', 'sinh-to-xoai'].map((id) => UI.byId[id]);
gen('quay-pha-che.svg', Art.counter(lineup, '#DDEFD8', 'qp'));
gen('nguyen-lieu.svg', Art.ingredients('#F6EFD9'));
gen('giao-hang.svg', Art.delivery([UI.byId['rau-ma-mu-dua'], UI.byId['tra-sua-tran-chau-duong-den']], '#E3EEF3'));

/* ---------- 3. Thẻ <head> chuẩn SEO ---------- */
const ORG = {
  '@type': 'CafeOrCoffeeShop',
  '@id': `${BASE}/#org`,
  name: SITE.name,
  url: `${BASE}/`,
  logo: `${BASE}/assets/img/logo.png`,
  image: `${BASE}/assets/img/og-image.jpg`,
  email: SITE.email,
  telephone: SITE.phone.replace(/\s/g, ''),
  servesCuisine: 'Đồ uống',
  priceRange: '25.000đ – 45.000đ',
  address: { '@type': 'PostalAddress', streetAddress: SITE.addressParts.street, addressLocality: SITE.addressParts.city, addressCountry: 'VN' },
  areaServed: SITE.areas,
  sameAs: [SITE.facebook, SITE.zalo].filter((u) => u && !/^https?:\/\/[^/]+\/?$/.test(u)),
};
const breadcrumbLd = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, href], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(href) })),
});

function head({ title, desc, file, css = [], ld = [], noindex = false, base = '', js = false }) {
  const canonical = abs(file);
  const graph = { '@context': 'https://schema.org', '@graph': [ORG, ...ld] };
  return `  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">${base}
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}">
  <meta name="robots" content="${noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'}">
  ${noindex ? '' : `<link rel="canonical" href="${canonical}">`}
  <meta name="theme-color" content="${SITE.themeColor}">

  <!-- Chia sẻ lên Facebook, Zalo (Open Graph) -->
  <meta property="og:type" content="website">
  <meta property="og:locale" content="vi_VN">
  <meta property="og:site_name" content="${esc(SITE.name)}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(desc)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${abs('assets/img/og-image.jpg')}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">

  <link rel="icon" href="assets/img/favicon.ico" sizes="any">
  <link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="assets/img/apple-touch-icon.png">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Coiny&family=Lexend:wght@300;400;500;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="assets/css/style.css?v=${V}">${css.map((c) => `\n  <link rel="stylesheet" href="assets/css/${c}?v=${V}">`).join('')}${js ? "\n  <script>document.documentElement.classList.add('js')</script>" : ''}

  <!-- Dữ liệu có cấu trúc cho Google (JSON-LD) -->
  <script type="application/ld+json">${JSON.stringify(graph).replace(/</g, '\\u003c')}</script>`;
}

/* ---------- 4. Ghép khuôn mẫu ---------- */
const sitemap = [];
const common = (page) => ({
  header: UI.header(page),
  footer: UI.footer(),
  scripts: `<script src="assets/js/data.js?v=${V}"></script>\n  <script src="assets/js/layout.js?v=${V}"></script>`,
  // GSAP (trang chủ): ghi rõ phiên bản CDN; CDN lỗi thì trang vẫn hiện đủ, chỉ không có hiệu ứng
  gsapScripts: `<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/Flip.min.js"></script>
  <script src="assets/js/hieu-ung-config.js?v=${V}"></script>
  <script src="assets/js/hieu-ung-gsap.js?v=${V}"></script>`,
  v: V,   // số phiên bản cho script riêng của từng trang: src="...js?v={{v}}"
  zalo: SITE.zalo,
  tel: UI.tel,
  phone: SITE.phone,
  zaloIcon: UI.icons.zalo,
  phoneIcon: UI.icons.phone,
  prevIcon: UI.icons.prev,
  nextIcon: UI.icons.next,
  siteName: SITE.name,
});

function render(template, file, vars, { sitemap: inMap = true, priority = '0.6' } = {}) {
  let html = fs.readFileSync(path.join(PAGES, template), 'utf8');
  html = html.replace(/\{\{(\w+)\}\}/g, (_, key) => {
    if (!(key in vars)) throw new Error(`${template}: thiếu giá trị cho {{${key}}}`);
    return vars[key];
  });
  fs.writeFileSync(path.join(OUT, file), html);
  if (inMap) sitemap.push({ loc: abs(file), priority });
}

/* Banner trượt theo danh mục. full: cao cả màn hình (trang chủ); start: slide mở đầu */
function heroSlider({ full = false, start = 0 } = {}) {
  const n = CATEGORIES.length;
  const slides = CATEGORIES.map((c, i) => {
    const p = UI.byId[c.hero];
    const names = PRODUCTS.filter((x) => x.cat === c.slug).slice(0, 3).map((x) => x.name).join(', ');
    return `<div class="slide${c.light ? ' slide--light' : ''}${i === start ? ' is-on' : ''}" data-slide data-color="${c.color}" role="group" aria-roledescription="slide" aria-label="${i + 1} trên ${n}: ${c.name}">
        <div class="wrap slide__in">
          <div class="slide__text">
            <h2 class="slide__name">${c.name}</h2>
            <p class="slide__desc">${c.desc}</p>
            <p class="slide__items">${names}…</p>
            <a class="btn btn--order" href="${url.category(c)}">Xem các món ${c.name.toLowerCase()}</a>
          </div>
          <div class="slide__cup"><svg viewBox="0 0 400 500" aria-hidden="true" focusable="false">${Art.cupInner(p, { id: `hero-${c.slug}`, live: true })}</svg></div>
        </div>
      </div>`;
  }).join('\n      ');
  const dots = CATEGORIES.map((c, i) => `<button type="button" class="hero__dot" data-dot aria-current="${i === start}" aria-label="Xem ${c.name}"><span style="--sw:${c.color}"></span></button>`).join('');
  return `<section class="hero${full ? ' hero--full' : ''}" data-slider data-auto="5500" data-color style="--slide:${CATEGORIES[start].color}" aria-roledescription="carousel" aria-label="Các danh mục thức uống">
      ${slides}
      <div class="hero__ctrl">
        <button type="button" class="hero__arrow" data-prev aria-label="Danh mục trước">${UI.icons.prev}</button>
        <div class="hero__dots">${dots}</div>
        <button type="button" class="hero__arrow" data-next aria-label="Danh mục sau">${UI.icons.next}</button>
      </div>
    </section>`;
}

// data-filter: layout.js dùng để lọc tại chỗ; không có JavaScript thì vẫn là link sang trang danh mục
const chips = (active) => `<a href="san-pham.html" data-filter=""${active ? '' : ' aria-current="page"'}>Tất cả</a>` +
  CATEGORIES.map((c) => `<a href="${url.category(c)}" data-filter="${c.slug}"${c.slug === active ? ' aria-current="page"' : ''}><span class="swatch" style="--sw:${c.color}"></span>${c.name}</a>`).join('');

/* --- Trang chủ --- */
render('index.html', 'index.html', {
  ...common('home'),
  head: head({
    title: `${SITE.seo.homeTitle} | ${SITE.name}`,
    desc: SITE.seo.homeDesc,
    file: 'index.html',
    ld: [{ '@type': 'WebSite', '@id': `${BASE}/#website`, name: SITE.name, url: `${BASE}/`, inLanguage: 'vi', publisher: { '@id': `${BASE}/#org` } }],
  }),
  hero: heroSlider({ full: true }),
  /* Khối "Danh mục sản phẩm"
     Máy tính: 4 dải màu xếp ngang, dải đang chọn mở rộng và hiện mô tả + món tiêu biểu.
     Điện thoại/máy tính bảng: thẻ vuốt ngang kiểu app, có chấm chỉ vị trí.
     Ly vẽ trực tiếp (không dùng <img>) để GSAP làm nước dâng. */
  catPanels: CATEGORIES.map((c, i) => {
    const items = PRODUCTS.filter((p) => p.cat === c.slug);
    const from = Math.min(...items.map((p) => p.price));
    return `<li class="cpanel${c.light ? ' cpanel--light' : ''}${i === 0 ? ' is-open' : ''}" style="--c:${c.color}" data-cpanel>
          <a class="cpanel__link" href="${url.category(c)}">
            <span class="cpanel__head">
              <span class="cpanel__name">${c.name}</span>
              <span class="cpanel__meta">${items.length} món, từ ${UI.money(from)}</span>
            </span>
            <span class="cpanel__more" data-more>
              <span class="cpanel__desc">${c.desc}</span>
              <span class="cpanel__items">${items.slice(0, 3).map((p) => `<span>${p.name}</span>`).join('')}</span>
              <span class="cpanel__go">Xem ${items.length} món ${c.name.toLowerCase()}</span>
            </span>
            <span class="cpanel__cup"><svg viewBox="0 0 400 500" aria-hidden="true" focusable="false">${Art.cupInner(UI.byId[c.hero], { id: `cat-${c.slug}`, live: true })}</svg></span>
          </a>
        </li>`;
  }).join('\n        '),
  catDots: CATEGORIES.map((c, i) => `<button type="button" class="cdots__dot" data-cdot="${i}" aria-label="Xem danh mục ${c.name}"${i === 0 ? ' aria-current="true"' : ''}><span style="--sw:${c.color}"></span></button>`).join(''),
  hotList: hot.map((p) => UI.productCard(p)).join(''),
  suppliers: SUPPLIERS.map((s) => `<li class="supplier">
          ${s.logo ? `<img src="${s.logo}" alt="Logo ${esc(s.name)}" width="160" height="160" loading="lazy">` : `<span class="supplier__mark" aria-hidden="true">${s.name}</span>`}
          <b>${s.name}</b><span>${s.note}</span>
        </li>`).join(''),
  // Số viết sẵn trong HTML (Google đọc được); JS chỉ làm hiệu ứng chạy từ 0 khi cuộn tới
  stats: SITE.stats.map(([num, label]) => {
    const [, n, suffix] = num.match(/^(\d+)(.*)$/) || [, '', num];
    return `<p class="stat"><b${n ? ` data-count="${n}" data-suffix="${esc(suffix)}"` : ''}>${num}</b> <span>${label}</span></p>`;
  }).join(''),
  areas: SITE.areas.map((a) => `<li>${a}</li>`).join(''),
  mapSrc: `https://www.google.com/maps?q=${encodeURIComponent(SITE.mapQuery)}&z=12&output=embed`,
}, { priority: '1.0' });

/* --- Tất cả sản phẩm + mỗi danh mục 1 trang --- */
const listPage = (c) => {
  const items = c ? PRODUCTS.filter((p) => p.cat === c.slug) : PRODUCTS;
  const file = c ? url.category(c) : 'san-pham.html';
  const crumbs = [['Trang chủ', 'index.html'], ['Sản phẩm', 'san-pham.html'], ...(c ? [[c.name, file]] : [])];
  const { grid, pager, count } = UI.firstPage(items);
  render('san-pham.html', file, {
    ...common(c ? 'category' : 'products'),
    head: head({
      title: c ? `${c.name} giao tận nơi | ${SITE.name}` : `${SITE.seo.productsTitle} | ${SITE.name}`,
      desc: c ? `${c.name} tại ${SITE.name}: ${c.desc} Có ${items.length} món: ${items.map((p) => p.name).join(', ')}.`.slice(0, 158) : SITE.seo.productsDesc,
      file,
      ld: [breadcrumbLd(crumbs), {
        '@type': 'CollectionPage', name: c ? c.name : SITE.seo.productsTitle, url: abs(file),
        mainEntity: { '@type': 'ItemList', itemListElement: items.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name })) },
      }],
    }),
    hero: heroSlider({ start: c ? CATEGORIES.indexOf(c) : 0 }),
    h1: c ? c.name : 'Tất cả thức uống',
    chips: chips(c ? c.slug : null),
    cat: c ? c.slug : '',
    grid, pager, count,
  }, { priority: c ? '0.8' : '0.9' });
};
listPage(null);
CATEGORIES.forEach(listPage);

/* --- Về chúng tôi --- */
render('ve-chung-toi.html', 've-chung-toi.html', {
  ...common('about'),
  head: head({
    title: `Về chúng tôi | ${SITE.name}`,
    desc: SITE.seo.aboutDesc,
    file: 've-chung-toi.html',
    ld: [breadcrumbLd([['Trang chủ', 'index.html'], ['Về chúng tôi', 've-chung-toi.html']])],
  }),
}, { priority: '0.5' });

/* --- Menu: bảng giá toàn màn hình --- */
render('thuc-don.html', 'thuc-don.html', {
  ...common('menu'),
  head: head({
    title: `${SITE.seo.menuTitle} | ${SITE.name}`,
    desc: SITE.seo.menuDesc,
    file: 'thuc-don.html',
    css: ['thuc-don.css'],
    js: true,
    ld: [breadcrumbLd([['Trang chủ', 'index.html'], ['Menu', 'thuc-don.html']]), {
      '@type': 'Menu', name: `Menu ${SITE.name}`, url: abs('thuc-don.html'),
      hasMenuSection: CATEGORIES.map((c) => ({
        '@type': 'MenuSection', name: c.name,
        hasMenuItem: PRODUCTS.filter((p) => p.cat === c.slug).map((p) => ({
          '@type': 'MenuItem', name: p.name, description: p.desc,
          offers: { '@type': 'Offer', price: p.price, priceCurrency: 'VND' },
        })),
      })),
    }],
  }),
  menu: renderMenu({
    title: 'Menu',
    groups: CATEGORIES.map((c) => ({ slug: c.slug, name: c.name })),
    dishes: PRODUCTS.map((p) => ({ group: p.cat, name: p.name, desc: p.desc, price: p.price, image: img.product(p) })),
    zalo: SITE.zalo, tel: UI.tel, phone: SITE.phone, zaloIcon: UI.icons.zalo, phoneIcon: UI.icons.phone,
  }),
}, { priority: '0.9' });

/* --- Liên hệ --- */
render('lien-he.html', 'lien-he.html', {
  ...common('contact'),
  head: head({
    title: `Liên hệ đặt món | ${SITE.name}`,
    desc: SITE.seo.contactDesc,
    file: 'lien-he.html',
    css: ['lien-he.css'],
    ld: [
      breadcrumbLd([['Trang chủ', 'index.html'], ['Liên hệ', 'lien-he.html']]),
      ...lienHeLd({
        url: BASE + '/', pageUrl: abs('lien-he.html'), name: SITE.name, type: 'CafeOrCoffeeShop',
        phone: SITE.phone, email: SITE.email, image: abs('assets/img/og-image.jpg'), priceRange: ORG.priceRange,
        address: SITE.addressParts, hours: SITE.open, sameAs: ORG.sameAs,
      }),
    ],
  }),
  contact: renderLienHe({
    intro: `Nhắn Zalo hoặc gọi để đặt món. Quán giao quanh ${SITE.areas.join(', ')}.`,
    name: SITE.legalName,
    image: 'assets/img/gen/quay-pha-che.svg', imageAlt: `Các ly nước của ${SITE.name} xếp trên quầy pha chế`,
    address: SITE.address, mapQuery: SITE.mapQuery,
    phone: SITE.phone, email: SITE.email, hours: SITE.hours,
    zalo: SITE.zalo, facebook: SITE.facebook,
    note: 'Nhắn Zalo được trả lời nhanh nhất.',
  }),
}, { priority: '0.5' });

/* --- Chính sách --- */
render('chinh-sach.html', 'chinh-sach.html', {
  ...common('policy'),
  head: head({
    title: `Chính sách đặt món, giao hàng, đổi món | ${SITE.name}`,
    desc: SITE.seo.policyDesc,
    file: 'chinh-sach.html',
    css: ['chinh-sach.css'],
    ld: [breadcrumbLd([['Trang chủ', 'index.html'], ['Chính sách', 'chinh-sach.html']])],
  }),
  policy: renderChinhSach({
    ...chinhSachQuanNuoc({ name: SITE.name, phone: SITE.phone, tel: UI.tel, zalo: SITE.zalo, hours: SITE.hours, areas: SITE.areas }),
    updated: today.split('-').reverse().join('/'), updatedIso: today,
  }),
}, { priority: '0.4' });

render('404.html', '404.html', {
  ...common('404'),
  head: head({ title: `Không tìm thấy trang | ${SITE.name}`, desc: 'Trang bạn tìm không tồn tại.', file: '404.html', noindex: true, base: '\n  <base href="/">' }),
}, { sitemap: false });

/* ---------- 5. sitemap.xml & robots.txt ---------- */
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemap.map((u) => `  <url><loc>${u.loc}</loc><lastmod>${today}</lastmod><priority>${u.priority}</priority></url>`).join('\n')}
</urlset>
`);
fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *
Allow: /

Sitemap: ${BASE}/sitemap.xml
`);

console.log(`✔ Đã build ${sitemap.length + 1} trang vào thư mục dist/`);
console.log(`  Tên miền dùng cho SEO: ${BASE}  (sửa SITE.url trong assets/js/data.js nếu chưa đúng)`);
