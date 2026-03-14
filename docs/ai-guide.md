# GenUI AI Guide (Extended)

Purpose: This guide gives an AI enough context to generate high‑quality templates using GenUI systems. It includes best practices, advanced patterns, and safe defaults.

## Quick Start
- GenUI systems are installed from the registry (not npm packages).
- After adding a system, import it from `@/components/systems/...`.
- Prefer system defaults unless the user asks for a custom UX.

Registry base URL:
```
https://gen-ui-eta-two.vercel.app/r/<system>
```

System slugs:
- `generic-form`
- `generic-table`
- `generic-renderer`
- `generic-grid`
- `generic-list`
- `action-system`
- `app-layout`
- `state-boundary`
- `motion`
- `storefront-system`
- `ai-chat-system`
- `generic-catalog`
- `generic-pdp`
- `generic-cart`
- `generic-checkout-flow`
- `generic-chat-shell`
- `generic-message-renderer`
- `generic-tool-call`
- `generic-stream-state`

## Global Rules For AI Output
- Always include correct imports.
- Use TypeScript‑friendly examples.
- Table/list rows must include `id`.
- Use `StateBoundary` for async states instead of ad‑hoc loaders.
- Avoid over‑customization unless explicitly requested.
- Prefer small, composable examples.
- Use defaults for layout/padding/variants unless the user specifies otherwise.
- If the user requests a full screen, prefer `AppLayout` for page structure.

## AI Prompt Template (Copy/Paste)
Use this when prompting an AI to generate a UI template:

```
Goal: Build a UI using GenUI systems.

Constraints:
- Use GenUI imports from @/components/systems/...
- Prefer defaults over custom styling.
- If data is async, wrap with StateBoundary.
- Lists and tables must use id fields.

Required output:
- React component(s) in TypeScript
- Correct imports
- Minimal but complete example data

Systems to use:
- [list which systems you want]

UX notes:
- [optional: density, mobile behavior, etc.]
```

## JSON Schema Mirrors (Compact)
These are simplified “AI schemas” that describe the expected inputs for each system. They are not runtime schemas, just guidance for model‑generated outputs.

### Generic Form
```json
{
  "schema": "Zod object",
  "fields": "Record<string, FieldConfig>",
  "onSubmit": "(values) => void",
  "layout": "{ columns?: ResponsiveValue<number>, gap?: SpacingToken, sections?: FormSection[] }",
  "actions": "FormAction[]"
}
```

### Generic Table
```json
{
  "data": "Array<{ id: string | number, ... }>",
  "columns": "ColumnDef[]",
  "sortable": "boolean",
  "paginated": "boolean",
  "selectable": "'none' | 'single' | 'multiple'",
  "expandable": "boolean",
  "renderExpandedRow": "(row) => ReactNode"
}
```

### Generic Renderer
```json
{
  "data": "Record<string, unknown>",
  "schema": "RenderSchema",
  "layout": "'inline' | 'stacked' | 'grid' | 'table'",
  "columns": "number",
  "showLabels": "boolean",
  "renderers": "RendererMap"
}
```

### Generic Grid
```json
{
  "columns": "ResponsiveValue<number>",
  "gap": "SpacingToken",
  "rowGap": "SpacingToken",
  "columnGap": "SpacingToken",
  "autoFit": "boolean",
  "minColumnWidth": "string",
  "maxColumnWidth": "string"
}
```

### Generic List
```json
{
  "data": "Array<{ id: string | number, ... }>",
  "schema": "ListSchema",
  "selectable": "'none' | 'single' | 'multiple'",
  "variant": "'default' | 'card' | 'compact' | 'separated'",
  "dividers": "boolean",
  "renderItem": "(props) => ReactNode"
}
```

### Action System
```json
{
  "actions": "ActionDef[]",
  "ActionDef": {
    "id": "string",
    "label": "string",
    "run": "() => void | Promise<void>",
    "intent": "'primary' | 'secondary' | 'danger'",
    "confirm": "{ title: string, description?: string }"
  }
}
```

