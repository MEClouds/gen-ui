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
import { Plus, Search, Filter, MoreHorizontal, FileText, Settings, Users, ArrowUpRight, Zap, Mail, Phone, ExternalLink, Trash2, Check, Star } from 'lucide-react'
import { z } from 'zod'
import { motion } from 'motion/react'
import type { ColumnDef, CellContext } from '../../../packages/systems/generic-table/types'
import { GenericList } from '../../../packages/systems/generic-list/generic-list'
import { GenericRenderer } from '../../../packages/systems/generic-renderer/generic-renderer'
import { ActionButton, ActionMenu, ActionBar, ActionProvider, ActionDef } from '../../../packages/systems/action/action-system'
import { Stagger, Transition, MotionProvider } from '../../../packages/systems/motion/motion-system'
import { AppLayout, useLayout } from '../../../packages/systems/app-layout/app-layout'
import { Layout, Table as TableIcon, List as ListIcon, FormInput, Activity, MousePointer2, Box, Palette, Code2 } from 'lucide-react'
import { CodeBlock } from '@/components/ui/code-block'
import { ThemeSwitcher } from '../../../packages/systems/theme/theme-system'

const DEMO_CODE = {
  table: `import { GenericTable } from 'genui'

const columns = [
  { id: 'name', accessorKey: 'name', header: 'Name' },
  { id: 'email', accessorKey: 'email', header: 'Email' },
  { 
    id: 'role', 
    accessorKey: 'role', 
    header: 'Role',
    cell: ({ value }) => <Badge>{value}</Badge>
  },
  {
    id: 'status',
    accessorKey: 'status',
    header: 'Status',
    cell: ({ value }) => (
      <div className="flex items-center gap-2">
        <span className={\`h-2 w-2 rounded-full \${value === 'active' ? 'bg-green-500' : 'bg-gray-300'}\`} />
        <span>{value}</span>
      </div>
    )
  }
]

export function TableDemo() {
  return (
    <GenericTable 
      data={users} 
      columns={columns} 
      selectable="multiple"
    />
  )
}`,
  form: `import { GenericForm } from 'genui'
import { z } from 'zod'

const userSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  role: z.enum(['admin', 'user', 'editor']).default('user'),
  status: z.boolean().default(true),
})

export function FormDemo() {
  return (
    <GenericForm
      schema={userSchema}
      defaultValues={{ role: 'user', status: true }}
      fields={{
        name: { type: 'text', label: 'Full Name' },
        email: { type: 'email', label: 'Email Address' },
        role: { 
          type: 'select',
          label: 'Role',
          options: [
            { label: 'Admin', value: 'admin' },
            { label: 'User', value: 'user' },
            { label: 'Editor', value: 'editor' }
          ]
        },
        status: { type: 'switch', label: 'Active Account' }
      }}
      onSubmit={(values) => console.log(values)}
    />
  )
}`,
  list: `import { GenericList } from 'genui'

export function ListDemo() {
  return (
    <GenericList
      data={users}
      variant="card"
      gap="md"
      schema={{
        primary: { key: 'name', type: 'text' },
        secondary: { key: 'email', type: 'text' },
        avatar: { key: 'avatar', type: 'avatar' },
        trailing: { key: 'role', type: 'badge' },
        meta: [
          { key: 'lastActive', type: 'text' }
        ]
      }}
    />
  )
}`,
  renderer: `import { GenericRenderer } from 'genui'

export function RendererDemo() {
  return (
    <GenericRenderer
      data={userProfile}
      layout="grid"
      columns={2}
      gap="lg"
      schema={{
        name: { key: 'name', type: 'text', label: 'Full Name' },
        email: { key: 'email', type: 'email', label: 'Email Address' },
        role: { key: 'role', type: 'badge', label: 'Role' },
        progress: { key: 'progress', type: 'progress', label: 'Mastery' },
        rating: { key: 'rating', type: 'rating', label: 'Reliability' },
        joined: { key: 'joined', type: 'date', label: 'Member Since' },
        bio: { key: 'bio', type: 'text', label: 'Biography' }
      }}
    />
  )
}`,
  action: `import { ActionButton, ActionMenu, ActionBar, ActionProvider } from 'genui'

const actions = [
  {
    id: 'save',
    label: 'Save Changes',
    icon: <Check />,
    intent: 'primary',
    run: async () => { /* save logic */ }
  },
  {
    id: 'delete',
    label: 'Delete Project',
    icon: <Trash2 />,
    intent: 'danger',
    confirm: {
      title: 'Are you sure?',
      description: 'This action cannot be undone.'
    },
    run: async () => { /* delete logic */ }
  }
]

export function ActionDemo() {
  return (
    <ActionProvider actions={actions}>
      <ActionButton action={actions[0]} />
      <ActionMenu actions={actions} />
      <ActionBar actions={actions} maxVisible={2} />
    </ActionProvider>
  )
}`,
  state: `import { StateBoundary } from 'genui'

export function StateDemo({ state }) {
  return (
    <StateBoundary 
      state={state}
      onRetry={() => fetchData()}
    >
      {({ data }) => (
        <div className="space-y-2">
          {data.map((item, i) => (
            <div key={i}>{item}</div>
          ))}
        </div>
      )}
    </StateBoundary>
  )
}`,
  motion: `import { Stagger, Transition, MotionProvider } from 'genui'

export function MotionDemo() {
  return (
    <MotionProvider>
      <Stagger animation="slideInUp" staggerDelay={80}>
        {items.map((item, i) => (
          <div key={i}>{item}</div>
        ))}
      </Stagger>
      
      <Transition className="hover:scale-105">
        <h4>Scale Transition</h4>
      </Transition>
    </MotionProvider>
  )
}`,
  grid: `import { GenericGrid } from 'genui'

export function GridDemo() {
  return (
    <GenericGrid minColumnWidth="300px" gap="4">
      <Card>Total Revenue: $45k</Card>
      <Card>Active Users: +2350</Card>
      <Card>Active Sessions: +12,234</Card>
    </GenericGrid>
  )
}`,
  layout: `import { AppLayout } from 'genui'

export function App() {
  return (
    <AppLayout headerVariant="sticky">
      <AppLayout.Header>
        <Logo />
      </AppLayout.Header>
      
      <AppLayout.Sidebar>
        <Navigation />
      </AppLayout.Sidebar>
      
      <AppLayout.Main>
        <Content />
      </AppLayout.Main>
    </AppLayout>
  )
}`
}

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
  const [showCode, setShowCode] = React.useState(false)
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
                <div className="flex items-center gap-2">
                    <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => setShowCode(!showCode)}
                        className={cn(showCode && "bg-primary/10 border-primary/20 text-primary")}
                    >
                        <FileText className="mr-2 h-4 w-4" /> 
                        {showCode ? 'Hide Code' : 'Show Code'}
                    </Button>
                    <Button size="sm"><Plus className="mr-2 h-4 w-4" /> Add User</Button>
                </div>
            </div>
        </CardHeader>
        <CardContent>
            {showCode ? (
                <CodeBlock code={DEMO_CODE.table} />
            ) : (
                <GenericTable 
                    data={users} 
                    columns={columns} 
                    className="border rounded-md"
                    selectable="multiple"
                />
            )}
        </CardContent>
    </Card>
  )
}

