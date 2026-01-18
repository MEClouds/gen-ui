# GenUI

<div align="center">
  <strong>The Registry-based, Headless UI Infrastructure for React.</strong>
</div>

<br />

GenUI is a collection of headless, type-safe, and modular systems designed to be copied directly into your codebase. It follows the registry pattern (like shadcn/ui) but focuses on complex **systems** rather than just components.

## Philosophy

- **Headless & Unstyled**: Logic first, UI second. You own the implementation.
- **System-based**: Not just buttons or inputs, but full Data Grids, Forms, and Action systems.
- **Copy-paste**: No npm packages to update (unless you want to). You own the code.
- **Type-safe**: Built with TypeScript z-index prioritization.

## Core Systems

- **GenericTable**: A powerful, type-safe data table with sorting, filtering, and selection.
- **GenericForm**: Schema-driven forms using Zod and React Hook Form.
- **GenericList**: Flexible list rendering with virtualized support.
- **GenericGrid**: Responsive grid layouts for complex data.
- **Action System**: Unified command/action handling for your app.
- **StateBoundary**: Async state management (Loading/Error/Empty/Success) made simple.
- **AppLayout**: Responsive application shells.
- **Motion**: Accessible animation primitives.

## Quick Start

### Installation

GenUI is not installed via npm. Instead, you add systems to your project using our CLI (coming soon) or by manually copying the system files.

**Prerequisites:**
- React 18+
- TypeScript
- Tailwind CSS
- `cn` utility (Class Variance Authority + clsx)

### Adding a System

To add the `GenericTable` system:

1. Copy `packages/systems/generic-table/` to your `components/systems/` directory.
2. Install dependencies (Lucide React, shadcn/ui components).

## Documentation

Full documentation is available in the `docs/` directory.

- [Getting Started](docs/introduction.md)
- [Systems](docs/systems/)
  - [Generic Table](docs/systems/generic-table.md)
  - [Generic Form](docs/systems/generic-form.md)

## Examples

Check out the `examples/` directory for full reference implementations:

- **Dashboard**: A comprehensive admin dashboard. `examples/dashboard`
- **E-commerce**: Product listings and details. `examples/e-commerce`
- **Task Manager**: Kanban and list views. `examples/task-manager`

## Contributing

1. Fork the repo.
2. Create your feature branch.
3. specific systems go into `packages/systems`.
4. Run `npm run build:registry` to validate your changes.

## License

MIT
