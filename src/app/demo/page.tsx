'use client'

import React from 'react'
import { cn } from '@/lib/utils'
import { GenericTable } from '../../../packages/systems/generic-table/generic-table'
import { GenericForm } from '../../../packages/systems/generic-form/generic-form'
import { GenericGrid } from '../../../packages/systems/generic-grid/generic-grid'
import { StateBoundary } from '../../../packages/systems/state/state-boundary'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Plus, Search, Filter, MoreHorizontal, FileText, Settings, Users, ArrowUpRight, Zap, Mail, Phone, ExternalLink, Trash2, Check, Star, Copy } from 'lucide-react'
import Link from 'next/link'
import { z } from 'zod'
import { motion } from 'motion/react'
import type { ColumnDef, CellContext } from '../../../packages/systems/generic-table/types'
import { GenericList } from '../../../packages/systems/generic-list/generic-list'
import { GenericRenderer } from '../../../packages/systems/generic-renderer/generic-renderer'
import { ActionButton, ActionMenu, ActionBar, ActionProvider, ActionDef } from '../../../packages/systems/action/action-system'
import { Stagger, Transition, MotionProvider } from '../../../packages/systems/motion/motion-system'
import { AppLayout, useLayout } from '../../../packages/systems/app-layout/app-layout'
import { Layout, Table as TableIcon, List as ListIcon, FormInput, Activity, MousePointer2, Box, Palette } from 'lucide-react'

// --- Mock Data ---

type User = {
  id: string
  name: string
  email: string
  role: 'admin' | 'user' | 'editor'
  status: 'active' | 'inactive'
  lastActive: string
  avatar?: string
}

const users: User[] = [
  { id: '1', name: 'Alice Johnson', email: 'alice@example.com', role: 'admin', status: 'active', lastActive: '2 mins ago', avatar: 'https://i.pravatar.cc/150?u=1' },
  { id: '2', name: 'Bob Smith', email: 'bob@example.com', role: 'user', status: 'inactive', lastActive: '1 day ago', avatar: 'https://i.pravatar.cc/150?u=2' },
  { id: '3', name: 'Charlie Brown', email: 'charlie@example.com', role: 'editor', status: 'active', lastActive: '1 hour ago', avatar: 'https://i.pravatar.cc/150?u=3' },
  { id: '4', name: 'Diana Ross', email: 'diana@example.com', role: 'user', status: 'active', lastActive: '5 mins ago', avatar: 'https://i.pravatar.cc/150?u=4' },
  { id: '5', name: 'Evan Wright', email: 'evan@example.com', role: 'user', status: 'inactive', lastActive: '3 days ago', avatar: 'https://i.pravatar.cc/150?u=5' },
]

const userSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email(),
  role: z.enum(['admin', 'user', 'editor']).default('user'),
  status: z.boolean().default(true),
})

// --- Components ---

function TableDemo() {
  const columns = React.useMemo<ColumnDef<User>[]>(() => [
    {
      id: 'name',
      accessorKey: 'name',
      header: 'Name',
      cell: ({ value }) => <div className="font-medium">{value as string}</div>,
    },
    {
      id: 'email',
      accessorKey: 'email',
      header: 'Email',
    },
    {
      id: 'role',
      accessorKey: 'role',
      header: 'Role',
      cell: ({ value }) => {
        const role = value as string
        return <Badge variant={role === 'admin' ? 'default' : 'secondary'}>{role}</Badge>
      },
    },
    {
      id: 'status',
      accessorKey: 'status',
      header: 'Status',
      cell: ({ value }) => {
        const status = value as string
        return (
          <div className="flex items-center gap-2">
            <span className={`h-2 w-2 rounded-full ${status === 'active' ? 'bg-green-500' : 'bg-gray-300'}`} />
            <span className="text-muted-foreground capitalize">{status}</span>
          </div>
        )
      },
    },
  ], [])

  return (
    <Card className="border-border bg-card">
        <CardHeader>
            <div className="flex items-center justify-between">
                <div>
                    <CardTitle>Users</CardTitle>
                    <CardDescription>Manage your team members and their permissions.</CardDescription>
                </div>
                <Button size="sm"><Plus className="mr-2 h-4 w-4" /> Add User</Button>
            </div>
        </CardHeader>
        <CardContent>
             <GenericTable 
                data={users} 
                columns={columns} 
                className="border rounded-md"
                selectable="multiple"
             />
        </CardContent>
    </Card>
  )
}

