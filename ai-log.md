# Nhật ký giao việc

## 1. Lời giao đã dùng

| Lần | Lời giao (chép nguyên văn) | Agent trả về gì | Bạn kiểm thế nào và quyết gì |
|---|---|---|---|
| 1 | "Commit bản nhận được. Hãy đọc `AGENTS.md` và `docs/plans/reschedule.md`. Chỉ làm **Task 1** (hai hàm `isBookingNotStarted`, `isValidTimeRange` trong `src/date.js`, dùng chung ở `server/index.js`, viết `tests/date.test.js` trước) và **Task 2** (`PATCH /api/bookings/:id/reschedule` chỉ phần kiểm đầu vào: 404/400/409, hợp lệ tạm trả 501, viết `tests/reschedule.test.js` trước). **DỪNG NGAY sau Task 2**. **Chưa làm** Task 3 (kiểm trùng & lưu giờ mới) và Task 4 (nút `Đổi giờ` trên `src/MyBookingsView.jsx` và `src/styles.css`)." | 1) Commit bản nhận được (`9578331`).<br>2) Task 1: viết `tests/date.test.js` (chạy đỏ vì thiếu export), thêm 2 hàm vào `src/date.js`, cập nhật `server/index.js` dùng chung (chạy xanh 8/8).<br>3) Task 2: viết `tests/reschedule.test.js` (chạy đỏ 4/5 fail vì chưa có route), thêm `PATCH /api/bookings/:id/reschedule` trả `404`/`400`/`409` và tạm trả `501` (chạy xanh 5/5).<br>4) Dừng đúng sau Task 2, không chạm Task 3 và Task 4. | Chạy `npm test` (`22/22 pass`), chạy `git status` (thấy 2 tệp test mới chưa theo dõi) và `git diff --stat` (chỉ `server/index.js` và `src/date.js` khớp mục "File sẽ sửa"), đọc toàn bộ `git diff` đối chiếu quy tắc rồi commit điểm dừng (`5e3906f`). |
| 2 | "Tự kiểm một điều 'chưa có': gọi API đổi giờ với dữ liệu hợp lệ và ghi máy chủ trả gì. Gợi ý: nhờ agent viết lệnh gọi, bạn chạy." | Agent viết lệnh Node dùng `startTestServer()` (CSDL tạm, không đụng `server/data.db`) tạo lịch `2099-08-01 09:00–10:00` rồi gửi `PATCH /api/bookings/:id/reschedule` với `{"startTime":"11:00","endTime":"12:00"}`, kèm lệnh `curl.exe` tương đương. | Đã chạy kiểm chứng: máy chủ trả **`HTTP 501`** với `{"error":"Chức năng kiểm trùng và lưu giờ mới chưa triển khai (Task 3)"}` và giờ lưu vẫn giữ nguyên `09:00-10:00`. Đúng với biên bản điểm dừng. |

## 2. Kết quả test

| Mốc | Lệnh | Dòng tổng kết (tests, pass, fail) | Dòng lỗi chính | Commit |
|---|---|---|---|---|
| Trước khi làm | `node --test tests/booking-basics.test.js` | `tests 9`, `pass 9`, `fail 0` | (không có) | `9578331` |
| Đỏ (Task 1) | `node --test tests/date.test.js` | `tests 1`, `pass 0`, `fail 1` | `SyntaxError: The requested module '../src/date.js' does not provide an export named 'isBookingNotStarted'` | chưa commit |
| Xanh (Task 1) | `node --test tests/date.test.js` | `tests 8`, `pass 8`, `fail 0` | (không có) | chưa commit |
| Đỏ (Task 2) | `node --test tests/reschedule.test.js` | `tests 5`, `pass 1`, `fail 4` | 4 ca `400`/`409`/`501` đều thất bại vì route chưa tồn tại nên rơi vào catch-all `404` | chưa commit |
| Xanh (Task 2 / Điểm dừng) | `npm test` | `tests 22`, `pass 22`, `fail 0` | (không có) | `5e3906f` |

> Lưu ý: Các bản log gốc được lưu trong `evidence/01-baseline-test.txt` đến `evidence/04-checkpoint-npm-test.txt`.

## 3. Thử làm hỏng

