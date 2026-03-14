import Link from 'next/link'
import { DocsPageLayout } from '@/components/docs/page-layout'

const api = [
  { prop: 'StorefrontSystem', type: 'system', notes: 'Catalog-level system (filters, sort, pagination, layout)' },
  { prop: 'StorefrontExperience', type: 'system', notes: 'Journey orchestrator (catalog → pdp → cart → checkout)' },
  { prop: 'generic-catalog', type: '/r/generic-catalog', notes: 'Filtering, sorting, pagination ready catalog' },
  { prop: 'generic-pdp', type: '/r/generic-pdp', notes: 'Variants, gallery, buy box, quantity flow' },
  { prop: 'generic-cart', type: '/r/generic-cart', notes: 'Cart item controls and order summary' },
  { prop: 'generic-checkout-flow', type: '/r/generic-checkout-flow', notes: 'Step orchestrator with validation hooks' },
]

export default function StorefrontSuiteDocs() {
  return (
    <DocsPageLayout
      title="Storefront Suite"
      description="Production-oriented ecommerce building blocks for catalog, PDP, cart, and checkout."
      quickstartCommand="npx shadcn@latest add https://gen-ui-eta-two.vercel.app/r/generic-catalog"
      api={api}
      prev={{ href: '/docs/systems/state-boundary', label: 'State Boundary' }}
      next={{ href: '/docs/systems/generic-catalog', label: 'Generic Catalog' }}
    >
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">Architecture</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li><code>StorefrontSystem</code> handles catalog rendering directly for simple projects.</li>
          <li><code>StorefrontExperience</code> handles stage orchestration for production flows.</li>
          <li>Catalog for browsing/search/facets with typed filters + sort + paging.</li>
          <li>PDP for product decision + variant selection + add-to-cart callbacks.</li>
          <li>Cart for quantity and pricing lifecycle, with deterministic totals helper.</li>
          <li>Checkout flow orchestration with step validation and submit hooks.</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">System Example</h2>
        <div className="rounded-lg border border-white/10 bg-zinc-950 p-4 font-mono text-xs text-white/80">
          <pre>{`import { StorefrontExperience } from "@/components/systems/storefront/storefront-system"

<StorefrontExperience
  products={products}
  initialStage="catalog"
  onCheckoutSubmit={async (checkout, items) => {
    await placeOrder({ checkout, items })
  }}
/>`}</pre>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">Install Commands</h2>
        <div className="space-y-2 rounded-lg border border-white/10 bg-zinc-950 p-4 font-mono text-xs text-fuchsia-300">
          <p>npx shadcn@latest add https://gen-ui-eta-two.vercel.app/r/generic-catalog</p>
          <p>npx shadcn@latest add https://gen-ui-eta-two.vercel.app/r/generic-pdp</p>
          <p>npx shadcn@latest add https://gen-ui-eta-two.vercel.app/r/generic-cart</p>
          <p>npx shadcn@latest add https://gen-ui-eta-two.vercel.app/r/generic-checkout-flow</p>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">Demo</h2>
        <p>
          Live example: <Link href="/demo/storefront" className="text-white underline">Storefront demo</Link>.
        </p>
      </section>
    </DocsPageLayout>
  )
}
