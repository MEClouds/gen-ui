import Link from "next/link"

export default function InstallationPage() {
  return (
    <div className="space-y-6 max-w-3xl">
      <div className="space-y-2">
        <h1 className="scroll-m-20 text-4xl font-bold tracking-tight text-white" style={{ fontFamily: "var(--font-space)" }}>
          Installation
        </h1>
        <p className="text-lg text-white/50" style={{ fontFamily: "var(--font-space)" }}>
          Add GenUI systems to your project using the registry.
        </p>
      </div>

      <div className="prose prose-invert max-w-none text-white/70 space-y-8 font-sans">
        <section className="space-y-4">
          <p>
            GenUI is registry-based. You do not install a package. Instead, you pull the system code into your app with the <code>shadcn</code> CLI.
            The files are copied into your project so you can customize them directly.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-white">1. Prerequisites</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>A Next.js project with Tailwind CSS.</li>
            <li>The shadcn/ui base initialized in your project.</li>
          </ul>
          <div className="relative rounded-lg bg-zinc-950 p-4 border border-white/5 font-mono">
            <pre className="text-sm text-emerald-400"><code>npx shadcn@latest init</code></pre>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-white">2. Add A System</h2>
          <p>Pull a system from the registry. Example: Generic Form.</p>
          <div className="relative rounded-lg bg-zinc-950 p-4 border border-white/5 font-mono">
            <pre className="text-sm text-fuchsia-400"><code>npx shadcn@latest add https://gen-ui-eta-two.vercel.app/r/generic-form</code></pre>
          </div>
          <p>
            This will add files under <code>components/systems</code> and wire up the required shadcn/ui primitives.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-white">3. If You Hit Peer Dependency Conflicts</h2>
          <p>Some ecosystems have strict peer deps. If you see install errors, enable legacy peer deps and retry:</p>
          <div className="relative rounded-lg bg-zinc-950 p-4 border border-white/5 font-mono">
            <pre className="text-sm text-emerald-400"><code>npm config set legacy-peer-deps true</code></pre>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-white">Registry Systems</h2>
          <div className="overflow-hidden rounded-lg border border-white/10">
            <table className="w-full text-left text-sm">
              <thead className="bg-white/5 text-white">
                <tr>
                  <th className="px-4 py-3 font-semibold">System</th>
                  <th className="px-4 py-3 font-semibold">Registry URL</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                <tr>
                  <td className="px-4 py-3 font-medium text-white">Generic Form</td>
                  <td className="px-4 py-3 text-white/50"><code className="font-mono">/r/generic-form</code></td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-white">Generic Table</td>
                  <td className="px-4 py-3 text-white/50"><code className="font-mono">/r/generic-table</code></td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-white">Generic Renderer</td>
                  <td className="px-4 py-3 text-white/50"><code className="font-mono">/r/generic-renderer</code></td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-white">Generic Grid</td>
                  <td className="px-4 py-3 text-white/50"><code className="font-mono">/r/generic-grid</code></td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-white">Generic List</td>
                  <td className="px-4 py-3 text-white/50"><code className="font-mono">/r/generic-list</code></td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-white">Action System</td>
                  <td className="px-4 py-3 text-white/50"><code className="font-mono">/r/action-system</code></td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-white">Theme System</td>
                  <td className="px-4 py-3 text-white/50"><code className="font-mono">/r/theme-system</code></td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-white">App Layout</td>
                  <td className="px-4 py-3 text-white/50"><code className="font-mono">/r/app-layout</code></td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-white">State Boundary</td>
                  <td className="px-4 py-3 text-white/50"><code className="font-mono">/r/state-boundary</code></td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-white">Motion System</td>
                  <td className="px-4 py-3 text-white/50"><code className="font-mono">/r/motion</code></td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-white">Storefront System</td>
                  <td className="px-4 py-3 text-white/50"><code className="font-mono">/r/storefront-system</code></td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-white">AI Chat System</td>
                  <td className="px-4 py-3 text-white/50"><code className="font-mono">/r/ai-chat-system</code></td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-white">Generic Catalog</td>
                  <td className="px-4 py-3 text-white/50"><code className="font-mono">/r/generic-catalog</code></td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-white">Generic PDP</td>
                  <td className="px-4 py-3 text-white/50"><code className="font-mono">/r/generic-pdp</code></td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-white">Generic Cart</td>
                  <td className="px-4 py-3 text-white/50"><code className="font-mono">/r/generic-cart</code></td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-white">Generic Checkout Flow</td>
                  <td className="px-4 py-3 text-white/50"><code className="font-mono">/r/generic-checkout-flow</code></td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-white">Generic Chat Shell</td>
                  <td className="px-4 py-3 text-white/50"><code className="font-mono">/r/generic-chat-shell</code></td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-white">Generic Message Renderer</td>
                  <td className="px-4 py-3 text-white/50"><code className="font-mono">/r/generic-message-renderer</code></td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-white">Generic Tool Call</td>
                  <td className="px-4 py-3 text-white/50"><code className="font-mono">/r/generic-tool-call</code></td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-white">Generic Stream State</td>
                  <td className="px-4 py-3 text-white/50"><code className="font-mono">/r/generic-stream-state</code></td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-white">Importing</h2>
          <p>After adding a system, import it from the generated path:</p>
          <div className="relative rounded-lg bg-zinc-950 p-4 border border-white/5 font-mono">
            <pre className="text-sm text-emerald-400"><code>{`import { GenericForm } from "@/components/systems/generic-form/generic-form"`}</code></pre>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-white">Quickstart</h2>
          <ol className="list-decimal pl-6 space-y-2">
            <li>Pick a system from the list above.</li>
            <li>Run the registry add command.</li>
            <li>Follow the system docs for configuration and examples.</li>
          </ol>
          <p>
            Suggested next stop: <Link href="/docs/systems/generic-form" className="text-white underline">Generic Form</Link>.
          </p>
        </section>

        <section className="border-t border-white/10 pt-6 flex items-center justify-between">
          <Link href="/docs" className="text-sm text-white/70 hover:text-white underline">
            ← Previous: Introduction
          </Link>
          <Link href="/docs/systems/generic-form" className="text-sm text-white/70 hover:text-white underline">
            Next: Generic Form →
          </Link>
        </section>
      </div>
    </div>
  )
}
