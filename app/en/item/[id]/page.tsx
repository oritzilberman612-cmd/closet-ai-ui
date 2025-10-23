"use client"

import {
  ArrowLeft,
  Heart,
  Share2,
  Bookmark,
  MapPin,
  Package,
  MessageCircle,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  ShoppingCart,
  Send,
  Coins,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { useState, useEffect } from "react"
import { useToast } from "@/hooks/use-toast"

const itemsData = {
  1: {
    id: 1,
    images: ["/navy-red-plaid-blazer.png", "/plaid-blazer-back-view.jpg", "/plaid-blazer-detail.jpg"],
    title: "Classic Plaid Blazer",
    size: "M",
    condition: "Like New",
    price: 150,
    user: { name: "Emma Levy", avatar: "/woman-trendy.jpg" },
    location: "Tel Aviv",
    brand: "Ralph Lauren",
    category: "Blazers",
    color: "Brown Plaid",
    style: "Classic",
    description:
      "Classic plaid blazer from Ralph Lauren. Worn only a few times. Made from quality fabric with a flattering cut. Fits size M. The blazer is in perfect condition with no flaws.",
  },
  2: {
    id: 2,
    images: ["/mint-cardigan-blue-jeans-outfit.png", "/mint-cardigan-detail-closeup.png"],
    title: "Soft Mint Cardigan",
    size: "S",
    condition: "Used",
    price: 120,
    user: { name: "Michelle Cohen", avatar: "/michal-avatar.jpg" },
    location: "Haifa",
    brand: "Zara",
    category: "Cardigans",
    color: "Mint",
    style: "Casual",
    description:
      "Soft and comfortable cardigan in a soothing mint shade. Made from quality breathable fabric. Fits size S. Perfect for layering in transitional seasons or cool summer evenings.",
  },
  3: {
    id: 3,
    images: ["/black-blouse-maxi-skirt-outfit.png"],
    title: "Elegant Black Set",
    size: "M",
    condition: "New",
    price: 95,
    user: { name: "Adi Greenberg", avatar: "/elegant-woman.jpg" },
    location: "Jerusalem",
    brand: "Zara",
    category: "Sets",
    color: "Black",
    style: "Elegant",
    description:
      "Elegant black set including a sheer button-up blouse and flowing maxi skirt. Brand new with tags. Perfect for special occasions or elegant evenings. Fits size M.",
  },
  4: {
    id: 4,
    images: [
      "/black-leather-boots-fashion-white-background-studi.jpg",
      "/black-leather-boots-side-view.jpg",
      "/black-leather-boots-sole.jpg",
    ],
    title: "Black Leather Boots",
    size: "38",
    condition: "Like New",
    price: 180,
    user: { name: "Dana Rosen", avatar: "/casual-woman.jpg" },
    location: "Tel Aviv",
    brand: "Zara",
    category: "Shoes",
    color: "Black",
    style: "Elegant",
    description:
      "Quality leather boots in black. Worn only twice. Soft and comfortable leather. Size 38. Minimal sole wear. Perfect for winter.",
  },
  5: {
    id: 5,
    images: ["/floral-maxi-skirt-on-model-white-background-studio.jpg", "/floral-maxi-skirt-detail.jpg"],
    title: "Floral Maxi Skirt",
    size: "M",
    condition: "Like New",
    price: 130,
    user: { name: "Sarah Cohen", avatar: "/diverse-woman-portrait.jpg" },
    location: "Tel Aviv",
    brand: "H&M",
    category: "Skirts",
    color: "Floral",
    style: "Romantic",
    description:
      "Romantic floral maxi skirt. Worn once. Light and comfortable fabric. Fits size M. Perfect for spring and summer.",
  },
  6: {
    id: 6,
    images: ["/winter-wool-coat-on-model-white-background-studio-.jpg", "/winter-wool-coat-back-view.jpg"],
    title: "Winter Wool Coat",
    size: "L",
    condition: "Like New",
    price: 165,
    user: { name: "Emma Levy", avatar: "/woman-trendy.jpg" },
    location: "Tel Aviv",
    brand: "Mango",
    category: "Coats",
    color: "Camel",
    style: "Classic",
    description:
      "Warm and quality winter wool coat. Lightly worn. Quality wool with lining. Fits size L. Perfect for cold winter.",
  },
  7: {
    id: 7,
    images: ["/plaid-blazer-burgundy-complete-outfit.jpg"],
    title: "Plaid Blazer with Pants",
    size: "S",
    condition: "Like New",
    price: 200,
    user: { name: "Emma Levy", avatar: "/woman-trendy.jpg" },
    location: "Tel Aviv",
    brand: "Zara",
    category: "Sets",
    color: "Beige Plaid & Burgundy",
    style: "Elegant",
    description:
      "Elegant set including a plaid blazer in warm tones, burgundy turtleneck, and matching pants. Worn once for an event. Fits size S. Perfect for business occasions or special evenings.",
  },
  8: {
    id: 8,
    images: ["/green-blazer-gold-buttons-jeans.jpg"],
    title: "Green Blazer with Gold Buttons",
    size: "M",
    condition: "Like New",
    price: 75,
    user: { name: "Emma Levy", avatar: "/woman-trendy.jpg" },
    location: "Tel Aviv",
    brand: "Zara",
    category: "Blazers",
    color: "Emerald Green",
    style: "Elegant Casual",
    description:
      "Elegant blazer in deep emerald green with designer gold buttons. Worn only once. Made from quality fabric with a flattering cut. Fits size M. Perfect to pair with jeans or elegant pants.",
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
    { id: 1, user: "Sarah Cohen", avatar: "/diverse-woman-portrait.jpg", text: "Looks amazing! What size?" },
    { id: 2, user: "Dana Rosen", avatar: "/casual-woman.jpg", text: "Love it! Still available?" },
  ])
  const [isCommentsOpen, setIsCommentsOpen] = useState(false)
  const [newComment, setNewComment] = useState("")
  const [isChatOpen, setIsChatOpen] = useState(false)
  const [chatMessage, setChatMessage] = useState("")
  const [chatMessages, setChatMessages] = useState([
    {
      id: 1,
      sender: "seller",
      text: "Hi! Glad you're interested in the item 😊",
      time: "10:30",
    },
    {
      id: 2,
      sender: "seller",
      text: "If you have any questions, I'm here",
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

  if (!item) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center" dir="ltr">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-2">Item Not Found</h1>
          <Link href="/en">
            <Button>Back to Home</Button>
          </Link>
        </div>
      </div>
    )
  }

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
          user: "You",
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
          time: new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
        },
      ])
      setChatMessage("")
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
      title: "Item Added to Cart",
      description: `${item.title} added successfully`,
    })
  }

  return (
    <div className="min-h-screen bg-background pb-24" dir="ltr">
      {isMenuOpen && (
        <>
          <div className="fixed inset-0 bg-black/50 z-50" onClick={() => setIsMenuOpen(false)} />
          <div className="fixed top-0 left-0 h-full w-64 bg-background z-50 shadow-lg">
            <div className="flex items-center justify-between p-4 border-b">
              <h2 className="text-lg font-light tracking-wide">Menu</h2>
              <button onClick={() => setIsMenuOpen(false)} className="hover:opacity-70">
                <X className="h-6 w-6" />
              </button>
            </div>
            <div className="p-4">
              <div className="space-y-2">
                <h3 className="text-sm font-medium text-muted-foreground mb-3">Language</h3>
                <Link
                  href="/en"
                  className="block px-4 py-3 rounded-lg bg-muted text-foreground font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  English
                </Link>
                <Link
                  href="/"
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

      <header className="sticky top-0 z-50 bg-background border-b">
        <div className="flex h-16 items-center justify-between px-4 relative">
          <div className="flex items-center gap-1">
            <button
              className="hover:opacity-70 transition-opacity hover:bg-transparent"
              onClick={() => setIsMenuOpen(true)}
            >
              <Menu className="h-8 w-8" strokeWidth={1.25} />
            </button>
            <Link href="/en">
              <button className="hover:opacity-70 transition-opacity">
                <ArrowLeft className="h-5 w-5" strokeWidth={1.25} />
              </button>
            </Link>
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
            <button className="hover:opacity-70 transition-opacity relative">
              <ShoppingCart className="h-5 w-5" strokeWidth={1.25} fill="none" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 h-4 w-4 bg-primary text-primary-foreground text-xs rounded-full flex items-center justify-center font-medium">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <Link
        href={`/en/user/${encodeURIComponent(item.user.name)}`}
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
            alt={`${item.title} - Image ${currentImageIndex + 1}`}
            className="w-full h-full object-cover"
          />

          {item.images.length > 1 && (
            <>
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-white/80 hover:bg-white flex items-center justify-center shadow-md"
              >
                <ChevronLeft className="h-4 w-4" strokeWidth={1.25} />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-white/80 hover:bg-white flex items-center justify-center shadow-md"
              >
                <ChevronRight className="h-4 w-4" strokeWidth={1.25} />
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
              <Badge variant="outline">Size {item.size}</Badge>
            </div>
          </div>

          <p className="text-muted-foreground leading-relaxed">{item.description}</p>

          <Separator />

          <div className="space-y-2">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-0.5">
                <p className="text-sm text-muted-foreground">Brand</p>
                <p className="font-medium">{item.brand}</p>
              </div>
              <div className="space-y-0.5">
                <p className="text-sm text-muted-foreground">Style</p>
                <p className="font-medium">{item.style}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-0.5">
                <p className="text-sm text-muted-foreground">Color</p>
                <p className="font-medium">{item.color}</p>
              </div>
              <div className="space-y-0.5">
                <p className="text-sm text-muted-foreground">Category</p>
                <p className="font-medium">{item.category}</p>
              </div>
            </div>
          </div>

          <Separator />

          <div className="space-y-2">
            <h3 className="font-semibold flex items-center gap-2">
              <Package className="h-5 w-5" />
              Delivery Options
            </h3>
            <div className="space-y-1.5">
              <div className="flex items-center justify-between p-2 border rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center">
                    <Package className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">Shipping</p>
                    <p className="text-sm text-muted-foreground">2-3 business days</p>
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
                    <p className="font-medium">Hand Delivery</p>
                    <p className="text-sm text-muted-foreground">Coordinate via messages</p>
                  </div>
                </div>
                <span className="text-sm font-medium text-success">Free</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Dialog open={isCommentsOpen} onOpenChange={setIsCommentsOpen}>
        <DialogContent className="max-w-lg" dir="ltr">
          <DialogHeader>
            <DialogTitle>Comments ({comments.length})</DialogTitle>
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
              placeholder="Add a comment..."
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
        <DialogContent className="max-w-lg" dir="ltr">
          <DialogHeader>
            <DialogTitle>Chat with {item.user.name}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
              <Avatar className="h-10 w-10">
                <AvatarImage src={item.user.avatar || "/placeholder.svg"} alt={item.user.name} />
                <AvatarFallback>{item.user.name[0]}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold">{item.user.name}</p>
                <p className="text-sm text-muted-foreground">Active now</p>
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
              placeholder="Write a message..."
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
              className="flex-1 bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-white"
              onClick={handlePurchase}
            >
              I'll Take It!
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
