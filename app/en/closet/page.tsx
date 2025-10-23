"use client"

import { Menu, Heart, MessageCircle, ShoppingCart, Home, Search, Upload, Mail, User, X, Coins } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

export default function ClosetPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const myItems = [
    {
      id: 1,
      name: "Classic Plaid Blazer",
      image: "/classic-plaid-blazer-ralph-lauren-style-female-mod.jpg",
      credits: 150,
      size: "M",
      condition: "Like New",
    },
    {
      id: 2,
      name: "Vintage Denim Jacket",
      image: "/vintage-denim-jacket-female-model-white-background.jpg",
      credits: 120,
      size: "S",
      condition: "Good Condition",
    },
    {
      id: 3,
      name: "Boho Embroidered Top",
      image: "/boho-embroidered-peasant-top-female-model-white-bac.jpg",
      credits: 95,
      size: "M",
      condition: "Like New",
    },
  ]

  return (
    <div className="min-h-screen bg-background" dir="ltr">
      {/* Menu Overlay */}
      {isMenuOpen && (
        <>
          <div className="fixed inset-0 bg-black/50 z-50" onClick={() => setIsMenuOpen(false)} />
          <div className="fixed top-0 left-0 h-full w-64 bg-background z-50 shadow-lg">
            <div className="flex items-center justify-between p-4 border-b">
              <button onClick={() => setIsMenuOpen(false)} className="hover:opacity-70">
                <X className="h-6 w-6" />
              </button>
              <h2 className="text-lg font-light tracking-wide">Menu</h2>
            </div>
            <div className="p-4">
              <div className="space-y-2">
                <h3 className="text-sm font-medium text-muted-foreground mb-3">Language</h3>
                <Link
                  href="/en/closet"
                  className="block px-4 py-3 rounded-lg bg-muted text-foreground font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  English
                </Link>
                <Link
                  href="/closet"
                  className="block px-4 py-3 rounded-lg hover:bg-muted transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  עברית
                </Link>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Header */}
      <header className="sticky top-0 z-50 bg-background border-b">
        <div className="flex h-16 items-center justify-between px-4 relative">
          <button className="hover:opacity-70 transition-opacity" onClick={() => setIsMenuOpen(true)}>
            <Menu className="h-7 w-7" strokeWidth={1.25} />
          </button>

          <Link href="/en" className="absolute left-1/2 -translate-x-1/2 hover:opacity-70 transition-opacity">
            <h1 className="text-xl font-sans font-light tracking-[0.25em]">CLOSET.AI</h1>
          </Link>

          <div className="flex items-center gap-px">
            <button className="hover:opacity-70 transition-opacity">
              <Heart className="h-5 w-5" strokeWidth={1.25} fill="none" />
            </button>
            <button className="hover:opacity-70 transition-opacity">
              <MessageCircle className="h-5 w-5" strokeWidth={1.25} fill="none" />
            </button>
            <button className="hover:opacity-70 transition-opacity">
              <ShoppingCart className="h-5 w-5" strokeWidth={1.25} fill="none" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pb-20">
        <div className="p-4">
          <h2 className="text-2xl font-light mb-6">My Closet</h2>

          <div className="grid grid-cols-2 gap-4">
            {myItems.map((item) => (
              <div key={item.id} className="bg-card rounded-lg overflow-hidden border">
                <div className="relative aspect-[3/4]">
                  <img src={item.image || "/placeholder.svg"} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="p-3 space-y-1">
                  <h3 className="font-medium text-sm">{item.name}</h3>
                  <p className="text-xs text-muted-foreground">
                    Size {item.size} • {item.condition}
                  </p>
                  <div className="flex items-center gap-1 text-sm font-medium">
                    <Coins className="h-3.5 w-3.5" strokeWidth={1.5} />
                    <span>{item.credits}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-background border-t">
        <div className="flex items-center justify-around h-16">
          <Link
            href="/en"
            className="flex flex-col items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
          >
            <Home className="h-5 w-5" strokeWidth={1.5} />
            <span className="text-xs">Home</span>
          </Link>
          <Link
            href="#"
            className="flex flex-col items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
          >
            <Search className="h-5 w-5" strokeWidth={1.5} />
            <span className="text-xs">Search</span>
          </Link>
          <Link
            href="/en/upload"
            className="flex flex-col items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
          >
            <Upload className="h-5 w-5" strokeWidth={1.5} />
            <span className="text-xs">Upload</span>
          </Link>
          <Link
            href="#"
            className="flex flex-col items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
          >
            <Mail className="h-5 w-5" strokeWidth={1.5} />
            <span className="text-xs">Messages</span>
          </Link>
          <Link href="#" className="flex flex-col items-center gap-1 text-foreground transition-colors">
            <User className="h-5 w-5" strokeWidth={1.5} />
            <span className="text-xs">Profile</span>
          </Link>
        </div>
      </nav>
    </div>
  )
}
