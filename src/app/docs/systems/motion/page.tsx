import { DocsPageLayout } from "@/components/docs/page-layout"

const api = [
  { prop: "MotionProvider.tokens", type: "MotionTokens", notes: "Override durations/easings" },
  { prop: "MotionProvider.forceReducedMotion", type: "boolean", notes: "Force reduced motion" },
  { prop: "AnimatePresence.present", type: "boolean", notes: "Enter/exit toggle" },
  { prop: "AnimatePresence.enter / exit", type: "AnimationPreset | config", notes: "Animation preset" },
  { prop: "Transition.properties", type: "string[]", notes: "CSS properties to transition" },
  { prop: "Stagger.staggerDelay", type: "number", notes: "Delay between items" },
  { prop: "getAnimationClass", type: "(preset, duration) => string", notes: "CSS utility class" },
]

export default function MotionSystemDocs() {
  return (
    <DocsPageLayout
      title="Motion System"
      description="CSS-first motion primitives with reduced motion support."
      quickstartCommand="npx shadcn@latest add https://gen-ui-eta-two.vercel.app/r/motion"
      api={api}
      prev={{ href: "/docs/systems/state-boundary", label: "State Boundary" }}
      endLabel="You reached the end of the docs."
    >
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">What It Gives You</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Motion tokens:</strong> Standardized durations and easings.</li>
          <li><strong>AnimatePresence:</strong> JS-powered enter/exit animations.</li>
          <li><strong>Transition:</strong> CSS transition wrapper for layout changes.</li>
          <li><strong>Stagger:</strong> Simple staggered animations for lists.</li>
          <li><strong>Reduced motion:</strong> Honors OS preferences by default.</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">MotionProvider</h2>
        <div className="relative rounded-lg bg-zinc-950 p-6 border border-white/5 font-mono">
          <pre className="text-sm overflow-x-auto text-white/80">
            <code>{`import { MotionProvider } from "@/components/systems/motion/motion-system"

<MotionProvider>
  <App />
</MotionProvider>`}</code>
          </pre>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">AnimatePresence</h2>
        <div className="relative rounded-lg bg-zinc-950 p-6 border border-white/5 font-mono">
          <pre className="text-sm overflow-x-auto text-white/80">
            <code>{`import { AnimatePresence } from "@/components/systems/motion/motion-system"

<AnimatePresence present={isOpen} enter="slideInUp" exit="fadeOut">
  <Modal />
</AnimatePresence>`}</code>
          </pre>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">Stagger</h2>
        <div className="relative rounded-lg bg-zinc-950 p-6 border border-white/5 font-mono">
          <pre className="text-sm overflow-x-auto text-white/80">
            <code>{`import { Stagger } from "@/components/systems/motion/motion-system"

<Stagger staggerDelay={60} animation="fadeIn">
  {items.map((item) => (
    <Card key={item.id} {...item} />
  ))}
</Stagger>`}</code>
          </pre>
        </div>
      </section>
    </DocsPageLayout>
  )
}
