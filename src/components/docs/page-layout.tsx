import Link from "next/link"

export interface ApiRow {
  prop: string
  type: string
  notes?: string
}

export interface DocsNavLink {
  href: string
  label: string
}

export interface DocsPageLayoutProps {
  title: string
  description: string
  quickstartCommand?: string
  quickstartHref?: string
  quickstartLabel?: string
  lead?: React.ReactNode
  children: React.ReactNode
  api?: ApiRow[]
  prev?: DocsNavLink
  next?: DocsNavLink
  endLabel?: string
}

export function DocsPageLayout({
  title,
  description,
  quickstartCommand,
  quickstartHref = "/docs/installation",
  quickstartLabel = "Installation",
  lead,
  children,
  api,
  prev,
  next,
  endLabel,
}: DocsPageLayoutProps) {
  return (
    <div className="space-y-6 max-w-4xl">
      <div className="space-y-2">
        <h1
          className="scroll-m-20 text-4xl font-bold tracking-tight text-white"
          style={{ fontFamily: "var(--font-space)" }}
        >
          {title}
        </h1>
        <p className="text-lg text-white/50" style={{ fontFamily: "var(--font-space)" }}>
          {description}
        </p>
      </div>

      {lead}

      <div className="prose prose-invert max-w-none text-white/70 space-y-8 font-sans">
        {quickstartCommand && (
          <section className="space-y-3">
            <h2 className="text-2xl font-semibold text-white">Quickstart</h2>
            <ol className="list-decimal pl-6 space-y-2">
              <li>
                Ensure the registry is set up in{" "}
                <Link href={quickstartHref} className="text-white underline">
                  {quickstartLabel}
                </Link>.
              </li>
              <li>Run the registry command:</li>
            </ol>
            <div className="rounded-lg bg-zinc-950 p-4 border border-white/5 font-mono">
              <pre className="text-sm text-fuchsia-400">
                <code>{quickstartCommand}</code>
              </pre>
            </div>
          </section>
        )}

        {children}

        {api && api.length > 0 && (
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-white">API Reference</h2>
            <div className="overflow-hidden rounded-lg border border-white/10">
              <table className="w-full text-left text-sm">
                <thead className="bg-white/5 text-white">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Prop</th>
                    <th className="px-4 py-3 font-semibold">Type</th>
                    <th className="px-4 py-3 font-semibold">Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {api.map((row) => (
                    <tr key={row.prop}>
                      <td className="px-4 py-3 font-medium text-white">{row.prop}</td>
                      <td className="px-4 py-3 text-white/60">{row.type}</td>
                      <td className="px-4 py-3 text-white/60">{row.notes ?? ""}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {(prev || next || endLabel) && (
          <section className="border-t border-white/10 pt-6 flex items-center justify-between">
            {prev ? (
              <Link href={prev.href} className="text-sm text-white/70 hover:text-white underline">
                ← Previous: {prev.label}
              </Link>
            ) : (
              <span />
            )}

            {next ? (
              <Link href={next.href} className="text-sm text-white/70 hover:text-white underline">
                Next: {next.label} →
              </Link>
            ) : (
              <span className="text-sm text-white/40">{endLabel}</span>
            )}
          </section>
        )}
      </div>
    </div>
  )
}
