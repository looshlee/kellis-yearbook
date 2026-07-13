export function MarqueeBanner() {
  const text = "✨ Sign Kelli's yearbook! Stay cool! Never change! Class of 2026 rulez! ✨"
  
  return (
    <div className="marquee-container overflow-hidden whitespace-nowrap bg-gradient-to-r from-hot-pink via-electric-blue to-lime-green border-y-4 border-black py-3">
      <div className="marquee-content inline-block">
        <span className="font-display text-2xl font-black text-white uppercase" style={{
          textShadow: '3px 3px 0px #000, -1px -1px 0px rgba(255, 255, 255, 0.5)'
        }}>
          {text} {text} {text}
        </span>
      </div>
    </div>
  )
}
