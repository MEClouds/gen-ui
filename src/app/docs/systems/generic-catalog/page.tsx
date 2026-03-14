import { DocsPageLayout } from '@/components/docs/page-layout'

const api = [
  { prop: 'products', type: 'StorefrontProduct[]', notes: 'Input product model list' },
  { prop: 'filters', type: 'StorefrontFilters', notes: 'Query, price, stock, category, tags' },
  { prop: 'sortBy', type: 'CatalogSortBy', notes: 'featured | price | name | rating' },
  { prop: 'page/pageSize', type: 'number', notes: 'Catalog pagination controls' },
]

export default function GenericCatalogDocs() {
  return (
    <DocsPageLayout
      title="Generic Catalog"
      description="Advanced catalog with filtering, sorting, and pagination utilities."
      quickstartCommand="npx shadcn@latest add https://gen-ui-eta-two.vercel.app/r/generic-catalog"
      api={api}
      prev={{ href: '/docs/systems/storefront', label: 'Storefront Suite' }}
      next={{ href: '/docs/systems/generic-pdp', label: 'Generic PDP' }}
    >
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">Usage</h2>
        <div className="rounded-lg border border-white/10 bg-zinc-950 p-4 font-mono text-xs text-white/80">
          <pre>{`import { GenericCatalog } from "@/components/systems/storefront/generic-catalog"

<GenericCatalog
  products={products}
  filters={{ query, inStockOnly: true, categories: ["shoes"] }}
  sortBy="price-asc"
  page={1}
  pageSize={24}
/>`}</pre>
        </div>
      </section>
    </DocsPageLayout>
  )
}
