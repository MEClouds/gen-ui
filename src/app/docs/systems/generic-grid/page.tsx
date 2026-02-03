import { DocsPageLayout } from "@/components/docs/page-layout"

const api = [
  { prop: "columns", type: "number | responsive", notes: "Grid column count" },
  { prop: "gap / rowGap / columnGap", type: "SpacingToken", notes: "Spacing control" },
  { prop: "align / justify", type: "Alignment", notes: "Row/column alignment" },
  { prop: "autoFit", type: "boolean", notes: "Auto-fit columns" },
  { prop: "minColumnWidth / maxColumnWidth", type: "string", notes: "Auto-fit sizing" },
  { prop: "GridItem.colSpan / rowSpan", type: "number | responsive", notes: "Item span controls" },
  { prop: "GridItem.colStart / colEnd", type: "number | responsive", notes: "Explicit placement" },
]

export default function GenericGridDocs() {
  return (
    <DocsPageLayout
      title="Generic Grid"
      description="Intent-based grid layout that replaces manual CSS with simple configuration."
      quickstartCommand="npx shadcn@latest add https://gen-ui-eta-two.vercel.app/r/generic-grid"
      api={api}
      prev={{ href: "/docs/systems/generic-renderer", label: "Generic Renderer" }}
      next={{ href: "/docs/systems/generic-list", label: "Generic List" }}
    >
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">Why Generic Grid?</h2>
        <p>
          Generic Grid provides a clean API for responsive layouts, spacing, and alignment without sprinkling CSS throughout your
          components. It also exposes a <code>GridItem</code> helper for precise span and placement control.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">Basic Usage</h2>
        <div className="relative rounded-lg bg-zinc-950 p-6 border border-white/5 font-mono">
          <pre className="text-sm overflow-x-auto text-white/80">
            <code>{`import { GenericGrid, GridItem } from "@/components/systems/generic-grid/generic-grid"

<GenericGrid columns={{ base: 1, md: 2, lg: 4 }} gap="md">
  <GridItem colSpan={{ base: 1, md: 2 }}>Featured</GridItem>
  <GridItem>Item</GridItem>
  <GridItem>Item</GridItem>
  <GridItem>Item</GridItem>
</GenericGrid>`}</code>
          </pre>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">Auto-Fit Columns</h2>
        <p>Let the grid fit as many columns as possible based on min/max widths.</p>
        <div className="relative rounded-lg bg-zinc-950 p-6 border border-white/5 font-mono">
          <pre className="text-sm overflow-x-auto text-white/80">
            <code>{`<GenericGrid
  autoFit
  minColumnWidth="240px"
  maxColumnWidth="1fr"
  gap="lg"
>
  {cards.map((card) => (
    <Card key={card.id} {...card} />
  ))}
</GenericGrid>`}</code>
          </pre>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">GridItem Placement</h2>
        <p>Use spans or explicit start/end lines to control layout precisely.</p>
        <div className="relative rounded-lg bg-zinc-950 p-6 border border-white/5 font-mono">
          <pre className="text-sm overflow-x-auto text-white/80">
            <code>{`<GenericGrid columns={6} gap="sm">
  <GridItem colSpan={4}>Main</GridItem>
  <GridItem colSpan={2}>Sidebar</GridItem>
  <GridItem colStart={2} colEnd={6}>Banner</GridItem>
</GenericGrid>`}</code>
          </pre>
        </div>
      </section>
    </DocsPageLayout>
  )
}
