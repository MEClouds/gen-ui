import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { DocsPageLayout } from "@/components/docs/page-layout"
import { Zap } from "lucide-react"

const api = [
  { prop: "ActionDef.id", type: "string", notes: "Unique ID" },
  { prop: "ActionDef.label", type: "string", notes: "Display label" },
  { prop: "ActionDef.run", type: "() => Promise<void> | void", notes: "Action handler" },
  { prop: "ActionDef.intent", type: "\"primary\" | \"secondary\" | \"danger\"", notes: "Visual intent" },
  { prop: "ActionDef.confirm", type: "ActionConfirmation", notes: "Confirmation dialog config" },
  { prop: "ActionMenu.actions", type: "ActionDef[]", notes: "Menu items" },
  { prop: "ActionBar.actions", type: "ActionDef[]", notes: "Toolbar actions" },
]

export default function ActionSystemDocs() {
  return (
    <DocsPageLayout
      title="Action System"
      description="An intent-based system for handling user interactions, commands, and side effects."
      quickstartCommand="npx shadcn@latest add https://gen-ui-eta-two.vercel.app/r/action-system"
      lead={(
        <Alert className="bg-amber-500/10 border-amber-500/20 text-amber-200">
          <Zap className="h-4 w-4 stroke-amber-400" />
          <AlertTitle>Action Pattern</AlertTitle>
          <AlertDescription>
            Separating the <em>intent</em> (what to do) from the <em>trigger</em> (how it is done) allows actions to be reused across buttons,
            menus, and toolbars.
          </AlertDescription>
        </Alert>
      )}
      api={api}
      prev={{ href: "/docs/systems/generic-list", label: "Generic List" }}
      next={{ href: "/docs/systems/app-layout", label: "App Layout" }}
    >
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">Core Pieces</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>ActionDef:</strong> A plain object that describes the label, intent, and handler.</li>
          <li><strong>ActionButton:</strong> Renders an action as a button with loading and confirm support.</li>
          <li><strong>ActionMenu:</strong> Renders actions inside a dropdown with grouping and shortcuts.</li>
          <li><strong>ActionBar:</strong> A toolbar with overflow management.</li>
          <li><strong>ActionProvider:</strong> Optional context for centralizing execution.</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">Usage</h2>
        <div className="relative rounded-lg bg-zinc-950 p-6 border border-white/5 font-mono">
          <pre className="text-sm overflow-x-auto text-white/80">
            <code>{`import {
  ActionBar,
  ActionButton,
  ActionMenu,
  defineAction,
} from "@/components/systems/action/action-system"

const deleteAction = defineAction({
  id: "delete-user",
  label: "Delete",
  intent: "danger",
  shortcut: "meta+backspace",
  confirm: {
    title: "Delete user?",
    description: "This action cannot be undone.",
    destructive: true,
  },
  run: async () => {
    await api.users.delete("123")
  },
})

const actions = [
  deleteAction,
  { id: "edit", label: "Edit", run: () => openEdit() },
]

<ActionBar actions={actions} />
<ActionMenu actions={actions} />
<ActionButton action={deleteAction} />`}</code>
          </pre>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">Grouping And Ordering</h2>
        <p>Use <code>group</code> and <code>order</code> to control menu sections and action priority.</p>
        <div className="relative rounded-lg bg-zinc-950 p-6 border border-white/5 font-mono">
          <pre className="text-sm overflow-x-auto text-white/80">
            <code>{`const actions = [
  { id: "edit", label: "Edit", group: "primary", order: 1, run: onEdit },
  { id: "archive", label: "Archive", group: "secondary", order: 2, run: onArchive },
  { id: "delete", label: "Delete", group: "danger", order: 3, intent: "danger", run: onDelete },
]

<ActionMenu actions={actions} />`}</code>
          </pre>
        </div>
      </section>
    </DocsPageLayout>
  )
}