| Làm hỏng chỗ nào | Test đỏ hay xanh | Mình làm gì tiếp |
|---|---|---|
| Đổi `return endTime > startTime;` thành `return endTime >= startTime;` trong `isValidTimeRange` ở `src/date.js` | **Đỏ** — `tests 22`, `pass 19`, `fail 3` (đỏ ở cả 3 tệp: `booking-basics.test.js` #2, `date.test.js` #16, `reschedule.test.js` #19) | Hoàn tác `src/date.js` về bản gốc (`git checkout -- src/date.js`), chạy lại `npm test` xác nhận xanh `22/22 pass`. Log đầy đủ ở `evidence/08-mutation-check.txt`. |

## 4. Một chỗ agent làm lệch hoặc làm thiếu

- **Lệch / thiếu gì:**
  1. Ở Task 1, agent đổi cả điều kiện kiểm giờ của route `POST /api/bookings` từ `!startTime || !endTime || endTime <= startTime` sang `!isValidTimeRange(startTime, endTime)`. Hành vi chặt hơn (từ chối định dạng như `'9:00'` hoặc `'24:00'`), nhưng trong `tests/booking-basics.test.js` chưa có test riêng cho định dạng giờ sai trên `POST /api/bookings`.
  2. Ở Task 2, test HTTP cho trường hợp "lịch đã bắt đầu" chỉ mới dùng ngày quá khứ (`2020-03-02`), chưa có test HTTP trực tiếp cho mốc biên **cùng ngày hôm nay** với `startTime === current.time` (mốc này mới được canh ở unit test `tests/date.test.js`).
- **Phát hiện bằng cách nào:** Đọc kỹ toàn bộ `git diff` tại điểm dừng (từng hunk của `server/index.js`) và đối chiếu với danh sách test trong `tests/reschedule.test.js` và `tests/date.test.js`.
- **Đã xử lý và kiểm lại ra sao:** Giữ thay đổi dùng chung `isValidTimeRange` ở `POST /api/bookings` vì thống nhất quy tắc định dạng `HH:MM` (Task 1 yêu cầu `server/index.js` dùng chung hàm) và không phá test cũ (`9/9 pass`); ghi nhận việc thiếu test biên cùng ngày qua HTTP ở mục 5 để bổ sung nếu cần khi làm Task 3. Chưa tự ý sửa phạm vi Task 3 / Task 4.

## 5. Giải thích bằng lời của mình

- **Test nào canh quy tắc, nó gửi gì và mong gì?**
  - `tests/date.test.js` canh trực tiếp 2 hàm dùng chung:
    - `isBookingNotStarted(booking, current)`: gửi các mốc ngày tương lai/quá khứ và cùng ngày (trước, đúng bằng, sau `10:30`), mong trả `true` chỉ khi lịch chưa tới giờ bắt đầu (`startTime > current.time` nếu cùng ngày).
    - `isValidTimeRange(startTime, endTime)`: gửi các khung giờ hợp lệ (`09:00–10:00`, `00:00–23:59`), giờ bằng/ngược (`10:00–10:00`, `11:00–10:00`), và chuỗi sai định dạng (`9:00`, `24:00`, `10:60`, `0900`, rỗng, `null`, `undefined`), mong chỉ `true` với `HH:MM` hợp lệ và `endTime > startTime`.
  - `tests/reschedule.test.js` canh phần kiểm đầu vào của `PATCH /api/bookings/:id/reschedule`:
    - ID không tồn tại (`999999`) → mong `404`.
    - Lịch hợp lệ nhưng gửi các khung giờ sai → mong `400` và đọc lại `GET /api/bookings` thấy giờ cũ `09:00–10:00` không đổi.
    - Lịch đã hủy → mong `409` và vẫn `cancelled`, giờ cũ không đổi.
    - Lịch đã qua (`2020-03-02`) → mong `409` và vẫn `booked`, giờ cũ không đổi.
    - Lịch `booked` tương lai + giờ mới hợp lệ → mong `501` và giờ cũ chưa bị ghi đè.
- **Bộ test còn chưa canh điều gì?**
  - Chưa canh toàn bộ **Task 3**: chồng lịch khác cùng phòng/ngày (`409`), chồng chính giờ cũ của lịch đó (`200`), trùng với lịch đã hủy (`200`), trùng với phòng khác (`200`), và xác nhận CSDL lưu đúng giờ mới sau khi đổi.
  - Chưa canh **Task 4**: ẩn/hiện nút `Đổi giờ` trên `Lịch của tôi` theo trạng thái và thời gian, mở hộp thoại, hiển thị lỗi tiếng Việt từ máy chủ.
  - Chưa canh các trường hợp HTTP biên như: body JSON hỏng cú pháp (`{bad`), thiếu body rỗng, `POST /api/bookings` với giờ `'9:00'`, và lịch **cùng ngày hôm nay** có `startTime === current.time` qua HTTP.
