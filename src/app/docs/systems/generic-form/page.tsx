import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Info } from "lucide-react"

export default function GenericFormDocs() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div className="space-y-2">
        <h1 className="scroll-m-20 text-4xl font-bold tracking-tight text-white" style={{ fontFamily: 'var(--font-space)' }}>
          Generic Form
        </h1>
        <p className="text-lg text-white/50" style={{ fontFamily: 'var(--font-space)' }}>
          A schema-driven form system built on top of React Hook Form and Zod.
        </p>
      </div>

      <Alert className="bg-violet-500/10 border-violet-500/20 text-violet-200">
        <Info className="h-4 w-4 stroke-violet-400" />
        <AlertTitle>Requirement</AlertTitle>
        <AlertDescription>
          This system requires <code>react-hook-form</code>, <code>zod</code>, and <code>@hookform/resolvers</code>.
        </AlertDescription>
      </Alert>

      <div className="prose prose-invert max-w-none text-white/70 space-y-8 font-sans">
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-white">Features</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Type-Safe:</strong> Full TypeScript support with Zod schema inference.</li>
            <li><strong>Layout Management:</strong> Multi-column layouts, sections, and responsive grids.</li>
            <li><strong>Conditional Logic:</strong> Field visibility and state based on other field values.</li>
            <li><strong>Field Registry:</strong> Extensible system to add custom field renderers globally.</li>
            <li><strong>Performance:</strong> Granular re-renders using <code>useWatch</code> at the field level.</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-white">Usage</h2>
          <div className="relative rounded-lg bg-zinc-950 p-6 border border-white/5 font-mono">
            <pre className="text-sm overflow-x-auto text-white/80">
              <code>{`import { GenericForm } from "@/components/systems/generic-form"
import { z } from "zod"

const schema = z.object({
  username: z.string().min(3),
  email: z.string().email(),
  role: z.enum(["admin", "user"])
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
            { label: "User", value: "user" }
          ]
        }
      }}
    />
  )
}`}</code>
            </pre>
          </div>
        </section>
      </div>
    </div>
  )
}
