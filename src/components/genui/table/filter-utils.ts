import type { FilterCondition, Identifiable } from '../core/types'

export function getNestedValue(obj: Record<string, unknown>, path: string): unknown {
  const keys = path.split('.')
  let value: unknown = obj
  for (const key of keys) {
    if (value && typeof value === 'object') {
      value = (value as Record<string, unknown>)[key]
    } else {
      return undefined
    }
  }
  return value
}

export function toComparable(value: unknown): unknown {
  if (value instanceof Date) return value.getTime()
  if (typeof value === 'string') {
    const ts = Date.parse(value)
    if (!Number.isNaN(ts) && /^\d{4}-\d{2}-\d{2}/.test(value)) {
      return ts
    }
    return value.toLowerCase()
  }
  return value
}

export function applyFilterCondition<T extends Identifiable>(row: T, filter: FilterCondition): boolean {
  const fieldValue = getNestedValue(row as Record<string, unknown>, filter.field)
  const comparableField = toComparable(fieldValue)
  const comparableFilter = toComparable(filter.value)

  switch (filter.operator) {
    case 'equals':
      return comparableField === comparableFilter
    case 'notEquals':
      return comparableField !== comparableFilter
    case 'contains':
      return String(fieldValue ?? '').toLowerCase().includes(String(filter.value ?? '').toLowerCase())
    case 'notContains':
      return !String(fieldValue ?? '').toLowerCase().includes(String(filter.value ?? '').toLowerCase())
    case 'startsWith':
      return String(fieldValue ?? '').toLowerCase().startsWith(String(filter.value ?? '').toLowerCase())
    case 'endsWith':
      return String(fieldValue ?? '').toLowerCase().endsWith(String(filter.value ?? '').toLowerCase())
    case 'gt':
      return Number(comparableField) > Number(comparableFilter)
    case 'gte':
      return Number(comparableField) >= Number(comparableFilter)
    case 'lt':
      return Number(comparableField) < Number(comparableFilter)
    case 'lte':
      return Number(comparableField) <= Number(comparableFilter)
    case 'between': {
      const values = Array.isArray(filter.value) ? filter.value : []
      if (values.length !== 2) return true
      const [min, max] = values
      const comparableMin = Number(toComparable(min))
      const comparableMax = Number(toComparable(max))
      const valueNum = Number(comparableField)
      return valueNum >= comparableMin && valueNum <= comparableMax
    }
    case 'in': {
      const values = Array.isArray(filter.value) ? filter.value : []
      return values.some((value) => comparableField === toComparable(value))
    }
    case 'notIn': {
      const values = Array.isArray(filter.value) ? filter.value : []
      return !values.some((value) => comparableField === toComparable(value))
    }
    case 'isEmpty':
      return fieldValue === null || fieldValue === undefined || String(fieldValue) === ''
    case 'isNotEmpty':
      return !(fieldValue === null || fieldValue === undefined || String(fieldValue) === '')
    default:
      return true
  }
}
