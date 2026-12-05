'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const invoice = require('../lib/invoice');
const pricing = require('../lib/pricing');

function order(items, coupon) {
  return { items, coupon: coupon || '' };
}

const order1001 = [
  { id: 8, name: 'Assam CTC Masala Chai 250g', sku: 'BEV-001', hsn: '0902', gstRate: null, price: 140, qty: 2 },
  { id: 2, name: 'Unpolished Toor Dal 1kg', sku: 'GRN-002', hsn: '0713', gstRate: null, price: 165, qty: 2 }
];
const order1002 = [
  { id: 1, name: 'Indrayani Basmati Rice 5kg', sku: 'GRN-001', hsn: '1006', gstRate: null, price: 640, qty: 1 },
  { id: 4, name: 'Cold-Pressed Sunflower Oil 1L', sku: 'OIL-001', hsn: '1512', gstRate: null, price: 190, qty: 2 }
];
const order1004 = [
  { id: 5, name: 'Cold-Pressed Groundnut Oil 5L', sku: 'OIL-002', hsn: '1508', gstRate: null, price: 1120, qty: 2 }
];
const order1008 = [
  { id: 8, name: 'Assam CTC Masala Chai 250g', sku: 'BEV-001', hsn: '0902', gstRate: null, price: 140, qty: 1 },
  { id: 12, name: 'Kokum Sherbet Concentrate 750ml', sku: 'BEV-003', hsn: '2106', gstRate: null, price: 180, qty: 2 }
];

test('FIXED BEHAVIOUR: #1001 invoice uses 18% and 5% HSN slabs without a coupon', () => {
  const orderData = order(order1001);
  const actual = invoice.computeInvoiceFigures(orderData);
  const billed = pricing.computeTotals(orderData.items, orderData.coupon);

  assert.deepEqual({ subtotal: billed.subtotal, discount: billed.discount, tax: billed.tax, total: billed.total },
    { subtotal: 610, discount: 0, tax: 66.9, total: 676.9 });
  assert.equal(actual.subtotal, 610);
  assert.equal(actual.discount, 0);
  assert.equal(actual.tax, 66.9);
  assert.equal(actual.cgst, 33.45);
  assert.equal(actual.sgst, 33.45);
  assert.equal(actual.total, 676.9);
  assert.deepEqual(actual.rows.map(row => row.gstPercent), [18, 5]);
  assert.deepEqual(actual.rows.map(row => row.lineTax), [50.4, 16.5]);
});

test('FIXED BEHAVIOUR: #1002 invoice applies SAVE10 before GST at the HSN slabs', () => {
  const orderData = order(order1002, 'SAVE10');
  const actual = invoice.computeInvoiceFigures(orderData);
  const billed = pricing.computeTotals(orderData.items, orderData.coupon);

  assert.deepEqual({ subtotal: billed.subtotal, discount: billed.discount, tax: billed.tax, total: billed.total },
    { subtotal: 1020, discount: 102, tax: 45.9, total: 963.9 });
  assert.equal(actual.subtotal, 1020);
  assert.equal(actual.discount, 102);
  assert.equal(actual.tax, 45.9);
  assert.equal(actual.cgst, 22.95);
  assert.equal(actual.sgst, 22.95);
  assert.equal(actual.total, 963.9);
  assert.deepEqual(actual.rows.map(row => row.gstPercent), [5, 5]);
  assert.deepEqual(actual.rows.map(row => row.lineTax), [28.8, 17.1]);
});

test('FIXED BEHAVIOUR: #1004 invoice honors the SAVE10 cap before 5% HSN GST', () => {
  const orderData = order(order1004, 'SAVE10');
  const actual = invoice.computeInvoiceFigures(orderData);
  const billed = pricing.computeTotals(orderData.items, orderData.coupon);

  assert.deepEqual({ subtotal: billed.subtotal, discount: billed.discount, tax: billed.tax, total: billed.total },
    { subtotal: 2240, discount: 150, tax: 104.5, total: 2194.5 });
  assert.equal(actual.subtotal, 2240);
  assert.equal(actual.discount, 150);
  assert.equal(actual.tax, 104.5);
  assert.equal(actual.cgst, 52.25);
  assert.equal(actual.sgst, 52.25);
  assert.equal(actual.total, 2194.5);
  assert.deepEqual(actual.rows.map(row => row.gstPercent), [5]);
  assert.deepEqual(actual.rows.map(row => row.lineTax), [104.5]);
});

test('FIXED BEHAVIOUR: #1008 invoice and checkout match for default-rate 18% items', () => {
  const orderData = order(order1008);
  const actual = invoice.computeInvoiceFigures(orderData);
  const billed = pricing.computeTotals(orderData.items, orderData.coupon);

  assert.deepEqual({ subtotal: billed.subtotal, discount: billed.discount, tax: billed.tax, total: billed.total },
    { subtotal: 500, discount: 0, tax: 90, total: 590 });
  assert.equal(actual.subtotal, 500);
  assert.equal(actual.discount, 0);
  assert.equal(actual.tax, 90);
  assert.equal(actual.total, 590);
  assert.deepEqual(actual.rows.map(row => row.gstPercent), [18, 18]);
});

test('invoice reflects checkout HSN slabs, capped coupon discount, GST split, and totals', () => {
  for (const orderData of [order(order1001), order(order1002, 'SAVE10'), order(order1004, 'SAVE10'), order(order1008)]) {
    const actual = invoice.computeInvoiceFigures(orderData);
    const billed = pricing.computeTotals(orderData.items, orderData.coupon);

    assert.deepEqual({
      subtotal: actual.subtotal,
      discount: actual.discount,
      tax: actual.tax,
      cgst: actual.cgst,
      sgst: actual.sgst,
      total: actual.total,
      gstPercent: actual.rows.map(row => row.gstPercent),
      lineTax: actual.rows.map(row => row.lineTax)
    }, {
      subtotal: billed.subtotal,
      discount: billed.discount,
      tax: billed.tax,
      cgst: billed.cgst,
      sgst: billed.sgst,
      total: billed.total,
      gstPercent: billed.lines.map(line => line.gstPercent),
      lineTax: billed.lines.map(line => line.tax)
    });
  }
});
