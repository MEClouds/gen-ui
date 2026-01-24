import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Info } from "lucide-react"

export default function GenericTableDocs() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div className="space-y-2">
        <h1 className="scroll-m-20 text-4xl font-bold tracking-tight text-white" style={{ fontFamily: 'var(--font-space)' }}>
          Generic Table
        </h1>
        <p className="text-lg text-white/50" style={{ fontFamily: 'var(--font-space)' }}>
          A polymophic data table system with server-side support and client-side interactivity.
        </p>
      </div>

      <Alert className="bg-cyan-500/10 border-cyan-500/20 text-cyan-200">
        <Info className="h-4 w-4 stroke-cyan-400" />
        <AlertTitle>Requirement</AlertTitle>
        <AlertDescription>
          This system requires <code>@tanstack/react-table</code> and <code>lucide-react</code>.
        </AlertDescription>
      </Alert>

      <div className="prose prose-invert max-w-none text-white/70 space-y-8 font-sans">
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-white">Features</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Polymorphic Cells:</strong> Render any component within table cells.</li>
            <li><strong>Actions Integration:</strong> Inline row actions and bulk actions.</li>
            <li><strong>Pagination & Sorting:</strong> Built-in support for local and remote data.</li>
            <li><strong>Selection:</strong> Individual and bulk row selection.</li>
            <li><strong>Expandable Rows:</strong> Support for nested data views.</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-white">Usage</h2>
          <div className="relative rounded-lg bg-zinc-950 p-6 border border-white/5 font-mono">
            <pre className="text-sm overflow-x-auto text-white/80">
              <code>{`import { GenericTable } from "@/components/systems/generic-table"

const columns = [
  {
    header: "Name",
    accessorKey: "name",
  },
  {
    header: "Status",
    accessorKey: "status",
    cell: ({ row }) => (
      <Badge variant={row.original.status === 'active' ? 'success' : 'secondary'}>
        {row.original.status}
      </Badge>
    )
  }
]

export function UserTable({ users }) {
  return (
    <GenericTable
      columns={columns}
      data={users}
      onRowClick={(row) => console.log(row)}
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
