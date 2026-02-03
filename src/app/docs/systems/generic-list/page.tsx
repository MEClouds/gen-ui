import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { DocsPageLayout } from "@/components/docs/page-layout"
import { Info } from "lucide-react"

const api = [
  { prop: "data", type: "T[]", notes: "Items must include id" },
  { prop: "schema", type: "ListSchema", notes: "Primary/secondary/meta mapping" },
  { prop: "selectable", type: "\"none\" | \"single\" | \"multiple\"", notes: "Selection mode" },
  { prop: "variant", type: "\"default\" | \"card\" | \"compact\" | \"separated\"", notes: "Visual style" },
  { prop: "dividers", type: "boolean", notes: "Show separators" },
  { prop: "renderItem", type: "(props) => ReactNode", notes: "Custom item renderer" },
  { prop: "virtualized / estimatedItemHeight", type: "boolean / number", notes: "Reserved for future support" },
]

export default function GenericListDocs() {
  return (
    <DocsPageLayout
      title="Generic List"
      description="Schema-aware list system with selection, keyboard navigation, and accessible defaults."
      quickstartCommand="npx shadcn@latest add https://gen-ui-eta-two.vercel.app/r/generic-list"
      lead={(
        <Alert className="bg-sky-500/10 border-sky-500/20 text-sky-200">
          <Info className="h-4 w-4 stroke-sky-400" />
          <AlertTitle>Note</AlertTitle>
          <AlertDescription>
            Virtualization props are included for forward compatibility, but virtualization is not implemented in this version.
          </AlertDescription>
        </Alert>
      )}
      api={api}
      prev={{ href: "/docs/systems/generic-grid", label: "Generic Grid" }}
      next={{ href: "/docs/systems/action", label: "Action System" }}
    >
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">Features</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Schema-Based:</strong> Define primary, secondary, meta, and trailing fields.</li>
          <li><strong>Selection:</strong> Single or multi-select with built-in checkboxes.</li>
          <li><strong>Keyboard Navigation:</strong> Arrow key navigation with selection support.</li>
          <li><strong>Variants:</strong> Default, card, compact, and separated styles.</li>
          <li><strong>Empty/Loading States:</strong> Defaults included, override as needed.</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">Basic Usage</h2>
        <div className="relative rounded-lg bg-zinc-950 p-6 border border-white/5 font-mono">
          <pre className="text-sm overflow-x-auto text-white/80">
            <code>{`import { GenericList } from "@/components/systems/generic-list/generic-list"

const schema = {
  primary: "name",
  secondary: "email",
  avatar: "avatarUrl",
  trailing: { key: "status", type: "badge" },
}

<GenericList
  data={users}
  schema={schema}
  selectable="multiple"
  onItemClick={(user) => console.log(user)}
/>`}</code>
          </pre>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">Custom Field Rendering</h2>
        <p>Use field <code>render</code> to customize output per field.</p>
        <div className="relative rounded-lg bg-zinc-950 p-6 border border-white/5 font-mono">
          <pre className="text-sm overflow-x-auto text-white/80">
            <code>{`const schema = {
  primary: {
    key: "name",
    render: (value) => <strong>{String(value)}</strong>,
  },
  secondary: "email",
  meta: [{ key: "lastSeen", type: "date" }],
}`}</code>
          </pre>
        </div>
      </section>
    </DocsPageLayout>
  )
}
