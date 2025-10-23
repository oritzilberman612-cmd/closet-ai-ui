"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { X } from "lucide-react"

const storiesData: Record<string, Array<{ image: string; type: "image" | "video" | "youtube"; text?: string }>> = {
  אמה: [
    {
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/21867728-1-6cY8IMGq9NyvDTVo62qbdvkB0V1e0S.jpg",
      type: "image",
      text: "הלוק היומי",
    },
    {
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/DSC07537-mmZPOxvejOpuKVBOCcPxCHIJMnNIPh.jpg",
      type: "image",
    },
    {
      image: "https://www.youtube.com/embed/2I-QY8Dwrwc?autoplay=1&mute=0&controls=0&loop=1&playlist=2I-QY8Dwrwc",
      type: "youtube",
    },
  ],
  מיכל: [
    {
      image: "/michal-story-street-style-1.jpeg",
      type: "image",
      text: "Street Style",
    },
    {
      image: "/michal-story-street-style-2.jpeg",
      type: "image",
      text: "Daily Look",
    },
    {
      image: "/michal-story-street-style-3.jpeg",
      type: "image",
    },
    {
      image: "/michal-story-street-style-4.jpeg",
      type: "image",
      text: "Fashion Inspo",
    },
  ],
  emma: [
    {
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/21867728-1-6cY8IMGq9NyvDTVo62qbdvkB0V1e0S.jpg",
      type: "image",
      text: "Daily Look",
    },
    {
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/DSC07537-mmZPOxvejOpuKVBOCcPxCHIJMnNIPh.jpg",
      type: "image",
    },
    {
      image: "https://www.youtube.com/embed/2I-QY8Dwrwc?autoplay=1&mute=0&controls=0&loop=1&playlist=2I-QY8Dwrwc",
      type: "youtube",
    },
  ],
  michal: [
    {
      image: "/michal-story-street-style-1.jpeg",
      type: "image",
      text: "Street Style",
    },
    {
      image: "/michal-story-street-style-2.jpeg",
      type: "image",
      text: "Daily Look",
    },
    {
      image: "/michal-story-street-style-3.jpeg",
      type: "image",
    },
    {
      image: "/michal-story-street-style-4.jpeg",
      type: "image",
      text: "Fashion Inspo",
    },
  ],
}

const storyOrder = ["emma", "michal"]

export default function StoryViewer() {
  const params = useParams()
  const router = useRouter()
  const username = decodeURIComponent(params.username as string)
  const stories = storiesData[username] || []
  const [currentIndex, setCurrentIndex] = useState(0)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (stories.length === 0) {
      router.push("/en")
      return
    }

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          if (currentIndex < stories.length - 1) {
            setCurrentIndex(currentIndex + 1)
            return 0
          } else {
            const currentUserIndex = storyOrder.indexOf(username)
            if (currentUserIndex !== -1 && currentUserIndex < storyOrder.length - 1) {
              const nextUser = storyOrder[currentUserIndex + 1]
              router.push(`/en/story/${encodeURIComponent(nextUser)}`)
            } else {
              router.push("/en")
            }
            return 100
          }
        }
        return prev + 2
      })
    }, 100)

    return () => clearInterval(timer)
  }, [currentIndex, stories.length, router, username])

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1)
      setProgress(0)
    }
  }

  const handleNext = () => {
    if (currentIndex < stories.length - 1) {
      setCurrentIndex(currentIndex + 1)
      setProgress(0)
    } else {
      const currentUserIndex = storyOrder.indexOf(username)
      if (currentUserIndex !== -1 && currentUserIndex < storyOrder.length - 1) {
        const nextUser = storyOrder[currentUserIndex + 1]
        router.push(`/en/story/${encodeURIComponent(nextUser)}`)
      } else {
        router.push("/en")
      }
    }
  }

  if (stories.length === 0) {
    return null
  }

  const currentStory = stories[currentIndex]

  if (!currentStory) {
    router.push("/en")
    return null
  }

  return (
    <div className="fixed inset-0 bg-black z-50" dir="ltr">
      {/* Progress bars */}
      <div className="absolute top-0 left-0 right-0 flex gap-1 p-2 z-10">
        {stories.map((_, index) => (
          <div key={index} className="flex-1 h-0.5 bg-white/30 rounded-full overflow-hidden">
            <div
              className="h-full bg-white transition-all duration-100"
              style={{
                width: index < currentIndex ? "100%" : index === currentIndex ? `${progress}%` : "0%",
              }}
            />
          </div>
        ))}
      </div>

      {/* Header */}
      <div className="absolute top-4 left-0 right-0 flex items-center justify-between px-4 z-20">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-white/20" />
          <span className="text-white text-sm font-medium">{username}</span>
        </div>
        <button onClick={() => router.push("/en")} className="text-white hover:opacity-70 transition-opacity">
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Story content */}
      <div className="relative w-full h-full flex items-center justify-center">
        {currentStory.type === "youtube" ? (
          <iframe
            src={currentStory.image}
            className="w-full h-full"
            allow="autoplay; encrypted-media"
            allowFullScreen
            style={{ border: "none" }}
          />
        ) : currentStory.type === "video" ? (
          <video src={currentStory.image} className="w-full h-full object-cover" autoPlay playsInline />
        ) : (
          <img src={currentStory.image || "/placeholder.svg"} alt="Story" className="w-full h-full object-cover" />
        )}

        {currentStory.text && (
          <div className="absolute bottom-20 left-1/2 -translate-x-1/2 bg-black/50 px-4 py-2 rounded-lg">
            <p className="text-white text-lg font-medium">{currentStory.text}</p>
          </div>
        )}

        {/* Navigation areas */}
        <button
          onClick={handlePrevious}
          className="absolute left-0 top-0 bottom-0 w-1/3 z-10"
          disabled={currentIndex === 0}
        />
        <button onClick={handleNext} className="absolute right-0 top-0 bottom-0 w-1/3 z-10" />
      </div>
    </div>
  )
}
