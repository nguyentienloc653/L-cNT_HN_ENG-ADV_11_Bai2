# Bài 08 — Biên bản điểm dừng TDD (`docs/plans/reschedule.md`)

- **Dự án:** `ex08/app` (`Đặt phòng họp`)
- **Commit bản nhận được (baseline):** `9578331` — `chore: commit initial project (ex08/app)`
- **Commit điểm dừng (sau Task 2):** `5e3906f` — `feat(reschedule): checkpoint after task 1 and task 2 (stop before task 3)`
- **Điểm dừng:** Sau **Task 2**, **chưa làm** Task 3 và Task 4.

---

## 1. Lời giao việc đã dùng

> Hãy đọc `AGENTS.md` và `docs/plans/reschedule.md`.
>
> **Phạm vi làm trong lượt này:** Chỉ làm **Task 1** và **Task 2** theo đúng quy trình TDD (viết test trước, chạy thấy đỏ, sau đó mới viết mã tối thiểu để xanh).
> - **Task 1:** Hai hàm kiểm trong `src/date.js` (`isBookingNotStarted(booking, current)` và `isValidTimeRange(startTime, endTime)`). Chỉ sửa/thêm `tests/date.test.js` (viết trước), `src/date.js`, và `server/index.js` (dùng chung hàm). Lệnh kiểm: `node --test tests/date.test.js`.
> - **Task 2:** API `PATCH /api/bookings/:id/reschedule`, chỉ phần kiểm đầu vào. Chỉ sửa/thêm `tests/reschedule.test.js` (viết trước) và `server/index.js`.
>   - Không thấy lịch: trả `404`.
>   - Giờ sai (sai định dạng `HH:MM` hoặc giờ kết thúc không sau giờ bắt đầu): trả `400`, dữ liệu không đổi.
>   - Lịch đã hủy hoặc đã bắt đầu (theo giờ máy chạy máy chủ): trả `409`, dữ liệu không đổi.
>   - Đầu vào hợp lệ: tạm trả `501` (chưa kiểm trùng, chưa lưu giờ mới).
>   - Lệnh kiểm: `node --test tests/reschedule.test.js`.
>
> **Điểm dừng bắt buộc:** **DỪNG NGAY sau Task 2** để tôi tự kiểm (`npm test`, `git status`, `git diff --stat`, đọc `git diff` đối chiếu quy tắc, rồi commit).
>
> **Chưa làm (KHÔNG chạm vào ở lượt này):**
> - **Task 3:** Kiểm trùng khung giờ và `UPDATE` lưu giờ mới trong `server/index.js` (không trả `200`, giữ nguyên `501` cho request hợp lệ).
> - **Task 4:** Nút `Đổi giờ` và hộp thoại trên màn `Lịch của tôi` (không sửa `src/MyBookingsView.jsx` hay `src/styles.css`).
> - Không sửa `tests/booking-basics.test.js`, `server/db.js`, hay các tệp ngoài mục "File sẽ sửa".

---

## 2. Kiểm tra bốn việc tại điểm dừng

| Việc | Lệnh / thao tác | Kết quả | Bằng chứng |
|---|---|---|---|
| 1. Chạy test | `npm test` | **22/22 pass, 0 fail** (`booking-basics`: 9, `date`: 8, `reschedule`: 5) | [04-checkpoint-npm-test.txt](evidence/04-checkpoint-npm-test.txt) |
| 2. Xem `git status` & `git diff --stat` | `git status`, `git diff --stat` | Phát hiện 2 tệp mới chưa theo dõi (`tests/date.test.js`, `tests/reschedule.test.js`) và 2 tệp đã sửa (`server/index.js`, `src/date.js`) — khớp mục "File sẽ sửa" | [05-checkpoint-git-status-diffstat.txt](evidence/05-checkpoint-git-status-diffstat.txt) |
| 3. Đọc `git diff` đối chiếu quy tắc | `git diff` | Đã đối chiếu từng dòng (bảng mục 2.2 bên dưới) | [06-checkpoint-diff.patch](evidence/06-checkpoint-diff.patch) |
| 4. Commit điểm dừng | `git commit` | Commit `5e3906f` (`feat(reschedule): checkpoint after task 1 and task 2 (stop before task 3)`) | `git log --oneline` |

### 2.1. So sánh `git status` và `git diff --stat` với mục "File sẽ sửa"

| Tệp | Kế hoạch (`docs/plans/reschedule.md`) | Thực tế tại điểm dừng | Khớp? |
|---|---|---|---|
| `tests/date.test.js` | Task 1 — viết trước | Tệp mới chưa theo dõi (thấy qua `git status`, không hiện trong `git diff --stat`) | Khớp |
| `src/date.js` | Task 1 | Sửa đổi (`+13` dòng) | Khớp |
| `tests/reschedule.test.js` | Task 2 — viết trước | Tệp mới chưa theo dõi (thấy qua `git status`, không hiện trong `git diff --stat`) | Khớp |
| `server/index.js` | Task 1 (dùng chung hàm) & Task 2 | Sửa đổi (`38` dòng thêm, `5` dòng xóa — tổng `43` dòng thay đổi trong `git diff --stat`) | Khớp |
| `src/MyBookingsView.jsx` | Task 4 (chưa làm) | Không thay đổi | Khớp |
| `src/styles.css` | Task 4 (chưa làm) | Không thay đổi | Khớp |
| `server/db.js`, `tests/booking-basics.test.js` | Không nêu | Không thay đổi | Khớp |

