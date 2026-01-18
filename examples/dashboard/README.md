# Dashboard Example

This example demonstrates how to build a complex Admin Dashboard using GenUI.

## Key Systems Used

- **AppLayout**: For the sidebar navigation and header.
- **GenericTable**: For the main "Users" and "Orders" views.
- **StateBoundary**: To handle data loading for charts and tables.
- **Action System**: For global command palette (Cmd+K).

## Structure

```
dashboard/
├── components/
│   ├── systems/       # GenUI systems copied here
├── features/
│   ├── users/        # User management feature
│   ├── analytics/    # Charts and stats
├── app/
│   ├── layout.tsx    # Uses AppLayout
│   ├── page.tsx      # Dashboard home
```