### App Layout
```json
{
  "sidebarPosition": "'left' | 'right'",
  "defaultSidebarState": "'expanded' | 'collapsed' | 'hidden'",
  "collapseBreakpoint": "'sm' | 'md' | 'lg' | 'xl'",
  "headerVariant": "'default' | 'sticky' | 'fixed'",
  "children": "<AppLayout.Header />, <AppLayout.Sidebar />, <AppLayout.Main />"
}
```

### State Boundary
```json
{
  "state": "{ data?, error?, isLoading? }",
  "loading": "ReactNode",
  "empty": "ReactNode",
  "error": "RenderProp"
}
```

### Motion System
```json
{
  "MotionProvider": "{ tokens?, forceReducedMotion? }",
  "AnimatePresence": "{ present, enter?, exit?, duration?, easing? }",
  "Stagger": "{ staggerDelay?, animation? }"
}
```

## Common Patterns
- Dashboard layout: `AppLayout` + `GenericGrid` + `GenericTable`
- CRUD form: `GenericForm` + `Action System`
- Detail view: `GenericRenderer` + `StateBoundary`
- Lists: `GenericList` + `Action System` + `StateBoundary`

## System: Generic Form
Import:
```
import { GenericForm } from "@/components/systems/generic-form/generic-form"
```

Requirements:
- `react-hook-form`
- `zod`
- `@hookform/resolvers`

Core props:
- `schema` (Zod object)
- `fields` (field config map)
- `onSubmit` (handler)

Recommended props:
- `layout` (columns, sections)
- `actions` (custom buttons)
- `showSubmit` / `showReset`
- `renderField` (escape hatch)

Field types:
- text, email, password, number, textarea, select, multiselect, checkbox, switch, radio, date, datetime, time, file, image, color, range, hidden, custom

Best practices:
- Derive `required` from schema; only override if needed.
- Use `dependsOn` + `hidden` + `disabledWhen` for conditional fields.
- Use `sections` for long forms.

Minimal template:
```tsx
import { GenericForm } from "@/components/systems/generic-form/generic-form"
import { z } from "zod"

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
})

export function ContactForm() {
  return (
    <GenericForm
      schema={schema}
      fields={{
        name: { type: "text", label: "Name" },
        email: { type: "email", label: "Email" },
      }}
      onSubmit={(values) => console.log(values)}
    />
  )
}
```

Advanced template (conditional + sections):
```tsx
const schema = z.object({
  role: z.enum(["user", "admin"]),
  adminCode: z.string().optional(),
})

<GenericForm
  schema={schema}
  onSubmit={onSubmit}
  layout={{
    columns: { base: 1, md: 2 },
    sections: [
      { id: "access", title: "Access", fields: ["role", "adminCode"] },
    ],
  }}
  fields={{
    role: {
      type: "select",
      label: "Role",
      options: [
        { label: "User", value: "user" },
        { label: "Admin", value: "admin" },
      ],
    },
    adminCode: {
      type: "text",
      label: "Admin Code",
      dependsOn: "role",
      hidden: (values) => values.role !== "admin",
      disabledWhen: (values) => values.role !== "admin",
    },
  }}
/>
```

## System: Generic Table
Import:
```
import { GenericTable } from "@/components/systems/generic-table/generic-table"
```

Core props:
- `data` (array with `id`)
- `columns` (ColumnDef[])

Recommended props:
- `sortable`
- `paginated`
- `selectable`
- `expandable`
- `renderExpandedRow`

Best practices:
- Use `accessorKey` for simple columns.
- Use `cell` for formatted output.
- Keep columns stable (do not re‑create every render in production).

Minimal template:
```tsx
import { GenericTable } from "@/components/systems/generic-table/generic-table"

const columns = [
  { id: "name", header: "Name", accessorKey: "name", sortable: true },
  { id: "status", header: "Status", accessorKey: "status" },
]

export function UsersTable({ users }) {
  return <GenericTable data={users} columns={columns} sortable />
}
```

