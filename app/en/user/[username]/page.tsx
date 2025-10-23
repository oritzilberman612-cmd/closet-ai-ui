"use client"

import { useState } from "react"
import { useParams, useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import { Menu, ShoppingCart, MessageCircle, Heart, Calendar, Sparkles, Clock, Coins, ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

export default function UserProfilePage() {
  const params = useParams()
  const router = useRouter()
  const searchParams = useSearchParams()
  const username = decodeURIComponent(params.username as string)

  const isOwnProfile = username === "Sarah"

  const [isFollowing, setIsFollowing] = useState(false)
  const [activeFilter, setActiveFilter] = useState<"all" | "available" | "sold">("all")
  const initialView = searchParams.get("view") === "dailyLooks" ? "dailyLooks" : "closet"
  const [viewMode, setViewMode] = useState<"closet" | "dailyLooks" | "moodboard" | "waitingList">(initialView)

  const initialFollowers = username === "Sarah" ? 1234 : 856
  const [followerCount, setFollowerCount] = useState(initialFollowers)

  const userData = {
    name: username,
    avatar:
      username === "Sarah" || username === "Sarah Levy"
        ? "/stylish-woman-city.jpg"
        : username === "Emma" || username === "Emma Levy"
          ? "/woman-trendy.jpg"
          : username === "Michal" || username === "Michal Cohen"
            ? "/michal-avatar.jpg"
            : "/elegant-woman.jpg",
    followers: initialFollowers,
    following: username === "Sarah" ? 567 : 432,
    bio:
      username === "Sarah"
        ? "Vintage fashion lover always looking for the perfect piece 💫"
        : "Sustainable fashion enthusiast and closet sharing believer 🌿",
  }

  const handleFollowToggle = () => {
    if (isFollowing) {
      setFollowerCount((prev) => prev - 1)
    } else {
      setFollowerCount((prev) => prev + 1)
    }
    setIsFollowing(!isFollowing)
  }

  const highlights = [
    { id: 1, title: "Daily Look", icon: Calendar },
    { id: 2, title: "Moodboard", icon: Sparkles },
    { id: 3, title: "Waiting List", icon: Clock },
  ]

  const allItems = [
    {
      id: 1,
      image: "/navy-red-plaid-blazer.png",
      name: "Classic Plaid Blazer",
      size: "M",
      price: 150,
      sold: false,
      user: "Emma Levy",
    },
    {
      id: 2,
      image: "/leather-boots-fashion.jpg",
      name: "Camel Leather Boots",
      size: "38",
      price: 160,
      sold: false,
      user: "Emma Levy",
    },
    {
      id: 3,
      image: "/black-blouse-maxi-skirt-outfit.png",
      name: "Elegant Black Set",
      size: "M",
      price: 95,
      sold: false,
      user: "Adi Greenberg",
    },
    {
      id: 4,
      image: "/black-leather-boots-fashion-white-background-studio-.jpg",
      name: "Black Leather Boots",
      size: "38",
      price: 180,
      sold: false,
      user: "Dana Rosen",
    },
    {
      id: 6,
      image: "/winter-wool-coat-on-model-white-background-studio-.jpg",
      name: "Winter Wool Coat",
      size: "L",
      price: 165,
      sold: false,
      user: "Emma Levy",
    },
    {
      id: 7,
      image: "/plaid-blazer-burgundy-complete-outfit.jpg",
      name: "Plaid Blazer with Pants",
      size: "S",
      price: 200,
      sold: false,
      user: "Emma Levy",
    },
    {
      id: 8,
      image: "/green-blazer-gold-buttons-jeans.jpg",
      name: "Green Blazer with Gold Buttons",
      size: "M",
      price: 75,
      sold: false,
      user: "Emma Levy",
    },
    {
      id: 9,
      image: "/brown-outfit-layered-necklaces-leather-shorts.jpeg",
      name: "Brown Cold-Shoulder Top",
      size: "S",
      price: 140,
      sold: false,
      user: "Emma Levy",
    },
    {
      id: 10,
      image: "/stylish-woman-city.png",
      name: "High-Waisted Jeans",
      size: "M",
      price: 110,
      sold: false,
      user: "Emma Levy",
    },
    {
      id: 16,
      image: "/professional-fashion-photography-elegant-woman-wea.jpg",
      name: "Elegant Cream Silk Blouse",
      size: "S",
      price: 145,
      sold: false,
      user: "Sarah",
    },
    {
      id: 17,
      image: "/professional-fashion-photography-stylish-woman-wea.jpg",
      name: "Grey Tailored Trousers",
      size: "M",
      price: 125,
      sold: false,
      user: "Sarah",
    },
  ]

  const userItems = allItems.filter((item) => {
    return item.user === username
  })

  const filteredItems = userItems.filter((item) => {
    if (activeFilter === "available") return !item.sold
    if (activeFilter === "sold") return item.sold
    return true
  })

  const dailyLooks = [
    {
      id: 1,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/21867728-1-6cY8IMGq9NyvDTVo62qbdvkB0V1e0S.jpg",
      title: "Casual Daily Look",
      date: "Today",
    },
    {
      id: 2,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/DSC07537-mmZPOxvejOpuKVBOCcPxCHIJMnNIPh.jpg",
      title: "Elegant Evening Look",
      date: "Yesterday",
    },
    {
      id: 3,
      image: "/stylish-woman-city.png",
      title: "Work Look",
      date: "2 days ago",
    },
    {
      id: 4,
      image: "/elegant-woman.png",
      title: "Weekend Look",
      date: "3 days ago",
    },
    {
      id: 5,
      image: "/casual-woman.png",
      title: "Sporty Look",
      date: "4 days ago",
    },
    {
      id: 6,
      image: "/diverse-woman-portrait.png",
      title: "Party Look",
      date: "1 week ago",
    },
  ]

  const moodboardImages = [
    {
      id: 1,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/21867728-1-6cY8IMGq9NyvDTVo62qbdvkB0V1e0S.jpg",
      title: "Inspiration - Parisian Style",
    },
    {
      id: 2,
      image: "/elegant-dress-fashion.png",
      title: "Inspiration - Elegance",
    },
    {
      id: 3,
      image: "/stylish-woman-city.png",
      title: "Inspiration - Street Style",
    },
    {
      id: 4,
      image: "/casual-woman.png",
      title: "Inspiration - Casual Chic",
    },
    {
      id: 5,
      image: "/elegant-woman.png",
      title: "Inspiration - Minimalism",
    },
    {
      id: 6,
      image: "/diverse-woman-portrait.png",
      title: "Inspiration - Colorful",
    },
  ]

  const waitingListItems = [
    {
      id: 1,
      image: "/elegant-dress-fashion.png",
      name: "Black Evening Dress",
      size: "S",
    },
    {
      id: 2,
      image: "/leather-boots-fashion.jpg",
      name: "Camel Leather Boots",
      size: "38",
    },
    {
      id: 3,
      image: "/denim-jacket-fashion.png",
      name: "Oversized Denim Jacket",
      size: "M",
    },
    {
      id: 4,
      image: "/summer-blouse-fashion.jpg",
      name: "White Silk Blouse",
      size: "S",
    },
  ]

  const allViews = [
    { id: "closet", title: "My Closet", icon: ShoppingBag },
    { id: "dailyLooks", title: "Daily Look", icon: Calendar },
    { id: "moodboard", title: "Moodboard", icon: Sparkles },
    { id: "waitingList", title: "Waiting List", icon: Clock },
  ]

  const visibleHighlights = allViews.filter((view) => view.id !== viewMode)

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 bg-background border-b">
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
                  <Link href={`/en/user/${encodeURIComponent(username)}`} className="text-lg hover:text-primary">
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

      <div className="container max-w-2xl mx-auto px-4 py-3">
        <div className="flex items-center gap-4 mb-3">
          <img
            src={userData.avatar || "/placeholder.svg"}
            alt={userData.name}
            className="w-20 h-20 rounded-full object-cover"
          />
          <div className="flex-1">
            <h1 className="text-xl font-semibold mb-1">{userData.name}</h1>
            <div className="flex gap-4 text-sm">
              <span>
                <strong>{userItems.length}</strong> items
              </span>
              <span>
                <strong>{followerCount}</strong> followers
              </span>
              <span>
                <strong>{userData.following}</strong> following
              </span>
            </div>
          </div>
        </div>

        <p className="text-sm mb-3">{userData.bio}</p>

        <div className="flex gap-2 mb-4">
          {isOwnProfile ? (
            <Button variant="outline" className="flex-1 bg-transparent" asChild>
              <Link href="/en/profile/edit">Edit Profile</Link>
            </Button>
          ) : (
            <>
              <Button variant={isFollowing ? "outline" : "default"} className="flex-1" onClick={handleFollowToggle}>
                {isFollowing ? "Following" : "Follow"}
              </Button>
              <Button variant="outline" className="flex-1 bg-transparent">
                Message
              </Button>
            </>
          )}
        </div>

        <div className="flex gap-3 mb-4 overflow-x-auto pb-2">
          {visibleHighlights.map((highlight) => (
            <div
              key={highlight.id}
              className="flex flex-col items-center gap-1 min-w-[60px] cursor-pointer"
              onClick={() => setViewMode(highlight.id as "closet" | "dailyLooks" | "moodboard" | "waitingList")}
            >
              <div className="w-12 h-12 rounded-full border border-primary bg-secondary flex items-center justify-center">
                {highlight.icon && <highlight.icon className="h-5 w-5 text-primary" strokeWidth={1} />}
              </div>
              <span className="text-xs text-center">{highlight.title}</span>
            </div>
          ))}
        </div>

        {viewMode === "closet" && (
          <div className="flex gap-1 mb-3 border-b justify-start">
            <button
              onClick={() => setActiveFilter("all")}
              className={`px-3 py-1.5 text-xs font-medium border-b-2 transition-colors ${
                activeFilter === "all" ? "border-primary text-primary" : "border-transparent"
              }`}
            >
              All
            </button>
            <button
              onClick={() => setActiveFilter("available")}
              className={`px-3 py-1.5 text-xs font-medium border-b-2 transition-colors ${
                activeFilter === "available" ? "border-primary text-primary" : "border-transparent"
              }`}
            >
              Available
            </button>
            <button
              onClick={() => setActiveFilter("sold")}
              className={`px-3 py-1.5 text-xs font-medium border-b-2 transition-colors ${
                activeFilter === "sold" ? "border-primary text-primary" : "border-transparent"
              }`}
            >
              Sold
            </button>
          </div>
        )}

        {viewMode === "closet" ? (
          <div className="grid grid-cols-2 gap-2">
            {filteredItems.map((item) => (
              <Link key={item.id} href={`/en/item/${item.id}`} className="group">
                <div className="relative aspect-[3/4] mb-2 overflow-hidden rounded-lg bg-muted">
                  <img
                    src={item.image || "/placeholder.svg"}
                    alt={item.name}
                    className="h-full w-full object-cover transition-transform group-hover:scale-105"
                  />
                  {item.sold && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <span className="text-white font-semibold">Sold</span>
                    </div>
                  )}
                </div>
                <h3 className="text-xs font-medium line-clamp-1">{item.name}</h3>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Size {item.size}</span>
                  <div className="flex items-center gap-1">
                    <Coins className="h-3.5 w-3.5 text-primary" />
                    <span className="font-medium">{item.price}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : viewMode === "dailyLooks" ? (
          <div className="grid grid-cols-2 gap-2">
            {dailyLooks.map((look) => (
              <div
                key={look.id}
                className="group cursor-pointer"
                onClick={() => router.push(`/en/user/${encodeURIComponent(username)}/looks`)}
              >
                <div className="relative aspect-[3/4] mb-2 overflow-hidden rounded-lg bg-muted">
                  <img
                    src={look.image || "/placeholder.svg"}
                    alt={look.title}
                    className="h-full w-full object-cover transition-transform group-hover:scale-105"
                  />
                </div>
                <h3 className="text-xs font-medium line-clamp-1">{look.title}</h3>
                <div className="text-xs">
                  <span className="text-muted-foreground">{look.date}</span>
                </div>
              </div>
            ))}
          </div>
        ) : viewMode === "moodboard" ? (
          <div className="grid grid-cols-2 gap-2">
            {moodboardImages.map((item) => (
              <div key={item.id} className="group">
                <div className="relative aspect-[3/4] mb-2 overflow-hidden rounded-lg bg-muted">
                  <img
                    src={item.image || "/placeholder.svg"}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform group-hover:scale-105"
                  />
                </div>
                <h3 className="text-xs font-medium line-clamp-1">{item.title}</h3>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2">
            {waitingListItems.map((item) => (
              <div key={item.id} className="group">
                <div className="relative aspect-[3/4] mb-2 overflow-hidden rounded-lg bg-muted">
                  <img
                    src={item.image || "/placeholder.svg"}
                    alt={item.name}
                    className="h-full w-full object-cover transition-transform group-hover:scale-105"
                  />
                </div>
                <h3 className="text-xs font-medium line-clamp-1">{item.name}</h3>
                <div className="text-xs">
                  <span className="text-muted-foreground">Size {item.size}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
