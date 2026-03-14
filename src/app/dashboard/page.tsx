'use client'
import { AppLayout } from "@/components/genui/layout/app-layout"
import { GenericGrid, GridItem } from "@/components/genui/grid/generic-grid"
import { GenericTable } from "@/components/genui/table/generic-table"
import { GenericList } from "@/components/genui/list/generic-list"
import { GenericRenderer } from "@/components/genui/renderer/generic-renderer"
import { StateBoundary, LoadingSkeleton } from "@/components/genui/state/state-boundary"
import { ActionBar, ActionMenu, defineAction } from "@/components/genui/action/action-system"
import { useState } from "react"

// Mock data - replace with actual API calls
const mockMetrics = {
  totalRevenue: "$124,563",
  totalOrders: 1247,
  avgOrderValue: "$99.89",
  conversionRate: "3.24%",
  revenueChange: "+12.5%",
  ordersChange: "+8.3%",
  avgOrderChange: "+4.2%",
  conversionChange: "-0.5%"
}

const mockOrders = [
  { 
    id: "ORD-001", 
    customer: "John Smith", 
    total: 299.99, 
    status: "completed", 
    date: "2024-02-04",
    items: 3,
    payment: "Credit Card"
  },
  { 
    id: "ORD-002", 
    customer: "Sarah Johnson", 
    total: 149.50, 
    status: "processing", 
    date: "2024-02-04",
    items: 2,
    payment: "PayPal"
  },
  { 
    id: "ORD-003", 
    customer: "Mike Davis", 
    total: 599.00, 
    status: "pending", 
    date: "2024-02-03",
    items: 5,
    payment: "Credit Card"
  },
  { 
    id: "ORD-004", 
    customer: "Emily Chen", 
    total: 89.99, 
    status: "completed", 
    date: "2024-02-03",
    items: 1,
    payment: "Apple Pay"
  },
  { 
    id: "ORD-005", 
    customer: "David Wilson", 
    total: 449.99, 
    status: "shipped", 
    date: "2024-02-02",
    items: 4,
    payment: "Credit Card"
  },
]

const mockTopProducts = [
  { id: 1, name: "Wireless Headphones Pro", sales: 342, revenue: "$51,300" },
  { id: 2, name: "Smart Watch Series 5", sales: 256, revenue: "$38,400" },
  { id: 3, name: "Laptop Stand Premium", sales: 189, revenue: "$9,450" },
  { id: 4, name: "USB-C Hub 7-in-1", sales: 423, revenue: "$16,920" },
  { id: 5, name: "Mechanical Keyboard RGB", sales: 167, revenue: "$25,050" },
]

const mockRecentActivity = [
  { id: 1, primary: "New order placed", secondary: "ORD-001 - $299.99", meta: "2 min ago" },
  { id: 2, primary: "Order shipped", secondary: "ORD-005 - David Wilson", meta: "15 min ago" },
  { id: 3, primary: "Product review", secondary: "Wireless Headphones Pro - 5 stars", meta: "1 hour ago" },
  { id: 4, primary: "Low stock alert", secondary: "Smart Watch Series 5 - 12 units left", meta: "2 hours ago" },
  { id: 5, primary: "Payment received", secondary: "ORD-002 - $149.50", meta: "3 hours ago" },
]

// Metric Card Component
function MetricCard({ title, value, change, trend }: { 
  title: string
  value: string
  change: string
  trend: "up" | "down"
}) {
  return (
    <div style={{ 
      padding: "1.5rem", 
      border: "1px solid #e5e7eb", 
      borderRadius: "8px",
      backgroundColor: "white"
    }}>
      <div style={{ fontSize: "0.875rem", color: "#6b7280", marginBottom: "0.5rem" }}>
        {title}
      </div>
      <div style={{ fontSize: "1.875rem", fontWeight: "700", marginBottom: "0.5rem" }}>
        {value}
      </div>
      <div style={{ 
        fontSize: "0.875rem", 
        color: trend === "up" ? "#10b981" : "#ef4444",
        fontWeight: "500"
      }}>
        {change}
      </div>
    </div>
  )
}

