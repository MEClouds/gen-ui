import test from 'node:test'
import assert from 'node:assert/strict'
import { applyStorefrontFilters } from '../packages/systems/storefront/storefront-system'

const products = [
  { id: 1, name: 'Basic Tee', price: 25, inStock: true, description: 'Cotton t-shirt' },
  { id: 2, name: 'Pro Hoodie', price: 95, inStock: false, description: 'Premium hoodie' },
  { id: 3, name: 'Running Shoes', price: 140, inStock: true, description: 'Road shoes' },
]

test('applyStorefrontFilters: inStockOnly', () => {
  const result = applyStorefrontFilters(products, { inStockOnly: true })
  assert.equal(result.length, 2)
})

test('applyStorefrontFilters: price range', () => {
  const result = applyStorefrontFilters(products, { minPrice: 50, maxPrice: 110 })
  assert.equal(result.length, 1)
  assert.equal(result[0].name, 'Pro Hoodie')
})

test('applyStorefrontFilters: query', () => {
  const result = applyStorefrontFilters(products, { query: 'shoe' })
  assert.equal(result.length, 1)
  assert.equal(result[0].name, 'Running Shoes')
})
