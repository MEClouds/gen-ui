import { DocsPageLayout } from '@/components/docs/page-layout'

const api = [
  { prop: 'steps', type: 'CheckoutStep[]', notes: 'Flow configuration' },
  { prop: 'value', type: 'CheckoutFlowState', notes: 'Controlled checkout form state' },
  { prop: 'validateStep', type: '(stepId, state) => boolean', notes: 'Per-step guardrail' },
  { prop: 'onSubmit', type: '(state) => Promise<void> | void', notes: 'Final order submission' },
]

export default function GenericCheckoutFlowDocs() {
  return (
    <DocsPageLayout
      title="Generic Checkout Flow"
      description="Step orchestrator for contact, shipping, payment, and review stages."
      quickstartCommand="npx shadcn@latest add https://gen-ui-eta-two.vercel.app/r/generic-checkout-flow"
      api={api}
      prev={{ href: '/docs/systems/generic-cart', label: 'Generic Cart' }}
      next={{ href: '/docs/systems/ai-chat', label: 'AI Chat Suite' }}
    >
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">Usage</h2>
        <div className="rounded-lg border border-white/10 bg-zinc-950 p-4 font-mono text-xs text-white/80">
          <pre>{`import { GenericCheckoutFlow } from "@/components/systems/storefront/generic-checkout-flow"

<GenericCheckoutFlow
  value={checkoutState}
  onChange={setCheckoutState}
  validateStep={(stepId, state) => validate(stepId, state)}
  onSubmit={submitOrder}
/>`}</pre>
        </div>
      </section>
    </DocsPageLayout>
  )
}
