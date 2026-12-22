/* =========================================================
   NỘI DUNG TRANG CHÍNH SÁCH — quán nước Tươi Mát
   Các con số (phí giao, thời gian, đơn tối thiểu) là mức quán nước thường áp dụng:
   CẦN chủ quán xác nhận lại trước khi đưa web lên mạng.
   id của mỗi mục phải trùng POLICIES trong layout.js (link ở footer).
   ========================================================= */
function chinhSachQuanNuoc({ name, phone, tel, zalo, hours, areas }) {
  const call = `<a href="${tel}">${phone}</a>`;
  const zl = `<a href="${zalo}" target="_blank" rel="noopener">Zalo</a>`;
  return {
    title: 'Chính sách đặt món',
    intro: `Trang này nói rõ cách đặt món, phí giao, cách đổi món và thanh toán tại ${name}. Có điều gì chưa rõ, bạn gọi ${call} hoặc nhắn ${zl} cho quán.`,
    sections: [
      { id: 'dat-hang', title: 'Cách đặt món', short: 'Đặt món', blocks: [
        { p: `${name} bán online, nhận đơn từ ${hours}.` },
        { steps: [
          'Xem món ở trang Sản phẩm hoặc Menu, ghi lại tên món và số ly.',
          `Nhắn ${zl} hoặc gọi ${call}: báo tên món, số ly, mức đường, mức đá và địa chỉ nhận.`,
          'Quán báo lại tổng tiền, phí giao và giờ giao dự kiến.',
          'Quán pha món ngay khi bạn xác nhận, rồi gửi người giao đi.',
        ] },
        { ul: [
          'Mỗi món có thể chọn ít đường, không đường, ít đá hoặc đá để riêng.',
          'Đơn từ 20 ly (họp, tiệc công ty): nên đặt trước 1 ngày để quán chuẩn bị đủ nguyên liệu.',
          'Huỷ đơn trước khi quán bắt đầu pha: miễn phí. Món đã pha xong thì không huỷ được.',
        ] },
      ] },
      { id: 'giao-hang', title: 'Giao hàng và phí giao', short: 'Giao hàng', blocks: [
        { p: `Quán giao quanh ${areas.join(', ')}. Nước được đóng ly có nắp dán kín, để trong túi giữ lạnh.` },
        { table: { head: ['Khu vực', 'Phí giao', 'Thời gian'], rows: [
          ['Quận 4', 'Miễn phí cho đơn từ 2 ly', '20–30 phút'],
          ['Quận 1, Quận 7', '15.000đ, miễn phí cho đơn từ 5 ly', '30–45 phút'],
          ['Nhà Bè', '25.000đ, miễn phí cho đơn từ 8 ly', '45–60 phút'],
          ['Khu vực khác', 'Theo giá ứng dụng giao hàng', 'Hẹn giờ cụ thể'],
        ] } },
        { note: 'Nước ngon nhất trong 2 giờ sau khi nhận. Món có đá để riêng giữ vị lâu hơn, bạn có thể dặn quán khi đặt.' },
      ] },
      { id: 'doi-tra', title: 'Đổi món, hoàn tiền', short: 'Đổi món', blocks: [
        { p: 'Quán làm lại món hoặc hoàn tiền khi lỗi đến từ quán:' },
        { ul: [
          'Ly bị đổ, bể nắp, rò nước khi giao tới.',
          'Giao sai món, sai số ly, sai mức đường hoặc đá so với đơn đã xác nhận.',
          'Món có mùi lạ hoặc bị chua.',
        ] },
        { steps: [
          'Chụp ảnh ly nước ngay khi nhận.',
          `Gửi ảnh qua ${zl} hoặc gọi ${call} trong vòng 30 phút kể từ khi nhận.`,
          'Quán pha lại và giao miễn phí, hoặc hoàn tiền nếu bạn không cần món nữa.',
        ] },
        { p: 'Quán không đổi món đã uống quá nửa ly, hoặc món đúng như đơn nhưng không hợp khẩu vị.' },
      ] },
      { id: 'thanh-toan', title: 'Thanh toán', short: 'Thanh toán', blocks: [
        { ul: [
          'Tiền mặt khi nhận nước.',
          'Chuyển khoản: quán gửi số tài khoản và mã QR qua Zalo khi xác nhận đơn.',
          'Đơn từ 20 ly: chuyển khoản trước 50% để giữ đơn.',
        ] },
        { p: 'Cần hoá đơn cho công ty, bạn gửi tên công ty và mã số thuế khi đặt món.' },
      ] },
    ],
    contact: `Cần hỗ trợ? Gọi ${call} hoặc nhắn ${zl} từ ${hours}.`,
  };
}