function FormDemo() {
  const [data, setData] = React.useState<any>(null)
  const [showCode, setShowCode] = React.useState(false)

  return (
    <div className="space-y-6">
        <div className="flex justify-end">
            <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setShowCode(!showCode)}
                className={cn(showCode && "bg-primary/10 border-primary/20 text-primary")}
            >
                <FileText className="mr-2 h-4 w-4" /> 
                {showCode ? 'Hide Code' : 'Show Code'}
            </Button>
        </div>
        
        {showCode ? (
            <CodeBlock code={DEMO_CODE.form} />
        ) : (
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
        )}
    </div>
  )
}

function LayoutDemo() {
    const { sidebarState, setSidebarState, sidebarPosition, headerVariant, toggleSidebar } = useLayout()
    const [showCode, setShowCode] = React.useState(false)

    return (
        <div className="space-y-6">
            <div className="flex justify-end">
                <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => setShowCode(!showCode)}
                    className={cn(showCode && "bg-primary/10 border-primary/20 text-primary")}
                >
                    <FileText className="mr-2 h-4 w-4" /> 
                    {showCode ? 'Hide Code' : 'Show Code'}
                </Button>
            </div>

            {showCode ? (
                <CodeBlock code={DEMO_CODE.layout} />
            ) : (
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
            )}
        </div>
    )
}

