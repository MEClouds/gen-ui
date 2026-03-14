import type { Identifiable, RenderProp } from '../core/types'

export interface StorefrontProduct extends Identifiable {
  name: string
  price: number
  currency?: string
  image?: string
  description?: string
  badge?: string
  inStock?: boolean
  href?: string
  category?: string
  tags?: string[]
  rating?: number
}

export interface ProductVariant extends Identifiable {
  name: string
  price?: number
  inStock?: boolean
  sku?: string
  attributes?: Record<string, string>
}

export interface StorefrontPdpProduct extends StorefrontProduct {
  longDescription?: string
  gallery?: string[]
  variants?: ProductVariant[]
}

export interface StorefrontFilters {
  query?: string
  inStockOnly?: boolean
  minPrice?: number
  maxPrice?: number
  categories?: string[]
  tags?: string[]
}

export type CatalogSortBy =
  | 'featured'
  | 'price-asc'
  | 'price-desc'
  | 'name-asc'
  | 'name-desc'
  | 'rating-desc'

export interface StorefrontSystemProps<T extends StorefrontProduct> {
  products: T[]
  filters?: StorefrontFilters
  layout?: 'grid' | 'list'
  columns?: 1 | 2 | 3 | 4
  sortBy?: CatalogSortBy
  page?: number
  pageSize?: number
  onProductClick?: (product: T) => void
  renderProduct?: RenderProp<{ product: T }>
  renderEmpty?: React.ReactNode
  className?: string
}

export type StorefrontStage = 'catalog' | 'pdp' | 'cart' | 'checkout'

export interface StorefrontExperienceProps<T extends StorefrontPdpProduct, C extends CartItem = CartItem> {
  products: T[]
  initialStage?: StorefrontStage
  stage?: StorefrontStage
  onStageChange?: (stage: StorefrontStage) => void
  selectedProductId?: T['id']
  onSelectedProductChange?: (productId: T['id'] | null) => void
  initialCartItems?: C[]
  cartItems?: C[]
  onCartItemsChange?: (items: C[]) => void
  checkoutValue?: CheckoutFlowState
  onCheckoutValueChange?: (value: CheckoutFlowState) => void
  onCheckoutSubmit?: (value: CheckoutFlowState, items: C[]) => void | Promise<void>
  catalog?: Omit<GenericCatalogProps<T>, 'products' | 'onProductClick'>
  pdp?: Omit<GenericPdpProps<T>, 'product' | 'onAddToCart'>
  cart?: Omit<GenericCartProps<C>, 'items' | 'onQuantityChange' | 'onRemoveItem' | 'onCheckout'>
  checkout?: Omit<GenericCheckoutFlowProps, 'value' | 'onChange' | 'onSubmit'>
  className?: string
}

export interface GenericCatalogProps<T extends StorefrontProduct> {
  products: T[]
  filters?: StorefrontFilters
  sortBy?: CatalogSortBy
  layout?: 'grid' | 'list'
  columns?: 1 | 2 | 3 | 4
  page?: number
  pageSize?: number
  onProductClick?: (product: T) => void
  renderProduct?: RenderProp<{ product: T }>
  renderEmpty?: React.ReactNode
  className?: string
}

export interface GenericPdpProps<T extends StorefrontPdpProduct> {
  product: T
  initialVariantId?: string | number
  initialQuantity?: number
  onAddToCart?: (payload: {
    product: T
    variant?: ProductVariant
    quantity: number
  }) => void
  renderBuyActions?: RenderProp<{
    product: T
    variant?: ProductVariant
    quantity: number
    setQuantity: (next: number) => void
    addToCart: () => void
  }>
  className?: string
}

export interface CartItem extends Identifiable {
  productId: string | number
  name: string
  unitPrice: number
  quantity: number
  currency?: string
  image?: string
  variantLabel?: string
}

export interface CartSummary {
  subtotal: number
  discountTotal: number
  shippingTotal: number
  taxTotal: number
  grandTotal: number
  currency: string
}

export interface GenericCartProps<T extends CartItem> {
  items: T[]
  currency?: string
  shippingTotal?: number
  taxTotal?: number
  discountTotal?: number
  onQuantityChange?: (itemId: T['id'], quantity: number) => void
  onRemoveItem?: (itemId: T['id']) => void
  onCheckout?: () => void
  className?: string
}

export interface CheckoutStep {
  id: string
  title: string
  description?: string
}

export interface CheckoutFlowState {
  contact?: {
    email?: string
    phone?: string
  }
  shipping?: {
    fullName?: string
    addressLine1?: string
    addressLine2?: string
    city?: string
    postalCode?: string
    country?: string
  }
  payment?: {
    method?: 'card' | 'paypal' | 'cash-on-delivery'
    cardLast4?: string
  }
  notes?: string
}

export interface GenericCheckoutFlowProps {
  steps?: CheckoutStep[]
  initialStepIndex?: number
  value: CheckoutFlowState
  onChange: (next: CheckoutFlowState) => void
  onSubmit: (value: CheckoutFlowState) => void | Promise<void>
  validateStep?: (stepId: string, value: CheckoutFlowState) => boolean
  className?: string
}
