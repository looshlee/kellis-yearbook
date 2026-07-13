import { useEffect, useState } from "react"
import { Sparkle, Star, Heart } from "@phosphor-icons/react"

interface DecorativeElement {
  id: number
  type: 'sparkle' | 'star' | 'heart'
  left: string
  top: string
  delay: string
  duration: string
  size: number
  rotation: number
}

export function FloatingDecorations({ count = 30 }: { count?: number }) {
  const [elements, setElements] = useState<DecorativeElement[]>([])

  useEffect(() => {
    const newElements = Array.from({ length: count }, (_, i) => {
      const types: ('sparkle' | 'star' | 'heart')[] = ['sparkle', 'star', 'heart']
      return {
        id: i,
        type: types[Math.floor(Math.random() * types.length)],
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        delay: `${Math.random() * 4}s`,
        duration: `${2 + Math.random() * 3}s`,
        size: 18 + Math.floor(Math.random() * 28),
        rotation: Math.floor(Math.random() * 360),
      }
    })
    setElements(newElements)
  }, [count])

  const getIcon = (element: DecorativeElement) => {
    const colorChoices = [
      'oklch(0.68 0.28 340)',
      'oklch(0.80 0.15 80)',
      'oklch(0.68 0.20 300)',
      'oklch(0.78 0.15 240)',
      'oklch(0.82 0.03 260)'
    ]
    const color = colorChoices[Math.floor(Math.random() * colorChoices.length)]
    
    const baseProps = {
      size: element.size,
      weight: "fill" as const,
      className: `absolute opacity-90`,
      style: {
        left: element.left,
        top: element.top,
        animationDelay: element.delay,
        transform: `rotate(${element.rotation}deg)`,
        filter: 'drop-shadow(0 0 8px currentColor) drop-shadow(0 2px 4px rgba(0, 0, 0, 0.3))',
        color: color
      }
    }

    switch (element.type) {
      case 'sparkle':
        return <Sparkle key={element.id} {...baseProps} className={`${baseProps.className} animate-spin-pulse`} />
      case 'star':
        return <Star key={element.id} {...baseProps} className={`${baseProps.className} animate-spin-slow`} />
      case 'heart':
        return <Heart key={element.id} {...baseProps} className={`${baseProps.className} animate-pulse-scale`} />
    }
  }

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden z-0">
      {elements.map((element) => getIcon(element))}
    </div>
  )
}
