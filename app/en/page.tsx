"use client"

import { Heart, Plus, Search, Share2, Bookmark, ShoppingCart, MessageCircle, Menu, Coins } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import Link from "next/link"
import { useState } from "react"

export default function EnglishHomePage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("list")

  const stories = [
    { id: 1, name: "Emma", avatar: "/woman-trendy.jpg", hasNew: true },
    { id: 2, name: "Michelle", avatar: "/michal-avatar.jpg", hasNew: true },
    { id: 3, name: "Adi", avatar: "/elegant-woman.jpg", hasNew: false },
    { id: 4, name: "Dana", avatar: "/casual-woman.jpg", hasNew: true },
    { id: 5, name: "Sarah", avatar: "/stylish-woman-city.jpg", hasNew: false },
  ]

  const items = [
    {
      id: 1,
      image: "/navy-red-plaid-blazer.png",
      title: "Classic Plaid Blazer",
      size: "M",
      condition: "Like New",
      price: 150,
      user: { name: "Emma Levy", avatar: "/woman-trendy.jpg" },
      likes: 24,
      community: "Tel Aviv",
    },
    {
      id: 2,
      image: "/mint-cardigan-blue-jeans-outfit.png",
      title: "Soft Mint Cardigan",
      size: "S",
      condition: "Used",
      price: 120,
      user: { name: "Michelle Cohen", avatar: "/michal-avatar.jpg" },
      likes: 18,
      community: "Haifa",
    },
    {
      id: 3,
      image: "/black-blouse-maxi-skirt-outfit.png",
      title: "Elegant Black Set",
      size: "M",
      condition: "New",
      price: 95,
      user: { name: "Adi Greenberg", avatar: "/elegant-woman.jpg" },
      likes: 32,
      community: "Jerusalem",
    },
    {
      id: 4,
      image: "/black-leather-boots-fashion-white-background-studi.jpg",
      title: "Black Leather Boots",
      size: "38",
      condition: "Like New",
      price: 180,
      user: { name: "Dana Rosen", avatar: "/casual-woman.jpg" },
      likes: 41,
      community: "Tel Aviv",
    },
    {
      id: 5,
      image: "/floral-maxi-skirt-on-model-white-background-studio.jpg",
      title: "Floral Maxi Skirt",
      size: "M",
      price: 130,
      user: { name: "Sarah Cohen", avatar: "/diverse-woman-portrait.jpg" },
    },
    {
      id: 6,
      image: "/winter-wool-coat-on-model-white-background-studio-.jpg",
      title: "Winter Wool Coat",
      size: "L",
      price: 165,
      user: { name: "Emma Levy", avatar: "/woman-trendy.jpg" },
    },
    {
      id: 7,
      image: "/plaid-blazer-burgundy-complete-outfit.jpg",
      title: "Plaid Blazer with Pants",
      size: "S",
      price: 200,
      user: { name: "Emma Levy", avatar: "/woman-trendy.jpg" },
    },
    {
      id: 8,
      image: "/green-blazer-gold-buttons-jeans.jpg",
      title: "Green Blazer with Gold Buttons",
      size: "M",
      price: 75,
      user: { name: "Emma Levy", avatar: "/woman-trendy.jpg" },
    },
    {
      id: 9,
      image: "/brown-outfit-layered-necklaces-leather-shorts.jpeg", // Updated Emma Levy's brown boots image
      title: "Brown Cold-Shoulder Top", // Updated item name to match the new image
      size: "S",
      price: 140,
      user: { name: "Emma Levy", avatar: "/woman-trendy.jpg" },
    },
    {
      id: 10,
      image: "/stylish-woman-city.png",
      title: "High-Waisted Jeans",
      size: "M",
      price: 110,
      user: { name: "Emma Levy", avatar: "/woman-trendy.jpg" },
    },
  ]

  return (
    <div className="min-h-screen bg-white pb-20" dir="ltr" style={{ backgroundColor: "#ffffff" }}>
      <header className="sticky top-0 z-50 bg-white border-b" style={{ backgroundColor: "#ffffff" }}>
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

      <div
        className="bg-white"
        style={{ backgroundColor: "#ffffff", border: "none", boxShadow: "none", borderBottom: "none" }}
      >
        <div className="px-4 pt-3" style={{ border: "none", borderBottom: "none", paddingBottom: 0 }}>
          <div
            className="flex gap-3 overflow-x-auto"
            style={{
              border: "none",
              borderBottom: "none",
              scrollbarWidth: "none",
              msOverflowStyle: "none",
              WebkitOverflowScrolling: "touch",
            }}
          >
            <style jsx>{`
              div::-webkit-scrollbar {
                display: none;
              }
            `}</style>

            <Link href="/en/story/create" className="flex flex-col items-center gap-1.5 flex-shrink-0">
              <div className="h-14 w-14 rounded-full bg-muted flex items-center justify-center border-2 border-dashed border-border hover:bg-muted/80 transition-colors">
                <Plus className="h-5 w-5 text-foreground" />
              </div>
              <span className="text-[10px] text-muted-foreground">Add</span>
            </Link>

            {stories.map((story) => (
              <Link
                href={`/en/story/${story.name}`}
                key={story.id}
                className="flex flex-col items-center gap-1.5 flex-shrink-0"
              >
                <div className="h-14 w-14 rounded-full p-[1px] bg-foreground">
                  <Avatar className="h-full w-full border border-background">
                    <AvatarImage src={story.avatar || "/placeholder.svg"} alt={story.name} />
                    <AvatarFallback>{story.name[0]}</AvatarFallback>
                  </Avatar>
                </div>
                <span className="text-[10px] text-foreground max-w-[56px] truncate">{story.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <main
        className="px-2 py-2"
        style={{ marginTop: "-5px", position: "relative", zIndex: 10, backgroundColor: "#ffffff" }}
      >
        <div className={viewMode === "grid" ? "grid grid-cols-2 gap-1" : "flex flex-col gap-1"}>
          {items.map((item) => (
            <div key={item.id} className="bg-white">
              <Link
                href={`/en/user/${encodeURIComponent(item.user.name)}`}
                className="flex items-center gap-2 px-2 py-2 hover:opacity-80 transition-opacity"
              >
                <Avatar className="h-8 w-8 border border-border">
                  <AvatarImage src={item.user.avatar || "/placeholder.svg"} alt={item.user.name} />
                  <AvatarFallback>{item.user.name[0]}</AvatarFallback>
                </Avatar>
                <span className="text-sm font-medium">{item.user.name}</span>
              </Link>

              <div className={`relative ${viewMode === "grid" ? "aspect-[2/3]" : "aspect-[4/5]"} bg-muted`}>
                <Link href={`/en/item/${item.id}`}>
                  <img src={item.image || "/placeholder.svg"} alt={item.title} className="w-full h-full object-cover" />
                </Link>
              </div>

              <div className="p-2">
                {viewMode === "list" ? (
                  <>
                    <div className="flex items-center justify-between mb-1.5">
                      <h3 className="text-[11px] font-bold text-left uppercase tracking-wide">{item.title}</h3>
                      <div className="flex items-center gap-1.5">
                        <button className="hover:opacity-70 transition-opacity" onClick={(e) => e.preventDefault()}>
                          <Bookmark className="h-3 w-3" strokeWidth={1.5} />
                        </button>
                        <button className="hover:opacity-70 transition-opacity" onClick={(e) => e.preventDefault()}>
                          <Share2 className="h-3 w-3" strokeWidth={1.5} />
                        </button>
                        <button className="hover:opacity-70 transition-opacity" onClick={(e) => e.preventDefault()}>
                          <Heart className="h-3 w-3" strokeWidth={1.5} fill="none" />
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-[13px]">
                      <p className="text-[10px] text-muted-foreground text-right">Size: {item.size}</p>
                      <div className="flex items-center gap-1 text-left font-normal">
                        <Coins className="h-3.5 w-3.5" strokeWidth={1.5} />
                        <span>{item.price}</span>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex items-center justify-start gap-1.5 mb-1.5">
                      <button className="hover:opacity-70 transition-opacity" onClick={(e) => e.preventDefault()}>
                        <Heart className="h-3 w-3" strokeWidth={1.5} fill="none" />
                      </button>
                      <button className="hover:opacity-70 transition-opacity" onClick={(e) => e.preventDefault()}>
                        <Share2 className="h-3 w-3" strokeWidth={1.5} />
                      </button>
                      <button className="hover:opacity-70 transition-opacity" onClick={(e) => e.preventDefault()}>
                        <Bookmark className="h-3 w-3" strokeWidth={1.5} />
                      </button>
                    </div>

                    <h3 className="text-[11px] font-bold text-left mb-1 line-clamp-2 leading-tight uppercase tracking-wide">
                      {item.title}
                    </h3>

                    <div className="flex items-center justify-between text-[13px]">
                      <div className="flex items-center gap-1 text-left font-normal">
                        <Coins className="h-3.5 w-3.5" strokeWidth={1.5} />
                        <span>{item.price}</span>
                      </div>
                      <p className="text-[10px] text-muted-foreground text-right">Size: {item.size}</p>
                    </div>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t z-50" style={{ backgroundColor: "#ffffff" }}>
        <div className="container flex items-center justify-around h-16 px-4">
          <Link href="/en">
            <Button variant="ghost" size="icon" className="flex-col h-auto py-2 text-foreground gap-0.5">
              <svg className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                />
              </svg>
              <span className="text-[10px] mt-0.5 font-normal">Home</span>
            </Button>
          </Link>

          <Link href="/en/search">
            <Button variant="ghost" size="icon" className="flex-col h-auto py-2 gap-0.5">
              <Search className="h-7 w-7" strokeWidth={1.5} />
              <span className="text-[10px] mt-0.5 font-normal">Search</span>
            </Button>
          </Link>

          <Link href="/en/upload">
            <Button size="icon" className="h-14 w-14 rounded-full bg-foreground hover:bg-foreground/90 -mt-8 shadow-lg">
              <Plus className="h-7 w-7 text-background" strokeWidth={2} />
            </Button>
          </Link>

          <Link href="/en/communities">
            <Button variant="ghost" size="icon" className="flex-col h-auto py-2 gap-0.5">
              <svg className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
              <span className="text-[10px] mt-0.5 font-normal">Community</span>
            </Button>
          </Link>

          <Link href="/en/user/Sarah">
            <Button variant="ghost" size="icon" className="flex-col h-auto py-2 gap-0.5">
              <svg className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
              <span className="text-[10px] mt-0.5 font-normal">Profile</span>
            </Button>
          </Link>
        </div>
      </nav>
    </div>
  )
}
