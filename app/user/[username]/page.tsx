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

  // For demo purposes, check if this is the current user
  // In a real app, this would check against the authenticated user
  const isOwnProfile = username === "שרה"

  const [isFollowing, setIsFollowing] = useState(false)
  const [activeFilter, setActiveFilter] = useState<"all" | "available" | "sold">("all")
  const initialView = searchParams.get("view") === "dailyLooks" ? "dailyLooks" : "closet"
  const [viewMode, setViewMode] = useState<"closet" | "dailyLooks" | "moodboard" | "waitingList">(initialView)

  const initialFollowers = username === "שרה" ? 1234 : 856
  const [followerCount, setFollowerCount] = useState(initialFollowers)

  const userData = {
    name: username,
    avatar:
      username === "שרה" || username === "שרה לוי"
        ? "/stylish-woman-city.jpg" // Updated Sarah's avatar to match the feed page
        : username === "אמה" || username === "אמה לוי"
          ? "/woman-trendy.jpg"
          : username === "מיכל" || username === "מיכל כהן"
            ? "/michal-avatar.jpg" // Updated Michal to use her new avatar
            : "/elegant-woman.jpg",
    followers: initialFollowers,
    following: username === "שרה" ? 567 : 432,
    bio:
      username === "שרה"
        ? "אוהבת אופנה וינטג׳ ומחפשת תמיד את הפריט המושלם 💫"
        : "חובבת אופנה בת קיימא ומאמינה בשיתוף ארון 🌿",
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
    { id: 1, title: "הלוק היומי", icon: Calendar },
    { id: 2, title: "moodboard", icon: Sparkles },
    { id: 3, title: "waiting list", icon: Clock },
  ]

  const allItems = [
    {
      id: 1,
      image: "/navy-red-plaid-blazer.png",
      name: "ג'קט משובץ קלאסי",
      size: "M",
      price: 150,
      sold: false,
      user: "אמה לוי",
    },
    {
      id: 2,
      image: "/leather-boots-fashion.jpg",
      name: "מגפי עור קאמל",
      size: "38",
      price: 180,
      sold: false,
      user: "אמה לוי",
    },
    {
      id: 3,
      image: "/black-blouse-maxi-skirt-outfit.png",
      name: "סט שחור אלגנטי",
      size: "M",
      price: 95,
      sold: false,
      user: "עדי גרינברג",
    },
    {
      id: 4,
      image: "/black-leather-boots-fashion-white-background-studio-.jpg",
      name: "מגפי עור שחורים",
      size: "38",
      price: 180,
      sold: false,
      user: "דנה רוזן",
    },
    {
      id: 6,
      image: "/winter-wool-coat-on-model-white-background-studio-.jpg",
      name: "מעיל צמר חורפי",
      size: "L",
      price: 165,
      sold: false,
      user: "אמה לוי",
    },
    {
      id: 7,
      image: "/plaid-blazer-burgundy-complete-outfit.jpg",
      name: "ג'קט משובץ עם מכנסיים",
      size: "S",
      price: 200,
      sold: false,
      user: "אמה לוי",
    },
    {
      id: 8,
      image: "/green-blazer-gold-buttons-jeans.jpg",
      name: "ג'קט ירוק עם כפתורים זהובים",
      size: "M",
      price: 75,
      sold: false,
      user: "אמה לוי",
    },
    {
      id: 9,
      image: "/brown-outfit-layered-necklaces-leather-shorts.jpeg",
      name: "חולצה חומה עם כתפיים חשופות",
      size: "S",
      price: 140,
      sold: false,
      user: "אמה לוי",
    },
    {
      id: 10,
      image: "/stylish-woman-city.png",
      name: "מכנסיים ג'ינס גזרה גבוהה",
      size: "M",
      price: 110,
      sold: false,
      user: "אמה לוי",
    },
    {
      id: 16,
      image: "/professional-fashion-photography-elegant-woman-wea.jpg",
      name: "חולצת משי שמנת אלגנטית",
      size: "S",
      price: 145,
      sold: false,
      user: "שרה",
    },
    {
      id: 17,
      image: "/professional-fashion-photography-stylish-woman-wea.jpg",
      name: "מכנסיים מחויטים אפורים",
      size: "M",
      price: 125,
      sold: false,
      user: "שרה",
    },
  ]

  const userItems = allItems.filter((item) => {
    // Match exact full name only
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
      title: "לוק יומי - קז'ואל",
      date: "היום",
    },
    {
      id: 2,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/DSC07537-mmZPOxvejOpuKVBOCcPxCHIJMnNIPh.jpg",
      title: "לוק ערב אלגנטי",
      date: "אתמול",
    },
    {
      id: 3,
      image: "/stylish-woman-city.png",
      title: "לוק עבודה",
      date: "לפני 2 ימים",
    },
    {
      id: 4,
      image: "/elegant-woman.png",
      title: "לוק סוף שבוע",
      date: "לפני 3 ימים",
    },
    {
      id: 5,
      image: "/casual-woman.png",
      title: "לוק ספורטיבי",
      date: "לפני 4 ימים",
    },
    {
      id: 6,
      image: "/diverse-woman-portrait.png",
      title: "לוק מסיבה",
      date: "לפני שבוע",
    },
  ]

  const moodboardImages = [
    {
      id: 1,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/21867728-1-6cY8IMGq9NyvDTVo62qbdvkB0V1e0S.jpg",
      title: "השראה - סגנון פריזאי",
    },
    {
      id: 2,
      image: "/elegant-dress-fashion.png",
      title: "השראה - אלגנטיות",
    },
    {
      id: 3,
      image: "/stylish-woman-city.png",
      title: "השראה - סטייל רחוב",
    },
    {
      id: 4,
      image: "/casual-woman.png",
      title: "השראה - קז'ואל שיק",
    },
    {
      id: 5,
      image: "/elegant-woman.png",
      title: "השראה - מינימליזם",
    },
    {
      id: 6,
      image: "/diverse-woman-portrait.png",
      title: "השראה - צבעוניות",
    },
  ]

  const waitingListItems = [
    {
      id: 1,
      image: "/elegant-dress-fashion.png",
      name: "שמלת ערב שחורה",
      size: "S",
      status: "ממתינה לאישור",
    },
    {
      id: 2,
      image: "/leather-boots-fashion.jpg",
      name: "מגפי עור קאמל",
      size: "38",
      status: "בדרך אליי",
    },
    {
      id: 3,
      image: "/denim-jacket-fashion.png",
      name: "ג'קט ג'ינס אוברסייז",
      size: "M",
      status: "ממתינה לאישור",
    },
    {
      id: 4,
      image: "/summer-blouse-fashion.jpg",
      name: "חולצת משי לבנה",
      size: "S",
      status: "בדרך אליי",
    },
  ]

  const allViews = [
    { id: "closet", title: "הארון שלי", icon: ShoppingBag },
    { id: "dailyLooks", title: "הלוק היומי", icon: Calendar },
    { id: "moodboard", title: "moodboard", icon: Sparkles },
    { id: "waitingList", title: "waiting list", icon: Clock },
  ]

  const visibleHighlights = allViews.filter((view) => view.id !== viewMode)

  return (
    <div className="min-h-screen bg-background" dir="rtl">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background border-b">
        <div className="flex h-16 items-center justify-between px-4 relative">
          <div className="flex items-center gap-1">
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

          <div className="flex items-center">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="hover:bg-transparent">
                  <Menu className="h-8 w-8" strokeWidth={1.25} />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px]">
                <nav className="flex flex-col gap-4 mt-8">
                  <Link href="/" className="text-lg hover:text-primary">
                    דף הבית
                  </Link>
                  <Link href={`/user/${encodeURIComponent(username)}`} className="text-lg hover:text-primary">
                    הפרופיל שלי
                  </Link>
                  <Link href="/upload" className="text-lg hover:text-primary">
                    העלאת פריט
                  </Link>
                  <div className="border-t pt-4 mt-4">
                    <Link href="/en" className="text-lg hover:text-primary">
                      English
                    </Link>
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Profile Content */}
      <div className="container max-w-2xl mx-auto px-4 py-3">
        {/* Profile Header */}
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
                <strong>{userItems.length}</strong> פריטים
              </span>
              <span>
                <strong>{followerCount}</strong> עוקבים
              </span>
              <span>
                <strong>{userData.following}</strong> עוקבת
              </span>
            </div>
          </div>
        </div>

        {/* Bio */}
        <p className="text-sm mb-3">{userData.bio}</p>

        {/* Action Buttons */}
        <div className="flex gap-2 mb-4">
          {isOwnProfile ? (
            <Button variant="outline" className="flex-1 bg-transparent" asChild>
              <Link href="/profile/edit">ערוך פרופיל</Link>
            </Button>
          ) : (
            <>
              <Button variant={isFollowing ? "outline" : "default"} className="flex-1" onClick={handleFollowToggle}>
                {isFollowing ? "עוקבת" : "עקבי"}
              </Button>
              <Button variant="outline" className="flex-1 bg-transparent">
                שלח הודעה
              </Button>
            </>
          )}
        </div>

        {/* Highlights */}
        <div className="flex gap-3 mb-4 overflow-x-auto pb-2">
          {visibleHighlights.map((highlight) => (
            <div
              key={highlight.id}
              className="flex flex-col items-center gap-1 min-w-[60px] cursor-pointer"
              onClick={() => {
                console.log("[v0] Highlight clicked:", highlight.id, highlight.title)
                setViewMode(highlight.id as "closet" | "dailyLooks" | "moodboard" | "waitingList")
                console.log("[v0] ViewMode set to:", highlight.id)
              }}
            >
              <div className="w-12 h-12 rounded-full border border-primary bg-secondary flex items-center justify-center">
                {highlight.icon && <highlight.icon className="h-5 w-5 text-primary" strokeWidth={1} />}
              </div>
              <span className="text-xs text-center">{highlight.title}</span>
            </div>
          ))}
        </div>

        {/* Filter Tabs */}
        {viewMode === "closet" && (
          <div className="flex gap-1 mb-3 border-b justify-start">
            <button
              onClick={() => setActiveFilter("sold")}
              className={`px-3 py-1.5 text-xs font-medium border-b-2 transition-colors ${
                activeFilter === "sold" ? "border-primary text-primary" : "border-transparent"
              }`}
            >
              נמסר
            </button>
            <button
              onClick={() => setActiveFilter("available")}
              className={`px-3 py-1.5 text-xs font-medium border-b-2 transition-colors ${
                activeFilter === "available" ? "border-primary text-primary" : "border-transparent"
              }`}
            >
              זמין
            </button>
            <button
              onClick={() => setActiveFilter("all")}
              className={`px-3 py-1.5 text-xs font-medium border-b-2 transition-colors ${
                activeFilter === "all" ? "border-primary text-primary" : "border-transparent"
              }`}
            >
              הכל
            </button>
          </div>
        )}

        {/* Items Grid */}
        {viewMode === "closet" ? (
          <div className="grid grid-cols-2 gap-2">
            {filteredItems.map((item) => (
              <Link key={item.id} href={`/item/${item.id}`} className="group">
                <div className="relative aspect-[3/4] mb-2 overflow-hidden rounded-lg bg-muted">
                  <img
                    src={item.image || "/placeholder.svg"}
                    alt={item.name}
                    className="h-full w-full object-cover transition-transform group-hover:scale-105"
                  />
                  {item.sold && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <span className="text-white font-semibold">נמסר</span>
                    </div>
                  )}
                </div>
                <h3 className="text-xs font-medium line-clamp-1">{item.name}</h3>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">מידה {item.size}</span>
                  <div className="flex items-center gap-1">
                    <span className="font-medium">{item.price}</span>
                    <Coins className="h-3.5 w-3.5 text-primary" />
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
                onClick={() => router.push(`/user/${encodeURIComponent(username)}/looks`)}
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
                  <span className="text-muted-foreground">מידה {item.size}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
