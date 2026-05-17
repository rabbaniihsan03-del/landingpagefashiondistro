"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Menu, X, ShoppingBag } from "lucide-react"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/90 backdrop-blur-md border-b border-border" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between md:h-20">
          {/* Logo */}
          <Link href="/" className="text-xl font-bold tracking-[0.3em] text-foreground md:text-2xl">
            RabbDev
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-8 md:flex">
            <Link href="#collection" className="text-sm uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground">
              Collection
            </Link>
            <Link href="#story" className="text-sm uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground">
              Story
            </Link>
            <Link href="#arrivals" className="text-sm uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground">
              New Arrivals
            </Link>
          </div>

          {/* Right side */}
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-foreground transition-colors hover:text-muted-foreground">
              <ShoppingBag className="h-5 w-5" />
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[10px] text-accent-foreground">
                0
              </span>
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-foreground md:hidden"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`overflow-hidden transition-all duration-300 md:hidden ${
            isOpen ? "max-h-64 pb-6" : "max-h-0"
          }`}
        >
          <div className="flex flex-col gap-4 pt-4">
            <Link
              href="#collection"
              onClick={() => setIsOpen(false)}
              className="text-sm uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground"
            >
              Collection
            </Link>
            <Link
              href="#story"
              onClick={() => setIsOpen(false)}
              className="text-sm uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground"
            >
              Story
            </Link>
            <Link
              href="#arrivals"
              onClick={() => setIsOpen(false)}
              className="text-sm uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground"
            >
              New Arrivals
            </Link>
          </div>
        </div>
      </nav>
    </header>
  )
}
