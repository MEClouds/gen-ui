import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Zap } from "lucide-react"

export default function ActionSystemDocs() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div className="space-y-2">
        <h1 className="scroll-m-20 text-4xl font-bold tracking-tight text-white" style={{ fontFamily: 'var(--font-space)' }}>
          Action System
        </h1>
        <p className="text-lg text-white/50" style={{ fontFamily: 'var(--font-space)' }}>
          An intent-based system for handling user interactions, commands, and side effects.
        </p>
      </div>

      <Alert className="bg-amber-500/10 border-amber-500/20 text-amber-200">
        <Zap className="h-4 w-4 stroke-amber-400" />
        <AlertTitle>Action Pattern</AlertTitle>
        <AlertDescription>
          Separating the <em>intent</em> (what to do) from the <em>trigger</em> (how it's done) allows for high reusability across menus, shortcuts, and buttons.
        </AlertDescription>
      </Alert>

      <div className="prose prose-invert max-w-none text-white/70 space-y-8 font-sans">
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-white">How it works</h2>
          <p>
            An <code>Action</code> is a plain object describing a task. It can be triggered by a <code>Button</code>, a <code>Keydown</code> event, or an <code>Item</code> in a dropdown menu.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-white">Usage</h2>
          <div className="relative rounded-lg bg-zinc-950 p-6 border border-white/5 font-mono">
            <pre className="text-sm overflow-x-auto text-white/80">
              <code>{`const deleteAction: Action = {
  id: "delete-user",
  label: "Delete User",
  icon: <TrashIcon />,
  intent: "danger",
  shortcut: "meta+backspace",
  handler: async ({ id }) => {
    await api.users.delete(id)
    toast.success("User deleted")
  }
}

// Integrated with UI
<ActionButton action={deleteAction} params={{ id: "123" }} />
<ActionMenuItem action={deleteAction} params={{ id: "123" }} />`}</code>
            </pre>
          </div>
        </section>
      </div>
    </div>
  )
}
