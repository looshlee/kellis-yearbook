import { useState, useRef, useCallback, ChangeEvent } from "react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowCounterClockwise, ArrowClockwise, UploadSimple, ArrowsClockwise, XCircle } from "@phosphor-icons/react"

interface PhotoEditorProps {
  photo: string | null
  onPhotoChange: (photo: string | null) => void
}

export function PhotoEditor({ photo, onPhotoChange }: PhotoEditorProps) {
  const [scale, setScale] = useState(100)
  const [position, setPosition] = useState({ x: 50, y: 50 })
  const [rotation, setRotation] = useState(0)
  const [aspectRatio, setAspectRatio] = useState<'square' | 'portrait' | 'classic'>('square')
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const fileInputRef = useRef<HTMLInputElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const handleFileUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file')
      return
    }

    const reader = new FileReader()
    reader.onload = (event) => {
      const img = new Image()
      img.onload = () => {
        const canvas = document.createElement('canvas')
        const ctx = canvas.getContext('2d')
        if (!ctx) return

        const MAX_SIZE = 1200
        let width = img.width
        let height = img.height

        if (width > height) {
          if (width > MAX_SIZE) {
            height = (height * MAX_SIZE) / width
            width = MAX_SIZE
          }
        } else {
          if (height > MAX_SIZE) {
            width = (width * MAX_SIZE) / height
            height = MAX_SIZE
          }
        }

        canvas.width = width
        canvas.height = height
        ctx.drawImage(img, 0, 0, width, height)
        
        onPhotoChange(canvas.toDataURL('image/jpeg', 0.9))
        
        if (fileInputRef.current) {
          fileInputRef.current.value = ''
        }
      }
      img.src = event.target?.result as string
    }
    reader.readAsDataURL(file)
  }

  const handleRemovePhoto = () => {
    onPhotoChange(null)
    setScale(100)
    setPosition({ x: 50, y: 50 })
    setRotation(0)
    setAspectRatio('square')
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!photo) return
    setIsDragging(true)
    setDragStart({ x: e.clientX, y: e.clientY })
  }

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDragging || !containerRef.current) return

    const dx = e.clientX - dragStart.x
    const dy = e.clientY - dragStart.y
    const containerWidth = containerRef.current.offsetWidth
    const containerHeight = containerRef.current.offsetHeight

    const moveX = (dx / containerWidth) * 100
    const moveY = (dy / containerHeight) * 100

    setPosition(prev => ({
      x: Math.max(0, Math.min(100, prev.x + moveX)),
      y: Math.max(0, Math.min(100, prev.y + moveY))
    }))
    setDragStart({ x: e.clientX, y: e.clientY })
  }, [isDragging, dragStart])

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  const rotateLeft = () => setRotation((prev) => (prev - 90) % 360)
  const rotateRight = () => setRotation((prev) => (prev + 90) % 360)

  const reset = () => {
    setScale(100)
    setPosition({ x: 50, y: 50 })
    setRotation(0)
    setAspectRatio('square')
  }

  const aspectRatios = {
    square: '1 / 1',
    portrait: '4 / 5',
    classic: '3 / 4'
  }

  return (
    <div className="space-y-4">
      <div>
        <Label className="font-display font-semibold mb-2 block">Photo</Label>
        
        {!photo ? (
          <div
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-border rounded-xl p-12 text-center cursor-pointer hover:border-primary hover:bg-accent/10 transition-colors"
          >
            <UploadSimple size={48} className="mx-auto mb-3 text-muted-foreground" />
            <p className="font-display font-medium text-foreground mb-1">
              Click to upload photo
            </p>
            <p className="text-sm text-muted-foreground">
              JPG, PNG, GIF, or WebP
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <div
              ref={containerRef}
              className="relative yearbook-frame rounded-xl overflow-hidden bg-muted mx-auto cursor-move"
              style={{ 
                width: '300px',
                height: '300px',
                aspectRatio: aspectRatios[aspectRatio]
              }}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
            >
              <img
                src={photo}
                alt="Preview"
                className="absolute w-full h-full object-cover select-none"
                style={{
                  transform: `scale(${scale / 100}) rotate(${rotation}deg)`,
                  objectPosition: `${position.x}% ${position.y}%`,
                  transformOrigin: 'center'
                }}
                draggable={false}
              />
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <Label className="font-display text-sm">Scale: {scale}%</Label>
                </div>
                <Slider
                  value={[scale]}
                  onValueChange={([value]) => setScale(value)}
                  min={25}
                  max={200}
                  step={5}
                  className="w-full"
                />
              </div>

              <div className="flex gap-2">
                <Button
                  type="button"
                  onClick={rotateLeft}
                  variant="outline"
                  size="sm"
                  className="flex-1 font-display"
                >
                  <ArrowCounterClockwise size={16} className="mr-2" />
                  Rotate Left
                </Button>
                <Button
                  type="button"
                  onClick={rotateRight}
                  variant="outline"
                  size="sm"
                  className="flex-1 font-display"
                >
                  <ArrowClockwise size={16} className="mr-2" />
                  Rotate Right
                </Button>
              </div>

              <div className="flex gap-2">
                <Button
                  type="button"
                  onClick={reset}
                  variant="outline"
                  size="sm"
                  className="flex-1 font-display"
                >
                  <ArrowsClockwise size={16} className="mr-2" />
                  Reset
                </Button>
                <Button
                  type="button"
                  onClick={() => {
                    if (fileInputRef.current) {
                      fileInputRef.current.value = ''
                      fileInputRef.current.click()
                    }
                  }}
                  variant="outline"
                  size="sm"
                  className="flex-1 font-display"
                >
                  <UploadSimple size={16} className="mr-2" />
                  Change Photo
                </Button>
              </div>

              <Button
                type="button"
                onClick={handleRemovePhoto}
                variant="destructive"
                size="sm"
                className="w-full font-display"
              >
                <XCircle size={16} className="mr-2" />
                Remove Photo (No Photo)
              </Button>
            </div>
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileUpload}
          className="hidden"
        />
      </div>
    </div>
  )
}