function FormDemo() {
  const [data, setData] = React.useState<any>(null)

  return (
    <div className="grid gap-6 md:grid-cols-2">
        <Card className="border-border bg-card">
            <CardHeader>
                <CardTitle>Create Profile</CardTitle>
                <CardDescription>A schema-driven form example.</CardDescription>
            </CardHeader>
            <CardContent>
                <GenericForm
                    schema={userSchema}
                    defaultValues={{
                        name: '',
                        email: '',
                        role: 'user',
                        status: true
                    }}
                    fields={{
                        name: { type: 'text', label: 'Full Name', placeholder: 'John Doe' },
                        email: { type: 'email', label: 'Email Address', placeholder: 'john@example.com' },
                        role: { 
                            type: 'select',
                            label: 'Role',
                            options: [
                                { label: 'Admin', value: 'admin' },
                                { label: 'User', value: 'user' },
                                { label: 'Editor', value: 'editor' }
                            ]
                        },
                        status: { type: 'switch', label: 'Active Account', description: "Disable to suspend user access" }
                    }}
                    onSubmit={(values) => setData(values)}
                    submitLabel="Save Changes"
                />
            </CardContent>
        </Card>

        <Card className="border-border bg-card/50">
            <CardHeader>
                <CardTitle>Submitted Data</CardTitle>
                <CardDescription>Real-time form state preview.</CardDescription>
            </CardHeader>
            <CardContent>
                <pre className="bg-muted p-4 rounded-lg text-sm font-mono overflow-auto">
                    {data ? JSON.stringify(data, null, 2) : '// Submit the form to see data here...'}
                </pre>
            </CardContent>
        </Card>
    </div>
  )
}

