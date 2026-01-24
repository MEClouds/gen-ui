"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { docsConfig } from "@/config/docs"

export function DocsSidebar() {
  const pathname = usePathname()

  return (
    <aside className="fixed top-16 z-30 -ml-2 hidden h-[calc(100vh-4rem)] w-full shrink-0 md:sticky md:block">
      <div className="h-full py-6 pr-6 lg:py-8">
        <div className="w-full">
          {docsConfig.sidebarNav.map((section, index) => (
            <div key={index} className="pb-4">
              <h4 className="mb-1 rounded-md px-2 py-1 text-sm font-semibold text-white">
                {section.title}
              </h4>
              {section.items?.length > 0 && (
                <div className="grid grid-flow-row auto-rows-max text-sm">
                  {section.items.map((item, index) => (
                    <Link
                      key={index}
                      href={item.href || "#"}
                      className={cn(
                        "group flex w-full items-center rounded-md border border-transparent px-2 py-1 hover:underline text-white/60",
                        item.disabled && "cursor-not-allowed opacity-60",
                        pathname === item.href
                          ? "font-medium text-white underline"
                          : ""
                      )}
                      target={item.external ? "_blank" : ""}
                      rel={item.external ? "noreferrer" : ""}
                    >
                      {item.title}
                      {item.label && (
                        <span className="ml-2 rounded-md bg-[#adfa1d] px-1.5 py-0.5 text-xs领先-none text-[#000000] no-underline group-hover:no-underline">
                          {item.label}
                        </span>
                      )}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </aside>
  )
}
