"use client"

import * as React from "react"
import { StorefrontExperience } from "../../../../packages/systems/storefront/storefront-system"

const products = [
  {
    id: 1,
    name: "Classic Tee",
    price: 29,
    currency: "USD",
    badge: "Best Seller",
    inStock: true,
    description: "Soft cotton everyday tee",
  },
  {
    id: 2,
    name: "Trail Jacket",
    price: 159,
    currency: "USD",
    badge: "New",
    inStock: true,
    description: "Weather-ready shell jacket",
  },
  {
    id: 3,
    name: "Studio Jogger",
    price: 79,
    currency: "USD",
    inStock: false,
    description: "Tapered comfort fit",
  },
  {
    id: 4,
    name: "City Backpack",
    price: 99,
    currency: "USD",
    inStock: true,
    description: "Minimal daily backpack",
  },
]

export default function StorefrontDemoPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-6 p-6">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold">Storefront Demo</h1>
        <p className="text-sm text-muted-foreground">
          End-to-end storefront journey with catalog, PDP, cart, and checkout.
        </p>
      </header>
      <StorefrontExperience products={products} catalog={{ columns: 3 }} />
    </div>
  )
}
