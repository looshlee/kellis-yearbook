import { Sparkle } from "@phosphor-icons/react"
import { useEffect, useState } from "react"

interface SparklePosition {
  id: number
  left: string
  top: string
  delay: string
  size: number
  color: string
}

export function Sparkles({ count = 8 }: { count?: number }) {
  const [sparkles, setSparkles] = useState<SparklePosition[]>([])

  useEffect(() => {
    const colors = ['text-hot-pink', 'text-lavender', 'text-baby-blue', 'text-silver-chrome', 'text-pearly-white']
    const newSparkles = Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      delay: `${Math.random() * 2}s`,
      size: Math.random() > 0.5 ? 16 : 12,
      color: colors[Math.floor(Math.random() * colors.length)],
    }))
    setSparkles(newSparkles)
  }, [count])

  return (
    <>
      {sparkles.map((sparkle) => (
        <Sparkle
          key={sparkle.id}
          size={sparkle.size}
          weight="fill"
          className={`absolute animate-sparkle ${sparkle.color} opacity-70`}
          style={{
            left: sparkle.left,
            top: sparkle.top,
            animationDelay: sparkle.delay,
            filter: 'drop-shadow(0 0 4px rgba(255, 255, 255, 0.6))',
          }}
        />
      ))}
    </>
  )
}
