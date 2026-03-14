import * as React from 'react'
import { cn } from '@/lib/utils'
import type { GenericPdpProps, ProductVariant, StorefrontPdpProduct } from './types'

function getVariantById(variants: ProductVariant[] | undefined, id: string | number | undefined): ProductVariant | undefined {
  if (!variants || id === undefined) return undefined
  return variants.find((variant) => variant.id === id)
}

function resolvePrice(product: StorefrontPdpProduct, variant?: ProductVariant): number {
  return variant?.price ?? product.price
}

function formatCurrency(amount: number, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount)
}

export function GenericPdp<T extends StorefrontPdpProduct>({
  product,
  initialVariantId,
  initialQuantity = 1,
  onAddToCart,
  renderBuyActions,
  className,
}: GenericPdpProps<T>) {
  const [selectedVariantId, setSelectedVariantId] = React.useState<string | number | undefined>(initialVariantId)
  const [quantity, setQuantity] = React.useState(Math.max(1, initialQuantity))

  const selectedVariant = React.useMemo(
    () => getVariantById(product.variants, selectedVariantId),
    [product.variants, selectedVariantId]
  )

  const price = resolvePrice(product, selectedVariant)
  const inStock = selectedVariant?.inStock ?? product.inStock ?? true

  const addToCart = () => {
    if (!inStock) return
    onAddToCart?.({
      product,
      variant: selectedVariant,
      quantity,
    })
  }

  return (
    <section className={cn('grid gap-6 text-foreground md:grid-cols-2', className)}>
      <div className="space-y-3">
        <div className="aspect-[4/3] rounded-xl bg-muted" />
        {product.gallery && product.gallery.length > 0 && (
          <div className="grid grid-cols-4 gap-2">
            {product.gallery.slice(0, 4).map((image, index) => (
              <div key={`${image}-${index}`} className="aspect-square rounded-md bg-muted" aria-label={image} />
            ))}
          </div>
        )}
      </div>

      <div className="space-y-5">
        <div>
          <h1 className="text-2xl font-semibold">{product.name}</h1>
          <p className="mt-2 text-sm text-muted-foreground">{product.description}</p>
          <p className="mt-3 text-lg font-semibold">{formatCurrency(price, product.currency)}</p>
        </div>

        {product.variants && product.variants.length > 0 && (
          <div className="space-y-2">
            <p className="text-sm font-medium">Variants</p>
            <div className="flex flex-wrap gap-2">
              {product.variants.map((variant) => (
                <button
                  key={variant.id}
                  type="button"
                  className={cn(
                    'rounded border bg-background px-3 py-1.5 text-sm text-foreground',
                    selectedVariantId === variant.id && 'border-primary bg-primary/10'
                  )}
                  onClick={() => setSelectedVariantId(variant.id)}
                >
                  {variant.name}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="flex items-center gap-2">
          <button type="button" className="rounded border bg-background px-2 py-1 text-foreground" onClick={() => setQuantity((q) => Math.max(1, q - 1))}>-</button>
          <span className="min-w-8 text-center text-sm">{quantity}</span>
          <button type="button" className="rounded border bg-background px-2 py-1 text-foreground" onClick={() => setQuantity((q) => q + 1)}>+</button>
        </div>

        {typeof renderBuyActions === 'function' ? (
          renderBuyActions({
            product,
            variant: selectedVariant,
            quantity,
            setQuantity,
            addToCart,
          })
        ) : (
          <button
            type="button"
            className="rounded-md border bg-primary px-4 py-2 text-sm font-medium text-primary-foreground disabled:cursor-not-allowed disabled:opacity-60"
            onClick={addToCart}
            disabled={!inStock}
          >
            {inStock ? 'Add to cart' : 'Out of stock'}
          </button>
        )}

        {product.longDescription && <p className="text-sm text-muted-foreground">{product.longDescription}</p>}
      </div>
    </section>
  )
}

export type { GenericPdpProps, ProductVariant, StorefrontPdpProduct }
