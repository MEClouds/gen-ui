import { ThemeProvider } from "../../../packages/systems/theme/theme-system"

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider className="min-h-screen bg-background text-foreground">
      {children}
    </ThemeProvider>
  )
}
