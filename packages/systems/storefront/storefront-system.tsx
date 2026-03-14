import * as React from 'react'
import { cn } from '@/lib/utils'
import { GenericCatalog, filterCatalogProducts } from './generic-catalog'
import { GenericCart } from './generic-cart'
import { GenericCheckoutFlow } from './generic-checkout-flow'
import { GenericPdp } from './generic-pdp'
import type {
  CartItem,
  CheckoutFlowState,
  ProductVariant,
  StorefrontExperienceProps,
  StorefrontPdpProduct,
  StorefrontProduct,
  StorefrontStage,
  StorefrontSystemProps,
} from './types'

export function applyStorefrontFilters<T extends StorefrontProduct>(
  products: T[],
  filters?: StorefrontSystemProps<T>['filters']
): T[] {
  return filterCatalogProducts(products, filters)
}

export function toCartItem<T extends StorefrontPdpProduct>(
  product: T,
  variant: ProductVariant | undefined,
  quantity: number
): CartItem {
  return {
    id: variant ? `${product.id}:${variant.id}` : product.id,
    productId: product.id,
    name: product.name,
    unitPrice: variant?.price ?? product.price,
    quantity: Math.max(1, quantity),
    currency: product.currency,
    image: product.image,
    variantLabel: variant?.name,
  }
}

export function upsertCartItem<T extends CartItem>(items: T[], nextItem: CartItem): T[] {
  const existingIndex = items.findIndex((item) => item.id === nextItem.id)
  if (existingIndex === -1) {
    return [...items, nextItem as T]
  }

  const copy = [...items]
  copy[existingIndex] = {
    ...copy[existingIndex],
    quantity: copy[existingIndex].quantity + nextItem.quantity,
  }
  return copy
}

function useControllableState<T>({
  value,
  defaultValue,
  onChange,
}: {
  value?: T
  defaultValue: T
  onChange?: (value: T) => void
}): [T, (next: T) => void] {
  const [internal, setInternal] = React.useState(defaultValue)
  const isControlled = value !== undefined
  const current = isControlled ? (value as T) : internal

  const setCurrent = React.useCallback(
    (next: T) => {
      if (!isControlled) setInternal(next)
      onChange?.(next)
    },
    [isControlled, onChange]
  )

  return [current, setCurrent]
}

export function StorefrontSystem<T extends StorefrontProduct>({
  products,
  filters,
  layout = 'grid',
  columns = 3,
  sortBy = 'featured',
  page = 1,
  pageSize = 24,
  onProductClick,
  renderProduct,
  renderEmpty,
  className,
}: StorefrontSystemProps<T>) {
  return (
    <GenericCatalog
      products={products}
      filters={filters}
      sortBy={sortBy}
      layout={layout}
      columns={columns}
      page={page}
      pageSize={pageSize}
      onProductClick={onProductClick}
      renderProduct={renderProduct}
      renderEmpty={renderEmpty}
      className={className}
    />
  )
}

export function StorefrontExperience<T extends StorefrontPdpProduct, C extends CartItem = CartItem>({
  products,
  initialStage = 'catalog',
  stage,
  onStageChange,
  selectedProductId,
  onSelectedProductChange,
  initialCartItems = [],
  cartItems,
  onCartItemsChange,
  checkoutValue,
  onCheckoutValueChange,
  onCheckoutSubmit,
  catalog,
  pdp,
  cart,
  checkout,
  className,
}: StorefrontExperienceProps<T, C>) {
  const [currentStage, setCurrentStage] = useControllableState<StorefrontStage>({
    value: stage,
    defaultValue: initialStage,
    onChange: onStageChange,
  })

  const [currentProductId, setCurrentProductId] = useControllableState<T['id'] | null>({
    value: selectedProductId,
    defaultValue: null,
    onChange: onSelectedProductChange,
  })

  const [currentCartItems, setCurrentCartItems] = useControllableState<C[]>({
    value: cartItems,
    defaultValue: initialCartItems,
    onChange: onCartItemsChange,
  })

  const [currentCheckoutValue, setCurrentCheckoutValue] = useControllableState<CheckoutFlowState>({
    value: checkoutValue,
    defaultValue: {},
    onChange: onCheckoutValueChange,
  })

  const selectedProduct = React.useMemo(
    () => products.find((product) => product.id === currentProductId),
    [products, currentProductId]
  )

  const handleCatalogProductClick = React.useCallback(
    (product: T) => {
      setCurrentProductId(product.id)
      setCurrentStage('pdp')
    },
    [setCurrentProductId, setCurrentStage]
  )

  const handleAddToCart = React.useCallback(
    ({ product, variant, quantity }: { product: T; variant?: ProductVariant; quantity: number }) => {
      const nextItem = toCartItem(product, variant, quantity)
      setCurrentCartItems(upsertCartItem(currentCartItems, nextItem as C))
      setCurrentStage('cart')
    },
    [currentCartItems, setCurrentCartItems, setCurrentStage]
  )

  return (
    <section className={cn('space-y-4 text-foreground', className)}>
      <header className="flex items-center gap-2">
        <button type="button" className="rounded border bg-background px-2 py-1 text-xs text-foreground" onClick={() => setCurrentStage('catalog')}>
          Catalog
        </button>
        <button type="button" className="rounded border bg-background px-2 py-1 text-xs text-foreground" onClick={() => setCurrentStage('cart')}>
          Cart ({currentCartItems.length})
        </button>
        <button type="button" className="rounded border bg-background px-2 py-1 text-xs text-foreground" onClick={() => setCurrentStage('checkout')} disabled={currentCartItems.length === 0}>
          Checkout
        </button>
      </header>

      {currentStage === 'catalog' && (
        <GenericCatalog
          products={products}
          onProductClick={handleCatalogProductClick}
          {...catalog}
        />
      )}

      {currentStage === 'pdp' && selectedProduct && (
        <GenericPdp
          product={selectedProduct}
          onAddToCart={handleAddToCart}
          {...pdp}
        />
      )}

      {currentStage === 'pdp' && !selectedProduct && (
        <div className="rounded-lg border border-dashed p-6 text-sm text-muted-foreground">
          Select a product from catalog first.
        </div>
      )}

      {currentStage === 'cart' && (
        <GenericCart
          items={currentCartItems}
          onQuantityChange={(itemId, quantity) =>
            setCurrentCartItems(
              currentCartItems.map((item) =>
                item.id === itemId ? ({ ...item, quantity: Math.max(1, quantity) } as C) : item
              )
            )
          }
          onRemoveItem={(itemId) => setCurrentCartItems(currentCartItems.filter((item) => item.id !== itemId))}
          onCheckout={() => setCurrentStage('checkout')}
          {...cart}
        />
      )}

      {currentStage === 'checkout' && (
        <GenericCheckoutFlow
          value={currentCheckoutValue}
          onChange={setCurrentCheckoutValue}
          onSubmit={async (value) => {
            await onCheckoutSubmit?.(value, currentCartItems)
          }}
          {...checkout}
        />
      )}
    </section>
  )
}

export type {
  StorefrontProduct,
  StorefrontSystemProps,
  StorefrontPdpProduct,
  StorefrontExperienceProps,
  StorefrontStage,
  CartItem,
}
