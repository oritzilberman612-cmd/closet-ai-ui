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
      title: "Classic Plaid Blazer",
      size: "M",
      price: 150,
      user: { name: "Emma Levy", avatar: "/woman-trendy.jpg" },
      category: "tops",
      brand: "zara",
      style: "casual",
      color: "blue",
    },
    {
      id: 2,
      image: "/vintage-denim-jacket-female-model-white-background.jpg",
      title: "Vintage Denim Jacket",
      size: "S",
      price: 120,
      user: { name: "Michal Cohen", avatar: "/woman-style.jpg" },
      category: "outerwear",
      brand: "hm",
      style: "vintage",
      color: "black",
    },
    {
      id: 3,
      image: "/boho-embroidered-peasant-top-female-model-white-bac.jpg",
      title: "Boho Embroidered Top",
      size: "M",
      price: 95,
      user: { name: "Rachel Abraham", avatar: "/elegant-woman.png" },
      category: "tops",
      brand: "mango",
      style: "boho",
      color: "pink",
    },
    {
      id: 4,
      image: "/black-leather-boots-fashion-white-background-studi.jpg",
      title: "Black Leather Boots",
      size: "38",
      price: 180,
      user: { name: "Dana Rosen", avatar: "/casual-woman.png" },
      category: "shoes",
      brand: "castro",
      style: "sporty",
      color: "gray",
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
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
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
                    <Link href="/search" className="text-lg hover:text-primary">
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
        <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-6 h-auto p-1 bg-muted/50">
            <TabsTrigger
              value="attributes"
              className="flex-col gap-1 py-3 data-[state=active]:bg-background data-[state=active]:shadow-sm"
            >
              <Search className="h-4 w-4" strokeWidth={1.5} />
              <span className="text-xs">By Attributes</span>
            </TabsTrigger>
            <TabsTrigger
              value="image"
              className="flex-col gap-1 py-3 data-[state=active]:bg-background data-[state=active]:shadow-sm"
            >
              <Upload className="h-4 w-4" strokeWidth={1.5} />
              <span className="text-xs">By Image</span>
            </TabsTrigger>
            <TabsTrigger
              value="ai"
              className="flex-col gap-1 py-3 data-[state=active]:bg-background data-[state=active]:shadow-sm"
            >
              <Sparkles className="h-4 w-4" strokeWidth={1.5} />
              <span className="text-xs">AI Search</span>
            </TabsTrigger>
          </TabsList>

          {/* Attribute Search */}
          <TabsContent value="attributes" className="space-y-4">
            <Accordion type="multiple" className="w-full">
              <AccordionItem value="category">
                <AccordionTrigger className="text-sm font-medium hover:no-underline">Category</AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-2 pt-2">
                    {[
                      { value: "tops", label: "Tops" },
                      { value: "bottoms", label: "Bottoms" },
                      { value: "dresses", label: "Dresses" },
                      { value: "outerwear", label: "Outerwear" },
                      { value: "shoes", label: "Shoes" },
                      { value: "accessories", label: "Accessories" },
                    ].map((item) => (
                      <div key={item.value} className="flex items-center gap-2">
                        <Checkbox
                          id={`category-${item.value}`}
                          checked={categories.includes(item.value)}
                          onCheckedChange={() => toggleSelection(item.value, categories, setCategories)}
                        />
                        <label htmlFor={`category-${item.value}`} className="text-sm cursor-pointer">
                          {item.label}
                        </label>
                      </div>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="size">
                <AccordionTrigger className="text-sm font-medium hover:no-underline">Size</AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-2 pt-2">
                    {[
                      { value: "xs", label: "XS" },
                      { value: "s", label: "S" },
                      { value: "m", label: "M" },
                      { value: "l", label: "L" },
                      { value: "xl", label: "XL" },
                    ].map((item) => (
                      <div key={item.value} className="flex items-center gap-2">
                        <Checkbox
                          id={`size-${item.value}`}
                          checked={sizes.includes(item.value)}
                          onCheckedChange={() => toggleSelection(item.value, sizes, setSizes)}
                        />
                        <label htmlFor={`size-${item.value}`} className="text-sm cursor-pointer">
                          {item.label}
                        </label>
                      </div>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="condition">
                <AccordionTrigger className="text-sm font-medium hover:no-underline">Condition</AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-2 pt-2">
                    {[
                      { value: "new", label: "New" },
                      { value: "like-new", label: "Like New" },
                      { value: "used", label: "Used" },
                    ].map((item) => (
                      <div key={item.value} className="flex items-center gap-2">
                        <Checkbox
                          id={`condition-${item.value}`}
                          checked={conditions.includes(item.value)}
                          onCheckedChange={() => toggleSelection(item.value, conditions, setConditions)}
                        />
                        <label htmlFor={`condition-${item.value}`} className="text-sm cursor-pointer">
                          {item.label}
                        </label>
                      </div>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="brand">
                <AccordionTrigger className="text-sm font-medium hover:no-underline">Brand</AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-2 pt-2">
                    {[
                      { value: "zara", label: "Zara" },
                      { value: "hm", label: "H&M" },
                      { value: "mango", label: "Mango" },
                      { value: "castro", label: "Castro" },
                      { value: "fox", label: "Fox" },
                      { value: "other", label: "Other" },
                    ].map((item) => (
                      <div key={item.value} className="flex items-center gap-2">
                        <Checkbox
                          id={`brand-${item.value}`}
                          checked={brands.includes(item.value)}
                          onCheckedChange={() => toggleSelection(item.value, brands, setBrands)}
                        />
                        <label htmlFor={`brand-${item.value}`} className="text-sm cursor-pointer">
                          {item.label}
                        </label>
                      </div>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="style">
                <AccordionTrigger className="text-sm font-medium hover:no-underline">Style</AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-2 pt-2">
                    {[
                      { value: "casual", label: "Casual" },
                      { value: "formal", label: "Formal" },
                      { value: "sporty", label: "Sporty" },
                      { value: "boho", label: "Boho" },
                      { value: "vintage", label: "Vintage" },
                      { value: "elegant", label: "Elegant" },
                    ].map((item) => (
                      <div key={item.value} className="flex items-center gap-2">
                        <Checkbox
                          id={`style-${item.value}`}
                          checked={styles.includes(item.value)}
                          onCheckedChange={() => toggleSelection(item.value, styles, setStyles)}
                        />
                        <label htmlFor={`style-${item.value}`} className="text-sm cursor-pointer">
                          {item.label}
                        </label>
                      </div>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="color">
                <AccordionTrigger className="text-sm font-medium hover:no-underline">Color</AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-2 pt-2">
                    {[
                      { value: "black", label: "Black" },
                      { value: "white", label: "White" },
                      { value: "blue", label: "Blue" },
                      { value: "red", label: "Red" },
                      { value: "green", label: "Green" },
                      { value: "pink", label: "Pink" },
                      { value: "beige", label: "Beige" },
                      { value: "gray", label: "Gray" },
                    ].map((item) => (
                      <div key={item.value} className="flex items-center gap-2">
                        <Checkbox
                          id={`color-${item.value}`}
                          checked={colors.includes(item.value)}
                          onCheckedChange={() => toggleSelection(item.value, colors, setColors)}
                        />
                        <label htmlFor={`color-${item.value}`} className="text-sm cursor-pointer">
                          {item.label}
                        </label>
                      </div>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="price">
                <AccordionTrigger className="text-sm font-medium hover:no-underline">Price Range</AccordionTrigger>
                <AccordionContent>
                  <div className="pt-2">
                    <p className="text-sm text-muted-foreground mb-3">
                      {priceRange[0]} - {priceRange[1]} credits
                    </p>
                    <Slider value={priceRange} onValueChange={setPriceRange} max={500} step={10} />
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            <Button onClick={handleAttributeSearch} className="w-full mt-6">
              <Search className="h-4 w-4 mr-2" />
              Search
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
                        <p className="text-sm font-medium">Upload inspiration image</p>
                        <p className="text-xs text-muted-foreground mt-1">Drag and drop or click to select file</p>
                      </div>
                    </div>
                  )}
                </label>
              </div>

              {uploadedImage && (
                <Button onClick={handleImageSearch} className="w-full">
                  <Search className="h-4 w-4 mr-2" />
                  Search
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
                    placeholder="What are you looking for?"
                    className="pl-10"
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
                <p className="text-xs text-muted-foreground">Example searches</p>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Casual weekend outfit",
                    "Professional work attire",
                    "Summer wedding dress",
                    "Sporty elegant look",
                  ].map((example) => (
                    <Button
                      key={example}
                      variant="outline"
                      size="sm"
                      className="text-xs bg-transparent"
                      onClick={() => setAiQuery(example)}
                    >
                      {example}
                    </Button>
                  ))}
                </div>
              </div>

              <Button
                onClick={handleAiSearch}
                variant="default"
                className="w-full bg-foreground text-background hover:bg-foreground/90"
                disabled={!aiQuery.trim()}
              >
                <Sparkles className="h-4 w-4 mr-2" />
                Search with AI
              </Button>
            </div>
          </TabsContent>
        </Tabs>

        {/* Search Results */}
        {showResults && (
          <div className="mt-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-medium">Search Results</h2>
              <span className="text-sm text-muted-foreground">{searchResults.length} items</span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {searchResults.map((item) => (
                <div key={item.id} className="bg-card">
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

                  <div className="relative aspect-[3/4]">
                    <Link href={`/en/item/${item.id}`}>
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
                      <span className="text-muted-foreground">Size {item.size}</span>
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
          <Link href="/en">
            <Button variant="ghost" size="icon" className="flex-col h-auto py-2 text-foreground gap-0.5">
              <svg className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-5.356-1.857M7 20v-2a1 1 0 001-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                />
              </svg>
              <span className="text-[10px] mt-0.5 font-normal">Home</span>
            </Button>
          </Link>

          <Link href="/en/search">
            <Button variant="ghost" size="icon" className="flex-col h-auto py-2 text-primary gap-0.5">
              <Search className="h-7 w-7" strokeWidth={1.5} />
              <span className="text-[10px] mt-0.5 font-normal">Search</span>
            </Button>
          </Link>

          <Link href="/en/upload">
            <Button size="icon" className="h-14 w-14 rounded-full bg-foreground hover:bg-foreground/90 -mt-8 shadow-lg">
              <svg
                className="h-7 w-7 text-background"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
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
            <span className="text-[10px] mt-0.5 font-normal">Community</span>
          </Button>

          <Link href="/en/profile">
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
