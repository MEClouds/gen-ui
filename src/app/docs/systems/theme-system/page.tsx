import { DocsPageLayout } from "@/components/docs/page-layout"

const api = [
  { prop: "ThemeProvider", type: "component", notes: "Theme context + body token wiring" },
  { prop: "ThemeSwitcher", type: "component", notes: "Dropdown to switch themes" },
  { prop: "ThemeName", type: "type", notes: "system | light | dark | paper | paper-dark | orchid | orchid-dark" },
]

export default function ThemeSystemDocs() {
  return (
    <DocsPageLayout
      title="Theme System"
      description="Theme provider + switcher wired for tweakcn token sets with local persistence."
      quickstartCommand="npx shadcn@latest add https://gen-ui-eta-two.vercel.app/r/theme-system"
      api={api}
      prev={{ href: "/docs/systems/action", label: "Action System" }}
      next={{ href: "/docs/systems/motion", label: "Motion System" }}
    >
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">Usage</h2>
        <div className="rounded-lg border border-white/10 bg-zinc-950 p-4 font-mono text-xs text-white/80">
          <pre>{`import { ThemeProvider, ThemeSwitcher } from "@/components/systems/theme/theme-system"

export function AppShell({ children }) {
  return (
    <ThemeProvider defaultTheme="system">
      <header className="flex items-center justify-between">
        <h1 className="text-lg font-semibold">GenUI</h1>
        <ThemeSwitcher />
      </header>
      {children}
    </ThemeProvider>
  )
}`}</pre>
        </div>
      </section>
    </DocsPageLayout>
  )
}