// Order columns configuration
const orderColumns = [
  { 
    id: "orderId", 
    header: "Order ID", 
    accessorKey: "id", 
    sortable: true 
  },
  { 
    id: "customer", 
    header: "Customer", 
    accessorKey: "customer", 
    sortable: true 
  },
  { 
    id: "date", 
    header: "Date", 
    accessorKey: "date", 
    sortable: true 
  },
  { 
    id: "items", 
    header: "Items", 
    accessorKey: "items" 
  },
  { 
    id: "total", 
    header: "Total", 
    accessorKey: "total",
    sortable: true,
    cell: ({ row }: any) => `$${row.total.toFixed(2)}`
  },
  { 
    id: "status", 
    header: "Status", 
    accessorKey: "status",
    cell: ({ row }: any) => {
      const status = row.status
      const colors: Record<string, string> = {
        completed: "#10b981",
        processing: "#f59e0b",
        pending: "#6b7280",
        shipped: "#3b82f6"
      }
      return (
        <span style={{
          padding: "0.25rem 0.75rem",
          borderRadius: "9999px",
          fontSize: "0.75rem",
          fontWeight: "500",
          backgroundColor: colors[status] + "20",
          color: colors[status]
        }}>
          {status.charAt(0).toUpperCase() + status.slice(1)}
        </span>
      )
    }
  },
]

// Order actions
const orderActions = [
  defineAction({ 
    id: "view", 
    label: "View Details", 
    run: () => console.log("View order") 
  }),
  defineAction({ 
    id: "invoice", 
    label: "Download Invoice", 
    run: () => console.log("Download invoice") 
  }),
  defineAction({ 
    id: "refund", 
    label: "Process Refund", 
    intent: "danger",
    confirm: {
      title: "Process Refund",
      description: "Are you sure you want to refund this order?"
    },
    run: () => console.log("Process refund") 
  }),
]

