# Website quán nước Tươi Mát

Web tĩnh nhiều trang (HTML/CSS/JS thuần), chuẩn SEO, chạy tốt trên điện thoại. Thiết kế theo [bảng thiết kế đã duyệt](thiet-ke/bang-thiet-ke.html) và các ảnh phác thảo trong `introduction/`.

## Các trang

| Trang | File | Ghi chú |
|---|---|---|
| Trang chủ | `index.html` | Banner toàn màn hình trượt theo danh mục, Sản phẩm nổi bật, Nguyên liệu đầu vào, dải con số, Phạm vi giao hàng (bản đồ) |
| Sản phẩm | `san-pham.html` | Banner trượt, nút lọc danh mục, lưới 8 món mỗi trang, phân trang |
| Danh mục | `danh-muc-rau-ma.html`, `danh-muc-sua-hat.html`, `danh-muc-tra-sua.html`, `danh-muc-sinh-to.html` | Mỗi danh mục một trang riêng (tốt cho Google) |
| Popup chi tiết món | (trong trang) | Bấm vào ly bất kỳ. Có link riêng để gửi cho khách, vd. `san-pham.html#mon-sua-gao-lut` |
| Về chúng tôi | `ve-chung-toi.html` | Hàng 1: chữ + ảnh dạng slide. Hàng 2: ảnh + chữ |
| Menu | `thuc-don.html` | Bảng giá toàn màn hình, cuộn để sang nhóm món kế tiếp |
| Liên hệ | `lien-he.html` | Địa chỉ, giờ mở, nút Zalo/Gọi/Facebook, bản đồ Google Maps |
| Chính sách | `chinh-sach.html` | Đặt món, giao hàng, đổi món, thanh toán. Link ở footer mở đúng mục |

## Chỗ đã tự quyết khác với phác thảo

- **Trang Menu và Chính sách** không có trong phác thảo, được làm thêm (đã duyệt ở bảng thiết kế).
- **Danh mục:** phác thảo có Tất cả, Trà sữa, (chữ khó đọc), Rau má. Đã đoán chữ thứ ba là "Sữa hạt" và thêm "Sinh tố" để có chỗ cho món Bơ già dừa.
- **Banner trang Sản phẩm** thấp hơn trang chủ (khoảng nửa màn hình) để khách thấy ngay danh sách món.
- **Popup có hiện giá** (size M) để khách biết trước khi nhắn Zalo. Thẻ món ngoài danh sách không hiện giá.
- **Header có thêm nút "Nhắn Zalo đặt món"** vì đây là việc chính khách cần làm trên web.

## Xem web

```bash
python -m http.server 5510 --directory dist
```

Rồi mở http://localhost:5510. Cũng có thể mở thẳng file `dist/index.html`, nhưng bản đồ và một số tính năng chạy đúng nhất khi xem qua server.

## Sửa web

| Muốn sửa | Sửa ở đâu |
|---|---|
| Tên quán, số điện thoại, địa chỉ, khu vực giao, SEO | `assets/js/data.js` (mục `SITE`) |
| Món, giá, nguyên liệu, món nổi bật | `assets/js/data.js` (mục `PRODUCTS`) |
| Danh mục và màu banner | `assets/js/data.js` (mục `CATEGORIES`) |
| Logo nguyên liệu đầu vào | `assets/js/data.js` (mục `SUPPLIERS`) |
| Nội dung chính sách | `assets/js/noi-dung-chinh-sach.js` |
| Màu, font | đầu file `assets/css/style.css` (mục `:root`) |
| Hiệu ứng GSAP trang chủ và trang Sản phẩm (tốc độ, độ trượt, thời gian nước dâng, đổi lưới khi lọc) | `assets/js/hieu-ung-config.js` |
| Chữ và bố cục từng trang | `src/pages/*.html` |

Sửa xong luôn chạy:

```bash
node build.js
```

- Không sửa trong `dist/`: lần build sau sẽ ghi đè.
- File trong `src/pages/` là khuôn mẫu. Mở trực tiếp chỉ thấy `{{head}}`, `{{header}}`… là bình thường.

## Dữ liệu tạm cần thay trước khi đưa lên mạng

Trong `assets/js/data.js`, các dòng ghi `TẠM`:

