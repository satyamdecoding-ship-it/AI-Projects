"use client"

import { usePathname } from "next/navigation"
import Navbar from "./components/Navbar"

export default function LayoutWrapper({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const hideNavbar = pathname === "/login"

  // 🔥 Login page = full screen
  if (hideNavbar) {
    return <>{children}</>
  }

  // 🔥 Other pages = navbar + content
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Navbar />
      <main style={{ flex: 1, padding: "20px" }}>
        {children}
      </main>
    </div>
  )
}
