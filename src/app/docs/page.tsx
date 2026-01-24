import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function DocsPage() {
  return (
    <div className="space-y-6 max-w-3xl">
      <div className="space-y-2">
        <h1 className="scroll-m-20 text-4xl font-bold tracking-tight text-white" style={{ fontFamily: 'var(--font-space)' }}>
          Introduction
        </h1>
        <p className="text-lg text-white/50" style={{ fontFamily: 'var(--font-space)' }}>
          Welcome to GenUI — a registry-based UI infrastructure for high-performance React applications.
        </p>
      </div>

      <div className="prose prose-invert max-w-none text-white/70 space-y-4 font-sans">
        <p>
          GenUI is not a component library in the traditional sense. It's a set of <strong>systems</strong> designed to be copied into your project, giving you full control over the implementation while providing sensible, battle-tested defaults.
        </p>
        
        <h2 className="text-2xl font-semibold text-white mt-8 mb-4">Core Philosophy</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Local-First:</strong> All code lives in your project. No hidden logic in <code>node_modules</code>.</li>
          <li><strong>System-Based:</strong> We focus on larger patterns like forms, tables, and layouts rather than just buttons and inputs.</li>
          <li><strong>Shadcn Integrated:</strong> Built on top of Shadcn UI primitives for styling and accessibility.</li>
          <li><strong>Type-Safe:</strong> Built with TypeScript and Zod from the ground up.</li>
        </ul>

        <div className="mt-12 p-6 rounded-lg border border-white/10 bg-white/5">
          <h3 className="text-xl font-semibold text-white mb-2">Ready to start?</h3>
          <p className="mb-6">Follow the installation guide to add GenUI to your project.</p>
          <Link href="/docs/installation">
            <Button className="bg-white text-black hover:bg-white/90">
              Installation
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
