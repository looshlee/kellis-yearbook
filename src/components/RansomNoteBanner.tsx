import { motion } from "framer-motion"

interface Letter {
  char: string
  font: string
  inverted: boolean
  rotation: number
  size: number
  weight: string
}

export function RansomNoteBanner() {
  const text = "KELLI'S YEARBOOK"
  
  const fonts = [
    'Georgia, serif',
    'Impact, sans-serif',
    'Times New Roman, serif',
    'Arial Black, sans-serif',
    'Courier New, monospace',
    'Verdana, sans-serif',
    'Palatino, serif',
    'Trebuchet MS, sans-serif',
    'Comic Sans MS, cursive',
    'var(--font-title)',
    'var(--font-impact)'
  ]
  
  const weights = ['700', '800', '900', 'bold', 'black']
  
  const letters: Letter[] = text.split('').map((char, i) => {
    const seed = char.charCodeAt(0) + i
    return {
      char,
      font: fonts[seed % fonts.length],
      inverted: (seed * 7) % 2 === 0,
      rotation: ((seed * 13) % 20) - 10,
      size: char === ' ' ? 0 : 2.5 + ((seed * 11) % 15) / 10,
      weight: weights[seed % weights.length]
    }
  })

  return (
    <div className="relative py-8 px-4 flex justify-center items-center">
      <div className="flex flex-wrap justify-center items-center gap-1 max-w-4xl">
        {letters.map((letter, i) => (
          letter.char === ' ' ? (
            <div key={i} className="w-4" />
          ) : letter.char === "'" ? (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.5, rotate: 0 }}
              animate={{ opacity: 1, scale: 1, rotate: letter.rotation }}
              transition={{ delay: i * 0.03, type: "spring", stiffness: 200 }}
              className={`
                relative px-1.5 py-1
                ${letter.inverted ? 'bg-foreground text-background' : 'bg-background text-foreground border-2 border-foreground'}
              `}
              style={{
                transform: `rotate(${letter.rotation}deg)`,
                fontFamily: letter.font,
                fontSize: `${letter.size * 0.6}rem`,
                fontWeight: letter.weight,
                filter: 'drop-shadow(2px 2px 3px rgba(0, 0, 0, 0.4))',
                clipPath: 'polygon(3% 0%, 7% 2%, 97% 0%, 100% 4%, 98% 97%, 95% 100%, 5% 98%, 0% 94%, 2% 5%)'
              }}
            >
              {letter.char}
            </motion.div>
          ) : (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.5, rotate: 0 }}
              animate={{ opacity: 1, scale: 1, rotate: letter.rotation }}
              transition={{ delay: i * 0.03, type: "spring", stiffness: 200 }}
              className={`
                relative px-3 py-2
                ${letter.inverted ? 'bg-foreground text-background' : 'bg-background text-foreground border-2 border-foreground'}
              `}
              style={{
                transform: `rotate(${letter.rotation}deg)`,
                fontFamily: letter.font,
                fontSize: `${letter.size}rem`,
                fontWeight: letter.weight,
                filter: 'drop-shadow(2px 2px 3px rgba(0, 0, 0, 0.4))',
                clipPath: 'polygon(2% 0%, 5% 1%, 95% 0%, 98% 2%, 100% 5%, 99% 95%, 97% 99%, 93% 100%, 7% 98%, 3% 97%, 0% 93%, 1% 7%)'
              }}
            >
              {letter.char}
            </motion.div>
          )
        ))}
        
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: letters.length * 0.03 + 0.2, type: "spring" }}
          className="ml-2 text-5xl"
          style={{
            transform: 'rotate(-8deg)',
            filter: 'drop-shadow(2px 2px 4px rgba(0, 0, 0, 0.3))'
          }}
        >
          💋
        </motion.div>
      </div>
    </div>
  )
}