export function EcommerceDashboard() {
  const [selectedOrder, setSelectedOrder] = useState<string | null>(null)

  // Simulate async state
  const ordersQuery = {
    data: mockOrders,
    isLoading: false,
    error: null
  }

  return (
    <AppLayout 
      sidebarPosition="left"
      defaultSidebarState="expanded"
      collapseBreakpoint="md"
    >
      <AppLayout.Header>
        <div style={{ 
          display: "flex", 
          justifyContent: "space-between", 
          alignItems: "center",
          width: "100%",
          padding: "0 1rem"
        }}>
          <h1 style={{ fontSize: "1.5rem", fontWeight: "700" }}>E-Commerce Dashboard</h1>
          <div style={{ fontSize: "0.875rem", color: "#6b7280" }}>
            Last updated: 2 min ago
          </div>
        </div>
      </AppLayout.Header>

      <AppLayout.Sidebar>
        <nav style={{ padding: "1rem" }}>
          <div style={{ marginBottom: "1rem" }}>
            <div style={{ 
              padding: "0.75rem", 
              backgroundColor: "#f3f4f6", 
              borderRadius: "6px",
              fontWeight: "500",
              marginBottom: "0.5rem"
            }}>
              📊 Dashboard
            </div>
            <div style={{ padding: "0.75rem", cursor: "pointer" }}>📦 Products</div>
            <div style={{ padding: "0.75rem", cursor: "pointer" }}>🛒 Orders</div>
            <div style={{ padding: "0.75rem", cursor: "pointer" }}>👥 Customers</div>
            <div style={{ padding: "0.75rem", cursor: "pointer" }}>📈 Analytics</div>
            <div style={{ padding: "0.75rem", cursor: "pointer" }}>⚙️ Settings</div>
          </div>
        </nav>
      </AppLayout.Sidebar>

      <AppLayout.Main>
        <div style={{ padding: "1.5rem" }}>
          {/* Metrics Grid */}
          <section style={{ marginBottom: "2rem" }}>
            <h2 style={{ fontSize: "1.25rem", fontWeight: "600", marginBottom: "1rem" }}>
              Key Metrics
            </h2>
            <GenericGrid columns={{ base: 1, md: 2, lg: 4 }} gap="md">
              <MetricCard 
                title="Total Revenue" 
                value={mockMetrics.totalRevenue} 
                change={mockMetrics.revenueChange}
                trend="up"
              />
              <MetricCard 
                title="Total Orders" 
                value={mockMetrics.totalOrders.toString()} 
                change={mockMetrics.ordersChange}
                trend="up"
              />
              <MetricCard 
                title="Avg Order Value" 
                value={mockMetrics.avgOrderValue} 
                change={mockMetrics.avgOrderChange}
                trend="up"
              />
              <MetricCard 
                title="Conversion Rate" 
                value={mockMetrics.conversionRate} 
                change={mockMetrics.conversionChange}
                trend="down"
              />
            </GenericGrid>
          </section>

          {/* Orders Table */}
          <section style={{ marginBottom: "2rem" }}>
            <div style={{ 
              display: "flex", 
              justifyContent: "space-between", 
              alignItems: "center",
              marginBottom: "1rem"
            }}>
              <h2 style={{ fontSize: "1.25rem", fontWeight: "600" }}>Recent Orders</h2>
              <ActionBar actions={orderActions} />
            </div>
            <StateBoundary 
              state={ordersQuery} 
              loading={<LoadingSkeleton variant="table" />}
            >
              {({ data }) => (
                <GenericTable
                  data={data}
                  columns={orderColumns}
                  sortable
                  paginated
                  selectable="single"
                  expandable
                  renderExpandedRow={(row) => (
                    <div style={{ padding: "1rem", backgroundColor: "#f9fafb" }}>
                      <GenericRenderer
                        data={row.row}
                        schema={{
                          customer: { key: "customer", type: "text", label: "Customer Name" },
                          payment: { key: "payment", type: "text", label: "Payment Method" },
                          items: { key: "items", type: "text", label: "Number of Items" },
                          date: { key: "date", type: "date", label: "Order Date" },
                        }}
                        layout="grid"
                        columns={2}
                        showLabels
                      />
                    </div>
                  )}
                />
              )}
            </StateBoundary>
          </section>

          {/* Bottom Grid: Top Products & Activity */}
          <GenericGrid columns={{ base: 1, lg: 2 }} gap="lg">
            {/* Top Products */}
            <GridItem>
              <div style={{ 
                border: "1px solid #e5e7eb", 
                borderRadius: "8px",
                backgroundColor: "white",
                padding: "1.5rem"
              }}>
                <h3 style={{ fontSize: "1.125rem", fontWeight: "600", marginBottom: "1rem" }}>
                  Top Products
                </h3>
                <GenericList
                  data={mockTopProducts}
                  schema={{
                    primary: "name",
                    secondary: { key: "sales", type: "text" },
                    trailing: { key: "revenue", type: "text" }
                  }}
                  variant="compact"
                  dividers
                />
              </div>
            </GridItem>

            {/* Recent Activity */}
            <GridItem>
              <div style={{ 
                border: "1px solid #e5e7eb", 
                borderRadius: "8px",
                backgroundColor: "white",
                padding: "1.5rem"
              }}>
                <h3 style={{ fontSize: "1.125rem", fontWeight: "600", marginBottom: "1rem" }}>
                  Recent Activity
                </h3>
                <GenericList
                  data={mockRecentActivity}
                  schema={{
                    primary: "primary",
                    secondary: "secondary",
                    meta: ["meta"]
                  }}
                  variant="compact"
                  dividers
                />
              </div>
            </GridItem>
          </GenericGrid>
        </div>
      </AppLayout.Main>

      <AppLayout.Footer>
        <div style={{ 
          textAlign: "center", 
          padding: "1rem", 
          color: "#6b7280",
          fontSize: "0.875rem"
        }}>
          © 2024 E-Commerce Dashboard. All rights reserved.
        </div>
      </AppLayout.Footer>
    </AppLayout>
  )
}

export default EcommerceDashboard