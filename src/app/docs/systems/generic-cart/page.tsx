import { DocsPageLayout } from '@/components/docs/page-layout'

const api = [
  { prop: 'items', type: 'CartItem[]', notes: 'Cart line items' },
  { prop: 'shippingTotal/taxTotal/discountTotal', type: 'number', notes: 'Summary inputs' },
  { prop: 'onQuantityChange', type: '(itemId, quantity) => void', notes: 'Line item quantity control' },
  { prop: 'onCheckout', type: '() => void', notes: 'Checkout entry callback' },
]

export default function GenericCartDocs() {
  return (
    <DocsPageLayout
      title="Generic Cart"
      description="Cart surface with quantity controls and computed order summary."
      quickstartCommand="npx shadcn@latest add https://gen-ui-eta-two.vercel.app/r/generic-cart"
      api={api}
      prev={{ href: '/docs/systems/generic-pdp', label: 'Generic PDP' }}
      next={{ href: '/docs/systems/generic-checkout-flow', label: 'Checkout Flow' }}
    >
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">Usage</h2>
        <div className="rounded-lg border border-white/10 bg-zinc-950 p-4 font-mono text-xs text-white/80">
          <pre>{`import { GenericCart } from "@/components/systems/storefront/generic-cart"

<GenericCart
  items={items}
  shippingTotal={shipping}
  taxTotal={tax}
  discountTotal={discount}
  onQuantityChange={updateQuantity}
  onRemoveItem={removeItem}
  onCheckout={() => router.push('/checkout')}
/>`}</pre>
        </div>
      </section>
    </DocsPageLayout>
  )
}
