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

export default function UploadPage() {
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
        title: "ג'קט משובץ קלאסי",
        category: "jacket",
        color: "משבצות כחול ולבן",
        size: "M",
        condition: "good",
        style: "elegant",
        brand: "Ralph Lauren",
        description:
          "ג'קט משובץ קלאסי בסגנון ראלף לורן, מושלם לסטיילינג אלגנטי-קז'ואל. מתאים לשילוב עם ג'ינס או מכנסיים מחויטים.",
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
      alert("נא למלא את שם הפריט")
      return
    }
    if (!formData.category) {
      alert("נא לבחור סוג פריט")
      return
    }
    if (!formData.color.trim()) {
      alert("נא למלא את צבע הפריט")
      return
    }
    if (!formData.size) {
      alert("נא לבחור מידה")
      return
    }
    if (!formData.condition) {
      alert("נא לבחור מצב")
      return
    }
    if (!formData.price || Number(formData.price) <= 0) {
      alert("נא למלא מחיר תקין")
      return
    }

    router.push("/user/שרה")
  }

  return (
    <div className="min-h-screen bg-white pb-24" dir="rtl">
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
                  href="/upload"
                  className="block px-4 py-3 rounded-lg bg-muted text-foreground font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  עברית
                </Link>
                <Link
                  href="/en/upload"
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

          <button className="hover:opacity-70 transition-opacity" onClick={() => setIsMenuOpen(true)}>
            <Menu className="h-8 w-8" strokeWidth={1.25} />
          </button>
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
                    <h3 className="text-sm font-normal mb-1">העלי תמונות של הפריט</h3>
                    <p className="text-xs text-gray-500">גררי קבצים לכאן או לחצי לבחירה</p>
                    <p className="text-xs text-gray-400 mt-1">עד 5 תמונות</p>
                  </div>
                  <Button
                    onClick={(e) => {
                      e.stopPropagation()
                      fileInputRef.current?.click()
                    }}
                    className="bg-black text-white hover:bg-gray-800 h-9 px-6 text-sm"
                  >
                    בחרי תמונות
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Button variant="outline" className="gap-2 h-11 text-sm border-gray-300 bg-transparent">
                  <Camera className="h-4 w-4" strokeWidth={1.5} />
                  צלמי עכשיו
                </Button>
                <Button variant="outline" className="gap-2 h-11 text-sm border-gray-300 bg-transparent">
                  <Upload className="h-4 w-4" strokeWidth={1.5} />
                  סרטון קצר
                </Button>
              </div>
            </>
          ) : (
            <>
              <div>
                <Label className="text-sm mb-2 block">תמונות ({uploadedImages.length})</Label>
                <div className="grid grid-cols-3 gap-2">
                  {uploadedImages.map((img, idx) => (
                    <div key={idx} className="relative aspect-square bg-gray-100 rounded overflow-hidden">
                      <img
                        src={img || "/placeholder.svg"}
                        alt={`תמונה ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                      <button
                        onClick={() => handleRemoveImage(idx)}
                        className="absolute top-1 left-1 h-6 w-6 bg-white rounded-full flex items-center justify-center shadow hover:bg-gray-100"
                      >
                        <X className="h-3 w-3" strokeWidth={2} />
                      </button>
                      {enhancementComplete && (
                        <div className="absolute bottom-1 right-1 h-5 px-2 bg-black/70 rounded-full flex items-center gap-1">
                          <Wand2 className="h-2.5 w-2.5 text-white" strokeWidth={2} />
                          <span className="text-[10px] text-white">משופר</span>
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
                      מזהה...
                    </>
                  ) : detectionComplete ? (
                    <>
                      <Sparkles className="h-4 w-4" strokeWidth={1.5} />
                      זוהה ✓
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4" strokeWidth={1.5} />
                      זיהוי אוטומטי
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
                      משפר...
                    </>
                  ) : enhancementComplete ? (
                    <>
                      <Wand2 className="h-4 w-4" strokeWidth={1.5} />
                      שופר ✓
                    </>
                  ) : (
                    <>
                      <Wand2 className="h-4 w-4" strokeWidth={1.5} />
                      שיפור תמונה
                    </>
                  )}
                </Button>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title" className="text-sm">
                    שם הפריט
                  </Label>
                  <Input
                    id="title"
                    placeholder="לדוגמה: ג'קט משובץ קלאסי"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="h-10 text-sm"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <Label htmlFor="category" className="text-sm">
                      סוג פריט
                    </Label>
                    <Select
                      value={formData.category}
                      onValueChange={(value) => setFormData({ ...formData, category: value })}
                    >
                      <SelectTrigger id="category" className="h-10 text-sm flex-row-reverse">
                        <SelectValue placeholder="בחרי סוג פריט" />
                      </SelectTrigger>
                      <SelectContent dir="rtl">
                        <SelectItem value="shirt">חולצה</SelectItem>
                        <SelectItem value="pants">מכנסיים</SelectItem>
                        <SelectItem value="skirt">חצאית</SelectItem>
                        <SelectItem value="dress">שמלה</SelectItem>
                        <SelectItem value="overalls">אוברול</SelectItem>
                        <SelectItem value="jacket">ג'קט</SelectItem>
                        <SelectItem value="shoes">נעליים</SelectItem>
                        <SelectItem value="accessories">אביזרים</SelectItem>
                        <SelectItem value="top">טופ</SelectItem>
                        <SelectItem value="coat">מעיל</SelectItem>
                        <SelectItem value="sweater">סוודר</SelectItem>
                        <SelectItem value="sweatshirt">סווטshirt</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="color" className="text-sm">
                      צבע
                    </Label>
                    <Input
                      id="color"
                      placeholder="לדוגמה: שחור, לבן"
                      value={formData.color}
                      onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                      className="h-10 text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="size" className="text-sm">
                    מידה
                  </Label>
                  <Select value={formData.size} onValueChange={(value) => setFormData({ ...formData, size: value })}>
                    <SelectTrigger id="size" className="h-10 text-sm flex-row-reverse">
                      <SelectValue placeholder="בחרי מידה" />
                    </SelectTrigger>
                    <SelectContent dir="rtl">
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

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <Label htmlFor="condition" className="text-sm">
                      מצב
                    </Label>
                    <Select
                      value={formData.condition}
                      onValueChange={(value) => setFormData({ ...formData, condition: value })}
                    >
                      <SelectTrigger id="condition" className="h-10 text-sm flex-row-reverse">
                        <SelectValue placeholder="בחרי מצב" />
                      </SelectTrigger>
                      <SelectContent dir="rtl">
                        <SelectItem value="new-tag">חדש עם טיקט</SelectItem>
                        <SelectItem value="like-new">כמו חדש</SelectItem>
                        <SelectItem value="good">מצב טוב</SelectItem>
                        <SelectItem value="vintage">וינטג'</SelectItem>
                        <SelectItem value="worn">סימני בלאי</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="style" className="text-sm">
                      סגנון (אופציונלי)
                    </Label>
                    <Select
                      value={formData.style}
                      onValueChange={(value) => setFormData({ ...formData, style: value })}
                    >
                      <SelectTrigger id="style" className="h-10 text-sm flex-row-reverse">
                        <SelectValue placeholder="בחרי סגנון" />
                      </SelectTrigger>
                      <SelectContent dir="rtl">
                        <SelectItem value="sporty">ספורטיבי</SelectItem>
                        <SelectItem value="elegant">אלגנטי</SelectItem>
                        <SelectItem value="street">סטריט</SelectItem>
                        <SelectItem value="retro">רטרו</SelectItem>
                        <SelectItem value="romantic">רומנטי</SelectItem>
                        <SelectItem value="boho">בוהו</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="brand" className="text-sm">
                    מותג (אופציונלי)
                  </Label>
                  <Input
                    id="brand"
                    placeholder="Zara, H&M, וכו'"
                    value={formData.brand}
                    onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                    className="h-10 text-sm"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description" className="text-sm">
                    תיאור (אופציונלי)
                  </Label>
                  <Textarea
                    id="description"
                    placeholder="ספרי על הפריט, כולל הצעות סטיילינג..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={4}
                    className="text-sm resize-none"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="price" className="text-sm">
                    מחיר
                  </Label>
                  <div className="relative">
                    <Input
                      id="price"
                      type="number"
                      placeholder="0"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                      className="h-10 text-sm pl-20"
                    />
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center gap-1 text-xs text-gray-500">
                      <Coins className="h-3 w-3" strokeWidth={1.5} />
                      <span>קרדיטים</span>
                    </div>
                  </div>
                </div>
              </div>

              <Button
                onClick={handleSubmit}
                size="lg"
                className="w-full bg-black text-white hover:bg-gray-800 h-11 text-sm"
              >
                פרסום פריט
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
