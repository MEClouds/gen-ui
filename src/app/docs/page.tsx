import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function DocsPage() {
  return (
    <div className="space-y-6 max-w-3xl">
      <div className="space-y-2">
        <h1 className="scroll-m-20 text-4xl font-bold tracking-tight text-white" style={{ fontFamily: "var(--font-space)" }}>
          Introduction
        </h1>
        <p className="text-lg text-white/50" style={{ fontFamily: "var(--font-space)" }}>
          Welcome to GenUI — a registry-based UI infrastructure for high-performance React applications.
        </p>
      </div>

      <div className="prose prose-invert max-w-none text-white/70 space-y-6 font-sans">
        <p>
          GenUI is not a component library in the traditional sense. It is a set of <strong>systems</strong> designed to be copied into your
          project, giving you full control over the implementation while providing sensible, battle-tested defaults.
        </p>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-white">Core Philosophy</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Local-First:</strong> All code lives in your project. No hidden logic in <code>node_modules</code>.</li>
            <li><strong>System-Based:</strong> We focus on larger patterns like forms, tables, and layouts rather than just buttons and inputs.</li>
            <li><strong>Composable:</strong> Systems are built on shadcn/ui primitives and can be customized without forking.</li>
            <li><strong>Type-Safe:</strong> Designed for TypeScript-first workflows with strong typing.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-white">Quickstart</h2>
          <ol className="list-decimal pl-6 space-y-2">
            <li>
              Start with the <Link href="/docs/installation" className="text-white underline">Installation</Link> guide.
            </li>
            <li>
              Add your first system:
              <div className="mt-2 rounded-lg bg-zinc-950 p-4 border border-white/5 font-mono">
                <pre className="text-sm text-fuchsia-400"><code>npx shadcn@latest add https://gen-ui-eta-two.vercel.app/r/generic-form</code></pre>
              </div>
            </li>
            <li>
              Follow the system docs for usage and configuration.
            </li>
          </ol>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-white">How The Docs Work</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Each system has a dedicated doc page with usage, configuration, and examples.</li>
            <li>All examples assume you have copied the system into <code>components/systems</code>.</li>
            <li>Use the registry URLs to pull the systems into your project with <code>shadcn</code>.</li>
          </ul>
        </section>

        <div className="mt-8 p-6 rounded-lg border border-white/10 bg-white/5">
          <h3 className="text-xl font-semibold text-white mb-2">Ready to start?</h3>
          <p className="mb-6">Follow the installation guide to add GenUI systems to your project.</p>
          <Link href="/docs/installation">
            <Button className="bg-white text-black hover:bg-white/90">
              Installation
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>

        <section className="border-t border-white/10 pt-6 flex items-center justify-between">
          <span className="text-sm text-white/40">You are at the start of the docs.</span>
          <Link href="/docs/installation" className="text-sm text-white/70 hover:text-white underline">
            Next: Installation →
          </Link>
        </section>
      </div>
    </div>
  )
}
