# GenUI AI Guide: Storefront

Purpose: This guide gives an AI enough context to generate production‑ready storefront templates using GenUI Storefront systems.

## Installation For AI IDEs
1. Initialize shadcn/ui (if not already initialized):
```
npx shadcn@latest init
```
2. Add the system you need from the registry:
```
npx shadcn@latest add https://gen-ui-eta-two.vercel.app/r/<system>
```
3. Import the generated system from:
```
@/components/systems/<system>/<system>
```

Registry base URL:
```
https://gen-ui-eta-two.vercel.app/r/<system>
```

Storefront slugs:
- `storefront-system`
- `generic-catalog`
- `generic-pdp`
- `generic-cart`
- `generic-checkout-flow`

## System: StorefrontSystem
Import:
```
import { StorefrontSystem } from "@/components/systems/storefront/storefront-system"
```

Best practices:
- Normalize product data shape before rendering.
- Use system filters for query/stock/price before adding custom search logic.
- Use for catalog‑only pages.

Minimal template:
```tsx
import { StorefrontSystem } from "@/components/systems/storefront/storefront-system"

<StorefrontSystem
  products={products}
  layout="grid"
  columns={3}
  filters={{ query: search, inStockOnly: true }}
  sortBy="price-asc"
/>
```

## System: StorefrontExperience
Import:
```
import { StorefrontExperience } from "@/components/systems/storefront/storefront-system"
```

Best practices:
- Use for full production flow (catalog, PDP, cart, checkout).
- Keep cart state in app state for persistence across routes.
- Validate checkout steps before submit.

Minimal template:
```tsx
import { StorefrontExperience } from "@/components/systems/storefront/storefront-system"

<StorefrontExperience
  products={products}
  initialStage="catalog"
  onCheckoutSubmit={async (checkout, items) => placeOrder({ checkout, items })}
/>
```

## Building Blocks
- `GenericCatalog`: filtering, sorting, pagination, grid/list modes.
- `GenericPdp`: variants, quantity, add‑to‑cart.
- `GenericCart`: quantity controls and totals.
- `GenericCheckoutFlow`: step orchestrator with validation hooks.

## Suggested Flow
1. Catalog drives discovery and routes to PDP.
2. PDP handles variant selection and add‑to‑cart.
3. Cart owns quantity changes and totals.
4. Checkout validates per step and submits final payload.

