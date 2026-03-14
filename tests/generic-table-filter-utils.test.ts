import test from 'node:test'
import assert from 'node:assert/strict'
import { applyFilterCondition } from '../packages/systems/generic-table/filter-utils'

const row = {
  id: 1,
  name: 'Alice Johnson',
  email: 'alice@example.com',
  price: 120,
  tags: 'premium,featured',
  status: 'active',
  createdAt: '2025-01-01',
}

test('applyFilterCondition: contains', () => {
  const match = applyFilterCondition(row, {
    field: 'name',
    operator: 'contains',
    value: 'alice',
  })
  assert.equal(match, true)
})

test('applyFilterCondition: gt', () => {
  const match = applyFilterCondition(row, {
    field: 'price',
    operator: 'gt',
    value: 100,
  })
  assert.equal(match, true)
})

test('applyFilterCondition: between', () => {
  const match = applyFilterCondition(row, {
    field: 'price',
    operator: 'between',
    value: [100, 150],
  })
  assert.equal(match, true)
})

test('applyFilterCondition: isEmpty', () => {
  const match = applyFilterCondition({ ...row, status: '' }, {
    field: 'status',
    operator: 'isEmpty',
    value: null,
  })
  assert.equal(match, true)
})

test('applyFilterCondition: notIn', () => {
  const match = applyFilterCondition(row, {
    field: 'status',
    operator: 'notIn',
    value: ['disabled', 'pending'],
  })
  assert.equal(match, true)
})
