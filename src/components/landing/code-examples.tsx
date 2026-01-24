"use client"
import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { cn } from '@/lib/utils'

const examples = [
  {
    id: 'form',
    label: 'Form',
    code: `import { GenericForm } from '@/genui/form'
import { z } from 'zod'

const userSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  role: z.enum(['admin', 'editor', 'viewer']),
  notifications: z.boolean().default(true),
})

export function UserForm() {
  return (
    <GenericForm
      schema={userSchema}
      onSubmit={async (data) => {
        await createUser(data)
      }}
      fields={[
        { name: 'name', label: 'Full Name' },
        { name: 'email', type: 'email' },
        { name: 'role', type: 'select', options: roles },
        { name: 'notifications', type: 'switch' },
      ]}
    />
  )
}`,
  },
  {
    id: 'table',
    label: 'Table',
    code: `import { GenericTable } from '@/genui/table'

const columns = [
  { key: 'name', header: 'Name', sortable: true },
  { key: 'email', header: 'Email' },
  { key: 'role', header: 'Role', filterable: true },
  { key: 'createdAt', header: 'Joined', 
    render: (date) => formatDate(date) },
]

export function UsersTable({ users }) {
  return (
    <GenericTable
      data={users}
      columns={columns}
      selectable
      pagination={{ pageSize: 10 }}
      onRowClick={(user) => navigate(\`/users/\${user.id}\`)}
      emptyState={<EmptyUsers />}
    />
  )
}`,
  },
  {
    id: 'state',
    label: 'State',
    code: `import { StateBoundary } from '@/genui/state'
import { useQuery } from '@tanstack/react-query'

export function UserProfile({ userId }) {
  const query = useQuery({
    queryKey: ['user', userId],
    queryFn: () => fetchUser(userId),
  })

  return (
    <StateBoundary
      isLoading={query.isLoading}
      isError={query.isError}
      error={query.error}
      isEmpty={!query.data}
      loadingFallback={<ProfileSkeleton />}
      errorFallback={<ProfileError />}
      emptyFallback={<UserNotFound />}
    >
      <ProfileCard user={query.data} />
    </StateBoundary>
  )
}`,
  },
  {
    id: 'action',
    label: 'Action',
    code: `import { ActionButton, ActionGroup } from '@/genui/action'

export function PostActions({ post }) {
  return (
    <ActionGroup>
      <ActionButton
        intent="primary"
        action={async () => await publishPost(post.id)}
        loadingText="Publishing..."
        successText="Published!"
      >
        Publish
      </ActionButton>
      
      <ActionButton
        intent="destructive"
        action={() => deletePost(post.id)}
        confirm={{
          title: 'Delete post?',
          description: 'This cannot be undone.',
        }}
      >
        Delete
      </ActionButton>
    </ActionGroup>
  )
}`,
  },
  {
    id: 'layout',
    label: 'Layout',
    code: `import { AppLayout, Stack, Sidebar } from '@/genui/layout'

export function DashboardLayout({ children }) {
  return (
    <AppLayout>
      <Sidebar
        width={280}
        collapsible
        header={<Logo />}
        footer={<UserMenu />}
      >
        <Navigation items={navItems} />
      </Sidebar>
      
      <Stack as="main" gap="lg" padding="xl">
        <Breadcrumbs />
        {children}
      </Stack>
    </AppLayout>
  )
}`,
  },
]

export function CodeExamples() {
  const [activeTab, setActiveTab] = useState('form')
  const activeExample = examples.find((e) => e.id === activeTab)

  return (
    <section className="relative py-32 bg-[#0a0a0b]">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span
            className="inline-block px-3 py-1 mb-4 text-xs font-medium tracking-wider uppercase text-emerald-400 bg-emerald-500/10 rounded-full border border-emerald-500/20"
            style={{ fontFamily: 'JetBrains Mono, monospace' }}
          >
            Examples
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Clean APIs.
            <span className="text-white/40"> Real code.</span>
          </h2>
        </motion.div>

        {/* Code window */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          {/* Glow */}
          <div className="absolute -inset-4 bg-gradient-to-r from-emerald-600/10 via-cyan-600/10 to-violet-600/10 rounded-2xl blur-xl" />

          <div className="relative rounded-xl border border-white/10 bg-[#0d0d0f] overflow-hidden shadow-2xl">
            {/* Tabs */}
            <div className="flex items-center gap-1 px-4 py-3 border-b border-white/10 bg-white/[0.02] overflow-x-auto">
              <div className="flex gap-1.5 mr-4">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>

              {examples.map((example) => (
                <button
                  key={example.id}
                  onClick={() => setActiveTab(example.id)}
                  className={cn(
                    'px-4 py-1.5 text-sm rounded-md transition-colors',
                    activeTab === example.id
                      ? 'bg-white/10 text-white'
                      : 'text-white/40 hover:text-white/60',
                  )}
                  style={{ fontFamily: 'JetBrains Mono, monospace' }}
                >
                  {example.label}
                </button>
              ))}
            </div>

            {/* Code content */}
            <div className="p-6 min-h-[400px] overflow-x-auto">
              <AnimatePresence mode="wait">
                <motion.pre
                  key={activeTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="text-sm leading-relaxed"
                  style={{ fontFamily: 'JetBrains Mono, monospace' }}
                >
                  <code>
                    {activeExample?.code.split('\n').map((line, i) => (
                      <div key={i} className="flex">
                        <span className="w-8 text-white/20 select-none text-right pr-4">
                          {i + 1}
                        </span>
                        <span className="text-white/80">
                          {highlightLine(line)}
                        </span>
                      </div>
                    ))}
                  </code>
                </motion.pre>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function highlightLine(line: string): React.ReactNode {
  // Escape HTML characters first to prevent them from being parsed as tags
  let result = line
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

  // Strings
  result = result.replace(
    /('(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*"|`(?:[^`\\]|\\.)*`)/g,
    '<span class="text-emerald-400">$1</span>',
  )

  // Keywords
  const keywords = [
    'import',
    'from',
    'export',
    'function',
    'return',
    'const',
    'async',
    'await',
    'default',
    'type',
  ]
  keywords.forEach((kw) => {
    result = result.replace(
      new RegExp(`\\b${kw}\\b`, 'g'),
      `<span class="text-violet-400">${kw}</span>`,
    )
  })

  // JSX/Components (tags like <GenericForm or </GenericForm)
  result = result.replace(
    /(&lt;)(\/)?([a-zA-Z][\w-]*)/g,
    '$1$2<span class="text-cyan-400">$3</span>',
  )

  // Types/Globals
  const types = ['z', 'string', 'email', 'enum', 'boolean', 'number']
  types.forEach((t) => {
    result = result.replace(
      new RegExp(`\\b${t}\\b`, 'g'),
      `<span class="text-blue-400">${t}</span>`,
    )
  })

  // Comments
  result = result.replace(
    /(\/\/.*)$/g,
    '<span class="text-white/30">$1</span>',
  )

  return <span dangerouslySetInnerHTML={{ __html: result }} />
}
