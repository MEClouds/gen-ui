import { DocsPageLayout } from "@/components/docs/page-layout"

const api = [
  { prop: "sidebarPosition", type: "\"left\" | \"right\"", notes: "Sidebar placement" },
  { prop: "defaultSidebarState", type: "\"expanded\" | \"collapsed\" | \"hidden\"", notes: "Initial sidebar state" },
  { prop: "sidebarState", type: "SidebarState", notes: "Controlled state" },
  { prop: "onSidebarStateChange", type: "(state) => void", notes: "Change handler" },
  { prop: "headerVariant", type: "\"default\" | \"sticky\" | \"fixed\"", notes: "Header behavior" },
  { prop: "AppLayout.Main.padding", type: "\"none\" | \"sm\" | \"md\" | \"lg\" | \"xl\"", notes: "Content padding" },
  { prop: "AppLayout.Main.maxWidth", type: "\"sm\" | \"md\" | \"lg\" | \"xl\" | \"2xl\" | \"full\" | \"none\"", notes: "Content width" },
]

export default function AppLayoutDocs() {
  return (
    <DocsPageLayout
      title="App Layout"
      description="Standardized application shell with responsive sidebar, header, and content area."
      quickstartCommand="npx shadcn@latest add https://gen-ui-eta-two.vercel.app/r/app-layout"
      api={api}
      prev={{ href: "/docs/systems/action", label: "Action System" }}
      next={{ href: "/docs/systems/state-boundary", label: "State Boundary" }}
    >
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">Overview</h2>
        <p>
          App Layout is a compound-component system that gives you a production-ready shell. It handles sidebar collapse,
          mobile sheet behavior, and consistent spacing across pages.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">Basic Usage</h2>
        <div className="relative rounded-lg bg-zinc-950 p-6 border border-white/5 font-mono">
          <pre className="text-sm overflow-x-auto text-white/80">
            <code>{`import { AppLayout } from "@/components/systems/app-layout/app-layout"

<AppLayout>
  <AppLayout.Header>
    <Logo />
    <UserMenu />
  </AppLayout.Header>

  <AppLayout.Sidebar
    header={<SidebarHeader />}
    footer={<SidebarFooter />}
  >
    <Navigation />
  </AppLayout.Sidebar>

  <AppLayout.Main padding="lg" maxWidth="xl" centered>
    <Dashboard />
  </AppLayout.Main>
</AppLayout>`}</code>
          </pre>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">Controlling Sidebar State</h2>
        <p>Use controlled state when you want to manage sidebar behavior externally.</p>
        <div className="relative rounded-lg bg-zinc-950 p-6 border border-white/5 font-mono">
          <pre className="text-sm overflow-x-auto text-white/80">
            <code>{`const [sidebarState, setSidebarState] = useState("expanded")

<AppLayout
  sidebarState={sidebarState}
  onSidebarStateChange={setSidebarState}
  sidebarPosition="left"
  collapseBreakpoint="lg"
>
  ...
</AppLayout>`}</code>
          </pre>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">Mobile Behavior</h2>
        <p>
          When the viewport is below <code>collapseBreakpoint</code>, the sidebar becomes a sheet. The header automatically renders
          a menu toggle button.
        </p>
      </section>
    </DocsPageLayout>
  )
}