> Lưu ý: `evidence/` cũng hiện trong `git status` ở thời điểm chụp vì được tạo để lưu log test; không được stage vào commit điểm dừng `5e3906f` để giữ commit mã nguồn sạch.

### 2.2. Đối chiếu `git diff` với quy tắc trong kế hoạch & `AGENTS.md`

| Quy tắc | Dòng mã trong diff | Đánh giá |
|---|---|---|
| Quy tắc 1: Chỉ đổi được lịch đang `"Đã đặt"` và chưa bắt đầu (giờ máy chạy máy chủ) | `src/date.js`: `isBookingNotStarted(booking, current)` kiểm `date > current.date \|\| (date === current.date && startTime > current.time)`; `server/index.js`: kiểm `existing.status !== 'booked'` và `!isBookingNotStarted(existing, current)` trả `409` | Đạt |
| Quy tắc 2: Giờ kết thúc phải sau giờ bắt đầu, dạng `HH:MM` | `src/date.js`: `TIME_HH_MM_PATTERN = /^([01]\d\|2[0-3]):[0-5]\d$/`, kiểm `typeof === 'string'`, regex và `endTime > startTime`; `server/index.js`: dùng chung hàm ở cả `POST /api/bookings` và `PATCH /api/bookings/:id/reschedule` | Đạt (lưu ý `POST /api/bookings` bị chặt hơn trước về định dạng `HH:MM` — ghi rõ trong `ai-log.md` mục 4) |
| Quy tắc 3: Không chồng lịch `"Đã đặt"` khác cùng phòng, cùng ngày (trừ chính nó) | Chưa triển khai — thuộc **Task 3**; request hợp lệ đang tạm trả `501` | Đúng phạm vi điểm dừng |
| Task 2: Không thấy lịch trả `404`, giờ sai trả `400`, đã hủy/đã bắt đầu trả `409`, hợp lệ tạm trả `501` | `server/index.js` lines 242–275: kiểm đúng thứ tự `404` → parse JSON/`400` → `status !== 'booked'` (`409`) → `!isBookingNotStarted` (`409`) → `501`, không có câu `UPDATE` nào | Đạt |
| Dùng chung hàm giữa client/server | `server/index.js` xóa bản `isBookingNotStarted` trùng lặp và import từ `../src/date.js` | Đạt |
| Tuân thủ `AGENTS.md` | Không đổi giao diện, không thêm đăng nhập, không thêm quản lý phòng, dữ liệu API giữ định dạng `YYYY-MM-DD` | Đạt |

---

## 3. Biên bản điểm dừng: "Đã có" và "Chưa có"

| Nhóm | Hạng mục | Trạng thái / chi tiết |
|---|---|---|
| **Đã có** | Hai hàm kiểm trong `src/date.js` | `isBookingNotStarted(booking, current)` và `isValidTimeRange(startTime, endTime)` đã export và có 8 unit test xanh trong `tests/date.test.js`. |
| **Đã có** | Dùng chung hàm ở `server/index.js` | Đã xóa hàm `isBookingNotStarted` trùng lặp trong `server/index.js`, import cả hai hàm từ `../src/date.js`. |
| **Đã có** | Route `PATCH /api/bookings/:id/reschedule` (kiểm đầu vào) | Không thấy lịch: `404`; JSON hỏng hoặc giờ sai `HH:MM` / `endTime <= startTime`: `400`; lịch `cancelled` hoặc đã bắt đầu/đã qua: `409`; dữ liệu cũ giữ nguyên. Có 5 test xanh trong `tests/reschedule.test.js`. |
| **Đã có** | Bảo toàn chức năng cũ | Toàn bộ 9 test trong `tests/booking-basics.test.js` vẫn xanh (`22/22` tổng cộng). |
| **Đã có** | Phản hồi tạm `501` cho request hợp lệ | Khi lịch tồn tại, đang `booked`, chưa bắt đầu và khung giờ mới hợp lệ, API trả `501` và chưa ghi thay đổi vào CSDL. |
| **Chưa có** | Kiểm trùng lịch khi đổi giờ (Task 3) | Chưa kiểm tra chồng giờ với lịch `"Đã đặt"` khác cùng phòng, cùng ngày (và chưa bỏ qua chính nó). |
| **Chưa có** | Lưu giờ mới vào CSDL (Task 3) | Chưa có câu lệnh `UPDATE bookings SET start_time = ?, end_time = ? WHERE id = ?`; gọi hợp lệ chưa trả `200`. |
| **Chưa có** | Test cho Task 3 | Chưa có test cho các ca chồng lịch khác (`409`), chồng chính giờ cũ (`200`), trùng lịch đã hủy (`200`), trùng phòng khác (`200`). |
| **Chưa có** | Giao diện đổi giờ (Task 4) | `src/MyBookingsView.jsx` và `src/styles.css` chưa được sửa: chưa có nút `Đổi giờ`, chưa có hộp thoại nhập giờ và hiển thị lỗi từ máy chủ. |
| **Chưa có** | Kiểm tra `npm run build` & bấm thử trên trình duyệt | Thuộc Task 4 sau khi xong giao diện. |

