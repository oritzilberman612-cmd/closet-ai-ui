"use client"

import { useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { X, ChevronLeft, ChevronRight } from "lucide-react"

export default function DailyLooksViewer() {
  const params = useParams()
  const router = useRouter()
  const username = decodeURIComponent(params.username as string)
  const [currentIndex, setCurrentIndex] = useState(0)

  console.log("[v0] Daily looks viewer loaded for username:", username)

  // Daily looks data - different outfits for each user
  const dailyLooksData: Record<string, Array<{ image: string; title: string; date: string }>> = {
    "Emma Levy": [
      {
        image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/21867728-1-6cY8IMGq9NyvDTVo62qbdvkB0V1e0S.jpg",
        title: "Daily Look - Casual",
        date: "Today",
      },
      {
        image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/DSC07537-mmZPOxvejOpuKVBOCcPxCHIJMnNIPh.jpg",
        title: "Evening Elegant Look",
        date: "Yesterday",
      },
      {
        image: "/stylish-woman-city.png",
        title: "Work Look",
        date: "2 days ago",
      },
      {
        image: "/elegant-woman.png",
        title: "Weekend Look",
        date: "3 days ago",
      },
      {
        image: "/casual-woman.png",
        title: "Sporty Look",
        date: "4 days ago",
      },
      {
        image: "/diverse-woman-portrait.png",
        title: "Party Look",
        date: "A week ago",
      },
    ],
    "אמה לוי": [
      {
        image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/21867728-1-6cY8IMGq9NyvDTVo62qbdvkB0V1e0S.jpg",
        title: "Daily Look - Casual",
        date: "Today",
      },
      {
        image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/DSC07537-mmZPOxvejOpuKVBOCcPxCHIJMnNIPh.jpg",
        title: "Evening Elegant Look",
        date: "Yesterday",
      },
      {
        image: "/stylish-woman-city.png",
        title: "Work Look",
        date: "2 days ago",
      },
      {
        image: "/elegant-woman.png",
        title: "Weekend Look",
        date: "3 days ago",
      },
      {
        image: "/casual-woman.png",
        title: "Sporty Look",
        date: "4 days ago",
      },
      {
        image: "/diverse-woman-portrait.png",
        title: "Party Look",
        date: "A week ago",
      },
    ],
  }

  const looks = dailyLooksData[username] || []

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1)
    }
  }

  const handleNext = () => {
    if (currentIndex < looks.length - 1) {
      setCurrentIndex(currentIndex + 1)
    }
  }

  const handleClose = () => {
    console.log("[v0] Close button clicked, navigating to:", `/en/user/${encodeURIComponent(username)}?view=dailyLooks`)
    router.push(`/en/user/${encodeURIComponent(username)}?view=dailyLooks`)
  }

  if (looks.length === 0) {
    router.push(`/en/user/${encodeURIComponent(username)}`)
    return null
  }

  const currentLook = looks[currentIndex]

  return (
    <div className="fixed inset-0 bg-black z-50">
      {/* Progress indicators */}
      <div className="absolute top-0 left-0 right-0 flex gap-1 p-2 z-20">
        {looks.map((_, index) => (
          <div
            key={index}
            className={`flex-1 h-0.5 rounded-full ${index === currentIndex ? "bg-white" : "bg-white/30"}`}
          />
        ))}
      </div>

      {/* Header */}
      <div className="absolute top-4 left-0 right-0 flex items-center justify-between px-4 z-20">
        <span className="text-white text-sm font-medium">{username}</span>
        <button onClick={handleClose} className="text-white hover:opacity-70 transition-opacity" type="button">
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Look content */}
      <div className="relative w-full h-full flex items-center justify-center">
        <img
          src={currentLook.image || "/placeholder.svg"}
          alt={currentLook.title}
          className="w-full h-full object-contain"
        />

        {/* Look info overlay */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-black/60 backdrop-blur-sm px-6 py-3 rounded-lg">
          <p className="text-white text-lg font-medium text-center mb-1">{currentLook.title}</p>
          <p className="text-white/70 text-sm text-center">{currentLook.date}</p>
        </div>

        {/* Navigation buttons */}
        {currentIndex > 0 && (
          <button
            onClick={handlePrevious}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 transition-colors z-10"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        )}
        {currentIndex < looks.length - 1 && (
          <button
            onClick={handleNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 transition-colors z-10"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        )}

        {/* Tap areas for navigation */}
        <button
          onClick={handlePrevious}
          className="absolute left-0 top-0 bottom-0 w-1/3 z-0"
          disabled={currentIndex === 0}
        />
        <button
          onClick={handleNext}
          className="absolute right-0 top-0 bottom-0 w-1/3 z-0"
          disabled={currentIndex === looks.length - 1}
        />
      </div>
    </div>
  )
}
