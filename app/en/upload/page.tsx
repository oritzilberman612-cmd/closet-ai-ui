"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Upload, Camera, Sparkles, X, Plus, Coins, Wand2, Menu, Heart, MessageCircle, ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function UploadPageEN() {
  const router = useRouter()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [uploadedImages, setUploadedImages] = useState<string[]>([])
  const [aiDetecting, setAiDetecting] = useState(false)
  const [aiEnhancing, setAiEnhancing] = useState(false)
  const [detectionComplete, setDetectionComplete] = useState(false)
  const [enhancementComplete, setEnhancementComplete] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [formData, setFormData] = useState({
    title: "",
    category: "",
    color: "",
    size: "",
    condition: "",
    style: "",
    brand: "",
    description: "",
    price: "",
  })

  const handleFileSelect = (files: FileList | null) => {
    if (!files) return

    const imageFiles = Array.from(files).filter((file) => file.type.startsWith("image/"))
    const newImageUrls = imageFiles.slice(0, 5 - uploadedImages.length).map((file) => URL.createObjectURL(file))

    setUploadedImages((prev) => [...prev, ...newImageUrls])
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    handleFileSelect(e.dataTransfer.files)
  }

  const handleRemoveImage = (index: number) => {
    setUploadedImages((prev) => prev.filter((_, i) => i !== index))
  }

  const handleAutoDetect = () => {
    setAiDetecting(true)
    setTimeout(() => {
      setFormData({
        title: "Classic Plaid Blazer",
        category: "jacket",
        color: "Blue and White Plaid",
        size: "M",
        condition: "good",
        style: "elegant",
        brand: "Ralph Lauren",
        description:
          "Classic plaid blazer in Ralph Lauren style, perfect for elegant-casual styling. Pairs well with jeans or tailored pants.",
        price: "150",
      })
      setAiDetecting(false)
      setDetectionComplete(true)
    }, 2000)
  }

  const handleEnhanceImage = () => {
    setAiEnhancing(true)
    setTimeout(() => {
      setAiEnhancing(false)
      setEnhancementComplete(true)
    }, 2000)
  }

  const handleSubmit = () => {
    if (!formData.title.trim()) {
      alert("Please enter item name")
      return
    }
    if (!formData.category) {
      alert("Please select item type")
      return
    }
    if (!formData.color.trim()) {
      alert("Please enter item color")
      return
    }
    if (!formData.size) {
      alert("Please select size")
      return
    }
    if (!formData.condition) {
      alert("Please select condition")
      return
    }
    if (!formData.price || Number(formData.price) <= 0) {
      alert("Please enter a valid price")
      return
    }

    router.push("/en/user/Sarah")
  }

  return (
    <div className="min-h-screen bg-white pb-24" dir="ltr">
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
                  href="/en/upload"
                  className="block px-4 py-3 rounded-lg bg-muted text-foreground font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  English
                </Link>
                <Link
                  href="/upload"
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

      <div className="px-4 py-6 max-w-2xl mx-auto">
        <div className="space-y-6">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={(e) => handleFileSelect(e.target.files)}
            className="hidden"
          />

          {uploadedImages.length === 0 ? (
            <>
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded p-8 text-center transition-colors cursor-pointer ${
                  isDragging ? "border-black bg-gray-50" : "border-gray-300 hover:border-gray-400"
                }`}
              >
                <div className="flex flex-col items-center gap-4">
                  <Upload className="h-12 w-12 text-gray-400" strokeWidth={1.5} />
                  <div>
                    <h3 className="text-sm font-normal mb-1">Upload photos of your item</h3>
                    <p className="text-xs text-gray-500">Drag files here or click to select</p>
                    <p className="text-xs text-gray-400 mt-1">Up to 5 photos</p>
                  </div>
                  <Button
                    onClick={(e) => {
                      e.stopPropagation()
                      fileInputRef.current?.click()
                    }}
                    className="bg-black text-white hover:bg-gray-800 h-9 px-6 text-sm"
                  >
                    Choose Photos
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Button variant="outline" className="gap-2 h-11 text-sm border-gray-300 bg-transparent">
                  <Camera className="h-4 w-4" strokeWidth={1.5} />
                  Take Photo
                </Button>
                <Button variant="outline" className="gap-2 h-11 text-sm border-gray-300 bg-transparent">
                  <Upload className="h-4 w-4" strokeWidth={1.5} />
                  Short Video
                </Button>
              </div>
            </>
          ) : (
            <>
              <div>
                <Label className="text-sm mb-2 block">Photos ({uploadedImages.length})</Label>
                <div className="grid grid-cols-3 gap-2">
                  {uploadedImages.map((img, idx) => (
                    <div key={idx} className="relative aspect-square bg-gray-100 rounded overflow-hidden">
                      <img
                        src={img || "/placeholder.svg"}
                        alt={`Photo ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                      <button
                        onClick={() => handleRemoveImage(idx)}
                        className="absolute top-1 right-1 h-6 w-6 bg-white rounded-full flex items-center justify-center shadow hover:bg-gray-100"
                      >
                        <X className="h-3 w-3" strokeWidth={2} />
                      </button>
                      {enhancementComplete && (
                        <div className="absolute bottom-1 left-1 h-5 px-2 bg-black/70 rounded-full flex items-center gap-1">
                          <Wand2 className="h-2.5 w-2.5 text-white" strokeWidth={2} />
                          <span className="text-[10px] text-white">Enhanced</span>
                        </div>
                      )}
                    </div>
                  ))}
                  {uploadedImages.length < 5 && (
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="aspect-square border-2 border-dashed border-gray-300 rounded flex items-center justify-center hover:border-gray-400 transition-colors"
                    >
                      <Plus className="h-6 w-6 text-gray-400" strokeWidth={1.5} />
                    </button>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Button
                  onClick={handleAutoDetect}
                  disabled={aiDetecting || detectionComplete}
                  variant="outline"
                  className="gap-2 h-11 text-sm border-gray-300 bg-transparent disabled:opacity-50"
                >
                  {aiDetecting ? (
                    <>
                      <Sparkles className="h-4 w-4 animate-pulse" strokeWidth={1.5} />
                      Detecting...
                    </>
                  ) : detectionComplete ? (
                    <>
                      <Sparkles className="h-4 w-4" strokeWidth={1.5} />
                      Detected ✓
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4" strokeWidth={1.5} />
                      Auto Detect
                    </>
                  )}
                </Button>
                <Button
                  onClick={handleEnhanceImage}
                  disabled={aiEnhancing || enhancementComplete}
                  variant="outline"
                  className="gap-2 h-11 text-sm border-gray-300 bg-transparent disabled:opacity-50"
                >
                  {aiEnhancing ? (
                    <>
                      <Wand2 className="h-4 w-4 animate-pulse" strokeWidth={1.5} />
                      Enhancing...
                    </>
                  ) : enhancementComplete ? (
                    <>
                      <Wand2 className="h-4 w-4" strokeWidth={1.5} />
                      Enhanced ✓
                    </>
                  ) : (
                    <>
                      <Wand2 className="h-4 w-4" strokeWidth={1.5} />
                      Enhance Image
                    </>
                  )}
                </Button>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title" className="text-sm">
                    Item Name
                  </Label>
                  <Input
                    id="title"
                    placeholder="e.g. Classic Plaid Blazer"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="h-10 text-sm"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <Label htmlFor="category" className="text-sm">
                      Item Type
                    </Label>
                    <Select
                      value={formData.category}
                      onValueChange={(value) => setFormData({ ...formData, category: value })}
                    >
                      <SelectTrigger id="category" className="h-10 text-sm">
                        <SelectValue placeholder="Select item type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="shirt">Shirt</SelectItem>
                        <SelectItem value="pants">Pants</SelectItem>
                        <SelectItem value="skirt">Skirt</SelectItem>
                        <SelectItem value="dress">Dress</SelectItem>
                        <SelectItem value="overalls">Overalls</SelectItem>
                        <SelectItem value="jacket">Jacket</SelectItem>
                        <SelectItem value="shoes">Shoes</SelectItem>
                        <SelectItem value="accessories">Accessories</SelectItem>
                        <SelectItem value="top">Top</SelectItem>
                        <SelectItem value="coat">Coat</SelectItem>
                        <SelectItem value="sweater">Sweater</SelectItem>
                        <SelectItem value="sweatshirt">Sweatshirt</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="color" className="text-sm">
                      Color
                    </Label>
                    <Input
                      id="color"
                      placeholder="e.g. Black, White"
                      value={formData.color}
                      onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                      className="h-10 text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <Label htmlFor="size" className="text-sm">
                      Size
                    </Label>
                    <Select value={formData.size} onValueChange={(value) => setFormData({ ...formData, size: value })}>
                      <SelectTrigger id="size" className="h-10 text-sm">
                        <SelectValue placeholder="Select size" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="XS">XS</SelectItem>
                        <SelectItem value="S">S</SelectItem>
                        <SelectItem value="M">M</SelectItem>
                        <SelectItem value="L">L</SelectItem>
                        <SelectItem value="XL">XL</SelectItem>
                        <SelectItem value="XXL">XXL</SelectItem>
                        <SelectItem value="32">32</SelectItem>
                        <SelectItem value="34">34</SelectItem>
                        <SelectItem value="36">36</SelectItem>
                        <SelectItem value="38">38</SelectItem>
                        <SelectItem value="40">40</SelectItem>
                        <SelectItem value="42">42</SelectItem>
                        <SelectItem value="44">44</SelectItem>
                        <SelectItem value="46">46</SelectItem>
                        <SelectItem value="48">48</SelectItem>
                        <SelectItem value="50">50</SelectItem>
                        <SelectItem value="52">52</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="condition" className="text-sm">
                      Condition
                    </Label>
                    <Select
                      value={formData.condition}
                      onValueChange={(value) => setFormData({ ...formData, condition: value })}
                    >
                      <SelectTrigger id="condition" className="h-10 text-sm">
                        <SelectValue placeholder="Select condition" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="new-tag">New with Tag</SelectItem>
                        <SelectItem value="like-new">Like New</SelectItem>
                        <SelectItem value="good">Good Condition</SelectItem>
                        <SelectItem value="vintage">Vintage</SelectItem>
                        <SelectItem value="worn">Signs of Wear</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <Label htmlFor="style" className="text-sm">
                      Style (Optional)
                    </Label>
                    <Select
                      value={formData.style}
                      onValueChange={(value) => setFormData({ ...formData, style: value })}
                    >
                      <SelectTrigger id="style" className="h-10 text-sm">
                        <SelectValue placeholder="Select style" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="sporty">Sporty</SelectItem>
                        <SelectItem value="elegant">Elegant</SelectItem>
                        <SelectItem value="street">Street</SelectItem>
                        <SelectItem value="retro">Retro</SelectItem>
                        <SelectItem value="romantic">Romantic</SelectItem>
                        <SelectItem value="boho">Boho</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="brand" className="text-sm">
                      Brand (Optional)
                    </Label>
                    <Input
                      id="brand"
                      placeholder="Zara, H&M, etc."
                      value={formData.brand}
                      onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                      className="h-10 text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description" className="text-sm">
                    Description (Optional)
                  </Label>
                  <Textarea
                    id="description"
                    placeholder="Tell us about the item, including styling suggestions..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={4}
                    className="text-sm resize-none"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="price" className="text-sm">
                    Price
                  </Label>
                  <div className="relative">
                    <Input
                      id="price"
                      type="number"
                      placeholder="0"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                      className="h-10 text-sm pr-20"
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1 text-xs text-gray-500">
                      <Coins className="h-3 w-3" strokeWidth={1.5} />
                      <span>credits</span>
                    </div>
                  </div>
                </div>
              </div>

              <Button
                onClick={handleSubmit}
                size="lg"
                className="w-full bg-black text-white hover:bg-gray-800 h-11 text-sm"
              >
                Publish Item
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
