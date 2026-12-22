/* =========================================================
   ẢNH MINH HOẠ TẠM (SVG tự vẽ) — chạy khi build (node build.js)
   Vẽ ly nước theo mô tả "cup" của từng món trong data.js.
   Có ảnh chụp thật thì điền vào "images" của món, ảnh vẽ sẽ không dùng nữa.
   ========================================================= */
const Art = (() => {
  // Trộn màu với trắng (amt > 0) hoặc đen (amt < 0)
  function mix(hex, amt) {
    const n = parseInt(hex.slice(1), 16);
    let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    const t = amt > 0 ? 255 : 0, a = Math.abs(amt);
    r = Math.round(r + (t - r) * a); g = Math.round(g + (t - g) * a); b = Math.round(b + (t - b) * a);
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }
  const lum = (hex) => {
    const n = parseInt(hex.slice(1), 16);
    return ((n >> 16) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000;
  };

  /* Ly nhựa trong, khung 400 x 500.
     opts.id: mã duy nhất cho clipPath (bắt buộc khi nhiều ly trên cùng trang)
     opts.bg: màu nền (không có thì nền trong suốt)
     opts.live: true -> bọc phần nước trong <g class="cup__liquid"> để CSS làm hiệu ứng dâng nước */
  function cupInner(p, { id = p.id, live = false } = {}) {
    const c = p.cup || { layers: [['#3E9B4F', 1]] };
    const TOP = 178, BOT = 476, H = BOT - TOP;
    const total = c.layers.reduce((s, l) => s + l[1], 0);
    let y = BOT;
    const layers = c.layers.map(([col, w], i) => {
      const h = (w / total) * H;
      y -= h;
      // mép lớp hơi gợn sóng cho tự nhiên (trừ lớp trên cùng)
      const top = i === c.layers.length - 1
        ? `M0 ${y.toFixed(1)} H400`
        : `M0 ${(y + 4).toFixed(1)} Q100 ${(y - 6).toFixed(1)} 200 ${(y + 3).toFixed(1)} T400 ${y.toFixed(1)}`;
      return `<path d="${top} V500 H0 Z" fill="${col}"/>`;
    }).join('');
    const topCol = c.layers[c.layers.length - 1][0];

    let bottom = '';
    if (c.bottom === 'pearls') {
      const pts = [[160, 456], [184, 462], [208, 458], [232, 462], [252, 452], [172, 436], [198, 440], [222, 438], [244, 432], [150, 440]];
      bottom = pts.map(([x, yy]) => `<circle cx="${x}" cy="${yy}" r="11" fill="#2B1B12"/><circle cx="${x - 3}" cy="${yy - 4}" r="3" fill="#fff" opacity=".35"/>`).join('');
    } else if (c.bottom === 'grains') {
      bottom = `<path d="M0 418 Q100 410 200 420 T400 414 V500 H0 Z" fill="${mix(topCol, -0.35)}"/>` +
        [[160, 440, 20], [186, 452, -15], [214, 438, 30], [240, 450, 0], [172, 462, 10], [204, 464, -25], [230, 466, 15], [150, 455, -30]]
          .map(([x, yy, r]) => `<ellipse cx="${x}" cy="${yy}" rx="9" ry="4.5" fill="${mix(topCol, -0.6)}" transform="rotate(${r} ${x} ${yy})"/>`).join('');
    } else if (c.bottom === 'jelly') {
      bottom = [[156, 440, 12], [190, 452, -10], [224, 442, 20], [206, 418, 5], [170, 414, -18]]
        .map(([x, yy, r]) => `<rect x="${x}" y="${yy}" width="24" height="24" rx="5" fill="#FFF6D6" opacity=".75" transform="rotate(${r} ${x + 12} ${yy + 12})"/>`).join('');
    } else if (c.bottom === 'beans') {
      bottom = [[156, 458], [176, 448], [198, 460], [220, 450], [242, 458], [168, 466], [210, 468], [232, 440], [188, 438]]
        .map(([x, yy]) => `<circle cx="${x}" cy="${yy}" r="7" fill="${mix(topCol, 0.55)}" stroke="${mix(topCol, -0.15)}" stroke-width="1.5"/>`).join('');
    }

    let top = '';
    if (c.top === 'foam') top = `<rect x="0" y="${TOP}" width="400" height="24" fill="${mix(topCol, 0.55)}"/>`;
    else if (c.top === 'cream') top = `<path d="M0 166 H400 V206 Q300 214 200 204 T0 208 Z" fill="#FBF7EC"/>`;
    else if (c.top === 'drip') {
      top = `<path d="M0 168 H400 V206 Q362 206 356 240 Q350 262 340 236 Q330 206 292 212 Q254 218 250 262 Q246 284 236 252 Q224 216 186 214 Q152 212 146 246 Q140 268 128 236 Q118 208 0 208 Z" fill="#F6F2E2"/>`;
    } else if (c.top === 'flakes') {
      top = `<rect x="0" y="146" width="400" height="58" fill="#FFF8E6"/>` +
        [[150, 156, -20], [196, 166, 15], [240, 152, -8], [176, 182, 30], [222, 186, -25], [262, 172, 10]]
          .map(([x, yy, r]) => `<rect x="${x}" y="${yy}" width="26" height="8" rx="4" fill="#fff" stroke="#E2D4B4" stroke-width="2" transform="rotate(${r} ${x + 13} ${yy + 4})"/>`).join('');
    }

    const ice = `<rect x="148" y="262" width="44" height="44" rx="10" fill="#fff" opacity=".32" transform="rotate(-12 170 284)"/>
      <rect x="212" y="318" width="40" height="40" rx="10" fill="#fff" opacity=".28" transform="rotate(18 232 338)"/>`;

    const liquid = `${layers}${bottom}${ice}${top}`;
    const straw = c.straw || '#F3C341';
    return `<defs><clipPath id="cl-${id}"><path d="M110 150 H290 L263 462 Q262 476 248 476 H152 Q138 476 137 462 Z"/></clipPath></defs>
    <rect x="206" y="24" width="20" height="300" rx="10" fill="${straw}" stroke="${mix(straw, -0.25)}" stroke-width="2" transform="rotate(11 216 174)"/>
    <g clip-path="url(#cl-${id})">
      <rect x="0" y="130" width="400" height="370" fill="#fff" opacity=".45"/>
      ${live ? `<g class="cup__liquid">${liquid}</g>` : liquid}
    </g>
    <rect x="96" y="136" width="208" height="24" rx="12" fill="#fff" opacity=".94"/>
    <path d="M126 176 L146 452" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".5"/>`;
  }

  // Màu nền cho ảnh món: màu nhạt của chính thức uống
  function cupBg(p, cat) {
    const c = p.cup.layers[p.cup.layers.length - 1][0];
    return lum(c) > 215 ? mix(cat.color, 0.72) : mix(c, 0.72);
  }

  function product(p, cat) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500">
    <rect width="400" height="500" fill="${cupBg(p, cat)}"/>
    <ellipse cx="200" cy="484" rx="92" ry="10" fill="#000" opacity=".08"/>
    ${cupInner(p)}</svg>`;
  }

  // Đặt 1 ly vào khung lớn hơn: x, y, chiều rộng (tỉ lệ 4:5)
  const place = (p, x, y, w, id) => `<svg x="${x}" y="${y}" width="${w}" height="${w * 1.25}" viewBox="0 0 400 500">${cupInner(p, { id })}</svg>`;

  /* Ảnh trang Về chúng tôi & Liên hệ (1200 x 900) */
  function counter(list, bg, id) {
    const cups = list.slice(0, 5);
    const w = [230, 270, 310, 270, 230];
    const xs = [70, 280, 445, 650, 880];
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900">
    <rect width="1200" height="900" fill="${bg}"/>
    <circle cx="980" cy="170" r="110" fill="#fff" opacity=".35"/>
    <rect y="760" width="1200" height="140" fill="#12452A"/>
    <rect y="752" width="1200" height="16" fill="#F3C341"/>
    ${cups.map((p, i) => place(p, xs[i], 772 - w[i] * 1.25, w[i], `${id}-${i}`)).join('')}
    </svg>`;
  }

  function ingredients(bg) {
    const leaf = (x, y, r, rot) => `<g transform="rotate(${rot} ${x} ${y})"><circle cx="${x}" cy="${y}" r="${r}" fill="#3E9B4F"/><path d="M${x} ${y} L${x} ${y - r} M${x} ${y} L${x - r * .8} ${y - r * .5} M${x} ${y} L${x + r * .8} ${y - r * .5}" stroke="#2B7F3E" stroke-width="5"/><path d="M${x} ${y} L${x} ${y + r * 1.9}" stroke="#2B7F3E" stroke-width="6" stroke-linecap="round"/></g>`;
    const kernels = [];
    for (let r = 0; r < 7; r++) for (let k = 0; k < 3; k++) kernels.push(`<rect x="${742 + k * 26}" y="${330 + r * 30}" width="22" height="24" rx="8" fill="#F7D46A"/>`);
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900">
    <rect width="1200" height="900" fill="${bg}"/>
    <ellipse cx="600" cy="560" rx="520" ry="250" fill="#fff" opacity=".55"/>
    ${leaf(230, 360, 70, -20)}${leaf(330, 300, 56, 18)}${leaf(300, 470, 62, 40)}${leaf(180, 520, 48, -50)}
    <g transform="rotate(-14 770 440)">
      <clipPath id="corn"><path d="M700 300 Q690 590 760 630 Q830 590 820 300 Q760 262 700 300 Z"/></clipPath>
      <path d="M690 300 Q680 600 760 640 Q840 600 830 300 Q760 250 690 300 Z" fill="#E9B83A"/>
      <g clip-path="url(#corn)">${kernels.join('')}</g>
      <path d="M690 320 Q640 480 700 640 Q720 520 712 330 Z" fill="#7FA845"/>
    </g>
    <ellipse cx="520" cy="560" rx="120" ry="150" fill="#3F5B22"/>
    <ellipse cx="520" cy="560" rx="100" ry="130" fill="#D9E58A"/>
    <circle cx="520" cy="600" r="50" fill="#8A5A36"/><circle cx="505" cy="585" r="14" fill="#fff" opacity=".25"/>
    <circle cx="960" cy="560" r="150" fill="#6B4128"/>
    <circle cx="960" cy="560" r="124" fill="#FBF7EC"/>
    <circle cx="960" cy="560" r="96" fill="#F1EEDD"/>
    </svg>`;
  }

  function delivery(list, bg) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900">
    <rect width="1200" height="900" fill="${bg}"/>
    ${place(list[0], 380, 120, 260, 'dl-0')}
    ${place(list[1], 560, 90, 280, 'dl-1')}
    <path d="M330 420 H870 L830 820 H370 Z" fill="#C79A63"/>
    <path d="M330 420 H870 L862 470 H338 Z" fill="#B1844F"/>
    <circle cx="600" cy="620" r="86" fill="#3FA34D"/>
    <path d="M565 585h70l-8 74a6 6 0 0 1-6 5h-42a6 6 0 0 1-6-5z" fill="#fff"/>
    <path d="M569 615h62l-5 44a5 5 0 0 1-5 4h-42a5 5 0 0 1-5-4z" fill="#2B7F3E"/>
    <ellipse cx="600" cy="836" rx="300" ry="18" fill="#000" opacity=".08"/>
    </svg>`;
  }

  return { mix, cupInner, cupBg, product, counter, ingredients, delivery };
})();