function GridDemo() {
    const [showCode, setShowCode] = React.useState(false)
    return (
        <div className="space-y-6">
            <div className="flex justify-end">
                <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => setShowCode(!showCode)}
                    className={cn(showCode && "bg-primary/10 border-primary/20 text-primary")}
                >
                    <FileText className="mr-2 h-4 w-4" /> 
                    {showCode ? 'Hide Code' : 'Show Code'}
                </Button>
            </div>
            
            {showCode ? (
                <CodeBlock code={DEMO_CODE.grid} />
            ) : (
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
            )}
        </div>
    )
}

function ListDemo() {
    const [showCode, setShowCode] = React.useState(false)
    return (
        <Card className="border-border bg-card">
            <CardHeader>
                <div className="flex items-center justify-between font-medium">
                    <div>
                        <CardTitle>Team Contacts</CardTitle>
                        <CardDescription>A schema-aware list demo with multiple variants.</CardDescription>
                    </div>
                    <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => setShowCode(!showCode)}
                        className={cn(showCode && "bg-primary/10 border-primary/20 text-primary")}
                    >
                        <FileText className="mr-2 h-4 w-4" /> 
                        {showCode ? 'Hide Code' : 'Show Code'}
                    </Button>
                </div>
            </CardHeader>
            <CardContent>
                {showCode ? (
                    <CodeBlock code={DEMO_CODE.list} />
                ) : (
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
                )}
            </CardContent>
        </Card>
    )
}

function RendererDemo() {
    const [showCode, setShowCode] = React.useState(false)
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
                <div className="flex items-center justify-between">
                    <div>
                        <CardTitle>Profile Details</CardTitle>
                        <CardDescription>Deep data rendering using GenericRenderer.</CardDescription>
                    </div>
                    <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => setShowCode(!showCode)}
                        className={cn(showCode && "bg-primary/10 border-primary/20 text-primary")}
                    >
                        <FileText className="mr-2 h-4 w-4" /> 
                        {showCode ? 'Hide Code' : 'Show Code'}
                    </Button>
                </div>
            </CardHeader>
            <CardContent>
                {showCode ? (
                    <CodeBlock code={DEMO_CODE.renderer} />
                ) : (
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
                )}
            </CardContent>
        </Card>
    )
}

function ActionDemo() {
    const [showCode, setShowCode] = React.useState(false)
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
            <div className="space-y-6">
                <div className="flex justify-end">
                    <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => setShowCode(!showCode)}
                        className={cn(showCode && "bg-primary/10 border-primary/20 text-primary")}
                    >
                        <FileText className="mr-2 h-4 w-4" /> 
                        {showCode ? 'Hide Code' : 'Show Code'}
                    </Button>
                </div>

                {showCode ? (
                    <CodeBlock code={DEMO_CODE.action} />
                ) : (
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
                )}
            </div>
        </ActionProvider>
    )
}

