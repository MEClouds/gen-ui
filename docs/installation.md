# Installation

GenUI is a registry-based system. Unlike traditional libraries, you don't install it as an NPM package. Instead, you use the `shadcn` CLI to add components directly to your project. This gives you full ownership of the code.

## 1. Prerequisites

Ensure you have a Next.js project set up with Tailwind CSS and the `shadcn/ui` base.

## 2. Global Configuration

Since GenUI target **React 19**, some older shadcn primitives might cause peer dependency conflicts. We recommend enabling legacy peer deps:

```bash
npm config set legacy-peer-deps true
```

## 3. Adding Components

You can add any GenUI system using its registry URL. For example, to add the **Generic Form** system:

```bash
npx shadcn@latest add https://gen-ui-eta-two.vercel.app/r/form
```

To add the **Generic Table** system:

```bash
npx shadcn@latest add https://gen-ui-eta-two.vercel.app/r/table
```

### Supported Systems

| System | URL |
| :--- | :--- |
| **Form** | `https://gen-ui-eta-two.vercel.app/r/form` |
| **Table** | `https://gen-ui-eta-two.vercel.app/r/table` |
| **List** | `https://gen-ui-eta-two.vercel.app/r/list` |
| **Renderer** | `https://gen-ui-eta-two.vercel.app/r/renderer` |
| **Action** | `https://gen-ui-eta-two.vercel.app/r/action-system` |
| **Motion** | `https://gen-ui-eta-two.vercel.app/r/motion` |
| **Layout** | `https://gen-ui-eta-two.vercel.app/r/app-layout` |

## 4. Why this approach?

Traditional component libraries abstract too much. By bringing the code into your `components/systems` directory:

1. **You own the code**: Modify the hooks, types, or internal logic to fit your specific needs.
2. **Zero runtime overhead**: No extra abstraction layer at runtime.
3. **Better DX**: Full visibility into how the systems work, better IntelliSense, and easier debugging.
