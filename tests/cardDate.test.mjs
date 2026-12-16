import assert from 'node:assert/strict';
import test from 'node:test';
import { parseMatchingExpiryDate } from '../lib/cardDate.ts';

test('ambiguous editor dates use day first and print month first', () => {
  assert.equal(parseMatchingExpiryDate('03/08/2029').full, '08/03/2029');
});

test('equivalent dates produce identical text on either side', () => {
  for (const date of ['21/09/2029', '09/21/2029', '2029-09-21', '21.9.29', '21-Sep-2029', '21 September 2029', 'Sep 21, 2029']) {
    assert.deepEqual(parseMatchingExpiryDate(date), {
      year: 2029, full: '09/21/2029', monthYear: '09/2029', valid: true
    }, date);
  }
});

test('month-only dates never acquire an assumed day', () => {
  for (const date of ['09/2029', 'Sep 2029']) {
    assert.equal(parseMatchingExpiryDate(date).full, '09/2029');
  }
});

test('invalid dates and incomplete input never print an invented expiry', () => {
  assert.equal(parseMatchingExpiryDate('29/02/2028').full, '02/29/2028');
  for (const date of ['', '29/02/2029', '31/04/2028', '13/2028', '10/0/2028', '10//2029', '1e1/2028', '1/2/', 'not a date']) {
    const parsed = parseMatchingExpiryDate(date, '01/09/2028', '2028/2029');
    assert.equal(parsed.valid, false, date);
    assert.equal(parsed.full, '—');
    assert.equal(parsed.monthYear, '—');
    assert.equal(parsed.year, 2029);
  }
});