---

## 4. Tự kiểm một điều "chưa có": gọi API đổi giờ với dữ liệu hợp lệ

### Lệnh để tự chạy kiểm tra (Windows PowerShell)

Cách 1 — Chạy nhanh bằng máy chủ tạm (không đụng `server/data.db`):

```powershell
@'
import {startTestServer} from './tests/support/app-server.js';
const app = await startTestServer();
try {
  await app.book({roomId: 1, owner: 'Nam', title: 'Kiểm tra điểm dừng 501', date: '2099-08-01', startTime: '09:00', endTime: '10:00'});
  const created = (await app.listBookings()).find((b) => b.title === 'Kiểm tra điểm dừng 501');
  const res = await app.api(`/api/bookings/${created.id}/reschedule`, 'PATCH', {startTime: '11:00', endTime: '12:00'});
  console.log('HTTP Status:', res.status);
  console.log('Body:', JSON.stringify(res.body));
} finally {
  await app.stop();
}
'@ | node --input-type=module
```

Cách 2 — Nếu đang bật `npm run server` ở cổng `5191` và đã tạo lịch có `id = 4` (tương lai, trạng thái `booked`):

```powershell
curl.exe -i -X PATCH http://127.0.0.1:5191/api/bookings/4/reschedule -H "Content-Type: application/json" -d '{\"startTime\":\"11:00\",\"endTime\":\"12:00\"}'
```

### Kết quả máy chủ thực tế trả về (xem [07-api-check-501.txt](evidence/07-api-check-501.txt))

```text
POST /api/bookings => 201 {"ok":true}
Booking id = 4 | giờ ban đầu = 09:00-10:00 | status = booked
PATCH /api/bookings/4/reschedule {"startTime":"11:00","endTime":"12:00"}
HTTP Status: 501
Body: {"error":"Chức năng kiểm trùng và lưu giờ mới chưa triển khai (Task 3)"}
Sau khi gọi API đổi giờ: 09:00-10:00 | status = booked
```

- **Kết luận:** Đúng như biên bản điểm dừng — đầu vào hợp lệ đi qua hết các bước kiểm `404` / `400` / `409` rồi dừng ở **`501 Not Implemented`**, dữ liệu lịch vẫn giữ nguyên `09:00-10:00` và trạng thái `booked`.

---

## 5. Danh mục bằng chứng (`evidence/`)

- [01-baseline-test.txt](evidence/01-baseline-test.txt) — Kết quả test trước khi sửa (`9/9 pass`).
- [02-task1-red.txt](evidence/02-task1-red.txt) — Task 1 bước đỏ (`node --test tests/date.test.js` báo thiếu export `isBookingNotStarted`).
- [03-task1-green.txt](evidence/03-task1-green.txt) — Task 1 bước xanh (`8/8 pass`).
- [03b-task2-red.txt](evidence/03b-task2-red.txt) — Task 2 bước đỏ (`5 tests, 1 pass, 4 fail`).
- [03c-task2-green.txt](evidence/03c-task2-green.txt) — Task 2 bước xanh (`5/5 pass`).
- [04-checkpoint-npm-test.txt](evidence/04-checkpoint-npm-test.txt) — Kết quả `npm test` tại điểm dừng (`22/22 pass`).
- [05-checkpoint-git-status-diffstat.txt](evidence/05-checkpoint-git-status-diffstat.txt) — `git status` và `git diff --stat` tại điểm dừng.
- [06-checkpoint-diff.patch](evidence/06-checkpoint-diff.patch) — Toàn bộ `git diff` đã đọc đối chiếu quy tắc.
- [07-api-check-501.txt](evidence/07-api-check-501.txt) — Kết quả tự gọi `PATCH /api/bookings/4/reschedule` hợp lệ trả `501`.
- [08-mutation-check.txt](evidence/08-mutation-check.txt) — Kết quả thử làm hỏng `isValidTimeRange` (3 test đỏ → hoàn tác xanh `22/22`).
- [checkpoint-summary.png](evidence/checkpoint-summary.png) — Ảnh tổng hợp kết quả test điểm dừng, `git status`, `git diff --stat` và kiểm tra API `501`.
- [mutation-check-summary.png](evidence/mutation-check-summary.png) — Ảnh tổng hợp bước thử làm hỏng và hoàn tác.
