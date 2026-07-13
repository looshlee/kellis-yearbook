import { YearbookEntry } from "@/lib/types"
import { YearbookEntryCard } from "./YearbookEntryCard"
import { ArrowLeft, Plus, Sparkle } from "@phosphor-icons/react"
import { motion } from "framer-motion"
import { MarqueeBanner } from "./MarqueeBanner"
import { FloatingDecorations } from "./FloatingDecorations"
import { RansomNoteBanner } from "./RansomNoteBanner"

interface YearbookGalleryProps {
  entries: YearbookEntry[]
  onBack: () => void
  onAddSignature: () => void
  onEdit?: (entry: YearbookEntry) => void
  onDelete?: (entry: YearbookEntry) => void
}

export function YearbookGallery({ entries, onBack, onAddSignature, onEdit, onDelete }: YearbookGalleryProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <MarqueeBanner />
      
      <div className="sticky top-0 z-[100] beveled-panel shadow-lg">
        <RansomNoteBanner />
        
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-4">
              <button
                onClick={onBack}
                className="chunky-button gradient-purple text-white text-shadow-outline w-12 h-12 shrink-0"
              >
                <ArrowLeft size={20} />
              </button>
              <div>
                <p className="font-display text-lg text-foreground font-bold">
                  {entries.length} {entries.length === 1 ? 'signature' : 'signatures'}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2">
              <button
                onClick={onAddSignature}
                className="gradient-hot-pink text-white text-shadow-outline font-display px-6 py-3 chunky-button"
              >
                <Plus size={20} weight="bold" className="inline mr-2" />
                Add Your Signature
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 relative bg-tiled-stars">
        <FloatingDecorations count={30} />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-12">
          {entries.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-20"
            >
              <div className="relative inline-block mb-6">
                <Sparkle size={64} weight="fill" className="text-accent animate-pulse" />
                <Sparkle 
                  size={32} 
                  weight="fill" 
                  className="text-primary absolute -top-2 -right-2 animate-sparkle" 
                />
              </div>
              <h2 className="font-display text-3xl font-bold text-foreground mb-4">
                No signatures yet!
              </h2>
              <p className="font-handwritten text-xl text-muted-foreground mb-8">
                Be the first to sign Kelli's yearbook!
              </p>
              <button
                onClick={onAddSignature}
                className="gradient-hot-pink text-white text-shadow-outline font-display text-lg px-8 py-6 chunky-button"
              >
                <Plus size={24} weight="bold" className="inline mr-2" />
                Be the First to Sign
              </button>
            </motion.div>
          ) : (
            <div className="scrapbook-masonry">
              {entries.map((entry, index) => (
                <motion.div
                  key={entry.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="scrapbook-masonry-item"
                >
                  <YearbookEntryCard 
                    entry={entry} 
                    onEdit={onEdit}
                    onDelete={onDelete}
                  />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
      
      <MarqueeBanner />
    </div>
  )
}
