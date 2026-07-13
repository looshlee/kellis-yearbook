import { BookOpen, Plus } from "@phosphor-icons/react"
import { motion } from "framer-motion"
import doesntGoHere from "@/assets/images/doesntgohere.png"
import backwardk from "@/assets/images/backwardk.png"
import bffPhoto from "@/assets/images/Gemini_Generated_Image_ymi110ymi110ymi1.png"

interface CoverPageProps {
  onAddSignature: () => void
  onReadYearbook: () => void
  signatureCount: number
}

const titleWords = [
  [
    { char: 'K', font: 'Impact', color: 'oklch(0.68 0.28 340)', bg: 'oklch(0.98 0.01 280)', rotate: -5 },
    { char: 'E', font: 'Comic Sans MS', color: 'oklch(0.70 0.15 240)', bg: 'oklch(0.96 0.03 260)', rotate: 3 },
    { char: 'L', font: 'Permanent Marker', color: 'oklch(0.72 0.22 290)', bg: 'oklch(0.95 0.02 250)', rotate: -2 },
    { char: 'L', font: 'Impact', color: 'oklch(0.80 0.15 80)', bg: 'oklch(0.97 0.01 270)', rotate: 4 },
    { char: 'I', font: 'Comic Sans MS', color: 'oklch(0.68 0.28 340)', bg: 'oklch(0.98 0.02 260)', rotate: -3 },
    { char: "'", font: 'Courier Prime', color: 'oklch(0.20 0 0)', bg: 'oklch(0.96 0.01 280)', rotate: 6 },
    { char: 'S', font: 'Permanent Marker', color: 'oklch(0.70 0.15 240)', bg: 'oklch(0.97 0.03 250)', rotate: -4 },
  ],
  [
    { char: 'Y', font: 'Impact', color: 'oklch(0.72 0.22 290)', bg: 'oklch(0.95 0.02 270)', rotate: 5 },
    { char: 'E', font: 'Comic Sans MS', color: 'oklch(0.80 0.15 80)', bg: 'oklch(0.98 0.01 260)', rotate: -3 },
    { char: 'A', font: 'Permanent Marker', color: 'oklch(0.68 0.28 340)', bg: 'oklch(0.96 0.03 280)', rotate: 2 },
    { char: 'R', font: 'Impact', color: 'oklch(0.70 0.15 240)', bg: 'oklch(0.97 0.02 250)', rotate: -5 },
    { char: 'B', font: 'Comic Sans MS', color: 'oklch(0.72 0.22 290)', bg: 'oklch(0.95 0.01 270)', rotate: 4 },
    { char: 'O', font: 'Permanent Marker', color: 'oklch(0.80 0.15 80)', bg: 'oklch(0.98 0.03 260)', rotate: -2 },
    { char: 'O', font: 'Impact', color: 'oklch(0.68 0.28 340)', bg: 'oklch(0.96 0.02 280)', rotate: 3 },
    { char: 'K', font: 'Comic Sans MS', color: 'oklch(0.70 0.15 240)', bg: 'oklch(0.97 0.01 250)', rotate: -4 },
  ]
]

