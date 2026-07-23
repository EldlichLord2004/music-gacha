# Music Gacha

Music Gacha là một ứng dụng web React + Vite cho phép người dùng chơi gacha và chọn nhạc tự động từ Google Sheets.

## Thành viên

- Nguyễn Minh Trí - TriNM87
- Đỗ Vũ Minh Quân - QuanDVM4
- Nguyễn Lê Tiến Phát - PhatNLT

## Tính năng chính

- Quay gacha chọn bài hát ngẫu nhiên từ danh sách nhạc
- Hiển thị thông tin bài hát: tiêu đề, phiên bản tiếng Nhật, ca sĩ, nhạc sĩ, arranger, lyricist
- Tự động tải dữ liệu mới nhất từ Google Sheets mỗi lần mở ứng dụng
- Lưu lại lịch sử bài hát đã chọn gần nhất
- Phát nhạc hoặc hiển thị thumbnail từ YouTube/Niconico nếu có
- Giao diện tối, thân thiện với người dùng và hoạt ảnh mượt mà

## Chạy ứng dụng

1. Cài đặt phụ thuộc:

```bash
npm install
```

2. Chạy dev server:

```bash
npm run dev
```

3. Mở trình duyệt và truy cập URL được hiển thị trong terminal (thường là `http://localhost:5173`).

## Build sản phẩm

```bash
npm run build
```

## Ghi chú

- Dữ liệu bài hát được lấy từ Google Sheets và được chuyển đổi sang định dạng CSV.
- Nếu muốn thay đổi `base` hoặc cấu hình deploy, chỉnh `vite.config.js`.
