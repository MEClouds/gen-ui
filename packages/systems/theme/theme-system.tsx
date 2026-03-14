"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

export type ThemeName = "system" | "light" | "dark" | "paper" | "paper-dark" | "orchid" | "orchid-dark"

type ResolvedTheme = "light" | "dark" | "paper" | "paper-dark" | "orchid" | "orchid-dark"

const THEME_CLASS: Record<Exclude<ResolvedTheme, "light">, string> = {
  dark: "dark",
  paper: "paper",
  "paper-dark": "paper-dark",
  orchid: "orchid",
  "orchid-dark": "orchid-dark",
}

type ThemeContextValue = {
  theme: ThemeName
  resolvedTheme: ResolvedTheme
  setTheme: (theme: ThemeName) => void
}

const ThemeContext = React.createContext<ThemeContextValue | undefined>(undefined)

function getSystemTheme(): "light" | "dark" {
  if (typeof window === "undefined") return "light"
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
}

export function ThemeProvider({
  children,
  defaultTheme = "system",
  storageKey = "genui-theme",
  className,
}: {
  children: React.ReactNode
  defaultTheme?: ThemeName
  storageKey?: string
  className?: string
}) {
  const [theme, setTheme] = React.useState<ThemeName>(defaultTheme)
  const [systemTheme, setSystemTheme] = React.useState<"light" | "dark">(getSystemTheme())

  React.useEffect(() => {
    const stored = window.localStorage.getItem(storageKey) as ThemeName | null
    if (stored) {
      setTheme(stored)
    }
  }, [storageKey])

  React.useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)")
    const handler = () => setSystemTheme(media.matches ? "dark" : "light")
    media.addEventListener("change", handler)
    return () => media.removeEventListener("change", handler)
  }, [])

  const resolvedTheme = (theme === "system" ? systemTheme : theme) as ResolvedTheme
  const themeClass = resolvedTheme === "light" ? "theme-root" : `theme-root ${THEME_CLASS[resolvedTheme]}`

  const handleSetTheme = React.useCallback(
    (next: ThemeName) => {
      setTheme(next)
      window.localStorage.setItem(storageKey, next)
    },
    [storageKey]
  )

  React.useEffect(() => {
    const body = document.body
    const classes = [
      "theme-root",
      "dark",
      "paper",
      "paper-dark",
      "orchid",
      "orchid-dark",
      "bg-background",
      "text-foreground",
    ]
    classes.forEach((name) => body.classList.remove(name))
    body.classList.add("theme-root", "bg-background", "text-foreground")
    if (resolvedTheme !== "light") {
      body.classList.add(THEME_CLASS[resolvedTheme])
    }
    return () => {
      classes.forEach((name) => body.classList.remove(name))
    }
  }, [resolvedTheme])

  return (
    <ThemeContext.Provider value={{ theme, resolvedTheme, setTheme: handleSetTheme }}>
      <div className={cn(themeClass, className)}>{children}</div>
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const value = React.useContext(ThemeContext)
  if (!value) {
    throw new Error("useTheme must be used within ThemeProvider")
  }
  return value
}

const options = [
  { value: "system", label: "System" },
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "paper", label: "Paper" },
  { value: "paper-dark", label: "Paper Dark" },
  { value: "orchid", label: "Orchid" },
  { value: "orchid-dark", label: "Orchid Dark" },
] satisfies { value: ThemeName; label: string }[]

export function ThemeSwitcher() {
  const { theme, resolvedTheme, setTheme } = useTheme()
  const current = theme ?? resolvedTheme ?? "system"

  return (
    <label className="inline-flex items-center gap-2 text-xs text-muted-foreground">
      <span className="sr-only">Theme</span>
      <select
        className="h-8 rounded-md border bg-background px-2 text-xs text-foreground"
        value={current}
        onChange={(event) => setTheme(event.target.value as ThemeName)}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  )
}

export type { ThemeContextValue }
