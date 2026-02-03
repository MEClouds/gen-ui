import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { DocsPageLayout } from "@/components/docs/page-layout"
import { Info } from "lucide-react"

const api = [
  { prop: "data", type: "T[]", notes: "Rows must include id" },
  { prop: "columns", type: "ColumnDef[]", notes: "Headers, accessors, renderers" },
  { prop: "sortable", type: "boolean", notes: "Client-side sorting" },
  { prop: "paginated", type: "boolean", notes: "Enable pagination" },
  { prop: "selectable", type: "\"none\" | \"single\" | \"multiple\"", notes: "Selection mode" },
  { prop: "expandable", type: "boolean", notes: "Enable expanded rows" },
  { prop: "renderExpandedRow", type: "(row) => ReactNode", notes: "Expanded row renderer" },
]

export default function GenericTableDocs() {
  return (
    <DocsPageLayout
      title="Generic Table"
      description="A polymorphic data table system with sorting, pagination, and row-level interactivity."
      quickstartCommand="npx shadcn@latest add https://gen-ui-eta-two.vercel.app/r/generic-table"
      lead={(
        <Alert className="bg-cyan-500/10 border-cyan-500/20 text-cyan-200">
          <Info className="h-4 w-4 stroke-cyan-400" />
          <AlertTitle>Requirement</AlertTitle>
          <AlertDescription>
            This system requires <code>lucide-react</code> and shadcn/ui table primitives.
          </AlertDescription>
        </Alert>
      )}
      api={api}
      prev={{ href: "/docs/systems/generic-form", label: "Generic Form" }}
      next={{ href: "/docs/systems/generic-renderer", label: "Generic Renderer" }}
    >
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">Features</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Polymorphic Cells:</strong> Render any component within table cells.</li>
          <li><strong>Sorting:</strong> Built-in client-side sorting with custom sort functions.</li>
          <li><strong>Pagination:</strong> Controlled or uncontrolled pagination state.</li>
          <li><strong>Selection:</strong> Single or multi-row selection with checkboxes.</li>
          <li><strong>Expandable Rows:</strong> Render detail rows per record.</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">Basic Usage</h2>
        <div className="relative rounded-lg bg-zinc-950 p-6 border border-white/5 font-mono">
          <pre className="text-sm overflow-x-auto text-white/80">
            <code>{`import { GenericTable } from "@/components/systems/generic-table/generic-table"

const columns = [
  {
    id: "name",
    header: "Name",
    accessorKey: "name",
    sortable: true,
  },
  {
    id: "status",
    header: "Status",
    accessorKey: "status",
    cell: ({ row }) => (
      <Badge variant={row.status === "active" ? "default" : "secondary"}>
        {row.status}
      </Badge>
    ),
  },
]

export function UserTable({ users }) {
  return (
    <GenericTable
      data={users}
      columns={columns}
      sortable
      onRowClick={(row) => console.log(row)}
    />
  )
}`}</code>
          </pre>
        </div>
        <p>
          Rows must include an <code>id</code> field. The table uses it for selection, expansion, and row keys.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">Controlled Sorting And Pagination</h2>
        <div className="relative rounded-lg bg-zinc-950 p-6 border border-white/5 font-mono">
          <pre className="text-sm overflow-x-auto text-white/80">
            <code>{`const [sort, setSort] = useState(null)
const [pagination, setPagination] = useState({ page: 1, pageSize: 20, total: 0, totalPages: 0 })

<GenericTable
  data={rows}
  columns={columns}
  sortable
  sort={sort}
  onSortChange={setSort}
  paginated
  pagination={pagination}
  onPaginationChange={setPagination}
/>`}</code>
          </pre>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">Selection And Expansion</h2>
        <div className="relative rounded-lg bg-zinc-950 p-6 border border-white/5 font-mono">
          <pre className="text-sm overflow-x-auto text-white/80">
            <code>{`<GenericTable
  data={rows}
  columns={columns}
  selectable="multiple"
  expandable
  renderExpandedRow={(row) => <UserDetails user={row} />}
/>`}</code>
          </pre>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">Filtering</h2>
        <p>
          Filtering UI is intentionally external. Filter your data upstream and pass the filtered array into <code>data</code>.
        </p>
      </section>
    </DocsPageLayout>
  )
}
