/* =========================================================
   DỮ LIỆU WEBSITE TƯƠI MÁT — sửa thông tin quán, món, nguyên liệu tại đây
   Sửa xong chạy: node build.js
   Các dòng có chữ TẠM là dữ liệu chưa có thật, cần thay trước khi đưa web lên mạng.
   ========================================================= */

const SITE = {
  url: 'https://ten-mien-mau.vn',      // TẠM: tên miền thật, không có dấu / ở cuối
  name: 'Tươi Mát',
  legalName: 'Quán nước Tươi Mát',
  tagline: 'Nước mát giao tận nơi',
  phone: '0900 000 000',               // TẠM
  zalo: 'https://zalo.me/0900000000',  // TẠM
  facebook: 'https://facebook.com/',   // TẠM: để link gốc nếu chưa có trang
  email: 'xinchao@ten-mien-mau.vn',    // TẠM
  address: '123 Đường Hoàng Diệu, Phường Khánh Hội, TP. Hồ Chí Minh',   // TẠM
  addressParts: { street: '123 Đường Hoàng Diệu', ward: 'Phường Khánh Hội', city: 'TP. Hồ Chí Minh' },
  mapQuery: 'Đường Hoàng Diệu, Quận 4, TP. Hồ Chí Minh',              // TẠM: chuỗi tìm trên Google Maps
  hours: '7:00 đến 21:00 mỗi ngày',
  open: { opens: '07:00', closes: '21:00' },
  developer: 'Tên người làm web',      // TẠM
  themeColor: '#3FA34D',               // = --brand trong style.css

  // Khu vực giao hàng (trang chủ, chính sách)
  areas: ['Quận 1', 'Quận 4', 'Quận 7', 'Nhà Bè'],
  stats: [['20+', 'thức uống'], ['150+', 'đơn mỗi ngày']],

  seo: {
    homeTitle: 'Trà sữa, sữa hạt, rau má giao tận nơi',
    homeDesc: 'Tươi Mát pha trà sữa, sữa gạo lứt, rau má mủ dừa, bơ già dừa mỗi ngày, giao lạnh quanh Quận 1, Quận 4, Quận 7, Nhà Bè. Nhắn Zalo đặt món.',
    productsTitle: 'Tất cả thức uống',
    productsDesc: 'Hơn 20 thức uống của Tươi Mát: trà sữa, sữa hạt, rau má, sinh tố. Xem nguyên liệu từng ly, nhắn Zalo đặt món giao tận nơi trong 30–45 phút.',
    menuTitle: 'Menu và bảng giá',
    menuDesc: 'Bảng giá thức uống Tươi Mát: trà sữa, sữa hạt, rau má, sinh tố từ 25.000đ. Giao quanh Quận 1, Quận 4, Quận 7, Nhà Bè, đặt qua Zalo hoặc điện thoại.',
    aboutDesc: 'Tươi Mát là quán nước bán online, chọn nguyên liệu đầu vào rõ nguồn gốc và pha mới mỗi ngày. Tìm hiểu cách quán chọn nguyên liệu và giao hàng.',
    contactDesc: 'Địa chỉ quán Tươi Mát, số điện thoại, giờ mở cửa 7:00 đến 21:00. Nhắn Zalo hoặc gọi để đặt món, giao quanh Quận 1, Quận 4, Quận 7, Nhà Bè.',
    policyDesc: 'Cách đặt món, phí và thời gian giao hàng theo khu vực, đổi món khi đổ hoặc giao sai, các hình thức thanh toán tại quán nước Tươi Mát.',
  },
};

/* Danh mục: mỗi danh mục là một slide của banner.
   - color: màu nền slide; light: true nếu màu sáng (chữ chuyển sang màu tối)
   - hero: id món dùng làm hình ly trên slide */
