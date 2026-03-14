import * as React from 'react'
import { cn } from '@/lib/utils'
import type { CheckoutStep, CheckoutFlowState, GenericCheckoutFlowProps } from './types'

const defaultSteps: CheckoutStep[] = [
  { id: 'contact', title: 'Contact' },
  { id: 'shipping', title: 'Shipping' },
  { id: 'payment', title: 'Payment' },
  { id: 'review', title: 'Review' },
]

export function computeCheckoutProgress(currentStepIndex: number, totalSteps: number): number {
  if (totalSteps <= 1) return 100
  const next = Math.max(0, Math.min(currentStepIndex, totalSteps - 1))
  return Math.round((next / (totalSteps - 1)) * 100)
}

export function GenericCheckoutFlow({
  steps = defaultSteps,
  initialStepIndex = 0,
  value,
  onChange,
  onSubmit,
  validateStep,
  className,
}: GenericCheckoutFlowProps) {
  const [stepIndex, setStepIndex] = React.useState(Math.max(0, Math.min(initialStepIndex, steps.length - 1)))
  const currentStep = steps[stepIndex]
  const progress = computeCheckoutProgress(stepIndex, steps.length)

  const update = (patch: Partial<CheckoutFlowState>) => onChange({ ...value, ...patch })

  const goNext = async () => {
    if (validateStep && !validateStep(currentStep.id, value)) return
    if (stepIndex === steps.length - 1) {
      await onSubmit(value)
      return
    }
    setStepIndex((i) => Math.min(i + 1, steps.length - 1))
  }

  const goBack = () => setStepIndex((i) => Math.max(i - 1, 0))

  return (
    <section className={cn('space-y-4 rounded-xl border bg-card p-4 text-card-foreground', className)}>
      <header>
        <div className="mb-2 flex items-center justify-between text-sm">
          <span>{currentStep.title}</span>
          <span>{progress}%</span>
        </div>
        <div className="h-2 w-full rounded bg-muted">
          <div className="h-2 rounded bg-primary transition-all" style={{ width: `${progress}%` }} />
        </div>
      </header>

      {currentStep.id === 'contact' && (
        <div className="grid gap-3 md:grid-cols-2">
          <input
            className="h-10 rounded border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground"
            placeholder="Email"
            value={value.contact?.email ?? ''}
            onChange={(e) => update({ contact: { ...value.contact, email: e.target.value } })}
          />
          <input
            className="h-10 rounded border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground"
            placeholder="Phone"
            value={value.contact?.phone ?? ''}
            onChange={(e) => update({ contact: { ...value.contact, phone: e.target.value } })}
          />
        </div>
      )}

      {currentStep.id === 'shipping' && (
        <div className="grid gap-3 md:grid-cols-2">
          <input className="h-10 rounded border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground" placeholder="Full name" value={value.shipping?.fullName ?? ''} onChange={(e) => update({ shipping: { ...value.shipping, fullName: e.target.value } })} />
          <input className="h-10 rounded border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground" placeholder="Address line 1" value={value.shipping?.addressLine1 ?? ''} onChange={(e) => update({ shipping: { ...value.shipping, addressLine1: e.target.value } })} />
          <input className="h-10 rounded border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground" placeholder="City" value={value.shipping?.city ?? ''} onChange={(e) => update({ shipping: { ...value.shipping, city: e.target.value } })} />
          <input className="h-10 rounded border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground" placeholder="Postal code" value={value.shipping?.postalCode ?? ''} onChange={(e) => update({ shipping: { ...value.shipping, postalCode: e.target.value } })} />
        </div>
      )}

      {currentStep.id === 'payment' && (
        <div className="space-y-3">
          <select
            className="h-10 rounded border bg-background px-3 text-sm text-foreground"
            value={value.payment?.method ?? 'card'}
            onChange={(e) =>
              update({
                payment: {
                  ...value.payment,
                  method: e.target.value as NonNullable<CheckoutFlowState['payment']>['method'],
                },
              })
            }
          >
            <option value="card">Card</option>
            <option value="paypal">PayPal</option>
            <option value="cash-on-delivery">Cash on delivery</option>
          </select>
          {value.payment?.method === 'card' && (
            <input className="h-10 rounded border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground" placeholder="Card last 4" value={value.payment?.cardLast4 ?? ''} onChange={(e) => update({ payment: { ...value.payment, cardLast4: e.target.value } })} />
          )}
        </div>
      )}

      {currentStep.id === 'review' && (
        <pre className="overflow-auto rounded bg-muted p-3 text-xs">{JSON.stringify(value, null, 2)}</pre>
      )}

      <footer className="flex items-center justify-between">
        <button type="button" className="rounded border bg-background px-3 py-1.5 text-sm text-foreground" onClick={goBack} disabled={stepIndex === 0}>Back</button>
        <button type="button" className="rounded border bg-primary px-3 py-1.5 text-sm text-primary-foreground" onClick={goNext}>
          {stepIndex === steps.length - 1 ? 'Place Order' : 'Continue'}
        </button>
      </footer>
    </section>
  )
}

export type { CheckoutFlowState, CheckoutStep, GenericCheckoutFlowProps }
