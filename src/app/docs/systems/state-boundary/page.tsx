"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export default function StateBoundaryDocs() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div className="space-y-2">
        <h1 className="scroll-m-20 text-4xl font-bold tracking-tight text-white" style={{ fontFamily: 'var(--font-space)' }}>
          State Boundary
        </h1>
        <p className="text-lg text-white/50" style={{ fontFamily: 'var(--font-space)' }}>
           Consistent handling of loading, error, and empty states.
        </p>
      </div>

      <div className="prose prose-invert max-w-none text-white/70 space-y-8 font-sans">
         <section className="py-20 text-center border border-dashed border-white/10 rounded-xl bg-white/5">
            <h2 className="text-xl font-medium text-white mb-4">Documentation Coming Soon</h2>
            <p className="mb-8">We are currently migrating this system's documentation. Check back shortly.</p>
            <Link href="/docs">
                <Button variant="outline">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Introduction
                </Button>
            </Link>
         </section>
      </div>
    </div>
  )
}