const CATEGORIES = [
  { slug: 'rau-ma', name: 'Rau má', color: '#2B7F3E', hero: 'rau-ma-mu-dua',
    desc: 'Rau má xay mới mỗi sáng, lọc kỹ, uống mát và không ngấy.' },
  { slug: 'sua-hat', name: 'Sữa hạt', color: '#E2C49E', light: true, hero: 'sua-gao-lut',
    desc: 'Gạo lứt, bắp, đậu nành, hạt sen nấu tại quán, ít đường, không chất bảo quản.' },
  { slug: 'tra-sua', name: 'Trà sữa', color: '#8E5A3A', hero: 'tra-sua-tran-chau-duong-den',
    desc: 'Trà ủ mỗi 4 tiếng, trân châu nấu theo mẻ nhỏ để luôn dẻo.' },
  { slug: 'sinh-to', name: 'Sinh tố', color: '#C5D872', light: true, hero: 'bo-gia-dua',
    desc: 'Bơ, xoài, mãng cầu chín cây xay cùng sữa, thêm cốt dừa tuỳ món.' },
];

/* Thức uống
   - price: giá ly size M (đồng), hiện ở trang Menu
   - ingredients: danh sách nguyên liệu, hiện trong popup chi tiết
   - cup: cách vẽ ly minh hoạ khi chưa có ảnh thật
       layers: các lớp nước từ đáy lên [màu, độ dày]
       top: foam | cream | drip | flakes (lớp trên cùng)  bottom: pearls | grains | jelly | beans
   - images: ảnh thật dọc 4:5 (vd 'assets/img/mon/sua-gao-lut.jpg'); để trống thì dùng ly minh hoạ
   - isHot: hiện ở mục Sản phẩm nổi bật (trang chủ) */
