import { YearbookEntry } from "@/lib/types"
import { PencilSimple, Trash } from "@phosphor-icons/react"
import { motion } from "framer-motion"
import { useMemo } from "react"

interface YearbookEntryCardProps {
  entry: YearbookEntry
  onEdit?: (entry: YearbookEntry) => void
  onDelete?: (entry: YearbookEntry) => void
}

const INK_COLORS = [
  { class: 'ink-blue', value: 'oklch(0.35 0.08 250)' },
  { class: 'ink-black', value: 'oklch(0.20 0 0)' },
  { class: 'ink-purple', value: 'oklch(0.40 0.12 300)' },
  { class: 'ink-pen', value: 'oklch(0.32 0.10 240)' }
]

const SIGNATURE_FONTS = [
  'font-signature',
  'font-signature-bold',
  'font-handwritten'
]

const PAPER_TYPES = [
  'paper-lined',
  'paper-torn',
  'paper-cream',
  'paper-grid'
]

export function YearbookEntryCard({ entry, onEdit, onDelete }: YearbookEntryCardProps) {
  const inkColor = useMemo(() => {
    const hash = entry.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
    return INK_COLORS[hash % INK_COLORS.length]
  }, [entry.id])

  const signatureFont = useMemo(() => {
    const hash = entry.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
    return SIGNATURE_FONTS[Math.floor(hash / 2) % SIGNATURE_FONTS.length]
  }, [entry.id])

  const cardRotation = useMemo(() => {
    const hash = entry.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
    return ((hash % 9) - 4) * 1.2
  }, [entry.id])

  const textRotation = useMemo(() => {
    const hash = entry.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
    return ((hash % 7) - 3) * 1.5
  }, [entry.id])

  const polaroidRotation = useMemo(() => {
    const hash = entry.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
    return ((hash % 11) - 5) * 0.8
  }, [entry.id])

  const paperType = useMemo(() => {
    const hash = entry.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
    return PAPER_TYPES[hash % PAPER_TYPES.length]
  }, [entry.id])

  const tapeType = useMemo(() => {
    const hash = entry.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
    return hash % 3
  }, [entry.id])

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, rotate: 0 }}
      animate={{ opacity: 1, y: 0, rotate: cardRotation }}
      whileHover={{ scale: 1.05, rotate: 0, zIndex: 50 }}
      transition={{ duration: 0.3 }}
      className="relative"
      style={{ transformOrigin: 'center center' }}
    >
      <div className={`scrapbook-card ${paperType} relative`}>
        {tapeType === 0 && (
          <>
            <div className="tape-corner tape-top-left" />
            <div className="tape-corner tape-bottom-right" />
          </>
        )}
        {tapeType === 1 && (
          <>
            <div className="tape-corner tape-top-right" />
            <div className="tape-corner tape-bottom-left" />
          </>
        )}
        {tapeType === 2 && (
          <>
            <div className="paperclip paperclip-top" />
          </>
        )}

        <div className="flex flex-col gap-6 items-start p-6 md:p-8">
          {entry.photo && (
            <div 
              className="polaroid-photo relative mx-auto"
              style={{ transform: `rotate(${polaroidRotation}deg)` }}
            >
              <div className="tape-photo tape-photo-tl" />
              <div className="tape-photo tape-photo-br" />
              
              <div className="polaroid-frame">
                <div className="w-48 h-56 overflow-hidden bg-gray-100">
                  <img 
                    src={entry.photo} 
                    alt={entry.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="polaroid-caption font-handwritten text-base text-center pt-3 pb-2" style={{ color: inkColor.value }}>
                  {entry.name}
                </div>
              </div>
            </div>
          )}

          <div 
            className="flex-1 w-full space-y-4"
            style={{ transform: `rotate(${textRotation}deg)` }}
          >
            <div className={`${signatureFont} text-xl md:text-2xl leading-relaxed break-words`} style={{ color: inkColor.value }}>
              {entry.message}
            </div>

            {entry.quote && (
              <div className={`${signatureFont} text-lg md:text-xl opacity-90 break-words pl-4`} style={{ color: inkColor.value }}>
                "{entry.quote}"
              </div>
            )}

            {entry.nickname && (
              <div className={`${signatureFont} text-lg md:text-xl break-words`} style={{ color: inkColor.value }}>
                - {entry.nickname}
              </div>
            )}
          </div>

          <div className="scribble-doodles">
            <svg className="doodle-svg" viewBox="0 0 200 100" xmlns="http://www.w3.org/2000/svg">
              <path d="M10,50 Q30,30 50,50 T90,50" stroke={inkColor.value} strokeWidth="2" fill="none" opacity="0.3" />
              <circle cx="150" cy="30" r="8" stroke={inkColor.value} strokeWidth="2" fill="none" opacity="0.4" />
              <path d="M170,20 L180,30 L170,40 L160,30 Z" stroke={inkColor.value} strokeWidth="2" fill="none" opacity="0.4" />
            </svg>
          </div>
        </div>

        <div className="sticky-note-buttons">
          {onEdit && (
            <button
              onClick={() => onEdit(entry)}
              className="sticky-note sticky-note-edit"
              title="Edit entry"
            >
              <PencilSimple size={14} weight="bold" className="mb-1" />
              <span className="font-handwritten text-xs">edit</span>
            </button>
          )}
          {onDelete && (
            <button
              onClick={() => onDelete(entry)}
              className="sticky-note sticky-note-delete"
              title="Delete entry"
            >
              <Trash size={14} weight="bold" className="mb-1" />
              <span className="font-handwritten text-xs">delete</span>
            </button>
          )}
        </div>
      </div>

      <div className="scrapbook-doodles">
        <div className="doodle doodle-heart" style={{ 
          left: '10%', 
          top: '-8%',
          color: 'oklch(0.68 0.28 340)'
        }}>♥</div>
        <div className="doodle doodle-star" style={{ 
          right: '8%', 
          bottom: '-5%',
          color: 'oklch(0.80 0.15 80)'
        }}>★</div>
        <div className="doodle doodle-xoxo font-signature text-sm" style={{ 
          right: '-5%', 
          top: '10%',
          color: inkColor.value,
          transform: `rotate(${textRotation * 0.5}deg)`
        }}>xoxo</div>
      </div>
    </motion.div>
  )
}
