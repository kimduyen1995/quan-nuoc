/* =========================================================
   DỰNG HTML TRANG "CHÍNH SÁCH" TỪ DỮ LIỆU
   Chạy được cả ở Node (build.js, sinh HTML tĩnh cho SEO) lẫn trình duyệt (demo).

   renderChinhSach({ title, intro, updated, updatedIso, sections, contact, tocTitle })
   - title:   tiêu đề trang (h1), vd "Chính sách mua hàng"
   - intro:   đoạn mở đầu (được phép có HTML, vd link)
   - updated: ngày cập nhật hiển thị "14/11/2026"; updatedIso: "2026-11-14"
   - sections: [{ id, title, blocks: [...] }]
       id     chữ không dấu, dùng cho link "chinh-sach.html#doi-tra" (không trùng)
       title  tiêu đề mục (h2), vd "Chính sách đổi trả"
       short  (tuỳ chọn) tên ngắn trong mục lục, vd "Đổi trả"
       blocks các khối nội dung theo thứ tự, mỗi khối là 1 trong:
         { p: 'đoạn văn' }
         { ul: ['ý 1', 'ý 2'] }                      danh sách chấm
         { steps: ['bước 1', 'bước 2'] }             quy trình đánh số tròn (chỉ dùng cho việc có thứ tự)
         { table: { head: ['Cột 1', 'Cột 2'], rows: [['a', 'b']] } }
         { note: 'ghi chú nổi bật' }                 ô nền nhạt
   - contact: (tuỳ chọn) câu liên hệ cuối trang, có HTML
   - tocTitle: tiêu đề mục lục, mặc định "Trong trang này"
   Chữ trong dữ liệu được chèn nguyên văn (cho phép <a>, <strong>): chỉ dùng dữ liệu của chính website.
   Trả về chuỗi HTML <div class="csach">…</div>
   ========================================================= */
function renderChinhSach({ title, intro = '', updated = '', updatedIso = '', sections, contact = '', tocTitle = 'Trong trang này' }) {
  const block = (b) => {
    if (b.p) return `<p>${b.p}</p>`;
    if (b.ul) return `<ul>${b.ul.map((x) => `<li>${x}</li>`).join('')}</ul>`;
    if (b.steps) return `<ol class="csach__steps">${b.steps.map((x) => `<li><div>${x}</div></li>`).join('')}</ol>`;
    if (b.note) return `<div class="csach__note"><p>${b.note}</p></div>`;
    if (b.table) {
      const { head = [], rows = [] } = b.table;
      return `<div class="csach__table"><table>
          ${head.length ? `<thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead>` : ''}
          <tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody>
        </table></div>`;
    }
    return '';
  };

  const toc = sections.map((s) => `<a href="#${s.id}">${s.short || s.title}</a>`).join('\n        ');
  const body = sections.map((s) => `
      <section class="csach__sec" id="${s.id}" aria-labelledby="${s.id}-h">
        <h2 id="${s.id}-h">${s.title}</h2>
        ${(s.blocks || []).map(block).join('\n        ')}
      </section>`).join('');

  return `<div class="csach">
    <aside class="csach__toc" aria-label="Mục lục">
      <p class="csach__toc-title">${tocTitle}</p>
      <nav>
        ${toc}
      </nav>
    </aside>
    <article class="csach__body">
      <h1>${title}</h1>
      ${updated ? `<p class="csach__updated">Cập nhật ngày <time${updatedIso ? ` datetime="${updatedIso}"` : ''}>${updated}</time></p>` : ''}
      ${intro ? `<p class="csach__intro">${intro}</p>` : ''}${body}
      ${contact ? `<div class="csach__note csach__contact"><p>${contact}</p></div>` : ''}
    </article>
  </div>`;
}

if (typeof module !== 'undefined') module.exports = { renderChinhSach };
