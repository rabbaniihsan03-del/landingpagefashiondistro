"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"

const products = [
  {
    id: 1,
    name: "Vintage Band Tee",
    price: 89,
    image: "/images/product-1.jpg",
    category: "T-Shirts",
  },
  {
    id: 2,
    name: "Distressed Hoodie",
    price: 149,
    image: "/images/product-2.jpg",
    category: "Hoodies",
  },
  {
    id: 3,
    name: "Leather Biker Jacket",
    price: 449,
    image: "/images/product-3.jpg",
    category: "Jackets",
  },
  {
    id: 4,
    name: "Cargo Chain Pants",
    price: 189,
    image: "/images/product-4.jpg",
    category: "Pants",
  },
]

export function FeaturedCollection() {
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  return (
    <section id="collection" className="relative bg-background py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 flex flex-col items-start justify-between gap-4 sm:mb-16 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-xs uppercase tracking-[0.4em] text-muted-foreground sm:text-sm">
              Featured
            </p>
            <h2 className="font-serif text-3xl font-light tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              The Collection
            </h2>
          </div>
          <Link
            href="#"
            className="text-sm uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground"
          >
            View All →
          </Link>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4 lg:gap-8">
          {products.map((product) => (
            <Link
              key={product.id}
              href="#"
              className="group relative"
              onMouseEnter={() => setHoveredId(product.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Image Container */}
              <div className="relative aspect-[3/4] overflow-hidden bg-card">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className={`object-cover transition-transform duration-500 ${
                    hoveredId === product.id ? "scale-105" : "scale-100"
                  }`}
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                />
                {/* Hover Overlay */}
                <div
                  className={`absolute inset-0 flex items-end justify-center bg-background/40 p-4 transition-opacity duration-300 ${
                    hoveredId === product.id ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <span className="border border-foreground bg-foreground px-4 py-2 text-xs uppercase tracking-widest text-primary-foreground transition-colors group-hover:bg-transparent group-hover:text-foreground">
                    Quick View
                  </span>
                </div>
              </div>

              {/* Product Info */}
              <div className="mt-4 space-y-1">
                <p className="text-xs uppercase tracking-wider text-muted-foreground">
                  {product.category}
                </p>
                <h3 className="text-sm font-medium text-foreground sm:text-base">
                  {product.name}
                </h3>
                <p className="text-sm text-muted-foreground">${product.price}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
