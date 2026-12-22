# Layout đã đọc: Quán nước Tươi Mát
Nguồn: `introduction/` (đọc ngày 15/11/2026, ghi lại ngày 16/11/2026)

Yêu cầu chung (introduction.txt): web cho một quán nước. Banner thể hiện các danh mục, dạng slide tự trượt. Header, footer giống nhau ở mọi trang. Chi tiết sản phẩm hiện bằng popup.

## Header (home_1.jpg, dòng đầu)
Tên quán "Tươi mát" bên trái | Về chúng tôi | Menu | Sản phẩm | Liên hệ

## Trang chủ (home_1.jpg) → `src/pages/index.html`
| # | Khối | Nội dung, bố cục | Tương tác |
|---|---|---|---|
| 1 | Header | như trên | dính khi cuộn |
| 2 | Banner | full màn hình | slide các danh mục, tự trượt |
| 3 | Sản phẩm nổi bật | 4 thẻ (hình + tên): Sữa gạo lứt, Sữa bắp matcha, Bơ già dừa, Rau má mủ dừa | bấm mở popup |
| 4 | Nguyên liệu đầu vào | hàng logo + tên: Phúc Long, Luave, Rich, Matcha Nhật, `>>` | cuộn ngang |
| 5 | Con số | 20+ thức uống, 150+ đơn mỗi ngày | số chạy khi cuộn tới (thêm sau theo yêu cầu) |
| 6 | Phạm vi giao hàng | trái: Google Maps ("google site"); phải: "Giao hàng quanh các khu vực Q1, Q4, Q7, Nhà Bè" | — |
| 7 | Footer | — | — |

## Sản phẩm (product.jpg = home_2.jpg) → `src/pages/san-pham.html`
| # | Khối | Nội dung, bố cục | Tương tác |
|---|---|---|---|
| 1 | Header | | |
| 2 | Banner | Slide các danh mục sản phẩm | tự trượt |
| 3 | Nút lọc | Tất cả, Trà sữa, (Sữa hạt?), Rau má | mỗi danh mục một trang |
| 4 | Lưới 4 cột | Trà sữa…, Trà…, Rau má đậu xanh, Sữa hạt chocolate | bấm mở popup |
| 5 | Phân trang | `[1] 2 3 … >>`, canh phải | |
| 6 | Footer | | |

## Popup chi tiết (popup.jpg, ảnh xoay ngang) → `popup()` trong `assets/js/layout.js`
Khung lớn: hình bên trái; bên phải tên "Sữa bắp matcha", "Nguyên liệu:" • bắp • sữa ông Thọ • bột matcha Nhật.

## Về chúng tôi (about-us.jpg, ảnh xoay ngang) → `src/pages/ve-chung-toi.html`
| # | Khối | Nội dung, bố cục |
|---|---|---|
| 1 | Header | |
| 2 | Tiêu đề | "Về chúng tôi", giữa |
| 3 | Hàng 1 | trái: "Cửa hàng phục vụ online các món nước"; phải: hình dạng slide |
| 4 | Hàng 2 | trái: hình; phải: "Chúng tôi chọn những nguyên liệu đầu vào ngon nhất, chất lượng cho khách hàng" |
| 5 | Footer | |

## Chỗ phải đoán
- home_2.jpg trùng hệt product.jpg → hiểu là layout trang Sản phẩm, trang chủ chỉ có home_1.jpg.
- Nút lọc thứ ba khó đọc → đoán "Sữa hạt". Thêm danh mục "Sinh tố" cho Bơ già dừa.
- Tên món "Trà sữa…", "Trà… thần" chưa đọc rõ → đặt tên tạm.
- "Luave": giữ đúng chữ trong ảnh.

## Đề xuất thêm (không có trong ảnh, khách đã duyệt)
- Menu (`thuc-don.html`): bảng giá toàn màn hình.
- Liên hệ (`lien-he.html`), Chính sách (`chinh-sach.html`, link ở footer).

## Mã băm ảnh
<!-- Dùng để biết ảnh nào mới hoặc đã vẽ lại. Không cần sửa tay. -->
- `about-us.jpg`: f3a5ffaec9e0ee4e549e34ae7f77cf9b
- `home_1.jpg`: 42db6a4728df39e813b791013d43064a
- `home_2.jpg`: 99935afa570ec3b72ea6c112d208323b
- `popup.jpg`: 0e4a0d2d88855862c3debbfe81ae8e66
- `product.jpg`: 99935afa570ec3b72ea6c112d208323b
