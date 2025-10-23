"use client"

import { Users, ChevronRight, Heart, ShoppingCart, MessageCircle, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import Link from "next/link"

export default function CommunitiesPage() {
  const communities = [
    {
      id: 1,
      name: "Management College",
      members: 234,
      image: "/vibrant-college-campus.png",
      description: "Management College students community",
    },
    {
      id: 2,
      name: "Psychology Year 1",
      members: 87,
      image: "/psychology-books.jpg",
      description: "First year psychology students",
    },
    {
      id: 3,
      name: "1200 Neighborhood Hod Hasharon",
      members: 156,
      image: "/neighborhood-community.jpg",
      description: "Residents of 1200 neighborhood in Hod Hasharon",
    },
    {
      id: 4,
      name: "The Besties",
      members: 12,
      image: "/best-friends-group.jpg",
      description: "Best friends forever",
    },
  ]

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-50 bg-background" style={{ backgroundColor: "#ffffff" }}>
        <div className="flex h-16 items-center justify-between px-4 relative">
          <div className="flex items-center">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="hover:bg-transparent">
                  <Menu className="h-8 w-8" strokeWidth={1.25} />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px]">
                <nav className="flex flex-col gap-4 mt-8">
                  <Link href="/en" className="text-lg hover:text-primary">
                    Home
                  </Link>
                  <Link href="/en/user/Sarah" className="text-lg hover:text-primary">
                    My Profile
                  </Link>
                  <Link href="/en/upload" className="text-lg hover:text-primary">
                    Upload Item
                  </Link>
                  <div className="border-t pt-4 mt-4">
                    <Link href="/" className="text-lg hover:text-primary">
                      עברית
                    </Link>
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>

          <Link href="/en" className="absolute left-1/2 -translate-x-1/2">
            <h1 className="text-xl font-sans font-light tracking-[0.25em] hover:opacity-70 transition-opacity">
              CLOSET.AI
            </h1>
          </Link>

          <div className="flex items-center gap-1">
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

      <main className="px-4 py-6">
        <div className="mb-6">
          <h2 className="text-2xl font-medium mb-2">My Communities</h2>
        </div>

        <div className="space-y-3">
          {communities.map((community) => (
            <Link
              key={community.id}
              href={`/en/community/${community.id}`}
              className="block bg-card border rounded-lg p-4 hover:bg-muted/50 transition-colors"
            >
              <div className="flex items-center gap-4">
                <Avatar className="h-16 w-16 rounded-lg">
                  <AvatarImage src={community.image || "/placeholder.svg"} alt={community.name} />
                  <AvatarFallback className="rounded-lg bg-primary/10 text-primary">
                    <Users className="h-8 w-8" />
                  </AvatarFallback>
                </Avatar>

                <div className="flex-1">
                  <h3 className="font-medium text-lg mb-1">{community.name}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{community.description}</p>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Users className="h-3.5 w-3.5" />
                    <span>{community.members} members</span>
                  </div>
                </div>

                <ChevronRight className="h-5 w-5 text-muted-foreground flex-shrink-0" />
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  )
}
