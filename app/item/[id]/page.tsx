"use client"

import {
  Heart,
  Share2,
  Coins,
  MapPin,
  Package,
  MessageCircle,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  ShoppingCart,
  Send,
  Bookmark,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { useState, useEffect } from "react"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { useToast } from "@/hooks/use-toast"

const itemsData = {
  1: {
    id: 1,
    images: ["/navy-red-plaid-blazer.png", "/plaid-blazer-back-view.jpg", "/plaid-blazer-detail.jpg"],
    title: "ג'קט משובץ קלאסי",
    size: "M",
    condition: "כמו חדש",
    price: 150,
    user: { name: "אמה לוי", avatar: "/woman-trendy.jpg" },
    location: "תל אביב",
    brand: "Ralph Lauren",
    category: "ג'קטים",
    color: "חום משובץ",
    style: "קלאסי",
    description:
      "ג'קט משובץ קלאסי מבית ראלף לורן. נלבש מספר פעמים בלבד. עשוי מבד איכותי עם גזרה מחמיאה. מתאים למידה M. הג'קט במצב מושלם ללא כל פגם.",
  },
  2: {
    id: 2,
    images: ["/mint-cardigan-blue-jeans-outfit.png", "/mint-cardigan-detail-closeup.png"],
    title: "קרדיגן מנטה רך",
    size: "S",
    condition: "משומש",
    price: 120,
    user: { name: "מיכל כהן", avatar: "/michal-avatar.jpg" },
    location: "חיפה",
    brand: "Zara",
    category: "קרדיגנים",
    color: "מנטה",
    style: "קז'ואל",
    description:
      "קרדיגן רך ונעים בגוון מנטה מרגיע. עשוי מבד איכותי ונושם. מתאים למידה S. מושלם לשכבות בעונות המעבר או לערבים קרירים בקיץ.",
  },
  3: {
    id: 3,
    images: ["/black-blouse-maxi-skirt-outfit.png"],
    title: "סט שחור אלגנטי",
    size: "M",
    condition: "חדש",
    price: 95,
    user: { name: "עדי גרינברג", avatar: "/elegant-woman.jpg" },
    location: "ירושלים",
    brand: "Zara",
    category: "סטים",
    color: "שחור",
    style: "אלגנטי",
    description:
      "סט אלגנטי בשחור הכולל חולצה שקופה עם כפתורים וחצאית מקסי זורמת. חדש לגמרי עם תווית. מושלם לאירועים מיוחדים או לערבים אלגנטיים. מתאים למידה M.",
  },
  4: {
    id: 4,
    images: [
      "/black-leather-boots-fashion-white-background-studi.jpg",
      "/black-leather-boots-side-view.jpg",
      "/black-leather-boots-sole.jpg",
    ],
    title: "מגפי עור שחורים",
    size: "38",
    condition: "כמו חדש",
    price: 180,
    user: { name: "דנה רוזן", avatar: "/casual-woman.jpg" },
    location: "תל אביב",
    brand: "Zara",
    category: "נעליים",
    color: "שחור",
    style: "אלגנטי",
    description:
      "מגפי עור איכותיים בצבע שחור. נלבשו פעמיים בלבד. עור רך ונוח. מידה 38. סוליה בלאי מינימלי. מושלמים לחורף.",
  },
  5: {
    id: 5,
    images: ["/floral-maxi-skirt-on-model-white-background-studio.jpg", "/floral-maxi-skirt-detail.jpg"],
    title: "חצאית מקסי פרחונית",
    size: "M",
    condition: "כמו חדש",
    price: 130,
    user: { name: "שרה כהן", avatar: "/diverse-woman-portrait.jpg" },
    location: "תל אביב",
    brand: "H&M",
    category: "חצאיות",
    color: "פרחוני",
    style: "רומנטי",
    description: "חצאית מקסי פרחונית רומנטית. נלבשה פעם אחת. בד קליל ונעים. מתאימה למידה M. מושלמת לאביב וקיץ.",
  },
  6: {
    id: 6,
    images: ["/winter-wool-coat-on-model-white-background-studio-.jpg", "/winter-wool-coat-back-view.jpg"],
    title: "מעיל צמר חורפי",
    size: "L",
    condition: "כמו חדש",
    price: 165,
    user: { name: "אמה לוי", avatar: "/woman-trendy.jpg" },
    location: "תל אביב",
    brand: "Mango",
    category: "מעילים",
    color: "קאמל",
    style: "קלאסי",
    description: "מעיל צמר חורפי חם ואיכותי. נלבש מעט. צמר איכותי עם בטנה. מתאים למידה L. מושלם לחורף הקר.",
  },
  7: {
    id: 7,
    images: ["/plaid-blazer-burgundy-complete-outfit.jpg"],
    title: "ג'קט משובץ עם מכנסיים",
    size: "S",
    condition: "כמו חדש",
    price: 200,
    user: { name: "אמה לוי", avatar: "/woman-trendy.jpg" },
    location: "תל אביב",
    brand: "Zara",
    category: "סטים",
    color: "בז' משובץ ובורדו",
    style: "אלגנטי",
    description:
      "סט אלגנטי הכולל ג'קט משובץ בגוונים חמים, גולף בורדו ומכנסיים תואמים. נלבש פעם אחת לאירוע. מתאים למידה S. מושלם לאירועים עסקיים או ערבים מיוחדים.",
  },
  8: {
    id: 8,
    images: ["/green-blazer-gold-buttons-jeans.jpg"],
    title: "ג'קט ירוק עם כפתורים זהובים",
    size: "M",
    condition: "כמו חדש",
    price: 75,
    user: { name: "אמה לוי", avatar: "/woman-trendy.jpg" },
    location: "תל אביב",
    brand: "Zara",
    category: "ג'קטים",
    color: "ירוק אמרלד",
    style: "אלגנטי קז'ואל",
    description:
      "ג'קט אלגנטי בצבע ירוק אמרלד עמוק עם כפתורים זהובים מעוצבים. נלבש פעם אחת בלבד. עשוי מבד איכותי עם גזרה מחמיאה. מתאים למידה M. מושלם לשילוב עם ג'ינס או מכנסיים אלגנטיים.",
  },
  9: {
    id: 9,
    images: ["/brown-outfit-layered-necklaces-leather-shorts.jpeg"],
    title: "חולצה חומה עם כתפיים חשופות",
    size: "S",
    condition: "כמו חדש",
    price: 140,
    user: { name: "אמה לוי", avatar: "/woman-trendy.jpg" },
    location: "תל אביב",
    brand: "Zara",
    category: "חולצות",
    color: "חום",
    style: "אלגנטי קז'ואל",
    description:
      "חולצה אלגנטית בגוון חום עם כתפיים חשופות ותחרה עדינה בצווארון. נלבשה פעם אחת בלבד. עשויה מבד איכותי ונעים. מתאימה למידה S. מושלמת לשילוב עם מכנסי עור או ג'ינס.",
  },
}

export default function ItemDetailPage({ params }: { params: { id: string } }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isLiked, setIsLiked] = useState(false)
  const [likeCount, setLikeCount] = useState(12)
  const [isBookmarked, setIsBookmarked] = useState(false)
  const [cartCount, setCartCount] = useState(0)
  const [comments, setComments] = useState([
    { id: 1, user: "שרה כהן", avatar: "/diverse-woman-portrait.jpg", text: "נראה מדהים! איזה מידה?" },
    { id: 2, user: "דנה רוזן", avatar: "/casual-woman.jpg", text: "אהבתי מאוד! עדיין זמין?" },
  ])
  const [isCommentsOpen, setIsCommentsOpen] = useState(false)
  const [newComment, setNewComment] = useState("")
  const [isChatOpen, setIsChatOpen] = useState(false)
  const [chatMessage, setChatMessage] = useState("")
  const [chatMessages, setChatMessages] = useState([
    {
      id: 1,
      sender: "seller",
      text: "היי! שמחה שהפריט מעניין אותך 😊",
      time: "10:30",
    },
    {
      id: 2,
      sender: "seller",
      text: "אם יש לך שאלות, אני כאן",
      time: "10:31",
    },
  ])

  const { toast } = useToast()

  const itemId = Number.parseInt(params.id)
  const item = itemsData[itemId as keyof typeof itemsData]

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]")
    setCartCount(cart.length)
  }, [])

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % item.images.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + item.images.length) % item.images.length)
  }

  const toggleLike = () => {
    setIsLiked(!isLiked)
    setLikeCount(isLiked ? likeCount - 1 : likeCount + 1)
  }

  const toggleBookmark = () => {
    setIsBookmarked(!isBookmarked)
  }

  const handleAddComment = () => {
    if (newComment.trim()) {
      setComments([
        ...comments,
        {
          id: comments.length + 1,
          user: "את",
          avatar: "/placeholder.svg",
          text: newComment,
        },
      ])
      setNewComment("")
    }
  }

  const handleSendMessage = () => {
    if (chatMessage.trim()) {
      setChatMessages([
        ...chatMessages,
        {
          id: chatMessages.length + 1,
          sender: "user",
          text: chatMessage,
          time: new Date().toLocaleTimeString("he-IL", { hour: "2-digit", minute: "2-digit" }),
        },
      ])
      setChatMessage("")
      setIsChatOpen(false)
    }
  }

  const handlePurchase = () => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]")
    cart.push({
      id: item.id,
      title: item.title,
      price: item.price,
      image: item.images[0],
      size: item.size,
    })
    localStorage.setItem("cart", JSON.stringify(cart))
    setCartCount(cart.length)
    toast({
      title: "הפריט התווסף לעגלת הקניות",
      description: `${item.title} נוסף בהצלחה`,
    })
  }

  if (!item) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center" dir="rtl">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-2">פריט לא נמצא</h1>
          <Link href="/">
            <Button>חזרה לדף הבית</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background pb-24" dir="rtl">
      {isMenuOpen && (
        <>
          <div className="fixed inset-0 bg-black/50 z-50" onClick={() => setIsMenuOpen(false)} />
          <div className="fixed top-0 right-0 h-full w-64 bg-background z-50 shadow-lg">
            <div className="flex items-center justify-between p-4 border-b">
              <button onClick={() => setIsMenuOpen(false)} className="hover:opacity-70">
                <X className="h-6 w-6" />
              </button>
              <h2 className="text-lg font-light tracking-wide">תפריט</h2>
            </div>
            <div className="p-4">
              <div className="space-y-2">
                <h3 className="text-sm font-medium text-muted-foreground mb-3">שפה</h3>
                <Link
                  href="/"
                  className="block px-4 py-3 rounded-lg bg-muted text-foreground font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  עברית
                </Link>
                <Link
                  href="/en"
                  className="block px-4 py-3 rounded-lg hover:bg-muted transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  English
                </Link>
              </div>
            </div>
          </div>
        </>
      )}

      <header className="sticky top-0 z-50 bg-background border-b">
        <div className="flex h-16 items-center justify-between px-4 relative">
          <div className="flex items-center gap-1">
            <button className="hover:opacity-70 transition-opacity relative">
              <ShoppingCart className="h-5 w-5" strokeWidth={1.25} fill="none" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 h-4 w-4 bg-primary text-primary-foreground text-xs rounded-full flex items-center justify-center font-medium">
                  {cartCount}
                </span>
              )}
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
                  <Link href={`/user/${encodeURIComponent(item.user.name)}`} className="text-lg hover:text-primary">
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

      <Link
        href={`/user/${encodeURIComponent(item.user.name)}`}
        className="flex items-center gap-2 px-4 py-2 hover:opacity-80 transition-opacity border-b"
      >
        <Avatar className="h-8 w-8 border border-border">
          <AvatarImage src={item.user.avatar || "/placeholder.svg"} alt={item.user.name} />
          <AvatarFallback>{item.user.name[0]}</AvatarFallback>
        </Avatar>
        <span className="text-sm font-medium">{item.user.name}</span>
      </Link>

      <div className="relative">
        <div className="relative aspect-[3/4] bg-muted">
          <img
            src={item.images[currentImageIndex] || "/placeholder.svg"}
            alt={`${item.title} - תמונה ${currentImageIndex + 1}`}
            className="w-full h-full object-cover"
          />

          {item.images.length > 1 && (
            <>
              <button
                onClick={prevImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-white/80 hover:bg-white flex items-center justify-center shadow-md"
              >
                <ChevronRight className="h-4 w-4" strokeWidth={1.25} />
              </button>
              <button
                onClick={nextImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-white/80 hover:bg-white flex items-center justify-center shadow-md"
              >
                <ChevronLeft className="h-4 w-4" strokeWidth={1.25} />
              </button>
            </>
          )}
        </div>

        {item.images.length > 1 && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
            {item.images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={`h-1.5 rounded-full transition-all ${
                  index === currentImageIndex ? "w-6 bg-white" : "w-1.5 bg-white/50"
                }`}
              />
            ))}
          </div>
        )}
      </div>

      <div className="container px-4 py-3">
        <div className="flex items-center gap-4 mb-3 pb-3 border-b">
          <button onClick={toggleLike} className="flex items-center gap-1.5 hover:opacity-70 transition-opacity">
            <Heart className={`h-5 w-5 ${isLiked ? "fill-red-500 text-red-500" : ""}`} strokeWidth={1.5} />
            <span className="text-sm font-medium">{likeCount}</span>
          </button>
          <button
            onClick={() => setIsCommentsOpen(true)}
            className="flex items-center gap-1.5 hover:opacity-70 transition-opacity"
          >
            <MessageCircle className="h-5 w-5" strokeWidth={1.5} />
            <span className="text-sm font-medium">{comments.length}</span>
          </button>
          <button onClick={toggleBookmark} className="hover:opacity-70 transition-opacity">
            <Bookmark className={`h-5 w-5 ${isBookmarked ? "fill-current" : ""}`} strokeWidth={1.5} />
          </button>
          <button className="hover:opacity-70 transition-opacity">
            <Share2 className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>

        <div className="space-y-2">
          <div>
            <h1 className="text-2xl font-bold mb-1">{item.title}</h1>
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="secondary">{item.condition}</Badge>
              <Badge variant="outline">מידה {item.size}</Badge>
            </div>
          </div>

          <p className="text-muted-foreground leading-relaxed">{item.description}</p>

          <Separator />

          <div className="space-y-2">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-0.5">
                <p className="text-sm text-muted-foreground">מותג</p>
                <p className="font-medium">{item.brand}</p>
              </div>
              <div className="space-y-0.5">
                <p className="text-sm text-muted-foreground">סגנון</p>
                <p className="font-medium">{item.style}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-0.5">
                <p className="text-sm text-muted-foreground">צבע</p>
                <p className="font-medium">{item.color}</p>
              </div>
              <div className="space-y-0.5">
                <p className="text-sm text-muted-foreground">קטגוריה</p>
                <p className="font-medium">{item.category}</p>
              </div>
            </div>
          </div>

          <Separator />

          <div className="space-y-2">
            <h3 className="font-semibold flex items-center gap-2">
              <Package className="h-5 w-5" />
              אפשרויות מסירה
            </h3>
            <div className="space-y-1.5">
              <div className="flex items-center justify-between p-2 border rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center">
                    <Package className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">משלוח</p>
                    <p className="text-sm text-muted-foreground">2-3 ימי עסקים</p>
                  </div>
                </div>
                <span className="text-sm font-medium">₪15</span>
              </div>
              <div className="flex items-center justify-between p-2 border rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">מסירה ידנית</p>
                    <p className="text-sm text-muted-foreground">תיאום במסרים</p>
                  </div>
                </div>
                <span className="text-sm font-medium text-success">חינם</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Dialog open={isCommentsOpen} onOpenChange={setIsCommentsOpen}>
        <DialogContent className="max-w-lg" dir="rtl">
          <DialogHeader>
            <DialogTitle>תגובות ({comments.length})</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 max-h-96 overflow-y-auto">
            {comments.map((comment) => (
              <div key={comment.id} className="flex gap-3">
                <Avatar className="h-10 w-10 flex-shrink-0">
                  <AvatarImage src={comment.avatar || "/placeholder.svg"} alt={comment.user} />
                  <AvatarFallback>{comment.user[0]}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="font-semibold text-sm">{comment.user}</p>
                  <p className="text-sm text-muted-foreground mt-1">{comment.text}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex gap-2 pt-4 border-t">
            <Input
              placeholder="הוסיפי תגובה..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleAddComment()}
              className="flex-1 border"
            />
            <Button onClick={handleAddComment} size="icon">
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={isChatOpen} onOpenChange={setIsChatOpen}>
        <DialogContent className="max-w-lg" dir="rtl">
          <DialogHeader>
            <DialogTitle>שיחה עם {item.user.name}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
              <Avatar className="h-10 w-10">
                <AvatarImage src={item.user.avatar || "/placeholder.svg"} alt={item.user.name} />
                <AvatarFallback>{item.user.name[0]}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold">{item.user.name}</p>
                <p className="text-sm text-muted-foreground">פעילה עכשיו</p>
              </div>
            </div>
            <div className="space-y-3 max-h-60 overflow-y-auto p-2">
              {chatMessages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.sender === "user" ? "justify-start" : "justify-end"}`}>
                  <div
                    className={`max-w-[70%] rounded-lg p-3 ${
                      msg.sender === "user" ? "bg-primary text-primary-foreground" : "bg-muted"
                    }`}
                  >
                    <p className="text-sm">{msg.text}</p>
                    <p className="text-xs opacity-70 mt-1">{msg.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="flex gap-2 pt-4 border-t">
            <Input
              placeholder="כתבי הודעה..."
              value={chatMessage}
              onChange={(e) => setChatMessage(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
              className="flex-1 border"
            />
            <Button onClick={handleSendMessage} size="icon">
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <div className="fixed bottom-0 left-0 right-0 bg-card border-t z-50">
        <div className="container px-4 py-4">
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="icon"
              className="flex-shrink-0 bg-transparent"
              onClick={() => setIsChatOpen(true)}
            >
              <MessageCircle className="h-5 w-5" />
            </Button>

            <div className="flex-1 flex items-center justify-center">
              <div className="flex items-center gap-1.5">
                <Coins className="h-4 w-4 text-primary" />
                <span className="text-lg text-primary">{item.price}</span>
              </div>
            </div>

            <Button
              size="lg"
              className="flex-1 bg-gradient-to-l from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-white"
              onClick={handlePurchase}
            >
              לקחתי!
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
