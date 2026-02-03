import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { DocsPageLayout } from "@/components/docs/page-layout"
import { Info } from "lucide-react"

const api = [
  { prop: "schema", type: "Zod object", notes: "Validation + inference" },
  { prop: "fields", type: "Field config map", notes: "Controls inputs and labels" },
  { prop: "onSubmit", type: "(values) => void", notes: "Submit handler" },
  { prop: "layout", type: "FormLayout", notes: "Columns, gaps, sections" },
  { prop: "actions", type: "FormAction[]", notes: "Extra buttons" },
  { prop: "showSubmit / showReset", type: "boolean", notes: "Toggle default actions" },
  { prop: "renderField", type: "(props) => ReactNode", notes: "Override rendering" },
]

export default function GenericFormDocs() {
  return (
    <DocsPageLayout
      title="Generic Form"
      description="A schema-driven form system built on React Hook Form and Zod."
      quickstartCommand="npx shadcn@latest add https://gen-ui-eta-two.vercel.app/r/generic-form"
      lead={(
        <Alert className="bg-violet-500/10 border-violet-500/20 text-violet-200">
          <Info className="h-4 w-4 stroke-violet-400" />
          <AlertTitle>Requirement</AlertTitle>
          <AlertDescription>
            This system requires <code>react-hook-form</code>, <code>zod</code>, and <code>@hookform/resolvers</code>.
          </AlertDescription>
        </Alert>
      )}
      api={api}
      prev={{ href: "/docs/installation", label: "Installation" }}
      next={{ href: "/docs/systems/generic-table", label: "Generic Table" }}
    >
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">Features</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Type-Safe:</strong> Full TypeScript inference via Zod schemas.</li>
          <li><strong>Layout Management:</strong> Grid layouts, sections, and responsive column spans.</li>
          <li><strong>Conditional Logic:</strong> Hide/disable fields based on other values.</li>
          <li><strong>Field Registry:</strong> Add custom field renderers globally.</li>
          <li><strong>Optimized Renders:</strong> Field-level re-renders using <code>useWatch</code>.</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">Basic Usage</h2>
        <div className="relative rounded-lg bg-zinc-950 p-6 border border-white/5 font-mono">
          <pre className="text-sm overflow-x-auto text-white/80">
            <code>{`import { GenericForm } from "@/components/systems/generic-form/generic-form"
import { z } from "zod"

const schema = z.object({
  username: z.string().min(3),
  email: z.string().email(),
  role: z.enum(["admin", "user"]),
})

export function MyForm() {
  return (
    <GenericForm
      schema={schema}
      onSubmit={(data) => console.log(data)}
      fields={{
        username: { type: "text", label: "Username" },
        email: { type: "email", label: "Email" },
        role: {
          type: "select",
          label: "Role",
          options: [
            { label: "Admin", value: "admin" },
            { label: "User", value: "user" },
          ],
        },
      }}
    />
  )
}`}</code>
          </pre>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">Layout And Sections</h2>
        <p>Use <code>layout</code> to control columns, spacing, and optional sections.</p>
        <div className="relative rounded-lg bg-zinc-950 p-6 border border-white/5 font-mono">
          <pre className="text-sm overflow-x-auto text-white/80">
            <code>{`<GenericForm
  schema={schema}
  onSubmit={onSubmit}
  layout={{
    columns: { base: 1, md: 2 },
    gap: "lg",
    sections: [
      {
        id: "profile",
        title: "Profile",
        description: "Public info",
        fields: ["username", "email"],
      },
      {
        id: "permissions",
        title: "Permissions",
        fields: ["role"],
      },
    ],
  }}
  fields={{
    username: { type: "text", label: "Username" },
    email: { type: "email", label: "Email" },
    role: { type: "select", label: "Role", options: roleOptions },
  }}
/>`}</code>
          </pre>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">Conditional Logic</h2>
        <p>Use <code>hidden</code>, <code>disabledWhen</code>, and <code>dependsOn</code> to respond to other fields.</p>
        <div className="relative rounded-lg bg-zinc-950 p-6 border border-white/5 font-mono">
          <pre className="text-sm overflow-x-auto text-white/80">
            <code>{`fields={{
  role: {
    type: "select",
    label: "Role",
    options: roleOptions,
  },
  adminCode: {
    type: "text",
    label: "Admin Code",
    dependsOn: "role",
    hidden: (values) => values.role !== "admin",
    disabledWhen: (values) => values.role !== "admin",
  },
}}`}</code>
          </pre>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">Custom Fields</h2>
        <p>Use <code>type: "custom"</code> to render anything while still receiving form state.</p>
        <div className="relative rounded-lg bg-zinc-950 p-6 border border-white/5 font-mono">
          <pre className="text-sm overflow-x-auto text-white/80">
            <code>{`fields={{
  headline: {
    type: "custom",
    label: "Headline",
    render: ({ value, onChange }) => (
      <input
        value={(value as string) ?? ""}
        onChange={(e) => onChange(e.target.value)}
      />
    ),
  },
}}`}</code>
          </pre>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">Actions</h2>
        <p>Provide <code>actions</code> to add additional buttons or override the default submit/reset behavior.</p>
        <div className="relative rounded-lg bg-zinc-950 p-6 border border-white/5 font-mono">
          <pre className="text-sm overflow-x-auto text-white/80">
            <code>{`<GenericForm
  schema={schema}
  onSubmit={onSubmit}
  actions={[
    { id: "save", label: "Save", type: "submit", intent: "primary" },
    { id: "reset", label: "Reset", type: "reset" },
    { id: "preview", label: "Preview", type: "button", onClick: openPreview },
  ]}
  fields={fields}
/>`}</code>
          </pre>
        </div>
      </section>
    </DocsPageLayout>
  )
}
