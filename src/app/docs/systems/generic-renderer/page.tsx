import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Info } from "lucide-react"

export default function GenericRendererDocs() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div className="space-y-2">
        <h1 className="scroll-m-20 text-4xl font-bold tracking-tight text-white" style={{ fontFamily: 'var(--font-space)' }}>
          Generic Renderer
        </h1>
        <p className="text-lg text-white/50" style={{ fontFamily: 'var(--font-space)' }}>
          A schema-to-UI mapping system for consistent data display across your application.
        </p>
      </div>

      <Alert className="bg-emerald-500/10 border-emerald-500/20 text-emerald-200">
        <Info className="h-4 w-4 stroke-emerald-400" />
        <AlertTitle>Internal Core</AlertTitle>
        <AlertDescription>
          This system is used internally by Generic Form and Generic Table but can also be used independently for detail views.
        </AlertDescription>
      </Alert>

      <div className="prose prose-invert max-w-none text-white/70 space-y-8 font-sans">
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-white">Why use Generic Renderer?</h2>
          <p>
            Formatting dates, currencies, and complex types repeatedly leads to UI inconsistency. Generic Renderer centralizes these formatting rules into a single schema-driven component.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-white">Supported Types</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              "Text", "Number", "Boolean", "Date", "DateTime", "Time", 
              "Currency", "Percentage", "Email", "URL", "Phone", "Badge", 
              "Avatar", "Image", "Progress", "Rating", "Color", "JSON"
            ].map(type => (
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
              <code>{`import { GenericRenderer } from "@/components/systems/generic-renderer"

const user = {
  name: "John Doe",
  balance: 1250.50,
  joined: "2024-01-20T10:00:00Z",
  status: "active"
}

export function UserProfile() {
  return (
    <GenericRenderer
      data={user}
      schema={{
        name: { key: 'name', type: 'text', label: 'Full Name' },
        balance: { 
          key: 'balance', 
          type: 'currency', 
          label: 'Balance',
          format: { currency: 'EUR' }
        },
        joined: { key: 'joined', type: 'date', label: 'Member Since' },
        status: { key: 'status', type: 'badge', label: 'Status' },
      }}
      layout="grid"
      columns={2}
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
