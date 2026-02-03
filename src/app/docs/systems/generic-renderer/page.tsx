import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { DocsPageLayout } from "@/components/docs/page-layout"
import { Info } from "lucide-react"

const supportedTypes = [
  "Text",
  "Number",
  "Boolean",
  "Date",
  "DateTime",
  "Time",
  "Currency",
  "Percentage",
  "Email",
  "URL",
  "Phone",
  "Badge",
  "Tag",
  "Avatar",
  "Image",
  "Icon",
  "Progress",
  "Rating",
  "Color",
  "JSON",
  "Code",
  "Markdown",
  "HTML",
  "Custom",
]

const api = [
  { prop: "data", type: "Record<string, unknown>", notes: "Input object" },
  { prop: "schema", type: "RenderSchema", notes: "Field config map" },
  { prop: "layout", type: "\"inline\" | \"stacked\" | \"grid\" | \"table\"", notes: "Layout mode" },
  { prop: "columns", type: "number", notes: "Grid column count" },
  { prop: "showLabels", type: "boolean", notes: "Toggle labels" },
  { prop: "renderers", type: "RendererMap", notes: "Override field types" },
]

export default function GenericRendererDocs() {
  return (
    <DocsPageLayout
      title="Generic Renderer"
      description="A schema-to-UI mapping system for consistent data display across your application."
      quickstartCommand="npx shadcn@latest add https://gen-ui-eta-two.vercel.app/r/generic-renderer"
      lead={(
        <Alert className="bg-emerald-500/10 border-emerald-500/20 text-emerald-200">
          <Info className="h-4 w-4 stroke-emerald-400" />
          <AlertTitle>Internal Core</AlertTitle>
          <AlertDescription>
            This system is used internally by Generic Form and Generic Table but can also be used independently for detail views.
          </AlertDescription>
        </Alert>
      )}
      api={api}
      prev={{ href: "/docs/systems/generic-table", label: "Generic Table" }}
      next={{ href: "/docs/systems/generic-grid", label: "Generic Grid" }}
    >
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">Why Use Generic Renderer?</h2>
        <p>
          Formatting dates, currencies, and complex types repeatedly leads to UI inconsistency. Generic Renderer centralizes these
          formatting rules into a single schema-driven component.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">Supported Types</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {supportedTypes.map((type) => (
            <div key={type} className="px-3 py-2 rounded border border-white/10 bg-white/5 text-sm font-medium text-white/80">
              {type}
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">Usage</h2>
        <div className="relative rounded-lg bg-zinc-950 p-6 border border-white/5 font-mono">
          <pre className="text-sm overflow-x-auto text-white/80">
            <code>{`import { GenericRenderer } from "@/components/systems/generic-renderer/generic-renderer"

const user = {
  name: "John Doe",
  balance: 1250.5,
  joined: "2024-01-20T10:00:00Z",
  status: "active",
}

export function UserProfile() {
  return (
    <GenericRenderer
      data={user}
      schema={{
        name: { key: "name", type: "text", label: "Full Name" },
        balance: {
          key: "balance",
          type: "currency",
          label: "Balance",
          format: { currency: "EUR" },
        },
        joined: { key: "joined", type: "date", label: "Member Since" },
        status: { key: "status", type: "badge", label: "Status" },
      }}
      layout="grid"
      columns={2}
      showLabels
    />
  )
}`}</code>
          </pre>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">Custom Renderers</h2>
        <p>
          Provide <code>renderers</code> to override a field type with a custom component.
        </p>
        <div className="relative rounded-lg bg-zinc-950 p-6 border border-white/5 font-mono">
          <pre className="text-sm overflow-x-auto text-white/80">
            <code>{`<GenericRenderer
  data={user}
  schema={{ status: { key: "status", type: "badge" } }}
  renderers={{
    badge: ({ value }) => (
      <span className={value === "active" ? "text-emerald-400" : "text-muted-foreground"}>
        {String(value)}
      </span>
    ),
  }}
/>`}</code>
          </pre>
        </div>
      </section>
    </DocsPageLayout>
  )
}
