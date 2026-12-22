/* =========================================================
   CẤU HÌNH HIỆU ỨNG GSAP — chỉ cần sửa file này
   Thời gian tính bằng giây. Ease xem tại https://gsap.com/docs/v3/Eases
   Nạp file này TRƯỚC hieu-ung-gsap.js và hieu-ung-trang-chu.js.
   ========================================================= */
window.HIEU_UNG = {
  /* Thẻ món "Sản phẩm nổi bật": hiện dần từ dưới lên khi cuộn tới */
  card: {
    selector: '.pcard',
    y: 40,
    duration: 0.6,
    ease: 'power2.out',
    stagger: 0.1,
    start: 'top 92%',
  },

  /* Trang Sản phẩm: bấm nút lọc / đổi trang -> món cũ mờ đi, món còn lại trượt sang chỗ mới, món mới hiện lên */
  doiLuoi: {
    leave: 0.22,        // thời gian món cũ mờ đi
    duration: 0.6,      // thời gian món trượt sang chỗ mới
    enter: 0.5,         // thời gian món mới hiện lên
    stagger: 0.06,
    y: 30,
    ease: 'power2.inOut',
  },

  /* Header Tươi Mát đã có bóng khi cuộn và không có thanh liên hệ: tắt phần thu nhỏ header */
  header: { selector: '' },

  /* Khối "Danh mục sản phẩm": thẻ danh mục trượt lên, rồi nước trong ly dâng đầy.
     Máy tính: dải đang chọn rộng gấp `grow` lần dải khác. */
  danhMuc: {
    grow: 2.6,
    openDuration: 0.6,  // thời gian dải rộng ra / thu lại
    openEase: 'power3.inOut',
    y: 60,
    duration: 0.7,
    ease: 'power3.out',
    stagger: 0.12,
    start: 'top 88%',
    fill: 1.1,          // thời gian nước dâng (giây)
    fillEase: 'power2.out',
  },
};
