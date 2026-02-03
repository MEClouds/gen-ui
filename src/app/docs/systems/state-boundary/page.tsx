import { DocsPageLayout } from "@/components/docs/page-layout"

const api = [
  { prop: "state", type: "Async state", notes: "Supports React Query, SWR, custom" },
  { prop: "loading / empty / error", type: "ReactNode | render prop", notes: "Override UI states" },
  { prop: "onRetry", type: "() => void", notes: "Retry handler" },
  { prop: "loadingDelay / minLoadingDuration", type: "number", notes: "Reduce flicker" },
  { prop: "keepPreviousData", type: "boolean", notes: "Keep content during refetch" },
  { prop: "isEmpty", type: "(data) => boolean", notes: "Custom empty logic" },
]

export default function StateBoundaryDocs() {
  return (
    <DocsPageLayout
      title="State Boundary"
      description="Consistent handling of loading, error, empty, and success states."
      quickstartCommand="npx shadcn@latest add https://gen-ui-eta-two.vercel.app/r/state-boundary"
      api={api}
      prev={{ href: "/docs/systems/app-layout", label: "App Layout" }}
      next={{ href: "/docs/systems/motion", label: "Motion System" }}
    >
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">Overview</h2>
        <p>
          State Boundary standardizes async state rendering with accessible defaults. It works with React Query, SWR, or any
          async state shape that provides <code>data</code>, <code>isLoading</code>, and <code>error</code>.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">Basic Usage</h2>
        <div className="relative rounded-lg bg-zinc-950 p-6 border border-white/5 font-mono">
          <pre className="text-sm overflow-x-auto text-white/80">
            <code>{`import {
  StateBoundary,
  LoadingSkeleton,
  EmptyState,
  ErrorState,
} from "@/components/systems/state/state-boundary"

<StateBoundary
  state={query}
  loading={<LoadingSkeleton variant="card" />}
  empty={<EmptyState title="No users" description="Try adjusting your filters." />}
  error={({ error, retry }) => <ErrorState error={error} onRetry={retry} />}
>
  {({ data }) => <UserList users={data} />}
</StateBoundary>`}</code>
          </pre>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">Loading Behavior</h2>
        <p>
          Use <code>loadingDelay</code> and <code>minLoadingDuration</code> to avoid UI flicker. To keep data visible during refetches, set
          <code>keepPreviousData</code>.
        </p>
        <div className="relative rounded-lg bg-zinc-950 p-6 border border-white/5 font-mono">
          <pre className="text-sm overflow-x-auto text-white/80">
            <code>{`<StateBoundary
  state={query}
  loadingDelay={150}
  minLoadingDuration={400}
  keepPreviousData
>
  {({ data }) => <UserList users={data} />}
</StateBoundary>`}</code>
          </pre>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">Custom Empty Logic</h2>
        <p>Provide <code>isEmpty</code> when your data needs a custom empty check.</p>
        <div className="relative rounded-lg bg-zinc-950 p-6 border border-white/5 font-mono">
          <pre className="text-sm overflow-x-auto text-white/80">
            <code>{`<StateBoundary
  state={query}
  isEmpty={(data) => data.items.length === 0}
>
  {({ data }) => <ItemGrid items={data.items} />}
</StateBoundary>`}</code>
          </pre>
        </div>
      </section>
    </DocsPageLayout>
  )
}
