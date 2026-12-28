# Hệ thống thiết kế UTH

Trang giới thiệu `/` dùng ảnh toàn màn hình và chữ màu kem. `/hub` và các trang con dùng bảng màu xanh ngọc của cổng thông tin. Trước khi đổi một biến CSS, xác định phần tử đang thừa hưởng bảng màu nào trong DevTools.

## Phạm vi và thứ tự nạp

| Tệp | Trách nhiệm |
| --- | --- |
| `app/layout.jsx` | Nạp phông chữ, `app/globals.css` rồi `styles/editorial.css`. Khôi phục lớp `dark` trên `html` nếu giá trị `uth-theme` trong localStorage là `teal`. |
| `styles/tokens.css` | Khai báo Tailwind, Lenis, bảng màu gốc, cỡ chữ, khoảng cách và bo góc trong `@theme`. |
| `app/globals.css` | Nạp lần lượt `styles/tokens.css`, `styles/media.css`, `features/homepage/story.css`, `features/homepage/history.css`, `styles/hub.css` và `styles/base-tokens.css`. Chứa quy tắc liên kết, biểu mẫu, hộp thoại, tiêu điểm và giảm chuyển động. |
| `styles/base-tokens.css` | Ánh xạ màu Tailwind sang các biến theo vai trò trên `:root` và `.dark`. Chứa các giá trị dùng chung cho nút, lớp nổi và chuyển động ngắn. |
| `styles/editorial.css` | Kiểu chữ, đường kẻ và các thành phần dùng trong `.paper`. Một số quy tắc cùng tên được khai báo sau CSS chung để hoàn thiện bố cục. |
| `features/portal/gate.css` | Nạp `styles/portal-tokens.css` trước các quy tắc bố cục 3D. Khi có `#uth-hub`, bảng màu áp dụng trên `body` để cả hộp thoại bên ngoài cổng dùng đúng màu. |
| `components/layout/Detail.jsx` | Nạp `gate.css` rồi `styles/detail.css`. Khung `.paper.detail.v2` chứa phần đầu, phần chính và chân trang của các trang con. |
| `styles/catalog-pages.css`, `styles/tasks.css` | Bộ lọc danh mục và các tác vụ dùng ở nhiều trang. |
| `features/news/article.module.css` | CSS Module cho bài viết. Các lớp nội bộ được truy cập qua đối tượng `styles` trong component. |

## Màu theo vai trò

| Biến | Mặc định | Mặc định tối | Cổng và trang con | Cổng và trang con tối |
| --- | --- | --- | --- | --- |
| `--paper` nền | `#f8f5ed` | `#07161b` | `#f8fcfb` | `#12363b` |
| `--panel` khối nội dung | `#fff` | `#091e22` | `#fff` | `#1a4247` |
| `--low` nền phụ | `#f3efe4` | `#0d272e` | `#e4f5f3` | `#204d51` |
| `--ink` chữ chính | `#07161b` | `#fcf6e9` | `#204348` | `#eefaf9` |
| `--muted` chữ phụ | `#37474f` | `#c5d4d9` | `#4b686b` | `#c2dddc` |
| `--brand` nút chính | `#103744` | `#efcf98` | `#007a7d` | `#77ded6` |
| `--on` chữ trên nút | `#fcf6e9` | `#07161b` | `#fff` | `#10393d` |
| `--line` đường kẻ | `#c7cfc9` | `#1e3a44` | `#bad9d7` | `#416e71` |

Trên cổng, `--gold` trỏ tới `--signal` xanh ngọc. Tại các trang con, dùng `--v2-gold` cho chi tiết vàng kem trên nền đậm. Sắc đỏ `--mark` và màu tiêu đề `--title` thuộc bảng màu cổng. Màu nền của cảnh mở đầu Tin tức nằm trong `features/news/front.css`.

## Chữ, khoảng cách và tương tác

- `--font-headline` và `--font-display` dùng Source Serif 4 cho tiêu đề. `--font-body`, `--font-title` và `--font-label` dùng Be Vietnam Pro. `--font-mono` dùng Spline Sans Mono. Tiêu đề hình học của trang con dùng `--display` với Chakra Petch 700.
- Trong `.paper`, các biến `--support`, `--body`, `--heading` mặc định tương ứng 14, 16 và 19 px. `--weight-ui` bằng 500. Tiêu đề phần của trang con dùng `--v2-h2` từ 32 đến 50 px trên máy tính và từ 28 đến 38 px trên điện thoại. Kiểm tra dấu tiếng Việt khi chỉnh chiều cao dòng hoặc mặt nạ chữ.
- Nhóm `--spacing-gutter-*` trong Tailwind có các mức 4, 8, 16, 24 và 32 px. `--radius-panel` là 8 px. Khung trang con dùng `--v2-gutter` tính theo chiều rộng vùng chứa và giới hạn nội dung khoảng 1320 px. `--section-gap` giãn từ 46 đến 76 px.
- Menu con dùng `--shadow-submenu` và `--z-submenu` bằng 55. Nút lên đầu trang dùng `--z-return-top` bằng 36. Kiểm tra cả ngữ cảnh xếp chồng của phần tử cha khi xử lý lớp nổi.
- `--duration-control` bằng 0,2 giây, `--duration-return` bằng 0,22 giây. Vạch chọn trong `styles/media.css` dùng `--ease-out-quint`. Chuyển cảnh GSAP có nhịp riêng. Xem [chuyển động](ANIMATIONS.md).

## Màn hình nhỏ

| Điều kiện | Hành vi cần kiểm tra |
| --- | --- |
| Chiều rộng từ 768 px | Bản giới thiệu máy tính. Các lớp hiển thị được điều khiển tại `app/globals.css`. |
| Chiều rộng tối đa 1000 px | Lề trang con đổi thành 4 cqw. Từ 767 px trở xuống, lề là 5 cqw và khoảng cách phần là 38 px. |
| Cổng ở màn hình dọc, cảm ứng hoặc ngang thấp | Xem các điều kiện về tỷ lệ khung hình, chiều cao và loại con trỏ lồng nhau trong `features/portal/gate.css`. |
| Tin tức từ 1000 px và cao từ 630 px | Cảnh cuộn chéo hoạt động khi người dùng cho phép chuyển động. Dải tin có ba bài từ 1000 px, hai bài từ 660 px và một bài dưới 660 px. |

Khi đổi ngưỡng hiển thị dải tin, đồng bộ `features/news/front.css` và `features/news/useFrontMotion.js`. Các điều kiện truy vấn kích thước dùng giá trị trực tiếp trong `@media`. Biến CSS thông thường chỉ được phân giải trong phần khai báo thuộc tính.

## Khi thêm một thành phần

Đặt CSS riêng cạnh tính năng. Ưu tiên CSS Module cho kiểu cục bộ và giữ nguyên tên lớp đã được GSAP, bộ lọc hay mã truy cập bàn phím tham chiếu. Ví dụ về một liên kết trong trang con dùng màu theo vai trò.

```css
.relatedLink {
  color: var(--brand);
  background: var(--panel);
  border-bottom: 1px solid var(--line);
  font-weight: var(--weight-ui);
}

.relatedLink:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 3px;
}
```

Kiểm tra tiêu điểm bằng phím Tab, độ tương phản sáng và tối, độ dài tiêu đề và thao tác chạm. Đối chiếu cả hai hướng chuyển trang giữa `/`, `/hub` và trang con để phát hiện CSS dùng chung ảnh hưởng ngoài phạm vi. Kiểm tra thêm khi bật `prefers-reduced-motion`.
