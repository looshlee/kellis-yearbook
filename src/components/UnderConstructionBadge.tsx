import { Warning } from "@phosphor-icons/react"
import { motion } from "framer-motion"

export function UnderConstructionBadge() {
  return (
    <motion.div
      animate={{ rotate: [-5, 5, -5] }}
      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      className="inline-block"
    >
      <div className="bg-gradient-to-br from-yellow-400 to-yellow-600 text-black border-4 border-black px-6 py-3 font-display font-black text-lg uppercase chunky-button" style={{
        boxShadow: '6px 6px 0px rgba(0, 0, 0, 0.6), inset -2px -2px 0px rgba(0, 0, 0, 0.3), inset 2px 2px 0px rgba(255, 255, 255, 0.6)'
      }}>
        <Warning size={24} weight="fill" className="inline mr-2 animate-pulse" />
        Under Construction
        <Warning size={24} weight="fill" className="inline ml-2 animate-pulse" style={{ animationDelay: '0.5s' }} />
      </div>
    </motion.div>
  )
}
