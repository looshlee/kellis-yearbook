import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { PhotoEditor } from "./PhotoEditor"
import { YearbookEntry } from "@/lib/types"
import { Check, Heart, X } from "@phosphor-icons/react"
import { motion, AnimatePresence } from "framer-motion"
import { MarqueeBanner } from "./MarqueeBanner"
import { FloatingDecorations } from "./FloatingDecorations"

interface SigningFormProps {
  onSubmit: (data: {
    name: string
    nickname: string
    message: string
    quote: string
    photo: string | null
    githubUsername: string
  }) => void
  onCancel: () => void
  initialData?: YearbookEntry
  isEditing?: boolean
}

export function SigningForm({ onSubmit, onCancel, initialData, isEditing = false }: SigningFormProps) {
  const [name, setName] = useState(initialData?.name || "")
  const [nickname, setNickname] = useState(initialData?.nickname || "")
  const [message, setMessage] = useState(initialData?.message || "")
  const [quote, setQuote] = useState(initialData?.quote || "")
  const [photo, setPhoto] = useState<string | null>(initialData?.photo || null)
  const [githubUsername, setGithubUsername] = useState(initialData?.githubUsername || "")

  const messageMaxLength = 500
  const isValid = name.trim() !== "" && message.trim() !== "" && githubUsername.trim() !== ""

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!isValid) return

    onSubmit({
      name: name.trim(),
      nickname: nickname.trim(),
      message: message.trim(),
      quote: quote.trim(),
      photo,
      githubUsername: githubUsername.trim()
    })
  }

  return (
    <div className="min-h-screen flex flex-col">
      <MarqueeBanner />
      
      <div className="flex-1 relative bg-gradient-to-br from-electric-blue via-hot-pink to-lime-green p-4 md:p-8">
        <FloatingDecorations count={25} />
        
        <div className="relative z-10 max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="font-title text-4xl md:text-5xl text-white drop-shadow-lg" style={{
            textShadow: '4px 4px 0px rgba(0, 0, 0, 0.8)'
          }}>
            {isEditing ? 'Edit Your Entry' : 'Sign the Yearbook'}
          </h1>
          <button
            onClick={onCancel}
            className="chunky-button gradient-lime text-foreground w-12 h-12"
          >
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="chunky-card p-6">
                <h2 className="font-display font-black text-2xl mb-4 text-foreground uppercase">
                  Your Information
                </h2>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="name" className="font-display font-semibold">
                      Your Name <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jane Smith"
                      className="font-display mt-1"
                      maxLength={50}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="github-username" className="font-display font-semibold">
                      Super simple password <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="github-username"
                      value={githubUsername}
                      onChange={(e) => setGithubUsername(e.target.value)}
                      placeholder="e.g. sunshine123"
                      className="font-display mt-1"
                      maxLength={39}
                      required
                    />
                    <p className="text-sm text-muted-foreground mt-1">
                      Pick something easy to remember — you'll need it to edit or delete your entry
                    </p>
                  </div>

                  <div>
                    <Label htmlFor="nickname" className="font-display font-semibold">
                      Nickname <span className="text-muted-foreground text-sm">(optional)</span>
                    </Label>
                    <Input
                      id="nickname"
                      value={nickname}
                      onChange={(e) => setNickname(e.target.value)}
                      placeholder='"J-Dawg"'
                      className="font-display mt-1"
                      maxLength={30}
                    />
                  </div>

                  <div>
                    <Label htmlFor="quote" className="font-display font-semibold">
                      Inside Joke or Quote <span className="text-muted-foreground text-sm">(optional)</span>
                    </Label>
                    <Input
                      id="quote"
                      value={quote}
                      onChange={(e) => setQuote(e.target.value)}
                      placeholder="Remember the coffee incident?"
                      className="font-display mt-1"
                      maxLength={100}
                    />
                  </div>
                </div>
              </div>

              <div className="chunky-card p-6">
                <h2 className="font-display font-black text-2xl mb-4 text-foreground uppercase">
                  Your Message
                </h2>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="message" className="font-display font-semibold">
                      Farewell Message to Kelli <span className="text-destructive">*</span>
                    </Label>
                    <Textarea
                      id="message"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Hey Kelli! Just wanted to say... Stay cool! Never change! Have a great summer!"
                      className="font-handwritten text-lg mt-1 min-h-32"
                      maxLength={messageMaxLength}
                      required
                    />
                    <div className="text-sm text-muted-foreground mt-1 text-right">
                      {message.length} / {messageMaxLength}
                    </div>
                  </div>
                </div>
              </div>

              <div className="chunky-card p-6">
                <PhotoEditor photo={photo} onPhotoChange={setPhoto} />
              </div>

              <button
                type="submit"
                disabled={!isValid}
                className="w-full gradient-hot-pink text-white font-display text-xl py-6 chunky-button disabled:opacity-50"
              >
                <Check size={24} weight="bold" className="inline mr-2" />
                {isEditing ? 'Update Entry!' : 'Sign the Yearbook!'}
              </button>
            </div>

            <div className="lg:sticky lg:top-8 lg:self-start">
              <div className="chunky-card p-6">
                <h2 className="font-display font-black text-2xl mb-4 text-foreground uppercase">
                  Preview
                </h2>

                <AnimatePresence mode="wait">
                  {name && message ? (
                    <motion.div
                      key="preview"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <div className="paper-cream p-6 beveled-inset relative">
                        <div className="flex flex-col gap-4">
                          {photo && (
                            <div className="polaroid-frame mx-auto">
                              <div className="w-48 h-56 overflow-hidden bg-gray-100">
                                <img 
                                  src={photo} 
                                  alt="Preview"
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div className="polaroid-caption font-handwritten text-base text-center pt-3 pb-2 ink-blue">
                                {name || "Your Name"}
                              </div>
                            </div>
                          )}

                          <div className="font-signature text-2xl leading-relaxed ink-blue">
                            {message || "Your message will appear here..."}
                          </div>

                          {quote && (
                            <div className="font-signature text-xl italic opacity-90 ink-blue pl-4">
                              "{quote}"
                            </div>
                          )}

                          {nickname && (
                            <div className="font-signature text-xl ink-blue">
                              - {nickname}
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="placeholder"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-center py-12 text-muted-foreground"
                    >
                      <p className="font-handwritten text-xl">
                        Fill out the form to see your preview!
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </form>
        </div>
      </div>
    </div>
  )
}