Server pagination pattern:
```tsx
const [pagination, setPagination] = useState({ page: 1, pageSize: 20, total: 0, totalPages: 0 })

<GenericTable
  data={rows}
  columns={columns}
  paginated
  pagination={pagination}
  onPaginationChange={setPagination}
/>
```

## System: Generic Renderer
Import:
```
import { GenericRenderer } from "@/components/systems/generic-renderer/generic-renderer"
```

Core props:
- `data` (object)
- `schema` (RenderSchema)

Recommended props:
- `layout` (inline/stacked/grid/table)
- `columns` (for grid)
- `renderers` (custom field renderers)

Best practices:
- Centralize formatting rules in schema.
- Keep renderers small and type‑specific.

Minimal template:
```tsx
import { GenericRenderer } from "@/components/systems/generic-renderer/generic-renderer"

const data = { name: "Jane", joined: "2024-01-01" }

export function ProfileSummary() {
  return (
    <GenericRenderer
      data={data}
      schema={{
        name: { key: "name", type: "text", label: "Name" },
        joined: { key: "joined", type: "date", label: "Joined" },
      }}
      layout="grid"
      columns={2}
      showLabels
    />
  )
}
```

## System: Generic Grid
Import:
```
import { GenericGrid, GridItem } from "@/components/systems/generic-grid/generic-grid"
```

Core props:
- `columns`, `gap`, `rowGap`, `columnGap`
- `autoFit`, `minColumnWidth`, `maxColumnWidth`

Best practices:
- Use `autoFit` for card grids.
- Use `GridItem` for precise layouts.

Minimal template:
```tsx
import { GenericGrid, GridItem } from "@/components/systems/generic-grid/generic-grid"

export function DashboardGrid({ cards }) {
  return (
    <GenericGrid columns={{ base: 1, md: 2, lg: 4 }} gap="md">
      {cards.map((card) => (
        <GridItem key={card.id}>{card.title}</GridItem>
      ))}
    </GenericGrid>
  )
}
```

## System: Generic List
Import:
```
import { GenericList } from "@/components/systems/generic-list/generic-list"
```

Core props:
- `data` (array with `id`)
- `schema` (primary/secondary/meta mapping)

Recommended props:
- `selectable`
- `variant`
- `dividers`
- `renderItem`

Best practices:
- Use `schema` for fast list assembly.
- Use `renderItem` only when schema is insufficient.

Minimal template:
```tsx
import { GenericList } from "@/components/systems/generic-list/generic-list"

const schema = {
  primary: "name",
  secondary: "email",
  trailing: { key: "status", type: "badge" },
}

export function UserList({ users }) {
  return <GenericList data={users} schema={schema} selectable="multiple" />
}
```

## System: Action System
Import:
```
import { ActionBar, ActionButton, ActionMenu, defineAction } from "@/components/systems/action/action-system"
```

Core pieces:
- `ActionDef` object
- `ActionButton`, `ActionMenu`, `ActionBar`

Best practices:
- Use `defineAction` to keep actions consistent.
- Add `confirm` for destructive actions.

Minimal template:
```tsx
import { ActionBar, defineAction } from "@/components/systems/action/action-system"

const actions = [
  defineAction({ id: "edit", label: "Edit", run: () => console.log("edit") }),
  defineAction({ id: "delete", label: "Delete", intent: "danger", run: () => console.log("delete") }),
]

export function RowActions() {
  return <ActionBar actions={actions} />
}
```

## System: App Layout
Import:
```
import { AppLayout } from "@/components/systems/app-layout/app-layout"
```

Core pieces:
- `AppLayout.Header`
- `AppLayout.Sidebar`
- `AppLayout.Main`
- `AppLayout.Footer`

Best practices:
- Prefer `AppLayout` for any full page or admin UI.
- Use `collapseBreakpoint` for mobile behavior.

Minimal template:
```tsx
import { AppLayout } from "@/components/systems/app-layout/app-layout"

export function Shell({ children }) {
  return (
    <AppLayout>
      <AppLayout.Header>Header</AppLayout.Header>
      <AppLayout.Sidebar>Navigation</AppLayout.Sidebar>
      <AppLayout.Main>{children}</AppLayout.Main>
    </AppLayout>
  )
}
```