function StateBoundaryDemo() {
    const [state, setState] = React.useState<'loading' | 'error' | 'empty' | 'success'>('loading')
    const [showCode, setShowCode] = React.useState(false)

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
                    <div>
                        <CardTitle>Async State Handling</CardTitle>
                        <div className="flex gap-2 shrink-0 mt-2">
                            <Button size="sm" variant={state === 'loading' ? 'default' : 'outline'} onClick={() => setState('loading')}>Loading</Button>
                            <Button size="sm" variant={state === 'error' ? 'default' : 'outline'} onClick={() => setState('error')}>Error</Button>
                            <Button size="sm" variant={state === 'empty' ? 'default' : 'outline'} onClick={() => setState('empty')}>Empty</Button>
                            <Button size="sm" variant={state === 'success' ? 'default' : 'outline'} onClick={() => setState('success')}>Success</Button>
                        </div>
                    </div>
                    <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => setShowCode(!showCode)}
                        className={cn(showCode && "bg-primary/10 border-primary/20 text-primary")}
                    >
                        <FileText className="mr-2 h-4 w-4" /> 
                        {showCode ? 'Hide Code' : 'Show Code'}
                    </Button>
                </div>
            </CardHeader>
            <CardContent className="h-[300px]">
                {showCode ? (
                    <CodeBlock code={DEMO_CODE.state} />
                ) : (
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
                )}
            </CardContent>
        </Card>
    )
}

