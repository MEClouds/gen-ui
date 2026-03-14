import { DocsPageLayout } from '@/components/docs/page-layout'

const api = [
  { prop: 'product', type: 'StorefrontPdpProduct', notes: 'Product with variants/gallery' },
  { prop: 'initialVariantId', type: 'string | number', notes: 'Default selected variant' },
  { prop: 'initialQuantity', type: 'number', notes: 'Initial quantity in buy box' },
  { prop: 'onAddToCart', type: '(payload) => void', notes: 'Cart integration callback' },
]

export default function GenericPdpDocs() {
  return (
    <DocsPageLayout
      title="Generic PDP"
      description="Product detail page core with variant selection, quantity, and buy actions."
      quickstartCommand="npx shadcn@latest add https://gen-ui-eta-two.vercel.app/r/generic-pdp"
      api={api}
      prev={{ href: '/docs/systems/generic-catalog', label: 'Generic Catalog' }}
      next={{ href: '/docs/systems/generic-cart', label: 'Generic Cart' }}
    >
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">Usage</h2>
        <div className="rounded-lg border border-white/10 bg-zinc-950 p-4 font-mono text-xs text-white/80">
          <pre>{`import { GenericPdp } from "@/components/systems/storefront/generic-pdp"

<GenericPdp
  product={product}
  onAddToCart={({ product, variant, quantity }) => addItem(product, variant, quantity)}
/>`}</pre>
        </div>
      </section>
    </DocsPageLayout>
  )
}
