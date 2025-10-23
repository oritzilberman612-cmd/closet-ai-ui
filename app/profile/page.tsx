"use client"

import { Heart, MessageCircle, Menu, ShoppingCart, Coins } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import Link from "next/link"
import { useState } from "react"

export default function ProfilePage() {
  const [activeFilter, setActiveFilter] = useState<"all" | "delivered" | "available">("all")
  const isOwnProfile = true // This would be determined by checking if the profile belongs to the logged-in user

  const myItems = [
    {
      id: 101,
      name: "חולצת משי שמנת אלגנטית",
      image: "/elegant-woman-wearing-cream-silk-blouse-with-tailo.jpg",
      credits: 120,
      size: "M",
      status: "available",
    },
    {
      id: 102,
      name: "מכנסיים מחויטים אפורים",
      image: "/professional-woman-wearing-grey-tailored-trousers-.jpg",
      credits: 135,
      size: "M",
      status: "available",
    },
  ]

  const filteredItems = myItems.filter((item) => {
    if (activeFilter === "all") return true
    if (activeFilter === "delivered") return item.status === "delivered"
    if (activeFilter === "available") return item.status === "available"
    return true
  })

  const highlights = [
    { id: 1, name: "הלוק היומי", image: "/woman-style.jpg" },
    { id: 2, name: "moodboard", image: "/elegant-woman.png" },
    { id: 3, name: "waiting list", image: "/casual-woman.png" },
  ]

  return (
    <div className="min-h-screen bg-background pb-24" dir="rtl">
      <header className="sticky top-0 z-50 bg-background border-b">
        <div className="flex h-16 items-center justify-between px-4 relative">
          <div className="flex items-center gap-2">
            <button className="hover:opacity-70 transition-opacity">
              <ShoppingCart className="h-5 w-5" strokeWidth={1.25} fill="none" />
            </button>
            <button className="hover:opacity-70 transition-opacity">
              <MessageCircle className="h-5 w-5" strokeWidth={1.25} fill="none" />
            </button>
            <button className="hover:opacity-70 transition-opacity">
              <Heart className="h-5 w-5" strokeWidth={1.25} fill="none" />
            </button>
          </div>

          <Link href="/" className="absolute left-1/2 -translate-x-1/2">
            <h1 className="text-xl font-sans font-light tracking-[0.25em] hover:opacity-70 transition-opacity">
              CLOSET.AI
            </h1>
          </Link>

          <button className="hover:opacity-70 transition-opacity">
            <Menu className="h-8 w-8" strokeWidth={1.25} />
          </button>
        </div>
      </header>

      <div className="container px-4 py-4">
        {/* Profile Header */}
        <div className="flex items-center gap-4 mb-3">
          <Avatar className="h-20 w-20">
            <AvatarImage src="/woman-profile.png" alt="שרה לוי" />
            <AvatarFallback>ש</AvatarFallback>
          </Avatar>

          <div className="flex-1">
            <h2 className="text-lg font-semibold mb-1">שרה לוי</h2>
            <div className="flex items-center gap-3 text-sm">
              <button className="font-medium">
                <span className="font-bold">156</span> עוקבים
              </button>
              <button className="font-medium">
                <span className="font-bold">89</span> עוקבת
              </button>
            </div>
          </div>
        </div>

        {/* Bio */}
        <div className="mb-4">
          <p className="text-sm">אוהבת אופנה בת קיימא 🌱 תל אביב 📍 מחפשת פריטים ייחודיים ומשתפת את הארון שלי</p>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 mb-4">
          {isOwnProfile ? (
            <>
              <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                ערוך פרופיל
              </Button>
              <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                שתף פרופיל
              </Button>
            </>
          ) : (
            <>
              <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                עקבי
              </Button>
              <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                שלח הודעה
              </Button>
            </>
          )}
        </div>

        <div className="mb-6">
          <div className="flex gap-4 overflow-x-auto pb-2">
            {highlights.map((highlight) => (
              <button key={highlight.id} className="flex flex-col items-center gap-1 flex-shrink-0">
                <div className="h-16 w-16 rounded-full border-2 border-primary p-0.5">
                  <div className="h-full w-full rounded-full overflow-hidden bg-muted">
                    <img
                      src={highlight.image || "/placeholder.svg"}
                      alt={highlight.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <span className="text-xs text-center max-w-[64px] truncate">{highlight.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-semibold mb-3">הארון שלי</h3>

          {/* Filter Tabs */}
          <div className="flex gap-2 mb-4 border-b">
            <button
              onClick={() => setActiveFilter("all")}
              className={`pb-2 px-1 text-sm font-medium transition-colors ${
                activeFilter === "all"
                  ? "text-foreground border-b-2 border-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              הכל
            </button>
            <button
              onClick={() => setActiveFilter("available")}
              className={`pb-2 px-1 text-sm font-medium transition-colors ${
                activeFilter === "available"
                  ? "text-foreground border-b-2 border-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              זמין
            </button>
            <button
              onClick={() => setActiveFilter("delivered")}
              className={`pb-2 px-1 text-sm font-medium transition-colors ${
                activeFilter === "delivered"
                  ? "text-foreground border-b-2 border-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              נמסר
            </button>
          </div>

          {/* Items Grid */}
          <div className="grid grid-cols-2 gap-3">
            {filteredItems.map((item) => (
              <Link key={item.id} href={`/item/${item.id}`} className="bg-card rounded-lg overflow-hidden border">
                <div className="relative aspect-[3/4]">
                  <img src={item.image || "/placeholder.svg"} alt={item.name} className="w-full h-full object-cover" />
                  {item.status === "delivered" && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <span className="text-white text-xs font-medium">נמסר</span>
                    </div>
                  )}
                </div>
                <div className="p-2 space-y-1">
                  <h3 className="font-medium text-sm">{item.name}</h3>
                  <p className="text-xs text-muted-foreground">מידה {item.size}</p>
                  <div className="flex items-center gap-1 text-sm font-medium">
                    <Coins className="h-3.5 w-3.5" strokeWidth={1.5} />
                    <span>{item.credits}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
