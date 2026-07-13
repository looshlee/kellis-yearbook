import { useState, useEffect, useRef } from "react"
import { Play, Pause, Warning } from "@phosphor-icons/react"
import { motion, AnimatePresence } from "framer-motion"
import { useKV } from "@/hooks/use-kv"
import graduationAudio from "@/assets/audio/graduation_web.mp3"

type AudioStatus = "loading" | "ready" | "playing" | "paused" | "error"

export function BackgroundMusicPlayer() {
  const [musicState, setMusicState] = useKV("yearbook-music-playing", "stopped")
  const [audioStatus, setAudioStatus] = useState<AudioStatus>("loading")
  const [errorMessage, setErrorMessage] = useState<string>("")
  const audioRef = useRef<HTMLAudioElement>(null)
  const hasTriedAutoplay = useRef(false)
  
  const isPlaying = musicState === "playing"

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) {
      console.error("❌ Audio element ref is null")
      setAudioStatus("error")
      setErrorMessage("Audio element not found")
      return
    }

    console.log("🎵 Audio element created")
    console.log("🎵 Audio src:", audio.src)
    console.log("🎵 Resolved asset path:", graduationAudio)

    const handleCanPlay = () => {
      console.log("✅ Audio can play - file loaded successfully")
      setAudioStatus("ready")
      setErrorMessage("")
    }

    const handleLoadedData = () => {
      console.log("✅ Audio data loaded")
    }

    const handleError = (e: Event) => {
      const audioElement = e.target as HTMLAudioElement
      const error = audioElement.error
      const errorMsg = error 
        ? `Audio error: ${error.code} - ${error.message}` 
        : "Unknown audio loading error"
      console.error("❌ Audio loading error:", errorMsg)
      console.error("❌ Audio src at error:", audioElement.src)
      setAudioStatus("error")
      setErrorMessage(errorMsg)
      setMusicState("stopped")
    }

    const handlePlay = () => {
      console.log("▶️ Audio started playing")
      setAudioStatus("playing")
    }

    const handlePause = () => {
      console.log("⏸️ Audio paused")
      setAudioStatus("paused")
    }

    audio.addEventListener("canplay", handleCanPlay)
    audio.addEventListener("loadeddata", handleLoadedData)
    audio.addEventListener("error", handleError)
    audio.addEventListener("play", handlePlay)
    audio.addEventListener("pause", handlePause)

    audio.volume = 0.4
    audio.loop = true

    if (audio.readyState >= 2) {
      console.log("✅ Audio already ready (cached or loaded)")
      setAudioStatus("ready")
    }

    return () => {
      audio.removeEventListener("canplay", handleCanPlay)
      audio.removeEventListener("loadeddata", handleLoadedData)
      audio.removeEventListener("error", handleError)
      audio.removeEventListener("play", handlePlay)
      audio.removeEventListener("pause", handlePause)
    }
  }, [setMusicState])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio || audioStatus === "error") return

    if (isPlaying && audioStatus === "ready") {
      console.log("🎵 Attempting to play audio...")
      const playPromise = audio.play()
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            console.log("✅ Audio playback started successfully")
            setAudioStatus("playing")
          })
          .catch((error) => {
            console.error("❌ Audio playback failed:", error)
            console.error("❌ Error name:", error.name)
            console.error("❌ Error message:", error.message)
            setErrorMessage(`Playback failed: ${error.message}`)
            setMusicState("stopped")
            setAudioStatus("error")
          })
      }
    } else if (!isPlaying && audioStatus === "playing") {
      audio.pause()
      setAudioStatus("paused")
    }
  }, [isPlaying, audioStatus, setMusicState])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio || audioStatus !== "ready" || hasTriedAutoplay.current) return

    hasTriedAutoplay.current = true
    
    const tryAutoplay = async () => {
      try {
        console.log("🎵 Attempting autoplay...")
        audio.volume = 0.4
        audio.loop = true
        await audio.play()
        console.log("✅ Autoplay successful")
        setMusicState("playing")
        setAudioStatus("playing")
      } catch (error) {
        console.log("⚠️ Autoplay blocked by browser - user interaction required")
        setMusicState("stopped")
        setAudioStatus("ready")
      }
    }

    tryAutoplay()
  }, [audioStatus, setMusicState])

  const toggleMusic = async () => {
    const audio = audioRef.current
    if (!audio) {
      console.error("❌ Audio ref is null in toggleMusic")
      return
    }

    console.log("🎵 Toggle clicked. Current status:", audioStatus, "Playing:", isPlaying)
    console.log("🎵 Audio element state - paused:", audio.paused, "readyState:", audio.readyState)
    console.log("🎵 Audio current time:", audio.currentTime, "duration:", audio.duration)

    if (audioStatus === "error") {
      console.log("🔄 Attempting to reload audio after error...")
      audio.load()
      setAudioStatus("loading")
      setErrorMessage("")
      hasTriedAutoplay.current = false
      return
    }

    if (isPlaying) {
      console.log("⏸️ Pausing audio...")
      audio.pause()
      setMusicState("stopped")
      setAudioStatus("paused")
    } else {
      try {
        console.log("▶️ Attempting to play audio...")
        audio.volume = 0.4
        audio.loop = true
        
        if (audio.readyState < 2) {
          console.log("⏳ Audio not ready yet, loading...")
          await new Promise((resolve, reject) => {
            const timeout = setTimeout(() => {
              reject(new Error("Audio load timeout"))
            }, 5000)
            
            audio.addEventListener('canplay', () => {
              clearTimeout(timeout)
              resolve(true)
            }, { once: true })
            
            audio.load()
          })
        }
        
        await audio.play()
        console.log("✅ Play successful")
        setMusicState("playing")
        setAudioStatus("playing")
      } catch (error: any) {
        console.error("❌ Failed to play audio:", error)
        console.error("❌ Error name:", error?.name)
        console.error("❌ Error message:", error?.message)
        setErrorMessage(`Can't play: ${error?.message || "Unknown error"}`)
        setMusicState("stopped")
        setAudioStatus("error")
      }
    }
  }

  const getStatusEmoji = () => {
    switch (audioStatus) {
      case "loading": return "⏳"
      case "ready": return "⏸️"
      case "playing": return "🎵"
      case "paused": return "⏸️"
      case "error": return "⚠️"
      default: return "❓"
    }
  }

  const getStatusText = () => {
    switch (audioStatus) {
      case "loading": return "Loading..."
      case "ready": return "Ready"
      case "playing": return "Playing"
      case "paused": return "Paused"
      case "error": return errorMessage || "Error"
      default: return "Unknown"
    }
  }

  return (
    <div className="flex flex-col items-end gap-2">
      <audio 
        ref={audioRef} 
        src={graduationAudio}
        preload="auto"
      />
      
      <motion.button
        onClick={toggleMusic}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        disabled={audioStatus === "loading"}
        className="relative chunky-button flex items-center gap-2 px-4 py-3 font-display text-sm sm:text-base font-black tracking-wide text-white text-shadow-outline overflow-visible disabled:opacity-50 disabled:cursor-not-allowed"
        style={{
          background: audioStatus === "error"
            ? 'linear-gradient(135deg, oklch(0.70 0.22 25) 0%, oklch(0.65 0.20 20) 50%, oklch(0.60 0.18 15) 100%)'
            : isPlaying 
            ? 'linear-gradient(135deg, oklch(0.75 0.30 345) 0%, oklch(0.68 0.28 340) 50%, oklch(0.60 0.26 335) 100%)'
            : 'linear-gradient(135deg, oklch(0.70 0.15 240) 0%, oklch(0.65 0.18 245) 50%, oklch(0.58 0.15 250) 100%)',
        }}
        aria-label={audioStatus === "error" ? "Retry audio" : isPlaying ? "Pause music" : "Play music"}
      >
        <AnimatePresence mode="wait">
          {audioStatus === "error" ? (
            <motion.div
              key="error"
              initial={{ scale: 0, rotate: -90 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: 90 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              className="flex items-center gap-2"
            >
              <Warning size={20} weight="fill" />
              <span className="hidden sm:inline">RETRY MUSIC</span>
              <span className="sm:hidden">RETRY</span>
            </motion.div>
          ) : isPlaying ? (
            <motion.div
              key="playing"
              initial={{ scale: 0, rotate: -90 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: 90 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              className="flex items-center gap-2"
            >
              <Pause size={20} weight="fill" />
              <span className="hidden sm:inline">PAUSE MUSIC</span>
              <span className="sm:hidden">PAUSE</span>
            </motion.div>
          ) : (
            <motion.div
              key="muted"
              initial={{ scale: 0, rotate: 90 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: -90 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              className="flex items-center gap-2"
            >
              <Play size={20} weight="fill" />
              <span className="hidden sm:inline">PLAY MUSIC</span>
              <span className="sm:hidden">PLAY</span>
            </motion.div>
          )}
        </AnimatePresence>
        
        {audioStatus !== "error" && (
          <>
            <motion.div
              animate={{ 
                boxShadow: [
                  '0 0 20px 5px oklch(0.75 0.25 280 / 0.4), 0 0 40px 10px oklch(0.75 0.25 280 / 0.2)',
                  '0 0 30px 8px oklch(0.75 0.25 280 / 0.6), 0 0 60px 15px oklch(0.75 0.25 280 / 0.3)',
                  '0 0 20px 5px oklch(0.75 0.25 280 / 0.4), 0 0 40px 10px oklch(0.75 0.25 280 / 0.2)',
                ]
              }}
              transition={{ 
                repeat: Infinity, 
                duration: 2, 
                ease: "easeInOut" 
              }}
              className="absolute inset-0 rounded-full pointer-events-none"
            />
            
            <motion.div
              animate={{ 
                scale: [1, 1.3, 1],
                opacity: [0.5, 0, 0.5]
              }}
              transition={{ 
                repeat: Infinity, 
                duration: 2, 
                ease: "easeOut" 
              }}
              className="absolute inset-0 rounded-full pointer-events-none"
              style={{
                border: '3px solid oklch(0.85 0.30 280)',
              }}
            />
          </>
        )}
      </motion.button>

      <div className="text-xs font-display font-medium px-2 py-1 rounded-md bg-black/20 backdrop-blur-sm text-white flex items-center gap-1">
        <span>{getStatusEmoji()}</span>
        <span className="hidden sm:inline">{getStatusText()}</span>
      </div>
    </div>
  )
}