const PRODUCTS = [
  // ----- Rau má
  { id: 'rau-ma-mu-dua', cat: 'rau-ma', name: 'Rau má mủ dừa', price: 30000, isHot: true,
    desc: 'Nước rau má xay mới, phủ lớp mủ dừa béo. Ít đường, uống mát cả buổi trưa.',
    ingredients: ['Rau má tươi', 'Mủ dừa Bến Tre', 'Đường phèn', 'Đá viên'],
    cup: { layers: [['#3E9B4F', 1]], top: 'drip', straw: '#F3C341' } },
  { id: 'rau-ma-dau-xanh', cat: 'rau-ma', name: 'Rau má đậu xanh', price: 30000,
    desc: 'Rau má xay cùng đậu xanh nấu nhừ, sánh và bùi.',
    ingredients: ['Rau má tươi', 'Đậu xanh không vỏ', 'Sữa đặc', 'Đá viên'],
    cup: { layers: [['#5FA84E', 1]], top: 'foam', bottom: 'beans', straw: '#F3C341' } },
  { id: 'rau-ma-sua-tuoi', cat: 'rau-ma', name: 'Rau má sữa tươi', price: 32000,
    desc: 'Rau má xay hoà với sữa tươi thanh trùng, màu xanh nhạt, vị béo nhẹ.',
    ingredients: ['Rau má tươi', 'Sữa tươi thanh trùng', 'Đường', 'Đá viên'],
    cup: { layers: [['#8CC57A', 1]], top: 'foam', straw: '#FFFFFF' } },
  { id: 'rau-ma-nguyen-chat', cat: 'rau-ma', name: 'Rau má nguyên chất', price: 25000,
    desc: 'Chỉ có rau má và nước, không đường. Hợp với người ăn kiêng.',
    ingredients: ['Rau má tươi', 'Nước lọc', 'Đá viên'],
    cup: { layers: [['#2F8A43', 1]], straw: '#9FD08A' } },
  { id: 'rau-ma-dua', cat: 'rau-ma', name: 'Rau má dứa', price: 30000,
    desc: 'Rau má xay cùng dứa chín, chua ngọt, thơm mùi dứa.',
    ingredients: ['Rau má tươi', 'Dứa chín', 'Đường phèn', 'Đá viên'],
    cup: { layers: [['#F2C94C', .35], ['#4FA64B', .65]], straw: '#F3C341' } },

  // ----- Sữa hạt
  { id: 'sua-gao-lut', cat: 'sua-hat', name: 'Sữa gạo lứt', price: 32000, isHot: true,
    desc: 'Gạo lứt rang thơm, nấu và xay mịn, giữ lại phần hạt bùi dưới đáy ly.',
    ingredients: ['Gạo lứt rang', 'Hạt điều', 'Đường thốt nốt', 'Một chút muối hồng'],
    cup: { layers: [['#D2A676', 1]], top: 'foam', bottom: 'grains', straw: '#8A5A36' } },
  { id: 'sua-bap-matcha', cat: 'sua-hat', name: 'Sữa bắp matcha', price: 35000, isHot: true,
    desc: 'Sữa bắp nấu từ bắp nếp, phủ lớp matcha Nhật đánh bông.',
    ingredients: ['Bắp nếp', 'Sữa Ông Thọ', 'Bột matcha Nhật'],
    cup: { layers: [['#F7D46A', .3], ['#F3C341', .25], ['#78A43F', .45]], top: 'foam', straw: '#2E6B2F' } },
  { id: 'sua-hat-chocolate', cat: 'sua-hat', name: 'Sữa hạt chocolate', price: 38000,
    desc: 'Sữa hạnh nhân và óc chó xay cùng cacao nguyên chất, đắng nhẹ.',
    ingredients: ['Hạnh nhân', 'Óc chó', 'Bột cacao nguyên chất', 'Mật ong'],
    cup: { layers: [['#6B4128', 1]], top: 'foam', straw: '#E9D6BE' } },
  { id: 'sua-dau-nanh-la-dua', cat: 'sua-hat', name: 'Sữa đậu nành lá dứa', price: 25000,
    desc: 'Đậu nành nấu với lá dứa tươi, thơm và thanh.',
    ingredients: ['Đậu nành hạt', 'Lá dứa tươi', 'Đường phèn'],
    cup: { layers: [['#E6E4B8', 1]], top: 'foam', straw: '#6BA34A' } },
  { id: 'sua-hat-sen', cat: 'sua-hat', name: 'Sữa hạt sen', price: 35000,
    desc: 'Hạt sen Huế hầm mềm xay cùng sữa tươi, vị ngọt dịu.',
    ingredients: ['Hạt sen tươi', 'Sữa tươi thanh trùng', 'Đường phèn'],
    cup: { layers: [['#EFE3CC', 1]], top: 'foam', bottom: 'beans', straw: '#C7A27A' } },

  // ----- Trà sữa
  { id: 'tra-sua-tran-chau-duong-den', cat: 'tra-sua', name: 'Trà sữa trân châu đường đen', price: 35000,
    desc: 'Trà đen Phúc Long pha với kem béo Rich, trân châu nấu đường đen.',
    ingredients: ['Trà đen Phúc Long', 'Kem béo Rich', 'Trân châu', 'Đường đen'],
    cup: { layers: [['#B9875E', 1]], top: 'foam', bottom: 'pearls', straw: '#3A2A1F' } },
  { id: 'tra-sua-dau-tay', cat: 'tra-sua', name: 'Trà sữa dâu tây', price: 38000,
    desc: 'Mứt dâu tây Đà Lạt nằm dưới đáy, trà sữa nhài ở trên.',
    ingredients: ['Trà nhài', 'Mứt dâu Đà Lạt', 'Sữa tươi', 'Thạch dừa'],
    cup: { layers: [['#D9455F', .3], ['#F2B8C2', .7]], top: 'foam', straw: '#D9455F' } },
  { id: 'tra-sua-khoai-mon', cat: 'tra-sua', name: 'Trà sữa khoai môn', price: 38000,
    desc: 'Khoai môn nghiền mịn, trà sữa màu tím nhạt, thêm thạch.',
    ingredients: ['Khoai môn', 'Trà đen', 'Kem béo Rich', 'Thạch dừa'],
    cup: { layers: [['#B9A0D4', 1]], top: 'foam', bottom: 'jelly', straw: '#6E4E99' } },
  { id: 'tra-sua-matcha', cat: 'tra-sua', name: 'Trà sữa matcha', price: 40000,
    desc: 'Matcha Nhật đánh tay với sữa tươi, trân châu trắng.',
    ingredients: ['Bột matcha Nhật', 'Sữa tươi', 'Trân châu trắng'],
    cup: { layers: [['#9DBF6A', 1]], top: 'foam', bottom: 'pearls', straw: '#2E6B2F' } },
  { id: 'tra-thai-xanh', cat: 'tra-sua', name: 'Trà Thái xanh', price: 32000,
    desc: 'Trà Thái xanh thơm mùi lá dứa, thêm sữa đặc.',
    ingredients: ['Trà Thái xanh', 'Sữa đặc', 'Kem béo Rich'],
    cup: { layers: [['#7CC08B', 1]], top: 'foam', straw: '#FFFFFF' } },

  // ----- Sinh tố
  { id: 'bo-gia-dua', cat: 'sinh-to', name: 'Bơ già dừa', price: 45000, isHot: true,
    desc: 'Bơ sáp Đắk Lắk xay sánh, phủ kem dừa và dừa nạo sấy.',
    ingredients: ['Bơ sáp Đắk Lắk', 'Kem dừa', 'Dừa nạo sấy', 'Sữa đặc'],
    cup: { layers: [['#A9C25A', 1]], top: 'flakes', straw: '#5E7F2A' } },
  { id: 'sinh-to-xoai', cat: 'sinh-to', name: 'Sinh tố xoài', price: 38000,
    desc: 'Xoài cát Hoà Lộc chín cây, xay cùng sữa chua.',
    ingredients: ['Xoài cát Hoà Lộc', 'Sữa chua', 'Đá viên'],
    cup: { layers: [['#F5B841', 1]], top: 'foam', straw: '#E07A2E' } },
  { id: 'sinh-to-mang-cau', cat: 'sinh-to', name: 'Sinh tố mãng cầu', price: 40000,
    desc: 'Mãng cầu xiêm bỏ hạt, chua thanh, xay mịn.',
    ingredients: ['Mãng cầu xiêm', 'Sữa đặc', 'Đá viên'],
    cup: { layers: [['#F1EEDD', 1]], top: 'foam', straw: '#6BA34A' } },
  { id: 'dua-dam', cat: 'sinh-to', name: 'Dừa dầm', price: 35000,
    desc: 'Cơm dừa non, nước cốt dừa và sữa chua, ăn bằng muỗng.',
    ingredients: ['Cơm dừa non', 'Nước cốt dừa', 'Sữa chua', 'Thạch dừa'],
    cup: { layers: [['#F7F3E8', 1]], top: 'cream', bottom: 'jelly', straw: '#C7A27A' } },
  { id: 'sinh-to-dau-sua-chua', cat: 'sinh-to', name: 'Sinh tố dâu sữa chua', price: 40000,
    desc: 'Dâu tây Đà Lạt xay cùng sữa chua, màu hồng tự nhiên.',
    ingredients: ['Dâu tây Đà Lạt', 'Sữa chua', 'Mật ong'],
    cup: { layers: [['#E9798B', 1]], top: 'foam', straw: '#FFFFFF' } },
];

/* Nguyên liệu đầu vào (trang chủ). logo: ảnh logo thật (nên có sự đồng ý của hãng).
   Để trống thì hiện tên viết trong khung tròn. */
const SUPPLIERS = [
  { name: 'Phúc Long', note: 'Trà đen, trà nhài', logo: '' },
  { name: 'Luave', note: 'Sữa tươi', logo: '' },
  { name: 'Rich', note: 'Kem béo', logo: '' },
  { name: 'Matcha Nhật', note: 'Bột matcha Uji', logo: '' },
  { name: 'Ông Thọ', note: 'Sữa đặc', logo: '' },
  { name: 'Dừa Bến Tre', note: 'Mủ dừa, cơm dừa', logo: '' },
];

if (typeof module !== 'undefined') module.exports = { SITE, CATEGORIES, PRODUCTS, SUPPLIERS };
