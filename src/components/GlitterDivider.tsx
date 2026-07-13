import { Sparkle, Star } from "@phosphor-icons/react"

export function GlitterDivider() {
  return (
    <div className="relative w-full h-8 my-4 flex items-center justify-center">
      <div className="absolute inset-0 glitter-bar" />
      <div className="relative flex items-center gap-2 z-10">
        <Star size={20} weight="fill" className="text-yellow-300 animate-spin-slow" />
        <Sparkle size={16} weight="fill" className="text-hot-pink animate-pulse" />
        <Star size={24} weight="fill" className="text-electric-blue animate-spin-slow" style={{ animationDelay: '0.5s' }} />
        <Sparkle size={16} weight="fill" className="text-lime-green animate-pulse" style={{ animationDelay: '0.3s' }} />
        <Star size={20} weight="fill" className="text-yellow-300 animate-spin-slow" style={{ animationDelay: '1s' }} />
      </div>
    </div>
  )
}
