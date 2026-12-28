import assert from 'node:assert/strict';
import {test} from 'node:test';
import {isBookingNotStarted, isValidTimeRange} from '../src/date.js';

const NOW = {date: '2026-12-28', time: '10:30'};

test('isBookingNotStarted: ngày tương lai trả true', () => {
  assert.equal(isBookingNotStarted({date: '2026-12-29', startTime: '00:00'}, NOW), true);
});

test('isBookingNotStarted: ngày quá khứ trả false', () => {
  assert.equal(isBookingNotStarted({date: '2026-12-27', startTime: '23:59'}, NOW), false);
});

test('isBookingNotStarted: cùng ngày nhưng chưa tới giờ bắt đầu trả true', () => {
  assert.equal(isBookingNotStarted({date: '2026-12-28', startTime: '10:31'}, NOW), true);
});

test('isBookingNotStarted: cùng ngày và đúng giờ bắt đầu trả false', () => {
  assert.equal(isBookingNotStarted({date: '2026-12-28', startTime: '10:30'}, NOW), false);
});

test('isBookingNotStarted: cùng ngày và đã qua giờ bắt đầu trả false', () => {
  assert.equal(isBookingNotStarted({date: '2026-12-28', startTime: '09:00'}, NOW), false);
});

test('isValidTimeRange: khung giờ hợp lệ HH:MM trả true', () => {
  assert.equal(isValidTimeRange('09:00', '10:00'), true);
  assert.equal(isValidTimeRange('00:00', '23:59'), true);
});

test('isValidTimeRange: giờ kết thúc bằng hoặc trước giờ bắt đầu trả false', () => {
  assert.equal(isValidTimeRange('10:00', '10:00'), false);
  assert.equal(isValidTimeRange('11:00', '10:00'), false);
});

test('isValidTimeRange: sai định dạng HH:MM hoặc ngoài miền giờ/phút trả false', () => {
  assert.equal(isValidTimeRange('9:00', '10:00'), false);
  assert.equal(isValidTimeRange('09:00', '24:00'), false);
  assert.equal(isValidTimeRange('09:00', '10:60'), false);
  assert.equal(isValidTimeRange('0900', '1000'), false);
  assert.equal(isValidTimeRange('09:00', '10:00:00'), false);
  assert.equal(isValidTimeRange('', '10:00'), false);
  assert.equal(isValidTimeRange('09:00', null), false);
  assert.equal(isValidTimeRange(undefined, '10:00'), false);
});