function MotionDemo() {
    const [isVisible, setIsVisible] = React.useState(true)
    const [showCode, setShowCode] = React.useState(false)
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
                            <div className="flex gap-2">
                                <Button 
                                    variant="outline" 
                                    size="sm" 
                                    onClick={() => setShowCode(!showCode)}
                                    className={cn(showCode && "bg-primary/10 border-primary/20 text-primary")}
                                >
                                    <FileText className="mr-2 h-4 w-4" /> 
                                    {showCode ? 'Hide Code' : 'Show Code'}
                                </Button>
                                <Button size="sm" variant="outline" onClick={() => setIsVisible(!isVisible)}>Toggle List</Button>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        {showCode ? (
                            <CodeBlock code={DEMO_CODE.motion} />
                        ) : (
                            <div className="space-y-8">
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

                                <div className="grid gap-6 md:grid-cols-3">
                                    <Transition className="p-8 rounded-xl bg-primary/10 border border-primary/20 hover:scale-105 cursor-pointer text-center">
                                        <h4 className="font-semibold mb-2">Scale Transition</h4>
                                        <p className="text-sm text-muted-foreground">Smooth scaling on hover using Transition component.</p>
                                    </Transition>
                                    <Transition className="p-8 rounded-xl bg-violet-500/10 border border-violet-500/20 hover:-translate-y-2 cursor-pointer text-center">
                                        <h4 className="font-semibold mb-2">Slide Transition</h4>
                                        <p className="text-sm text-muted-foreground">Elevation effect with vertical translation.</p>
                                    </Transition>
                                    <Transition className="p-8 rounded-xl bg-orange-500/10 border border-orange-500/20 hover:rotate-2 cursor-pointer text-center">
                                        <h4 className="font-semibold mb-2">Rotate Transition</h4>
                                        <p className="text-sm text-muted-foreground">Dynamic rotation with customized timing.</p>
                                    </Transition>
                                </div>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </MotionProvider>
    )
}



type NavItem = {
  id: string
  label: string
  icon: React.ReactNode
}

function SidebarHeader() {
  const { sidebarState } = useLayout()
  const isCollapsed = sidebarState === 'collapsed'

  return (
    <div
      className={cn(
        'text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2',
        isCollapsed ? 'text-center px-0' : 'px-2'
      )}
    >
      {!isCollapsed && 'Core Infrastructure'}
    </div>
  )
}

function SidebarNav({
  items,
  activeTab,
  setActiveTab,
}: {
  items: NavItem[]
  activeTab: string
  setActiveTab: (id: string) => void
}) {
  const { sidebarState } = useLayout()
  const isCollapsed = sidebarState === 'collapsed'

  return (
    <div className="space-y-1">
      {items.map((item) => (
        <Button
          key={item.id}
          variant={activeTab === item.id ? 'secondary' : 'ghost'}
          className={cn(
            'w-full',
            isCollapsed ? 'justify-center px-0' : 'justify-start gap-3',
            activeTab === item.id
              ? 'bg-primary/10 text-primary hover:bg-primary/20'
              : 'text-muted-foreground'
          )}
          onClick={() => setActiveTab(item.id)}
        >
          {item.icon}
          {!isCollapsed && item.label}
        </Button>
      ))}
    </div>
  )
}

function SidebarFooter() {
  const { sidebarState } = useLayout()
  const isCollapsed = sidebarState === 'collapsed'

  return (
    <div className="p-2">
      <Button
        variant="ghost"
        className={cn(
          'w-full text-muted-foreground',
          isCollapsed ? 'justify-center px-0' : 'justify-start'
        )}
        size="sm"
      >
        <Settings className={cn('size-4', !isCollapsed && 'mr-2')} />
        {!isCollapsed && 'Settings'}
      </Button>
    </div>
  )
}

export default function DemoPage() {
  const [activeTab, setActiveTab] = React.useState('table')

  const navItems: NavItem[] = [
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
    <div className="min-h-screen bg-transparent text-foreground">
        <AppLayout
            headerVariant="sticky"
            sidebarWidth="260px"
        >
            <AppLayout.Header className="justify-between">
                <div className="flex items-center gap-2">
                    <div className="size-8 rounded-lg bg-primary flex items-center justify-center">
                        <Box className="size-5 text-primary-foreground" />
                    </div>
                    <span className="font-bold text-lg tracking-tight">GenUI Systems</span>
                </div>
                <div className="flex items-center gap-4">
                    <Badge variant="outline" className="hidden sm:flex border-primary/20 text-primary">v0.1.0-alpha</Badge>
                    <ThemeSwitcher />
                    <div className="size-8 rounded-full bg-muted border border-border" />
                </div>
            </AppLayout.Header>

            <AppLayout.Sidebar 
                header={<SidebarHeader />}
                footer={<SidebarFooter />}
            >
                <SidebarNav items={navItems} activeTab={activeTab} setActiveTab={setActiveTab} />
            </AppLayout.Sidebar>

            <AppLayout.Main maxWidth="xl" centered padding="xl">
                <div className="space-y-8">
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <Badge variant="outline" className="mb-4 text-primary border-primary/20 bg-primary/10">Integrated Infrastructure</Badge>
                        <h1 className="text-4xl font-bold tracking-tight mb-4">
                            System Capabilities
                        </h1>
                        <p className="text-lg text-muted-foreground max-w-2xl">
                            GenUI provides atomic, registry-based systems for building complex React applications. 
                            Each tab below demonstrates a different core system.
                        </p>
                    </motion.div>

                    <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                        <div className="hidden">
                            <TabsList>
                                {navItems.map(item => <TabsTrigger key={item.id} value={item.id}>{item.label}</TabsTrigger>)}
                            </TabsList>
                        </div>

                        <TabsContent value="table" className="mt-0 focus-visible:outline-none">
                            <TableDemo />
                        </TabsContent>

                        <TabsContent value="list" className="mt-0 focus-visible:outline-none">
                            <ListDemo />
                        </TabsContent>

                        <TabsContent value="form" className="mt-0 focus-visible:outline-none">
                            <FormDemo />
                        </TabsContent>

                        <TabsContent value="renderer" className="mt-0 focus-visible:outline-none">
                            <RendererDemo />
                        </TabsContent>

                        <TabsContent value="action" className="mt-0 focus-visible:outline-none">
                            <ActionDemo />
                        </TabsContent>

                        <TabsContent value="state" className="mt-0 focus-visible:outline-none">
                            <div className="max-w-3xl mx-auto">
                                <StateBoundaryDemo />
                            </div>
                        </TabsContent>

                        <TabsContent value="motion" className="mt-0 focus-visible:outline-none">
                            <MotionDemo />
                        </TabsContent>

                        <TabsContent value="grid" className="mt-0 focus-visible:outline-none">
                            <GridDemo />
                        </TabsContent>

                        <TabsContent value="layout" className="mt-0 focus-visible:outline-none">
                            <LayoutDemo />
                        </TabsContent>
                    </Tabs>
                </div>
            </AppLayout.Main>
        </AppLayout>
    </div>
  )
}
