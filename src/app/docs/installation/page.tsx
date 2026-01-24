import { Terminal } from "lucide-react"

export default function InstallationPage() {
  return (
    <div className="space-y-6 max-w-3xl">
      <div className="space-y-2">
        <h1 className="scroll-m-20 text-4xl font-bold tracking-tight text-white" style={{ fontFamily: 'var(--font-space)' }}>
          Installation
        </h1>
        <p className="text-lg text-white/50" style={{ fontFamily: 'var(--font-space)' }}>
          How to add GenUI systems to your project.
        </p>
      </div>

      <div className="prose prose-invert max-w-none text-white/70 space-y-8 font-sans">
        <section className="space-y-4">
          <p>
            GenUI is a registry-based system. Unlike traditional libraries, you don't install it as an NPM package. Instead, you use the <code>shadcn</code> CLI to add components directly to your project.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-white">1. Prerequisites</h2>
          <p>Ensure you have a Next.js 15+ project set up with Tailwind CSS and the <code>shadcn/ui</code> base.</p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-white">2. Global Configuration</h2>
          <p>Since GenUI targets React 19, some older shadcn primitives might cause peer dependency conflicts. We recommend enabling legacy peer deps:</p>
          <div className="relative rounded-lg bg-zinc-950 p-4 border border-white/5 font-mono">
            <pre className="text-sm text-emerald-400"><code>npm config set legacy-peer-deps true</code></pre>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-white">3. Adding Components</h2>
          <p>You can add any GenUI system using its registry URL. For example, to add the <strong>Generic Form</strong> system:</p>
          <div className="relative rounded-lg bg-zinc-950 p-4 border border-white/5 font-mono">
            <pre className="text-sm text-fuchsia-400"><code>npx shadcn@latest add https://gen-ui-eta-two.vercel.app/r/form</code></pre>
          </div>
        </section>

        <section className="space-y-4">
          <h3 className="text-xl font-semibold text-white">Supported Systems</h3>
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
                  <td className="px-4 py-3 text-white/50"><code className="font-mono">/r/form</code></td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-white">Generic Table</td>
                  <td className="px-4 py-3 text-white/50"><code className="font-mono">/r/table</code></td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-white">Generic Renderer</td>
                  <td className="px-4 py-3 text-white/50"><code className="font-mono">/r/renderer</code></td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-white">Action System</td>
                  <td className="px-4 py-3 text-white/50"><code className="font-mono">/r/action-system</code></td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  )
}