export function CoverPage({ onAddSignature, onReadYearbook, signatureCount }: CoverPageProps) {
  return (
    <div className="min-h-screen relative overflow-hidden flex flex-col bg-gradient-to-br from-[oklch(0.75_0.22_345)] via-[oklch(0.68_0.28_340)] to-[oklch(0.65_0.24_335)]">
      <div className="absolute inset-0 opacity-20" style={{
        backgroundImage: `
          repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(0,0,0,0.1) 10px, rgba(0,0,0,0.1) 20px),
          repeating-linear-gradient(-45deg, transparent, transparent 10px, rgba(255,255,255,0.05) 10px, rgba(255,255,255,0.05) 20px)
        `
      }} />
      
      <div className="flex-1 relative flex items-center justify-center p-4 md:p-6">
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 w-full max-w-5xl"
        >
          <div className="mb-8 md:mb-12 flex justify-center items-center flex-wrap gap-x-2 md:gap-x-3 gap-y-3 md:gap-y-4 px-4">
            {titleWords.map((word, wordIndex) => {
              let letterCounter = wordIndex === 0 ? 0 : titleWords[0].length
              return (
                <div key={wordIndex} className="flex items-center gap-1 md:gap-2 flex-shrink-0">
                  {word.map((letter, letterIndex) => {
                    const globalIndex = letterCounter + letterIndex
                    return (
                      <motion.div
                        key={`${wordIndex}-${letterIndex}`}
                        initial={{ y: -50, opacity: 0, rotate: 0 }}
                        animate={{ y: 0, opacity: 1, rotate: letter.rotate }}
                        transition={{ delay: globalIndex * 0.05, type: "spring", stiffness: 200 }}
                        className="relative"
                        style={{
                          transform: `rotate(${letter.rotate}deg)`
                        }}
                      >
                        <div className="relative px-2 sm:px-3 md:px-4 lg:px-5 py-1.5 sm:py-2 md:py-3 shadow-lg" style={{
                          backgroundColor: letter.bg,
                          border: `2px solid ${letter.color}`,
                          boxShadow: `
                            3px 3px 0px rgba(0,0,0,0.3),
                            0 0 0 1px rgba(255,255,255,0.3) inset,
                            0 2px 8px rgba(0,0,0,0.2)
                          `
                        }}>
                          <span 
                            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black block leading-none"
                            style={{
                              fontFamily: letter.font,
                              color: letter.color,
                              textShadow: '2px 2px 0px rgba(0,0,0,0.2)'
                            }}
                          >
                            {letter.char}
                          </span>
                          {globalIndex % 3 === 0 && (
                            <div className="absolute -top-1 -right-1 w-3 h-5 md:w-5 md:h-7 lg:w-6 lg:h-8 bg-yellow-200 opacity-60 transform rotate-45" style={{
                              boxShadow: '0 1px 2px rgba(0,0,0,0.2)'
                            }} />
                          )}
                        </div>
                      </motion.div>
                    )
                  })}
                </div>
              )
            })}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8 px-4 relative z-20">
            <motion.div
              initial={{ rotate: 0, x: -100, opacity: 0 }}
              animate={{ rotate: -8, x: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="polaroid-card aspect-square relative z-20"
            >
              <div className="w-full h-full bg-white flex items-center justify-center overflow-hidden">
                <img 
                  src={bffPhoto} 
                  alt="BFF 4 LYFE"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="font-handwritten text-sm text-center mt-2">BFF 4 LYFE</div>
            </motion.div>

            <motion.div
              initial={{ rotate: 0, y: -100, opacity: 0 }}
              animate={{ rotate: 5, y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="polaroid-card aspect-square relative z-20"
            >
              <div className="w-full h-full bg-white flex items-center justify-center overflow-hidden">
                <img 
                  src={backwardk} 
                  alt="Backwardk"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="font-signature text-sm text-center mt-2">xoxo</div>
            </motion.div>

            <motion.div
              initial={{ rotate: 0, x: 100, opacity: 0 }}
              animate={{ rotate: -4, x: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="polaroid-card aspect-square hidden md:block relative z-20"
            >
              <div className="w-full h-full bg-white flex items-center justify-center overflow-hidden">
                <img 
                  src={doesntGoHere} 
                  alt="She doesn't even work here"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="font-signature text-sm text-center mt-2">she doesn't even work here</div>
            </motion.div>
          </div>

          <div className="relative mx-4 md:mx-8 z-20">
            <div className="absolute -top-4 -left-2 md:-left-4 w-16 md:w-24 h-12 md:h-16 bg-yellow-300 opacity-40 transform -rotate-12 z-20" style={{
              clipPath: 'polygon(20% 0%, 80% 0%, 100% 100%, 0% 100%)',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }} />
            
            <div className="absolute -top-3 -right-2 md:-right-4 w-12 md:w-16 h-10 md:h-12 bg-pink-400 opacity-50 rounded-full" style={{
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }} />

            <div className="bg-[oklch(0.98_0.01_280)] p-6 md:p-12 lg:p-16 transform rotate-1 shadow-2xl border-4 border-white relative" style={{
              boxShadow: '0 8px 24px rgba(0,0,0,0.3), 0 0 0 1px rgba(0,0,0,0.1)',
              minHeight: '600px'
            }}>
              <div className="transform -rotate-1">
                <div className="font-signature-bold text-2xl md:text-4xl text-[oklch(0.68_0.28_340)] mb-6 text-center transform -rotate-2">
                  Farewell, Kelli! 🎓✨
                </div>
                
                <div className="text-center mb-8 font-signature-bold text-xl md:text-2xl text-[oklch(0.68_0.28_340)]">
                  ✨ Sparkles for Kelli ✨
                </div>
                
                <div className="relative mb-8" style={{ minHeight: '420px' }}>
                  <div 
                    className="text-xs md:text-sm leading-tight absolute"
                    style={{
                      top: '0px',
                      left: '5%',
                      color: 'oklch(0.35 0.08 250)',
                      transform: 'rotate(-3deg)',
                      maxWidth: '38%',
                      fontFamily: "'Shadows Into Light', cursive"
                    }}
                  >
                    <div>"The fearless warrior and MVP that you are."</div>
                    <div className="text-[10px] md:text-xs opacity-70 mt-0.5 font-signature">— @reeseglasscock</div>
                  </div>

                  <div 
                    className="text-xs md:text-sm leading-tight absolute"
                    style={{
                      top: '10px',
                      left: '48%',
                      color: 'oklch(0.20 0 0)',
                      transform: 'rotate(4deg)',
                      maxWidth: '35%',
                      fontFamily: "'Caveat', cursive"
                    }}
                  >
                    <div>"an angel on earth 👼"</div>
                    <div className="text-[10px] md:text-xs opacity-70 mt-0.5 font-signature">— @octoconnie</div>
                  </div>

                  <div 
                    className="text-xs md:text-sm leading-tight absolute"
                    style={{
                      top: '55px',
                      left: '15%',
                      color: 'oklch(0.40 0.12 300)',
                      transform: 'rotate(2deg)',
                      maxWidth: '37%',
                      fontFamily: "'Shadows Into Light', cursive"
                    }}
                  >
                    <div>"for being the funniest and best coworkers"</div>
                    <div className="text-[10px] md:text-xs opacity-70 mt-0.5 font-signature">— @looshlee</div>
                  </div>

                  <div 
                    className="text-xs md:text-sm leading-tight absolute"
                    style={{
                      top: '65px',
                      left: '60%',
                      color: 'oklch(0.68 0.28 340)',
                      transform: 'rotate(-3deg)',
                      maxWidth: '32%',
                      fontFamily: "'Caveat', cursive"
                    }}
                  >
                    <div>"for free kittens"</div>
                    <div className="text-[10px] md:text-xs opacity-70 mt-0.5 font-signature">— @catsintents</div>
                  </div>

                  <div 
                    className="text-xs md:text-sm leading-tight absolute"
                    style={{
                      top: '110px',
                      left: '8%',
                      color: 'oklch(0.32 0.10 240)',
                      transform: 'rotate(3deg)',
                      maxWidth: '36%',
                      fontFamily: "'Caveat', cursive"
                    }}
                  >
                    <div>"for boring food recommendations"</div>
                    <div className="text-[10px] md:text-xs opacity-70 mt-0.5 font-signature">— @kamarcum</div>
                  </div>

                  <div 
                    className="text-xs md:text-sm leading-tight absolute"
                    style={{
                      top: '118px',
                      left: '52%',
                      color: 'oklch(0.35 0.08 250)',
                      transform: 'rotate(-2deg)',
                      maxWidth: '38%',
                      fontFamily: "'Shadows Into Light', cursive"
                    }}
                  >
                    <div>"for a fun sandwich-free wake 🪦"</div>
                    <div className="text-[10px] md:text-xs opacity-70 mt-0.5 font-signature">— @billythekid</div>
                  </div>

                  <div 
                    className="text-xs md:text-sm leading-tight absolute"
                    style={{
                      top: '165px',
                      left: '18%',
                      color: 'oklch(0.40 0.12 300)',
                      transform: 'rotate(-3deg)',
                      maxWidth: '36%',
                      fontFamily: "'Caveat', cursive"
                    }}
                  >
                    <div>"for fixing GitHub's trust issues :)"</div>
                    <div className="text-[10px] md:text-xs opacity-70 mt-0.5 font-signature">— @hubberhebbers</div>
                  </div>

                  <div 
                    className="text-xs md:text-sm leading-tight absolute"
                    style={{
                      top: '175px',
                      left: '58%',
                      color: 'oklch(0.68 0.28 340)',
                      transform: 'rotate(4deg)',
                      maxWidth: '34%',
                      fontFamily: "'Shadows Into Light', cursive"
                    }}
                  >
                    <div>"for eagle-typo-eyes 🦅"</div>
                    <div className="text-[10px] md:text-xs opacity-70 mt-0.5 font-signature">— @lee-dohm</div>
                  </div>

                  <div 
                    className="text-xs md:text-sm leading-tight absolute"
                    style={{
                      top: '220px',
                      left: '3%',
                      color: 'oklch(0.20 0 0)',
                      transform: 'rotate(2deg)',
                      maxWidth: '40%',
                      fontFamily: "'Caveat', cursive"
                    }}
                  >
                    <div>"GitHub is a better place for having you 💖"</div>
                    <div className="text-[10px] md:text-xs opacity-70 mt-0.5 font-signature">— @jimmyokami</div>
                  </div>

                  <div 
                    className="text-xs md:text-sm leading-tight absolute"
                    style={{
                      top: '230px',
                      left: '46%',
                      color: 'oklch(0.32 0.10 240)',
                      transform: 'rotate(-4deg)',
                      maxWidth: '38%',
                      fontFamily: "'Shadows Into Light', cursive"
                    }}
                  >
                    <div>"for being a true Billing Wizard!!!!!"</div>
                    <div className="text-[10px] md:text-xs opacity-70 mt-0.5 font-signature">— @dimmykumont</div>
                  </div>

                  <div 
                    className="text-xs md:text-sm leading-tight absolute"
                    style={{
                      top: '280px',
                      left: '12%',
                      color: 'oklch(0.35 0.08 250)',
                      transform: 'rotate(3deg)',
                      maxWidth: '37%',
                      fontFamily: "'Caveat', cursive"
                    }}
                  >
                    <div>"for being brilliant and SO REAL"</div>
                    <div className="text-[10px] md:text-xs opacity-70 mt-0.5 font-signature">— @tuves</div>
                  </div>

                  <div 
                    className="text-xs md:text-sm leading-tight absolute"
                    style={{
                      top: '290px',
                      left: '54%',
                      color: 'oklch(0.40 0.12 300)',
                      transform: 'rotate(-2deg)',
                      maxWidth: '35%',
                      fontFamily: "'Shadows Into Light', cursive"
                    }}
                  >
                    <div>"for keeping me honest"</div>
                    <div className="text-[10px] md:text-xs opacity-70 mt-0.5 font-signature">— @amit-aus</div>
                  </div>

                  <div 
                    className="text-xs md:text-sm leading-tight absolute"
                    style={{
                      top: '335px',
                      left: '6%',
                      color: 'oklch(0.68 0.28 340)',
                      transform: 'rotate(-2deg)',
                      maxWidth: '38%',
                      fontFamily: "'Caveat', cursive"
                    }}
                  >
                    <div>"for always having the answers!"</div>
                    <div className="text-[10px] md:text-xs opacity-70 mt-0.5 font-signature">— @minnaroo</div>
                  </div>

                  <div 
                    className="text-xs md:text-sm leading-tight absolute"
                    style={{
                      top: '340px',
                      left: '50%',
                      color: 'oklch(0.20 0 0)',
                      transform: 'rotate(3deg)',
                      maxWidth: '40%',
                      fontFamily: "'Shadows Into Light', cursive"
                    }}
                  >
                    <div>"for being an absolute master at support"</div>
                    <div className="text-[10px] md:text-xs opacity-70 mt-0.5 font-signature">— @brittanyellich</div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center mt-6 md:mt-8">
                  <button
                    onClick={onAddSignature}
                    className="gradient-hot-pink text-white font-display text-lg md:text-xl px-6 md:px-8 py-4 md:py-6 chunky-button text-shadow-outline transform hover:scale-105 transition-transform"
                  >
                    <Plus size={24} weight="bold" className="inline mr-2" />
                    Add Your Signature
                  </button>
                  
                  <button
                    onClick={onReadYearbook}
                    className="gradient-metallic-blue text-white font-display text-lg md:text-xl px-6 md:px-8 py-4 md:py-6 chunky-button text-shadow-outline transform hover:scale-105 transition-transform"
                  >
                    <BookOpen size={24} weight="fill" className="inline mr-2" />
                    Read the Yearbook
                  </button>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-2 right-8 md:right-16 w-20 md:w-32 h-16 md:h-20 transform rotate-12">
              <svg viewBox="0 0 100 100" className="w-full h-full fill-white opacity-90" style={{
                filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))'
              }}>
                <path d="M50 0 L61 35 L98 35 L68 57 L79 91 L50 70 L21 91 L32 57 L2 35 L39 35 Z" />
              </svg>
            </div>
          </div>

          <div className="absolute top-1/4 left-2 md:left-8 font-handwritten text-lg md:text-2xl text-white transform -rotate-12" style={{
            textShadow: '2px 2px 4px rgba(0,0,0,0.5)'
          }}>
            ★ ★ ★
          </div>
          <div className="absolute top-1/3 right-2 md:right-12 font-signature text-xl md:text-3xl text-yellow-300 transform rotate-12" style={{
            textShadow: '2px 2px 4px rgba(0,0,0,0.5)'
          }}>
            ♥
          </div>
          <div className="absolute bottom-1/4 left-4 md:left-16 font-signature-bold text-base md:text-xl text-pink-200 transform -rotate-6" style={{
            textShadow: '2px 2px 4px rgba(0,0,0,0.5)'
          }}>
            → → →
          </div>
          <div className="absolute bottom-1/3 right-4 md:right-20 font-handwritten text-lg md:text-2xl text-white transform rotate-15" style={{
            textShadow: '2px 2px 4px rgba(0,0,0,0.5)'
          }}>
            ✨ CLASS OF 2026 ✨
          </div>
        </motion.div>
      </div>
    </div>
  )
}