## System: State Boundary
Import:
```
import { StateBoundary, LoadingSkeleton, EmptyState, ErrorState } from "@/components/systems/state/state-boundary"
```

Core props:
- `state` (async state)
- `loading`, `empty`, `error` (optional overrides)

Best practices:
- Always use for async data.
- Prefer `LoadingSkeleton` over spinners for lists/grids.

Minimal template:
```tsx
import { StateBoundary, LoadingSkeleton } from "@/components/systems/state/state-boundary"

export function UsersPanel({ query }) {
  return (
    <StateBoundary state={query} loading={<LoadingSkeleton variant="card" />}>
      {({ data }) => <div>{data.length} users</div>}
    </StateBoundary>
  )
}
```

## System: Motion
Import:
```
import { MotionProvider, AnimatePresence, Stagger } from "@/components/systems/motion/motion-system"
```

Best practices:
- Wrap your app with `MotionProvider` once.
- Honor reduced motion by default.

Minimal template:
```tsx
import { MotionProvider, AnimatePresence } from "@/components/systems/motion/motion-system"

export function AnimatedPanel({ open, children }) {
  return (
    <MotionProvider>
      <AnimatePresence present={open} enter="slideInUp" exit="fadeOut">
        {children}
      </AnimatePresence>
    </MotionProvider>
  )
}
```

## System: Storefront
Import:
```
import { StorefrontSystem, StorefrontExperience } from "@/components/systems/storefront/storefront-system"
```

Best practices:
- Normalize product data shape before rendering.
- Use system filters for query/stock/price before adding custom search logic.
- Use `StorefrontSystem` for catalog-only pages.
- Use `StorefrontExperience` for full production flow (catalog, PDP, cart, checkout).

Minimal template:
```tsx
import { StorefrontSystem } from "@/components/systems/storefront/storefront-system"

<StorefrontSystem
  products={products}
  layout="grid"
  columns={3}
  filters={{ query: search, inStockOnly: true }}
/>
```

Advanced storefront building blocks:
- `GenericCatalog`: catalog filters/sort/pagination, supports grid/list and pluggable card renderers.
- `GenericPdp`: PDP with variant and quantity state, exposes `onAddToCart`.
- `GenericCart`: cart list + totals with `buildCartSummary`.
- `GenericCheckoutFlow`: multi-step checkout shell with validation hooks.

Production composition pattern:
```tsx
import { GenericCatalog } from "@/components/systems/storefront/generic-catalog"
import { GenericPdp } from "@/components/systems/storefront/generic-pdp"
import { GenericCart } from "@/components/systems/storefront/generic-cart"
import { GenericCheckoutFlow } from "@/components/systems/storefront/generic-checkout-flow"
```

Flow recommendation:
- Catalog drives discovery and adds line items to cart state.
- PDP is route-level detail page and owns variant selection UI.
- Cart computes totals and routes to checkout.
- Checkout flow validates per-step and posts final payload to backend.

## System: AI Chat
Import:
```
import { AiChatSystem } from "@/components/systems/ai-chat/ai-chat-system"
```

Best practices:
- Keep transport/state management outside and pass controlled props.
- Use `isStreaming` and per-message status for responsive chat UX.
- Enable `sendOnEnter` for desktop-heavy workflows; keep Shift+Enter for multiline.
- Use `maxInputLength` to avoid oversized prompt payloads.

Minimal template:
```tsx
import { AiChatSystem } from "@/components/systems/ai-chat/ai-chat-system"

<AiChatSystem
  messages={messages}
  value={prompt}
  isStreaming={isStreaming}
  onChange={setPrompt}
  onSend={handleSend}
/>
```

Advanced AI chat building blocks:
- `GenericChatShell`: full shell with list, input, streaming, and send callback.
- `GenericMessageRenderer`: role/status-aware message row.
- `GenericToolCall`: render tool execution blocks.
- `GenericStreamState`: render transport/streaming state.

