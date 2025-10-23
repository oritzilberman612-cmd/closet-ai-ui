"use client"

import type React from "react"

import { useState, useRef } from "react"
import { X, Type, BarChart3, Trash2 } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"

console.log("[v0] English story creation page component loaded")

export default function CreateStoryPage() {
  const [mediaFile, setMediaFile] = useState<string | null>(null)
  const [mediaType, setMediaType] = useState<"image" | "video" | null>(null)
  const [textOverlay, setTextOverlay] = useState<string>("")
  const [textPosition, setTextPosition] = useState({ x: 50, y: 50 })
  const [textColor, setTextColor] = useState("#FFFFFF")
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const [showPollDialog, setShowPollDialog] = useState(false)
  const [pollQuestion, setPollQuestion] = useState("")
  const [hasPoll, setHasPoll] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const url = URL.createObjectURL(file)
      setMediaFile(url)
      setMediaType(file.type.startsWith("video") ? "video" : "image")
    }
  }

  const handleAddText = () => {
    setTextOverlay("")
    setTextPosition({ x: 50, y: 50 })
  }

  const handleTextMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true)
    setDragStart({ x: e.clientX - textPosition.x, y: e.clientY - textPosition.y })
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      setTextPosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y,
      })
    }
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  const handleAddPoll = () => {
    if (pollQuestion.trim()) {
      setHasPoll(true)
      setShowPollDialog(false)
    }
  }

  const handleDeleteMedia = () => {
    setMediaFile(null)
    setMediaType(null)
    setTextOverlay("")
    setHasPoll(false)
    setPollQuestion("")
  }

  return (
    <div className="min-h-screen bg-background pb-safe" dir="ltr">
      <header className="sticky top-0 z-50 bg-background border-b">
        <div className="flex h-16 items-center justify-between px-4">
          <Link href="/en">
            <Button variant="ghost" size="icon">
              <X className="h-6 w-6" />
            </Button>
          </Link>
          <Button disabled={!mediaFile}>Publish</Button>
        </div>
      </header>

      <main className="p-4">
        {!mediaFile ? (
          <div className="max-w-md mx-auto">
            <div
              className="border-2 border-dashed border-border rounded-lg p-8 text-center cursor-pointer hover:bg-muted/50 transition-colors"
              onClick={() => fileInputRef.current?.click()}
            >
              <p className="text-muted-foreground mb-2">Click to upload image or video</p>
              <p className="text-xs text-muted-foreground">Image or short video</p>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*,video/*"
              onChange={handleFileUpload}
              className="hidden"
            />
          </div>
        ) : (
          <div className="max-w-md mx-auto">
            <div
              className="relative bg-black rounded-lg overflow-hidden aspect-[9/16]"
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
            >
              {mediaType === "image" ? (
                <img src={mediaFile || "/placeholder.svg"} alt="Story" className="w-full h-full object-cover" />
              ) : (
                <video src={mediaFile} className="w-full h-full object-cover" autoPlay loop muted playsInline />
              )}

              {textOverlay && (
                <div
                  className="absolute cursor-move select-none"
                  style={{
                    left: `${textPosition.x}px`,
                    top: `${textPosition.y}px`,
                    color: textColor,
                  }}
                  onMouseDown={handleTextMouseDown}
                >
                  <input
                    type="text"
                    value={textOverlay}
                    onChange={(e) => setTextOverlay(e.target.value)}
                    className="bg-transparent border-none outline-none text-2xl font-bold text-center"
                    style={{ color: textColor, minWidth: "100px" }}
                    autoFocus
                  />
                </div>
              )}

              {hasPoll && pollQuestion && (
                <div className="absolute bottom-20 left-1/2 -translate-x-1/2 w-[85%] bg-white/10 backdrop-blur-sm rounded-xl p-3">
                  <p className="text-white text-sm font-medium mb-2 text-center">{pollQuestion}</p>
                  <div className="space-y-2">
                    <button className="w-full py-2 px-4 rounded-lg border border-white/30 text-white text-sm hover:bg-white/10 transition-colors">
                      Yes
                    </button>
                    <button className="w-full py-2 px-4 rounded-lg border border-white/30 text-white text-sm hover:bg-white/10 transition-colors">
                      No
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center gap-1.5 mt-2 ml-2">
              <button
                onClick={handleAddText}
                className="p-2 hover:bg-muted rounded-lg transition-colors"
                title="Add text"
              >
                <Type className="h-4 w-4" />
              </button>
              <button
                onClick={() => setShowPollDialog(true)}
                className="p-2 hover:bg-muted rounded-lg transition-colors"
                title="Add poll"
              >
                <BarChart3 className="h-4 w-4" />
              </button>
              <button
                onClick={handleDeleteMedia}
                className="p-2 hover:bg-muted rounded-lg transition-colors"
                title="Delete"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </main>

      <Dialog open={showPollDialog} onOpenChange={setShowPollDialog}>
        <DialogContent dir="ltr">
          <DialogHeader>
            <DialogTitle>Add Poll</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="poll-question">Poll Question</Label>
              <Input
                id="poll-question"
                placeholder="Take it?"
                value={pollQuestion}
                onChange={(e) => setPollQuestion(e.target.value)}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowPollDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddPoll}>Add</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