1. `SITE.url`: tên miền thật. Google, Facebook, sitemap đều dùng giá trị này.
2. Số điện thoại, link Zalo, link Facebook, email.
3. Địa chỉ quán (`address`, `addressParts`, `mapQuery`). `mapQuery` quyết định chỗ bản đồ chỉ tới.
4. Tên người làm web (`developer`, hiện ở cuối footer).
5. Giá từng món, nguyên liệu: đang là mức tham khảo, chủ quán cần xem lại.
6. Phí giao, thời gian giao, thời hạn đổi món trong `noi-dung-chinh-sach.js`: đang là mức quán nước thường áp dụng, cần chủ quán xác nhận.
7. Logo nguyên liệu: đang hiện tên viết trong vòng tròn. Muốn dùng logo thật của Phúc Long, Rich… nên hỏi ý hãng trước, rồi điền đường dẫn vào `logo`.
8. Kiểm tra lại tên "Luave" (giữ đúng chữ trong phác thảo).

## Ảnh

Hiện tất cả ảnh là ly nước vẽ minh hoạ (tự sinh khi build). Khi có ảnh chụp thật:

| Ảnh | Kích thước | Đặt ở đâu |
|---|---|---|
| Ảnh món (thẻ, popup, Menu) | 1000 × 1250 px, dọc 4:5, chụp ly trên nền trơn, ly nằm giữa và sát đáy khung | `assets/img/mon/<ten-mon>.jpg`, rồi điền `images: ['assets/img/mon/<ten-mon>.jpg']` cho món đó |
| Ly trên banner (nếu thay ly vẽ) | 900 × 1125 px, dọc 4:5, PNG nền trong | thay phần `slide__cup` trong `build.js` |
| Ảnh trang Về chúng tôi (3 ảnh slide + 1 ảnh hàng dưới) | 1200 × 900 px, ngang 4:3 | thay đường dẫn trong `src/pages/ve-chung-toi.html` |
| Ảnh quán (trang Liên hệ) | 1200 × 900 px, ngang 4:3 | `image` trong phần Liên hệ của `build.js` |
| Logo nguyên liệu | 320 × 320 px, vuông, PNG nền trong | `logo` trong `SUPPLIERS` |
| Logo quán (nếu có logo thật) | SVG, hoặc PNG 512 × 512 px | thay `logo` trong `layout.js` và chạy lại `make_images.py` với `--logo` |
| Ảnh chia sẻ Facebook/Zalo | 1200 × 630 px, JPG | `assets/img/og-image.jpg` |

- Mỗi ảnh nên dưới 200–300KB (JPG chất lượng khoảng 80% hoặc WebP).
- Tên file không dấu, nối bằng gạch ngang: `rau-ma-mu-dua.jpg`.
- Banner trang chủ đang dùng ly vẽ để có hiệu ứng nước dâng lên. Nếu muốn đổi sang ảnh chụp, nên dùng ảnh ly đã tách nền (PNG nền trong).

## Đưa web lên mạng

1. Sửa `SITE.url`, chạy `node build.js`.
2. Đưa toàn bộ nội dung thư mục `dist/` lên hosting (Netlify, Vercel, GitHub Pages, hosting cPanel…). Trang lỗi là `404.html`.
3. Đăng ký Google Search Console, gửi `https://<tên-miền>/sitemap.xml`.
4. Tạo Google Business Profile đúng tên, địa chỉ, số điện thoại như trên web, để quán hiện trên Google Maps.
5. Dán link web vào Facebook Sharing Debugger để kiểm tra ảnh chia sẻ.

## Video demo giao diện

File: `video-demo/tuoi-mat-demo-giao-dien.mp4` (16:9, 1920×1080, khoảng 72 giây, không có nhạc). Dùng để đăng Facebook, YouTube hoặc gửi khách xem.

Nội dung: trang chủ (banner, danh mục, món nổi bật, nguyên liệu) → Sản phẩm (mở popup một món) → Menu (cuộn qua 4 nhóm món) → Về chúng tôi → bản điện thoại (mở menu ☰, sang trang Menu) → thẻ cuối "Nhắn Zalo đặt món".

Quay lại khi web thay đổi (sau khi chạy `node build.js`):

1. Chạy `python -m http.server 5511` ở thư mục gốc dự án.
2. Mở http://localhost:5511/video-demo/demo-giao-dien.html trong Edge/Chrome (cửa sổ rộng ít nhất 1920px).
3. Bấm "Quay & tải video", chọn chia sẻ tab này.

Kịch bản (trang nào, cuộn tới đâu, bấm gì) nằm trong khối `CONFIG` đầu file `video-demo/demo-giao-dien.html`.
