export interface SidebarItem {
  title: string
  href?: string
  items?: SidebarItem[]
  label?: string
  disabled?: boolean
  external?: boolean
}

export interface SidebarSection {
  title: string
  items: SidebarItem[]
}

export const docsConfig: { sidebarNav: SidebarSection[] } = {
  sidebarNav: [
    {
      title: "Getting Started",
      items: [
        {
          title: "Introduction",
          href: "/docs",
        },
        {
          title: "Installation",
          href: "/docs/installation",
        },
      ],
    },
    {
      title: "Core Systems",
      items: [
        {
          title: "Generic Form",
          href: "/docs/systems/generic-form",
        },
        {
          title: "Generic Table",
          href: "/docs/systems/generic-table",
        },
        {
          title: "Generic Renderer",
          href: "/docs/systems/generic-renderer",
        },
        {
          title: "Generic Grid",
          href: "/docs/systems/generic-grid",
        },
        {
          title: "Generic List",
          href: "/docs/systems/generic-list",
        },
        {
          title: "Action System",
          href: "/docs/systems/action",
        },
        {
          title: "Motion System",
          href: "/docs/systems/motion",
        },
      ],
    },
    {
      title: "Layout & State",
      items: [
        {
          title: "App Layout",
          href: "/docs/systems/app-layout",
        },
        {
          title: "State Boundary",
          href: "/docs/systems/state-boundary",
        },
      ],
    },
  ],
}
