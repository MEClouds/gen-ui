import test from 'node:test'
import assert from 'node:assert/strict'
import { buildCartSummary } from '../packages/systems/storefront/generic-cart'
import { computeCheckoutProgress } from '../packages/systems/storefront/generic-checkout-flow'
import { sortCatalogProducts } from '../packages/systems/storefront/generic-catalog'
import { toCartItem, upsertCartItem } from '../packages/systems/storefront/storefront-system'

const products = [
  { id: 1, name: 'B Product', price: 90, rating: 4.1 },
  { id: 2, name: 'A Product', price: 120, rating: 4.8 },
]

test('sortCatalogProducts: name asc', () => {
  const sorted = sortCatalogProducts(products, 'name-asc')
  assert.equal(sorted[0].name, 'A Product')
})

test('buildCartSummary: totals', () => {
  const summary = buildCartSummary([
    { id: 1, productId: 'p1', name: 'Item 1', unitPrice: 10, quantity: 2 },
    { id: 2, productId: 'p2', name: 'Item 2', unitPrice: 5, quantity: 1 },
  ], {
    shippingTotal: 3,
    taxTotal: 2,
    discountTotal: 4,
  })

  assert.equal(summary.subtotal, 25)
  assert.equal(summary.grandTotal, 26)
})

test('computeCheckoutProgress: bounded', () => {
  assert.equal(computeCheckoutProgress(0, 4), 0)
  assert.equal(computeCheckoutProgress(3, 4), 100)
  assert.equal(computeCheckoutProgress(10, 4), 100)
})

test('toCartItem: uses variant price and label', () => {
  const item = toCartItem(
    { id: 'p1', name: 'Shoe', price: 100, currency: 'USD' },
    { id: 'v1', name: 'Black / 42', price: 120 },
    2
  )

  assert.equal(item.unitPrice, 120)
  assert.equal(item.variantLabel, 'Black / 42')
  assert.equal(item.quantity, 2)
})

test('upsertCartItem: merges quantity for same id', () => {
  const next = upsertCartItem(
    [{ id: 'p1', productId: 'p1', name: 'Shoe', unitPrice: 100, quantity: 1 }],
    { id: 'p1', productId: 'p1', name: 'Shoe', unitPrice: 100, quantity: 3 }
  )

  assert.equal(next.length, 1)
  assert.equal(next[0].quantity, 4)
})
