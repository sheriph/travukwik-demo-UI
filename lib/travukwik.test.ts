import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateHotelPrice,
  calculateTourTotal,
  filterAndSortProgrammes,
  generateOrderReference,
  isValidEmail,
  isValidPhone,
  paginateItems,
} from './travukwik';
import { STUDY_PROGRAMMES } from '../data/study';

test('calculateHotelPrice returns exact tier totals', () => {
  assert.equal(calculateHotelPrice('third-party'), 10000);
  assert.equal(calculateHotelPrice('direct'), 15000);
});

test('calculateTourTotal applies 30% discount strictly at 3 or more tours', () => {
  const one = calculateTourTotal(1);
  assert.equal(one.subtotal, 10000);
  assert.equal(one.discountAmount, 0);
  assert.equal(one.total, 10000);
  assert.equal(one.hasDiscount, false);

  const two = calculateTourTotal(2);
  assert.equal(two.subtotal, 20000);
  assert.equal(two.hasDiscount, false);
  assert.equal(two.total, 20000);

  const three = calculateTourTotal(3);
  assert.equal(three.subtotal, 30000);
  assert.equal(three.discountAmount, 9000);
  assert.equal(three.total, 21000);
  assert.equal(three.hasDiscount, true);

  const four = calculateTourTotal(4);
  assert.equal(four.subtotal, 40000);
  assert.equal(four.discountAmount, 12000);
  assert.equal(four.total, 28000);
  assert.equal(four.hasDiscount, true);
});

test('generateOrderReference follows TKW-XXXXXX format', () => {
  const refA = generateOrderReference(42);
  const refB = generateOrderReference(42);
  assert.match(refA, /^TKW-[A-HJ-NP-Z2-9]{6}$/);
  assert.equal(refA, refB);
});

test('filterAndSortProgrammes filters by destination, keyword, level, and budget', () => {
  const uk = filterAndSortProgrammes(STUDY_PROGRAMMES, { destination: 'GB' });
  assert.ok(uk.length >= 2);
  assert.ok(uk.every((p) => p.countryCode === 'GB'));

  const nursing = filterAndSortProgrammes(STUDY_PROGRAMMES, { keyword: 'nursing' });
  assert.equal(nursing.length, 1);
  assert.equal(nursing[0].city, 'Coventry');

  const affordable = filterAndSortProgrammes(STUDY_PROGRAMMES, {
    maxTuitionUsd: 15000,
    sort: 'tuition',
  });
  assert.ok(affordable.length >= 2);
  assert.ok(affordable.every((p) => p.tuitionAnnualUsd <= 15000));
  for (let i = 1; i < affordable.length; i++) {
    assert.ok(affordable[i].tuitionAnnualUsd >= affordable[i - 1].tuitionAnnualUsd);
  }
});

test('paginateItems bounds page index safely', () => {
  const items = [1, 2, 3, 4, 5, 6, 7];
  const p1 = paginateItems(items, 1, 3);
  assert.deepEqual(p1.items, [1, 2, 3]);
  assert.equal(p1.totalPages, 3);

  const pOverflow = paginateItems(items, 99, 3);
  assert.equal(pOverflow.currentPage, 3);
  assert.deepEqual(pOverflow.items, [7]);
});

test('email and phone validators catch malformed input', () => {
  assert.equal(isValidEmail('ada@example.com'), true);
  assert.equal(isValidEmail('invalid-email'), false);
  assert.equal(isValidPhone('0909 512 1909'), true);
  assert.equal(isValidPhone('123'), false);
});
