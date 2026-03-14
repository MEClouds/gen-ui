import * as React from 'react'
import { cn } from '@/lib/utils'
import type { CatalogSortBy, GenericCatalogProps, StorefrontFilters, StorefrontProduct } from './types'

const gridCols = {
  1: 'grid-cols-1',
  2: 'grid-cols-1 sm:grid-cols-2',
  3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
  4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
}

function formatCurrency(amount: number, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount)
}

export function filterCatalogProducts<T extends StorefrontProduct>(products: T[], filters?: StorefrontFilters): T[] {
  if (!filters) return products

  return products.filter((product) => {
    if (filters.inStockOnly && !product.inStock) return false
    if (filters.minPrice !== undefined && product.price < filters.minPrice) return false
    if (filters.maxPrice !== undefined && product.price > filters.maxPrice) return false

    if (filters.categories && filters.categories.length > 0) {
      if (!product.category || !filters.categories.includes(product.category)) return false
    }

    if (filters.tags && filters.tags.length > 0) {
      const productTags = product.tags ?? []
      const hasTag = filters.tags.some((tag) => productTags.includes(tag))
      if (!hasTag) return false
    }

    if (filters.query) {
      const q = filters.query.toLowerCase()
      const text = `${product.name} ${product.description ?? ''} ${product.category ?? ''}`.toLowerCase()
      if (!text.includes(q)) return false
    }

    return true
  })
}

export function sortCatalogProducts<T extends StorefrontProduct>(products: T[], sortBy: CatalogSortBy = 'featured'): T[] {
  const next = [...products]

  switch (sortBy) {
    case 'price-asc':
      next.sort((a, b) => a.price - b.price)
      break
    case 'price-desc':
      next.sort((a, b) => b.price - a.price)
      break
    case 'name-asc':
      next.sort((a, b) => a.name.localeCompare(b.name))
      break
    case 'name-desc':
      next.sort((a, b) => b.name.localeCompare(a.name))
      break
    case 'rating-desc':
      next.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0))
      break
    case 'featured':
    default:
      break
  }

  return next
}

export function paginateCatalogProducts<T extends StorefrontProduct>(products: T[], page = 1, pageSize = 24): T[] {
  const safePage = Math.max(page, 1)
  const safeSize = Math.max(pageSize, 1)
  const start = (safePage - 1) * safeSize
  return products.slice(start, start + safeSize)
}

export function GenericCatalog<T extends StorefrontProduct>({
  products,
  filters,
  sortBy = 'featured',
  layout = 'grid',
  columns = 4,
  page = 1,
  pageSize = 24,
  onProductClick,
  renderProduct,
  renderEmpty,
  className,
}: GenericCatalogProps<T>) {
  const filtered = React.useMemo(() => filterCatalogProducts(products, filters), [products, filters])
  const sorted = React.useMemo(() => sortCatalogProducts(filtered, sortBy), [filtered, sortBy])
  const paged = React.useMemo(() => paginateCatalogProducts(sorted, page, pageSize), [sorted, page, pageSize])

  if (paged.length === 0) {
    return <div className={cn('py-12 text-center text-muted-foreground', className)}>{renderEmpty ?? 'No products found.'}</div>
  }

  if (layout === 'list') {
    return (
      <div className={cn('space-y-3 text-foreground', className)}>
        {paged.map((product) => {
          if (typeof renderProduct === 'function') {
            return <div key={product.id}>{renderProduct({ product })}</div>
          }

          return (
            <button
              key={product.id}
              type="button"
              className="w-full rounded-lg border bg-card p-4 text-left text-card-foreground transition-colors hover:bg-accent"
              onClick={() => onProductClick?.(product)}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-medium">{product.name}</p>
                  {product.description && <p className="mt-1 text-sm text-muted-foreground">{product.description}</p>}
                </div>
                <p className="font-semibold">{formatCurrency(product.price, product.currency)}</p>
              </div>
            </button>
          )
        })}
      </div>
    )
  }

  return (
    <div className={cn('grid gap-4 text-foreground', gridCols[columns], className)}>
      {paged.map((product) => {
        if (typeof renderProduct === 'function') {
          return <div key={product.id}>{renderProduct({ product })}</div>
        }

        return (
          <button
            key={product.id}
            type="button"
            className="overflow-hidden rounded-xl border bg-card text-left text-card-foreground transition-colors hover:bg-accent"
            onClick={() => onProductClick?.(product)}
          >
            <div className="aspect-[4/3] bg-muted" />
            <div className="space-y-1 p-4">
              <div className="flex items-center justify-between gap-2">
                <p className="font-medium">{product.name}</p>
                {product.badge && <span className="rounded bg-secondary px-2 py-0.5 text-xs">{product.badge}</span>}
              </div>
              <p className="text-sm text-muted-foreground">{formatCurrency(product.price, product.currency)}</p>
            </div>
          </button>
        )
      })}
    </div>
  )
}

export type { GenericCatalogProps, StorefrontProduct }