function LayoutDemo() {
    const { sidebarState, setSidebarState, sidebarPosition, headerVariant, toggleSidebar } = useLayout()

    return (
        <div className="grid gap-6 md:grid-cols-2">
            <Card className="border-border bg-card">
                <CardHeader>
                    <CardTitle>Sidebar Controls</CardTitle>
                    <CardDescription>Configure how the navigation bar behaves.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex flex-col gap-2">
                        <Label>Current State: <span className="text-primary font-mono capitalize">{sidebarState}</span></Label>
                        <div className="flex flex-wrap gap-2">
                            <Button size="sm" variant={sidebarState === 'expanded' ? 'default' : 'outline'} onClick={() => setSidebarState('expanded')}>Expand</Button>
                            <Button size="sm" variant={sidebarState === 'collapsed' ? 'default' : 'outline'} onClick={() => setSidebarState('collapsed')}>Collapse</Button>
                            <Button size="sm" variant={sidebarState === 'hidden' ? 'default' : 'outline'} onClick={() => setSidebarState('hidden')}>Hide</Button>
                        </div>
                    </div>
                    <div className="pt-4 border-t">
                        <Button variant="secondary" className="w-full" onClick={toggleSidebar}>
                            <Layout className="size-4 mr-2" />
                            Toggle Sidebar (Animated)
                        </Button>
                    </div>
                </CardContent>
            </Card>

            <Card className="border-border bg-card">
                <CardHeader>
                    <CardTitle>Layout Schema</CardTitle>
                    <CardDescription>Visualizing the layout infrastructure.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="aspect-video rounded-lg border-2 border-dashed border-muted flex items-center justify-center relative bg-muted/20">
                        <div className="absolute inset-0 flex flex-col p-2 gap-2">
                            <div className="h-4 bg-primary/20 rounded border border-primary/30" title="Header" />
                            <div className="flex-1 flex gap-2">
                                <div className="w-1/4 bg-blue-500/20 rounded border border-blue-500/30" title="Sidebar" />
                                <div className="flex-1 bg-green-500/20 rounded border border-green-500/30 flex items-center justify-center text-[10px] text-muted-foreground">Main Content</div>
                            </div>
                            <div className="h-4 bg-muted/30 rounded border" title="Footer" />
                        </div>
                        <span className="text-sm font-medium z-10 bg-background/80 px-2 py-1 rounded border">Active Config: {headerVariant} / {sidebarPosition}</span>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}

function GridDemo() {
    return (
        <GenericGrid
            className="gap-4"
            minColumnWidth="300px"
        >
            <Card className="border-border bg-card hover:border-primary/50 transition-colors cursor-pointer group">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">$45,231.89</div>
                    <p className="text-xs text-muted-foreground">+20.1% from last month</p>
                </CardContent>
            </Card>
            <Card className="border-border bg-card hover:border-primary/50 transition-colors cursor-pointer group">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Active Users</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">+2350</div>
                    <p className="text-xs text-muted-foreground">+180.1% from last month</p>
                </CardContent>
            </Card>
             <Card className="border-border bg-card hover:border-primary/50 transition-colors cursor-pointer group">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Active Sessions</CardTitle>
                    <Zap className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">+12,234</div>
                    <p className="text-xs text-muted-foreground">+19% from last month</p>
                </CardContent>
            </Card>
        </GenericGrid>
    )
}

function ListDemo() {
    return (
        <Card className="border-border bg-card">
            <CardHeader>
                <CardTitle>Team Contacts</CardTitle>
                <CardDescription>A schema-aware list demo with multiple variants.</CardDescription>
            </CardHeader>
            <CardContent>
                <GenericList
                    data={users}
                    variant="card"
                    gap="md"
                    schema={{
                        primary: { key: 'name', type: 'text' },
                        secondary: { key: 'email', type: 'text' },
                        avatar: { key: 'avatar', type: 'avatar', label: 'User Avatar' },
                        trailing: { key: 'role', type: 'badge' },
                        meta: [
                            { key: 'lastActive', type: 'text' }
                        ]
                    }}
                    onItemClick={(item) => console.log('Clicked:', item)}
                />
            </CardContent>
        </Card>
    )
}

function RendererDemo() {
    const userProfile = {
        name: 'Ayman Mustafa',
        email: 'ayman@example.com',
        website: 'https://genui.dev',
        role: 'Lead Architect',
        bio: 'Building the future of headless UI infrastructure.',
        rating: 5,
        progress: 85,
        joined: '2024-01-15'
    }

    return (
        <Card className="border-border bg-card">
            <CardHeader>
                <CardTitle>Profile Details</CardTitle>
                <CardDescription>Deep data rendering using GenericRenderer.</CardDescription>
            </CardHeader>
            <CardContent>
                <GenericRenderer
                    data={userProfile}
                    layout="grid"
                    columns={2}
                    gap="lg"
                    schema={{
                        name: { key: 'name', type: 'text', label: 'Full Name' },
                        email: { key: 'email', type: 'email', label: 'Email Address' },
                        website: { key: 'website', type: 'url', label: 'Website' },
                        role: { key: 'role', type: 'badge', label: 'Role' },
                        progress: { key: 'progress', type: 'progress', label: 'System Mastery' },
                        rating: { key: 'rating', type: 'rating', label: 'Reliability' },
                        joined: { key: 'joined', type: 'date', label: 'Member Since' },
                        bio: { key: 'bio', type: 'text', label: 'Biography', className: 'col-span-2 italic text-muted-foreground' }
                    }}
                />
            </CardContent>
        </Card>
    )
}

function ActionDemo() {
    const actions: ActionDef[] = [
        {
            id: 'save',
            label: 'Save Changes',
            icon: <Check className="size-4 mr-2" />,
            intent: 'primary',
            run: async () => { await new Promise(r => setTimeout(r, 1000)) }
        },
        {
            id: 'delete',
            label: 'Delete Project',
            icon: <Trash2 className="size-4 mr-2" />,
            intent: 'danger',
            confirm: {
                title: 'Are you absolutely sure?',
                description: 'This action cannot be undone. This will permanently delete your project.',
                destructive: true
            },
            run: async () => { console.log('Deleted!') }
        },
        {
            id: 'export',
            label: 'Export Data',
            icon: <ExternalLink className="size-4 mr-2" />,
            run: () => { console.log('Exporting...') }
        }
    ]

    return (
        <ActionProvider actions={actions}>
            <div className="grid gap-6 md:grid-cols-2">
                <Card className="border-border bg-card">
                    <CardHeader>
                        <CardTitle>Action Components</CardTitle>
                        <CardDescription>Buttons with intent and confirmations.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex flex-wrap gap-3">
                            <ActionButton action={actions[0]} />
                            <ActionButton action={actions[1]} />
                            <ActionMenu actions={actions} />
                        </div>
                    </CardContent>
                </Card>

                <Card className="border-border bg-card">
                    <CardHeader>
                        <CardTitle>Action Bar</CardTitle>
                        <CardDescription>Smart toolbar with overflow handling.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="p-4 border rounded-lg bg-muted/20">
                            <ActionBar actions={actions} maxVisible={2} />
                        </div>
                    </CardContent>
                </Card>
            </div>
        </ActionProvider>
    )
}

function StateBoundaryDemo() {
    const [state, setState] = React.useState<'loading' | 'error' | 'empty' | 'success'>('loading')

    const mockState = {
        isLoading: state === 'loading',
        isError: state === 'error',
        error: state === 'error' ? new Error('Failed to fetch data') : null,
        data: state === 'success' ? ['Item 1', 'Item 2', 'Item 3'] : (state === 'empty' ? [] : undefined)
    }

    return (
        <Card className="border-border bg-card h-full">
            <CardHeader>
                <div className="flex items-center justify-between">
                    <CardTitle>Async State Handling</CardTitle>
                    <div className="flex gap-2 shrink-0">
                        <Button size="sm" variant={state === 'loading' ? 'default' : 'outline'} onClick={() => setState('loading')}>Loading</Button>
                        <Button size="sm" variant={state === 'error' ? 'default' : 'outline'} onClick={() => setState('error')}>Error</Button>
                        <Button size="sm" variant={state === 'empty' ? 'default' : 'outline'} onClick={() => setState('empty')}>Empty</Button>
                        <Button size="sm" variant={state === 'success' ? 'default' : 'outline'} onClick={() => setState('success')}>Success</Button>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="h-[300px]">
                <StateBoundary 
                    state={mockState}
                    onRetry={() => setState('loading')}
                >
                    {({ data }) => (
                         <div className="space-y-2">
                            {data.map((item, i) => (
                                <div key={i} className="p-3 border rounded-md flex items-center gap-3">
                                    <div className="h-2 w-2 rounded-full bg-primary" />
                                    {item}
                                </div>
                            ))}
                        </div>
                    )}
                </StateBoundary>
            </CardContent>
        </Card>
    )
}

function MotionDemo() {
    const [isVisible, setIsVisible] = React.useState(true)
    const items = ['Animation Preset', 'Reduced Motion Support', 'Staggered Entrance', 'Spring Easings', 'Tailwind Integrated']

    return (
        <MotionProvider>
            <div className="space-y-8">
                <Card className="border-border bg-card">
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <div>
                                <CardTitle>Motion System</CardTitle>
                                <CardDescription>CSS-first animation primitives.</CardDescription>
                            </div>
                            <Button size="sm" variant="outline" onClick={() => setIsVisible(!isVisible)}>Toggle List</Button>
                        </div>
                    </CardHeader>
                    <CardContent>
                        {isVisible && (
                            <Stagger animation="slideInUp" staggerDelay={80} className="space-y-2">
                                {items.map((item, i) => (
                                    <div key={i} className="p-4 rounded-lg bg-muted/30 border border-white/5 flex items-center gap-3">
                                        <div className="size-2 rounded-full bg-primary animate-pulse" />
                                        {item}
                                    </div>
                                ))}
                            </Stagger>
                        )}
                    </CardContent>
                </Card>

                <div className="grid gap-6 md:grid-cols-3">
                    <Transition className="p-8 rounded-xl bg-primary/10 border border-primary/20 hover:scale-105 cursor-pointer">
                        <h4 className="font-semibold mb-2">Scale Transition</h4>
                        <p className="text-sm text-muted-foreground">Smooth scaling on hover using Transition component.</p>
                    </Transition>
                    <Transition className="p-8 rounded-xl bg-violet-500/10 border border-violet-500/20 hover:-translate-y-2 cursor-pointer">
                        <h4 className="font-semibold mb-2">Slide Transition</h4>
                        <p className="text-sm text-muted-foreground">Elevation effect with vertical translation.</p>
                    </Transition>
                    <Transition className="p-8 rounded-xl bg-orange-500/10 border border-orange-500/20 hover:rotate-2 cursor-pointer">
                        <h4 className="font-semibold mb-2">Rotate Transition</h4>
                        <p className="text-sm text-muted-foreground">Dynamic rotation with customized timing.</p>
                    </Transition>
                </div>
            </div>
        </MotionProvider>
    )
}

// --- Component Preview Wrapper ---

interface ComponentPreviewProps {
  children: React.ReactNode
  code: string
  title: string
  description?: string
}

function ComponentPreview({ children, code, title, description }: ComponentPreviewProps) {
  const [activeTab, setActiveTab] = React.useState<'preview' | 'code'>('preview')
  const [copied, setCopied] = React.useState(false)

  const copyCode = () => {
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-1">
        <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
        {description && <p className="text-sm text-muted-foreground">{description}</p>}
      </div>
      
      <Tabs value={activeTab} onValueChange={(v: any) => setActiveTab(v)} className="relative mr-auto w-full">
        <div className="flex items-center justify-between pb-3">
          <TabsList className="w-full justify-start rounded-none border-b bg-transparent p-0">
            <TabsTrigger
              value="preview"
              className="relative h-9 rounded-none border-b-2 border-b-transparent bg-transparent px-4 pb-3 pt-2 font-semibold text-muted-foreground shadow-none transition-none data-[state=active]:border-b-primary data-[state=active]:text-foreground data-[state=active]:shadow-none"
            >
              Preview
            </TabsTrigger>
            <TabsTrigger
              value="code"
              className="relative h-9 rounded-none border-b-2 border-b-transparent bg-transparent px-4 pb-3 pt-2 font-semibold text-muted-foreground shadow-none transition-none data-[state=active]:border-b-primary data-[state=active]:text-foreground data-[state=active]:shadow-none"
            >
              Code
            </TabsTrigger>
          </TabsList>
        </div>
        <TabsContent value="preview" className="relative rounded-md border min-h-[400px] flex items-center justify-center p-10 bg-muted/10">
          <div className="w-full">{children}</div>
        </TabsContent>
        <TabsContent value="code">
           <div className="relative overflow-hidden rounded-md border bg-muted/50">
             <Button
                size="icon"
                variant="ghost"
                className="absolute right-4 top-4 z-10 size-8 text-muted-foreground hover:bg-muted"
                onClick={copyCode}
             >
                {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
             </Button>
             <pre className="overflow-x-auto p-4 text-sm font-mono leading-relaxed bg-[#0d0d0f]">
               <code className="text-emerald-400">{code}</code>
             </pre>
           </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

// --- Demo Code Snippets ---

const tableCode = `import { GenericTable } from "@/components/systems/generic-table/generic-table"

const columns = [
  { id: "name", accessorKey: "name", header: "Name" },
  { id: "email", accessorKey: "email", header: "Email" },
  { id: "role", accessorKey: "role", header: "Role" },
]

export default function TableDemo() {
  return (
    <GenericTable 
      data={users} 
      columns={columns} 
      className="border rounded-md"
      selectable="multiple"
    />
  )
}`

const formCode = `import { GenericForm } from "@/components/systems/generic-form/generic-form"
import { z } from "zod"

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  role: z.enum(["admin", "user"]),
})

export default function FormDemo() {
  return (
    <GenericForm
      schema={schema}
      fields={{
        name: { type: "text", label: "Full Name" },
        email: { type: "email", label: "Email Address" },
        role: { 
          type: "select", 
          label: "Role", 
          options: [{ label: "Admin", value: "admin" }, { label: "User", value: "user" }] 
        }
      }}
      onSubmit={console.log}
    />
  )
}`

const layoutCode = `import { AppLayout, useLayout } from "@/components/systems/app-layout/app-layout"

export default function Dashboard() {
  return (
    <AppLayout headerVariant="sticky">
      <AppLayout.Header>Nav Title</AppLayout.Header>
      <AppLayout.Sidebar>Menu items...</AppLayout.Sidebar>
      <AppLayout.Main>Page content...</AppLayout.Main>
    </AppLayout>
  )
}`

const listCode = `import { GenericList } from "@/components/systems/generic-list/generic-list"

export default function ListDemo() {
  return (
    <GenericList
      data={users}
      variant="card"
      schema={{
        primary: { key: "name", type: "text" },
        secondary: { key: "email", type: "text" },
        avatar: { key: "avatar", type: "avatar" },
        trailing: { key: "role", type: "badge" }
      }}
    />
  )
}`

const rendererCode = `import { GenericRenderer } from "@/components/systems/generic-renderer/generic-renderer"

export default function Profile() {
  return (
    <GenericRenderer
      data={user}
      layout="grid"
      columns={2}
      schema={{
        name: { key: "name", type: "text" },
        role: { key: "role", type: "badge" },
        progress: { key: "progress", type: "progress" }
      }}
    />
  )
}`

const actionCode = `import { ActionButton, ActionProvider } from "@/components/systems/action/action-system"

const actions = [
  { id: "save", label: "Save", intent: "primary", run: () => save() },
  { id: "delete", label: "Delete", intent: "danger", confirm: { title: "Sure?" }, run: () => del() }
]

export default function ActionDemo() {
  return (
    <ActionProvider actions={actions}>
      <ActionButton action={actions[0]} />
    </ActionProvider>
  )
}`

const stateCode = `import { StateBoundary } from "@/components/systems/state/state-boundary"

export default function AsyncPage() {
  const { data, isLoading, error } = useQuery(...)

  return (
    <StateBoundary state={{ data, isLoading, isError: !!error }}>
      {({ data }) => <List renderItems={data} />}
    </StateBoundary>
  )
}`

const motionCode = `import { Stagger, Transition } from "@/components/systems/motion/motion-system"

export default function Animated() {
  return (
    <Stagger animation="slideInUp" className="space-y-2">
      <div className="item">1</div>
      <div className="item">2</div>
    </Stagger>
  )
}`

const gridCode = `import { GenericGrid } from "@/components/systems/generic-grid/generic-grid"

export default function Gallery() {
  return (
    <GenericGrid minColumnWidth="300px">
      <div>Card 1</div>
      <div>Card 2</div>
    </GenericGrid>
  )
}`

export default function DemoPage() {
  const [activeTab, setActiveTab] = React.useState('table')

  const navItems = [
    { id: 'table', label: 'Data Table', icon: <TableIcon className="size-4" /> },
    { id: 'list', label: 'Smart List', icon: <ListIcon className="size-4" /> },
    { id: 'form', label: 'Schema Form', icon: <FormInput className="size-4" /> },
    { id: 'renderer', label: 'Renderer', icon: <Palette className="size-4" /> },
    { id: 'action', label: 'Actions', icon: <MousePointer2 className="size-4" /> },
    { id: 'state', label: 'Async State', icon: <Activity className="size-4" /> },
    { id: 'motion', label: 'Motion', icon: <Zap className="size-4" /> },
    { id: 'grid', label: 'Layout Grid', icon: <Layout className="size-4" /> },
    { id: 'layout', label: 'App Layout', icon: <Box className="size-4" /> },
  ]

  return (
    <div className="min-h-screen bg-[#0a0a0b] text-foreground">
        <AppLayout
            headerVariant="sticky"
            sidebarWidth="280px"
        >
            <AppLayout.Header className="justify-between border-b px-6 bg-background/50 backdrop-blur-md">
                <div className="flex items-center gap-3">
                    <div className="size-8 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
                        <Box className="size-5 text-primary-foreground" />
                    </div>
                    <div>
                        <span className="font-bold text-lg tracking-tight block leading-none">GenUI</span>
                        <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-widest mt-0.5">Systems Infrastructure</span>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <div className="hidden md:flex gap-4 mr-4 text-sm font-medium text-muted-foreground">
                         <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
                         <Link href="#" className="hover:text-foreground transition-colors">Components</Link>
                         <Link href="#" className="hover:text-foreground transition-colors">Themes</Link>
                    </div>
                    <Badge variant="outline" className="hidden sm:flex border-primary/20 text-primary bg-primary/5">v0.1.0-alpha</Badge>
                    <Link href="https://github.com/MEClouds/gen-ui" target="_blank">
                        <Button variant="ghost" size="icon" className="size-8">
                             <svg viewBox="0 0 24 24" className="size-4 fill-current"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                        </Button>
                    </Link>
                </div>
            </AppLayout.Header>

            <AppLayout.Sidebar 
                className="border-r bg-muted/30 pt-4"
                header={<div className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em] mb-4 px-3 opacity-50">Core Capabilities</div>}
            >
                <div className="space-y-1 px-1">
                    {navItems.map((item) => (
                        <Button
                            key={item.id}
                            variant={activeTab === item.id ? 'secondary' : 'ghost'}
                            className={cn(
                                "w-full justify-start gap-3 h-10 px-3 transition-all duration-200 group",
                                activeTab === item.id ? "bg-primary/10 text-primary hover:bg-primary/20" : "text-muted-foreground hover:translate-x-1"
                            )}
                            onClick={() => setActiveTab(item.id)}
                        >
                            <span className={cn(
                                "p-1 rounded transition-colors",
                                activeTab === item.id ? "bg-primary/10" : "bg-muted group-hover:bg-muted/80"
                            )}>
                                {item.icon}
                            </span>
                            <span className="font-medium">{item.label}</span>
                        </Button>
                    ))}
                </div>
            </AppLayout.Sidebar>

            <AppLayout.Main maxWidth="xl" centered padding="xl" className="py-12">
                <div className="space-y-12">
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <div className="flex items-center gap-2 mb-4">
                             <Badge variant="outline" className="text-[10px] font-bold tracking-widest uppercase border-primary/20 text-primary bg-primary/10 px-2 py-0.5">Preview</Badge>
                             <div className="h-px flex-1 bg-border" />
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-white">
                            The Preview <span className="text-muted-foreground font-light italic">Environment</span>
                        </h1>
                        <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
                            GenUI provides atomic, registry-based systems for building complex React applications. 
                            Select a system from the sidebar to visualize its implementation and code architecture.
                        </p>
                    </motion.div>

                    <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                        <div className="hidden">
                            <TabsList>
                                {navItems.map(item => <TabsTrigger key={item.id} value={item.id}>{item.label}</TabsTrigger>)}
                            </TabsList>
                        </div>

                        <TabsContent value="table" className="mt-0 focus-visible:outline-none space-y-8">
                             <ComponentPreview 
                                title="Generic Table" 
                                description="A polymorphic data table with selection, sorting, and custom cell rendering."
                                code={tableCode}
                             >
                                <TableDemo />
                             </ComponentPreview>
                        </TabsContent>

                        <TabsContent value="list" className="mt-0 focus-visible:outline-none">
                            <ComponentPreview 
                                title="Smart List" 
                                description="A flexible list system that adapts to its data schema with multiple layout variants."
                                code={listCode}
                             >
                                <ListDemo />
                             </ComponentPreview>
                        </TabsContent>

                        <TabsContent value="form" className="mt-0 focus-visible:outline-none">
                            <ComponentPreview 
                                title="Generic Form" 
                                description="Fully automated forms driven by Zod schemas. Handles validation and layout out of the box."
                                code={formCode}
                             >
                                <FormDemo />
                             </ComponentPreview>
                        </TabsContent>

                        <TabsContent value="renderer" className="mt-0 focus-visible:outline-none">
                            <ComponentPreview 
                                title="Data Renderer" 
                                description="A system to visualize complex data structures into typed, formatted UI components."
                                code={rendererCode}
                             >
                                <RendererDemo />
                             </ComponentPreview>
                        </TabsContent>

                        <TabsContent value="action" className="mt-0 focus-visible:outline-none">
                             <ComponentPreview 
                                title="Action System" 
                                description="Unified interaction handling with built-in intent management and confirmations."
                                code={actionCode}
                             >
                                <ActionDemo />
                             </ComponentPreview>
                        </TabsContent>

                        <TabsContent value="state" className="mt-0 focus-visible:outline-none">
                            <div className="max-w-3xl mx-auto">
                                <ComponentPreview 
                                    title="State Boundary" 
                                    description="A structural pattern to handle loading, error, and empty states consistently."
                                    code={stateCode}
                                >
                                    <StateBoundaryDemo />
                                </ComponentPreview>
                            </div>
                        </TabsContent>

                        <TabsContent value="motion" className="mt-0 focus-visible:outline-none">
                            <ComponentPreview 
                                title="Motion Infrastructure" 
                                description="Declarative animation primitives focused on performance and reduced motion support."
                                code={motionCode}
                             >
                                <MotionDemo />
                             </ComponentPreview>
                        </TabsContent>

                        <TabsContent value="grid" className="mt-0 focus-visible:outline-none">
                            <ComponentPreview 
                                title="Dynamic Grid" 
                                description="An intent-based grid system for responsive component layouts."
                                code={gridCode}
                             >
                                <GridDemo />
                             </ComponentPreview>
                        </TabsContent>

                        <TabsContent value="layout" className="mt-0 focus-visible:outline-none">
                             <ComponentPreview 
                                title="Application Layout" 
                                description="The structural shell for SaaS apps. Sidebar, header, and main content transitions."
                                code={layoutCode}
                             >
                                <LayoutDemo />
                             </ComponentPreview>
                        </TabsContent>
                    </Tabs>
                </div>
            </AppLayout.Main>
        </AppLayout>
    </div>
  )
}

