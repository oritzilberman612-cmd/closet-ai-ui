"use client"

import type React from "react"

import { useState } from "react"
import { Search, Upload, Sparkles, X, Menu, Heart, MessageCircle, ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Slider } from "@/components/ui/slider"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Checkbox } from "@/components/ui/checkbox"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Coins } from "lucide-react"
import Link from "next/link"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export default function SearchPage() {
  const [activeTab, setActiveTab] = useState("attributes")
  const [categories, setCategories] = useState<string[]>([])
  const [sizes, setSizes] = useState<string[]>([])
  const [conditions, setConditions] = useState<string[]>([])
  const [brands, setBrands] = useState<string[]>([])
  const [styles, setStyles] = useState<string[]>([])
  const [colors, setColors] = useState<string[]>([])
  const [priceRange, setPriceRange] = useState([0, 500])
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [aiQuery, setAiQuery] = useState("")
  const [showResults, setShowResults] = useState(false)

  const toggleSelection = (value: string, currentArray: string[], setter: (arr: string[]) => void) => {
    if (currentArray.includes(value)) {
      setter(currentArray.filter((item) => item !== value))
    } else {
      setter([...currentArray, value])
    }
  }

  const searchResults = [
    {
      id: 1,
      image: "/classic-plaid-blazer-ralph-lauren-style-female-mod.jpg",
      title: "ג'קט משובץ קלאסי",
      size: "M",
      price: 150,
      user: { name: "אמה לוי", avatar: "/woman-trendy.jpg" },
    },
    {
      id: 2,
      image: "/vintage-denim-jacket-female-model-white-background.jpg",
      title: "ג'קט ג'ינס וינטג'",
      size: "S",
      price: 120,
      user: { name: "מיכל כהן", avatar: "/woman-style.jpg" },
    },
    {
      id: 3,
      image: "/boho-embroidered-peasant-top-female-model-white-bac.jpg",
      title: "חולצה בוהו רקומה",
      size: "M",
      price: 95,
      user: { name: "רחל אברהם", avatar: "/elegant-woman.png" },
    },
    {
      id: 4,
      image: "/black-leather-boots-fashion-white-background-studi.jpg",
      title: "מגפי עור שחורים",
      size: "38",
      price: 180,
      user: { name: "דנה רוזן", avatar: "/casual-woman.png" },
    },
  ]

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setUploadedImage(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleAiSearch = () => {
    if (aiQuery.trim()) {
      setShowResults(true)
    }
  }

  const handleAttributeSearch = () => {
    setShowResults(true)
  }

  const handleImageSearch = () => {
    if (uploadedImage) {
      setShowResults(true)
    }
  }

  const handleTabChange = (value: string) => {
    setActiveTab(value)
    setShowResults(false)
  }

  return (
    <div className="min-h-screen bg-background pb-20" dir="rtl">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background" style={{ backgroundColor: "#ffffff" }}>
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
                <nav className="flex flex-col gap-4 mt-8 text-right">
                  <Link href="/" className="text-lg hover:text-primary">
                    דף הבית
                  </Link>
                  <Link href="/user/שרה" className="text-lg hover:text-primary">
                    הפרופיל שלי
                  </Link>
                  <Link href="/upload" className="text-lg hover:text-primary">
                    העלאת פריט
                  </Link>
                  <div className="border-t pt-4 mt-4">
                    <Link href="/en/search" className="text-lg hover:text-primary">
                      English
                    </Link>
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <main className="px-4 py-6">
        <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-6 h-auto p-1 bg-muted/50">
            <TabsTrigger
              value="ai"
              className="flex-col gap-1 py-3 data-[state=active]:bg-background data-[state=active]:shadow-sm"
            >
              <Sparkles className="h-4 w-4" strokeWidth={1.5} />
              <span className="text-xs">חיפוש חכם</span>
            </TabsTrigger>
            <TabsTrigger
              value="image"
              className="flex-col gap-1 py-3 data-[state=active]:bg-background data-[state=active]:shadow-sm"
            >
              <Upload className="h-4 w-4" strokeWidth={1.5} />
              <span className="text-xs">לפי תמונה</span>
            </TabsTrigger>
            <TabsTrigger
              value="attributes"
              className="flex-col gap-1 py-3 data-[state=active]:bg-background data-[state=active]:shadow-sm"
            >
              <Search className="h-4 w-4" strokeWidth={1.5} />
              <span className="text-xs">לפי מאפיינים</span>
            </TabsTrigger>
          </TabsList>

          {/* Attribute Search */}
          <TabsContent value="attributes" className="space-y-4">
            <Accordion type="multiple" className="w-full">
              <AccordionItem value="category">
                <AccordionTrigger className="text-sm font-medium hover:no-underline flex-row-reverse !text-right">
                  קטגוריה
                </AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-2 pt-2">
                    {[
                      { value: "tops", label: "חולצות" },
                      { value: "bottoms", label: "מכנסיים וחצאיות" },
                      { value: "dresses", label: "שמלות" },
                      { value: "outerwear", label: "ג'קטים ומעילים" },
                      { value: "shoes", label: "נעליים" },
                      { value: "accessories", label: "אביזרים" },
                    ].map((item) => (
                      <div key={item.value} className="flex items-center gap-2 justify-end">
                        <label htmlFor={`category-${item.value}`} className="text-sm cursor-pointer">
                          {item.label}
                        </label>
                        <Checkbox
                          id={`category-${item.value}`}
                          checked={categories.includes(item.value)}
                          onCheckedChange={() => toggleSelection(item.value, categories, setCategories)}
                        />
                      </div>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="size">
                <AccordionTrigger className="text-sm font-medium hover:no-underline flex-row-reverse !text-right">
                  מידה
                </AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-2 pt-2">
                    {[
                      { value: "xs", label: "XS" },
                      { value: "s", label: "S" },
                      { value: "m", label: "M" },
                      { value: "l", label: "L" },
                      { value: "xl", label: "XL" },
                    ].map((item) => (
                      <div key={item.value} className="flex items-center gap-2 justify-end">
                        <label htmlFor={`size-${item.value}`} className="text-sm cursor-pointer">
                          {item.label}
                        </label>
                        <Checkbox
                          id={`size-${item.value}`}
                          checked={sizes.includes(item.value)}
                          onCheckedChange={() => toggleSelection(item.value, sizes, setSizes)}
                        />
                      </div>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="condition">
                <AccordionTrigger className="text-sm font-medium hover:no-underline flex-row-reverse !text-right">
                  מצב
                </AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-2 pt-2">
                    {[
                      { value: "new", label: "חדש" },
                      { value: "like-new", label: "כמו חדש" },
                      { value: "used", label: "משומש" },
                    ].map((item) => (
                      <div key={item.value} className="flex items-center gap-2 justify-end">
                        <label htmlFor={`condition-${item.value}`} className="text-sm cursor-pointer">
                          {item.label}
                        </label>
                        <Checkbox
                          id={`condition-${item.value}`}
                          checked={conditions.includes(item.value)}
                          onCheckedChange={() => toggleSelection(item.value, conditions, setConditions)}
                        />
                      </div>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="brand">
                <AccordionTrigger className="text-sm font-medium hover:no-underline flex-row-reverse !text-right">
                  מותג
                </AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-2 pt-2">
                    {[
                      { value: "zara", label: "Zara" },
                      { value: "hm", label: "H&M" },
                      { value: "mango", label: "Mango" },
                      { value: "castro", label: "Castro" },
                      { value: "fox", label: "Fox" },
                      { value: "other", label: "אחר" },
                    ].map((item) => (
                      <div key={item.value} className="flex items-center gap-2 justify-end">
                        <label htmlFor={`brand-${item.value}`} className="text-sm cursor-pointer">
                          {item.label}
                        </label>
                        <Checkbox
                          id={`brand-${item.value}`}
                          checked={brands.includes(item.value)}
                          onCheckedChange={() => toggleSelection(item.value, brands, setBrands)}
                        />
                      </div>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="style">
                <AccordionTrigger className="text-sm font-medium hover:no-underline flex-row-reverse !text-right">
                  סגנון
                </AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-2 pt-2">
                    {[
                      { value: "casual", label: "קז'ואל" },
                      { value: "formal", label: "רשמי" },
                      { value: "sporty", label: "ספורטיבי" },
                      { value: "boho", label: "בוהו" },
                      { value: "vintage", label: "וינטג'" },
                      { value: "elegant", label: "אלגנטי" },
                    ].map((item) => (
                      <div key={item.value} className="flex items-center gap-2 justify-end">
                        <label htmlFor={`style-${item.value}`} className="text-sm cursor-pointer">
                          {item.label}
                        </label>
                        <Checkbox
                          id={`style-${item.value}`}
                          checked={styles.includes(item.value)}
                          onCheckedChange={() => toggleSelection(item.value, styles, setStyles)}
                        />
                      </div>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="color">
                <AccordionTrigger className="text-sm font-medium hover:no-underline flex-row-reverse !text-right">
                  צבע
                </AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-2 pt-2">
                    {[
                      { value: "black", label: "שחור" },
                      { value: "white", label: "לבן" },
                      { value: "blue", label: "כחול" },
                      { value: "red", label: "אדום" },
                      { value: "green", label: "ירוק" },
                      { value: "pink", label: "ורוד" },
                      { value: "beige", label: "בז'" },
                      { value: "gray", label: "אפור" },
                    ].map((item) => (
                      <div key={item.value} className="flex items-center gap-2 justify-end">
                        <label htmlFor={`color-${item.value}`} className="text-sm cursor-pointer">
                          {item.label}
                        </label>
                        <Checkbox
                          id={`color-${item.value}`}
                          checked={colors.includes(item.value)}
                          onCheckedChange={() => toggleSelection(item.value, colors, setColors)}
                        />
                      </div>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="price">
                <AccordionTrigger className="text-sm font-medium hover:no-underline flex-row-reverse !text-right">
                  טווח מחיר
                </AccordionTrigger>
                <AccordionContent>
                  <div className="pt-2">
                    <p className="text-sm text-muted-foreground mb-3 text-right">
                      {priceRange[0]} - {priceRange[1]} קרדיטים
                    </p>
                    <Slider value={priceRange} onValueChange={setPriceRange} max={500} step={10} />
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            <Button onClick={handleAttributeSearch} className="w-full mt-6">
              <Search className="h-4 w-4 mr-2" />
              חפשי
            </Button>
          </TabsContent>

          {/* Image Search */}
          <TabsContent value="image" className="space-y-4">
            <div className="space-y-4">
              <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary transition-colors">
                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" id="image-upload" />
                <label htmlFor="image-upload" className="cursor-pointer">
                  {uploadedImage ? (
                    <div className="relative">
                      <img
                        src={uploadedImage || "/placeholder.svg"}
                        alt="Uploaded"
                        className="max-h-64 mx-auto rounded-lg"
                      />
                      <Button
                        variant="ghost"
                        size="icon"
                        className="absolute top-2 left-2"
                        onClick={(e) => {
                          e.preventDefault()
                          setUploadedImage(null)
                          setShowResults(false)
                        }}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <Upload className="h-12 w-12 mx-auto text-muted-foreground" />
                      <div>
                        <p className="text-sm font-medium">העלי תמונת השראה</p>
                        <p className="text-xs text-muted-foreground mt-1">גררי תמונה או לחצי לבחירת קובץ</p>
                      </div>
                    </div>
                  )}
                </label>
              </div>

              {uploadedImage && (
                <Button onClick={handleImageSearch} className="w-full">
                  <Search className="h-4 w-4 mr-2" />
                  חפשי
                </Button>
              )}
            </div>
          </TabsContent>

          {/* AI Search */}
          <TabsContent value="ai" className="space-y-4">
            <div className="space-y-4">
              <div>
                <div className="relative">
                  <Input
                    value={aiQuery}
                    onChange={(e) => setAiQuery(e.target.value)}
                    placeholder="מה את מחפשת?"
                    className="pl-10 text-right"
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        handleAiSearch()
                      }
                    }}
                  />
                  <Sparkles className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs text-muted-foreground text-right">דוגמאות לחיפוש</p> {/* Removed colon */}
                <div className="flex flex-wrap gap-2 justify-end">
                  {["לוק קז'ואל לסוף שבוע", "תלבושת עבודה מקצועית", "שמלה לחתונה בקיץ", "לוק ספורטיבי אלגנטי"].map(
                    (example) => (
                      <Button
                        key={example}
                        variant="outline"
                        size="sm"
                        className="text-xs bg-transparent"
                        onClick={() => setAiQuery(example)}
                      >
                        {example}
                      </Button>
                    ),
                  )}
                </div>
              </div>

              <Button
                onClick={handleAiSearch}
                variant="default"
                className="w-full bg-foreground text-background hover:bg-foreground/90"
                disabled={!aiQuery.trim()}
              >
                <Sparkles className="h-4 w-4 mr-2" />
                חפשי עם AI
              </Button>
            </div>
          </TabsContent>
        </Tabs>

        {/* Search Results */}
        {showResults && (
          <div className="mt-8">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-muted-foreground">{searchResults.length} פריטים</span>
              <h2 className="text-lg font-medium">תוצאות חיפוש</h2>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {searchResults.map((item) => (
                <div key={item.id} className="bg-card">
                  <Link
                    href={`/user/${encodeURIComponent(item.user.name)}`}
                    className="flex items-center gap-2 px-2 py-2 hover:opacity-80 transition-opacity"
                  >
                    <Avatar className="h-8 w-8 border border-border">
                      <AvatarImage src={item.user.avatar || "/placeholder.svg"} alt={item.user.name} />
                      <AvatarFallback>{item.user.name[0]}</AvatarFallback>
                    </Avatar>
                    <span className="text-sm font-medium">{item.user.name}</span>
                  </Link>

                  <div className="relative aspect-[3/4]">
                    <Link href={`/item/${item.id}`}>
                      <img
                        src={item.image || "/placeholder.svg"}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                    </Link>
                  </div>

                  <div className="p-2">
                    <h3 className="text-xs font-medium line-clamp-1">{item.title}</h3>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">מידה {item.size}</span>
                      <div className="flex items-center gap-1">
                        <span className="font-medium">{item.price}</span>
                        <Coins className="h-3.5 w-3.5 text-primary" />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-card border-t z-50">
        <div className="container flex items-center justify-around h-16 px-4">
          <Link href="/profile">
            <Button variant="ghost" size="icon" className="flex-col h-auto py-2 gap-0.5">
              <svg className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
              <span className="text-[10px] mt-0.5 font-normal">פרופיל</span>
            </Button>
          </Link>

          <Button variant="ghost" size="icon" className="flex-col h-auto py-2 gap-0.5">
            <svg className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
            <span className="text-[10px] mt-0.5 font-normal">קהילה</span>
          </Button>

          <Link href="/upload">
            <Button size="icon" className="h-14 w-14 rounded-full bg-foreground hover:bg-foreground/90 -mt-8 shadow-lg">
              <svg
                className="h-7 w-7 text-background"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 4v16m8-8H4m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
            </Button>
          </Link>

          <Link href="/search">
            <Button variant="ghost" size="icon" className="flex-col h-auto py-2 text-primary gap-0.5">
              <Search className="h-7 w-7" strokeWidth={1.5} />
              <span className="text-[10px] mt-0.5 font-normal">חיפוש</span>
            </Button>
          </Link>

          <Link href="/">
            <Button variant="ghost" size="icon" className="flex-col h-auto py-2 text-foreground gap-0.5">
              <svg className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                />
              </svg>
              <span className="text-[10px] mt-0.5 font-normal">בית</span>
            </Button>
          </Link>
        </div>
      </nav>
    </div>
  )
}
