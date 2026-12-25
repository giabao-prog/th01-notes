# TH01 – Sổ ý tưởng

Ghi chú theo nhóm Học tập, Ý tưởng và Cá nhân. Danh sách tự đổi giữa một và hai cột theo chiều rộng màn hình và cỡ chữ.

## Chức năng và tổ chức mã

App.js quản lý notes, id đang chọn và màn hình bằng useState. Ba màn hình trong src/screens xử lý danh sách FlatList, chi tiết và biểu mẫu thêm/sửa. NoteCard hiển thị từng tờ ghi chú. Dữ liệu chỉ tồn tại trong phiên chạy. Tìm kiếm theo tiêu đề, nội dung và nhóm.

Giao diện dùng lại Page, Field và Btn trong src/kit.js. Dự án dùng React Native, JavaScript, Expo SDK 58 và react-native-safe-area-context. Có thể chạy khi thiếu .env.local.

## Chạy ứng dụng

Cài Node.js 24 LTS mới nhất và Expo Go tương thích. Mở PowerShell tại thư mục chứa package.json.

```powershell
npm.cmd install
npx.cmd expo start
```

Quét QR bằng Camera iPhone hoặc Expo Go trên Android khi máy tính và điện thoại cùng Wi-Fi. Nếu khác mạng, nhấn Ctrl+C và dùng cùng tài khoản Expo trên hai máy.

```powershell
npx.cmd expo login
npx.cmd expo start --tunnel
```

Nếu cần dùng ngrok để kết nối, dừng tiến trình cũ trước khi chạy các lệnh sau.

```powershell
npm.cmd install --no-save @expo/ngrok@^4.1.0
npx.cmd expo start --tunnel ngrok --clear
```

## Kiểm tra bằng máy tính

Expo CLI đã xuất gói JavaScript cho iOS và Android trên Linux, Node.js 24. Mô phỏng state và hộp thoại trong Node.js. Tạo hai ghi chú trùng tên nhưng khác nội dung, mở theo id, sửa và xóa một ghi chú. Ghi chú còn lại giữ nguyên.

## Kiểm thử trên điện thoại

Thiết bị và hệ điều hành — Chưa ghi nhận.

| Thao tác và kết quả mong đợi | Kết quả thực tế |
|---|---|
| Bấm Viết mới, nhập tiêu đề hoặc nội dung toàn dấu cách → hiện cảnh báo | Chưa thử |
| Tạo hai mục cùng tiêu đề Lịch học, nội dung khác nhau → có hai thẻ | Chưa thử |
| Mở lần lượt hai thẻ → hiện đúng nội dung từng mục | Chưa thử |
| Sửa nhóm và nội dung một mục → chỉ mục đó thay đổi | Chưa thử |
| Tìm bằng chữ không dấu rồi xóa từ khóa → danh sách được khôi phục | Chưa thử |
| Hủy xóa rồi xác nhận xóa hết → thấy màn hình trống | Chưa thử |
| Thử nội dung dài trên màn hình hẹp → cuộn được tới nút Lưu | Chưa thử |

## Thực hành với PLAI

Mã tham khảo có hỗ trợ AI. Câu hỏi gợi ý để tự tìm hiểu — Vì sao hai ghi chú trùng tiêu đề vẫn mở đúng nội dung? Em nên kiểm tra cách truyền id ở đâu?

- Vấn đề thực tế đã hỏi PLAI — Chưa ghi.
- Gợi ý nhận được và phần tự sửa — Chưa ghi.
- Kết quả sau khi chạy lại — Chưa ghi.
