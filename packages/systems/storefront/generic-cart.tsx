import * as React from 'react'
import { cn } from '@/lib/utils'
import type { CartItem, CartSummary, GenericCartProps } from './types'

function formatCurrency(amount: number, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount)
}

export function buildCartSummary<T extends CartItem>(
  items: T[],
  {
    currency = 'USD',
    shippingTotal = 0,
    taxTotal = 0,
    discountTotal = 0,
  }: {
    currency?: string
    shippingTotal?: number
    taxTotal?: number
    discountTotal?: number
  } = {}
): CartSummary {
  const subtotal = items.reduce((acc, item) => acc + item.unitPrice * item.quantity, 0)
  const grandTotal = subtotal + shippingTotal + taxTotal - discountTotal

  return {
    subtotal,
    discountTotal,
    shippingTotal,
    taxTotal,
    grandTotal,
    currency,
  }
}

export function GenericCart<T extends CartItem>({
  items,
  currency = 'USD',
  shippingTotal = 0,
  taxTotal = 0,
  discountTotal = 0,
  onQuantityChange,
  onRemoveItem,
  onCheckout,
  className,
}: GenericCartProps<T>) {
  const summary = React.useMemo(
    () => buildCartSummary(items, { currency, shippingTotal, taxTotal, discountTotal }),
    [items, currency, shippingTotal, taxTotal, discountTotal]
  )

  return (
    <section className={cn('grid gap-6 text-foreground lg:grid-cols-[1fr_320px]', className)}>
      <div className="space-y-3">
        {items.length === 0 && <p className="text-sm text-muted-foreground">Your cart is empty.</p>}
        {items.map((item) => (
          <article key={item.id} className="flex items-start justify-between gap-3 rounded-lg border bg-card p-4 text-card-foreground">
            <div>
              <p className="font-medium">{item.name}</p>
              {item.variantLabel && <p className="text-xs text-muted-foreground">{item.variantLabel}</p>}
              <p className="mt-1 text-sm text-muted-foreground">{formatCurrency(item.unitPrice, item.currency ?? currency)}</p>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" className="rounded border bg-background px-2 py-1 text-foreground" onClick={() => onQuantityChange?.(item.id, Math.max(1, item.quantity - 1))}>-</button>
              <span className="min-w-8 text-center text-sm">{item.quantity}</span>
              <button type="button" className="rounded border bg-background px-2 py-1 text-foreground" onClick={() => onQuantityChange?.(item.id, item.quantity + 1)}>+</button>
              <button type="button" className="rounded border bg-background px-2 py-1 text-sm text-foreground" onClick={() => onRemoveItem?.(item.id)}>Remove</button>
            </div>
          </article>
        ))}
      </div>

      <aside className="h-fit rounded-lg border bg-card p-4 text-card-foreground">
        <h2 className="text-lg font-semibold">Order Summary</h2>
        <dl className="mt-3 space-y-2 text-sm">
          <div className="flex items-center justify-between"><dt>Subtotal</dt><dd>{formatCurrency(summary.subtotal, summary.currency)}</dd></div>
          <div className="flex items-center justify-between"><dt>Shipping</dt><dd>{formatCurrency(summary.shippingTotal, summary.currency)}</dd></div>
          <div className="flex items-center justify-between"><dt>Tax</dt><dd>{formatCurrency(summary.taxTotal, summary.currency)}</dd></div>
          <div className="flex items-center justify-between"><dt>Discount</dt><dd>-{formatCurrency(summary.discountTotal, summary.currency)}</dd></div>
          <div className="mt-2 flex items-center justify-between border-t pt-2 font-semibold"><dt>Total</dt><dd>{formatCurrency(summary.grandTotal, summary.currency)}</dd></div>
        </dl>

        <button type="button" className="mt-4 w-full rounded-md border bg-primary px-4 py-2 text-sm font-medium text-primary-foreground" onClick={onCheckout} disabled={items.length === 0}>
          Checkout
        </button>
      </aside>
    </section>
  )
}

export type { CartItem, CartSummary, GenericCartProps }
