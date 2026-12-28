import assert from 'node:assert/strict';
import {after, before, test} from 'node:test';
import {startTestServer} from './support/app-server.js';

let app;
before(async () => { app = await startTestServer(); });
after(async () => { await app.stop(); });

test('đổi giờ lịch không tồn tại trả 404', async () => {
  const response = await app.api('/api/bookings/999999/reschedule', 'PATCH', {
    startTime: '11:00',
    endTime: '12:00',
  });
  assert.equal(response.status, 404);
});

test('đổi giờ với khung giờ sai trả 400 và giữ nguyên dữ liệu cũ', async () => {
  await app.book({date: '2099-07-01', title: 'Giờ sai test', startTime: '09:00', endTime: '10:00'});
  const target = (await app.listBookings()).find((item) => item.title === 'Giờ sai test');

  const cases = [
    {startTime: '10:00', endTime: '10:00'},
    {startTime: '11:00', endTime: '10:00'},
    {startTime: '9:00', endTime: '10:00'},
    {startTime: '09:00', endTime: '10:60'},
    {startTime: '09:00', endTime: '24:00'},
    {startTime: '', endTime: '10:00'},
  ];

  for (const payload of cases) {
    const response = await app.api(`/api/bookings/${target.id}/reschedule`, 'PATCH', payload);
    assert.equal(response.status, 400, `Mong đợi 400 với ${JSON.stringify(payload)}`);
  }

  const saved = (await app.listBookings()).find((item) => item.id === target.id);
  assert.equal(saved.startTime, '09:00');
  assert.equal(saved.endTime, '10:00');
  assert.equal(saved.status, 'booked');
});

test('đổi giờ lịch đã hủy trả 409 và giữ nguyên dữ liệu', async () => {
  await app.book({date: '2099-07-02', title: 'Đã hủy không đổi giờ', startTime: '09:00', endTime: '10:00'});
  const target = (await app.listBookings()).find((item) => item.title === 'Đã hủy không đổi giờ');
  assert.equal((await app.api(`/api/bookings/${target.id}/cancel`, 'PATCH', {scope: 'single'})).status, 200);

  const response = await app.api(`/api/bookings/${target.id}/reschedule`, 'PATCH', {
    startTime: '11:00',
    endTime: '12:00',
  });
  assert.equal(response.status, 409);

  const saved = (await app.listBookings()).find((item) => item.id === target.id);
  assert.equal(saved.status, 'cancelled');
  assert.equal(saved.startTime, '09:00');
  assert.equal(saved.endTime, '10:00');
});

test('đổi giờ lịch đã bắt đầu/đã qua trả 409 và giữ nguyên dữ liệu', async () => {
  await app.book({date: '2020-03-02', title: 'Đã qua không đổi giờ', startTime: '09:00', endTime: '10:00'});
  const target = (await app.listBookings()).find((item) => item.title === 'Đã qua không đổi giờ');

  const response = await app.api(`/api/bookings/${target.id}/reschedule`, 'PATCH', {
    startTime: '11:00',
    endTime: '12:00',
  });
  assert.equal(response.status, 409);

  const saved = (await app.listBookings()).find((item) => item.id === target.id);
  assert.equal(saved.status, 'booked');
  assert.equal(saved.startTime, '09:00');
  assert.equal(saved.endTime, '10:00');
});

test('đổi giờ hợp lệ ở Task 2 tạm trả 501 và chưa sửa dữ liệu', async () => {
  await app.book({date: '2099-07-03', title: 'Đổi giờ tạm 501', startTime: '09:00', endTime: '10:00'});
  const target = (await app.listBookings()).find((item) => item.title === 'Đổi giờ tạm 501');

  const response = await app.api(`/api/bookings/${target.id}/reschedule`, 'PATCH', {
    startTime: '11:00',
    endTime: '12:00',
  });
  assert.equal(response.status, 501);

  const saved = (await app.listBookings()).find((item) => item.id === target.id);
  assert.equal(saved.status, 'booked');
  assert.equal(saved.startTime, '09:00');
  assert.equal(saved.endTime, '10:00');
});