Production composition pattern:
```tsx
import { GenericChatShell } from "@/components/systems/ai-chat/generic-chat-shell"
import type { ChatMessage } from "@/components/systems/ai-chat/types"
```

Flow recommendation:
- Keep transport and retry logic outside UI systems.
- Persist messages server-side and hydrate shell with controlled `messages`.
- Store `toolCalls` per assistant message so tool output is reproducible.

## Example Full Templates
These are complete templates showing multiple systems together.

### Template: Admin Dashboard
```tsx
import { AppLayout } from "@/components/systems/app-layout/app-layout"
import { GenericGrid } from "@/components/systems/generic-grid/generic-grid"
import { GenericTable } from "@/components/systems/generic-table/generic-table"

const columns = [
  { id: "name", header: "Name", accessorKey: "name", sortable: true },
  { id: "status", header: "Status", accessorKey: "status" },
]

export function AdminDashboard({ users, cards }) {
  return (
    <AppLayout>
      <AppLayout.Header>Admin</AppLayout.Header>
      <AppLayout.Sidebar>Navigation</AppLayout.Sidebar>
      <AppLayout.Main>
        <GenericGrid columns={{ base: 1, md: 2, lg: 4 }} gap="md">
          {cards.map((card) => (
            <div key={card.id}>{card.title}</div>
          ))}
        </GenericGrid>
        <GenericTable data={users} columns={columns} sortable />
      </AppLayout.Main>
    </AppLayout>
  )
}
```

### Template: User Settings
```tsx
import { AppLayout } from "@/components/systems/app-layout/app-layout"
import { GenericForm } from "@/components/systems/generic-form/generic-form"
import { z } from "zod"

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  marketing: z.boolean().optional(),
})

export function UserSettings() {
  return (
    <AppLayout>
      <AppLayout.Header>Settings</AppLayout.Header>
      <AppLayout.Main maxWidth="md" centered>
        <GenericForm
          schema={schema}
          fields={{
            name: { type: "text", label: "Name" },
            email: { type: "email", label: "Email" },
            marketing: { type: "switch", label: "Marketing" },
          }}
          onSubmit={(values) => console.log(values)}
        />
      </AppLayout.Main>
    </AppLayout>
  )
}
```

### Template: Detail View
```tsx
import { GenericRenderer } from "@/components/systems/generic-renderer/generic-renderer"
import { StateBoundary } from "@/components/systems/state/state-boundary"

export function UserDetail({ query }) {
  return (
    <StateBoundary state={query}>
      {({ data }) => (
        <GenericRenderer
          data={data}
          schema={{
            name: { key: "name", type: "text", label: "Name" },
            joined: { key: "joined", type: "date", label: "Joined" },
            status: { key: "status", type: "badge", label: "Status" },
          }}
          layout="grid"
          columns={2}
          showLabels
        />
      )}
    </StateBoundary>
  )
}
```

### Template: List With Actions
```tsx
import { GenericList } from "@/components/systems/generic-list/generic-list"
import { ActionBar, defineAction } from "@/components/systems/action/action-system"

const actions = [
  defineAction({ id: "archive", label: "Archive", run: () => {} }),
  defineAction({ id: "delete", label: "Delete", intent: "danger", run: () => {} }),
]

export function UserListWithActions({ users }) {
  return (
    <div>
      <ActionBar actions={actions} />
      <GenericList
        data={users}
        schema={{ primary: "name", secondary: "email" }}
        selectable="multiple"
      />
    </div>
  )
}
```

## Common Pitfalls
- Missing `id` on table/list rows.
- Using registry slugs that do not exist.
- Importing from `packages/` instead of `components/`.
- Overriding styling when defaults are sufficient.

## Template Selection Cheatsheet
- Forms: **Generic Form**
- Data grids: **Generic Table**
- Detail views: **Generic Renderer**
- Dashboards: **Generic Grid** + **App Layout**
- Lists: **Generic List**
- Actions: **Action System**
- Async states: **State Boundary**
- Motion: **Motion System**
- Ecommerce storefronts: **Storefront System**
- AI assistants/chat UIs: **AI Chat System**
