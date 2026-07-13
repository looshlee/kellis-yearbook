import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Key, Copy, Check } from "@phosphor-icons/react"
import { useState } from "react"
import { toast } from "sonner"

interface EditCodeDisplayDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  editCode: string
}

export function EditCodeDisplayDialog({ 
  open, 
  onOpenChange, 
  editCode 
}: EditCodeDisplayDialogProps) {
  const [copied, setCopied] = useState(false)

  const copyToClipboard = () => {
    navigator.clipboard.writeText(editCode)
    setCopied(true)
    toast.success("Password copied!")
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="chunky-card max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl font-black uppercase flex items-center gap-2">
            <Key size={28} weight="fill" className="text-hot-pink" />
            Remember Your Password!
          </DialogTitle>
          <DialogDescription className="font-display text-base">
            You'll use this password to edit or delete your entry later!
          </DialogDescription>
        </DialogHeader>

        <div className="py-6">
          <div className="bg-gradient-to-r from-hot-pink to-electric-blue p-6 beveled-panel">
            <p className="font-display text-sm text-white mb-2 uppercase font-bold">Your Password:</p>
            <div className="bg-white/90 backdrop-blur-sm p-4 beveled-inset flex items-center justify-between gap-4">
              <code className="font-impact text-2xl text-foreground tracking-wider break-all">
                {editCode}
              </code>
              <button
                onClick={copyToClipboard}
                className="chunky-button gradient-lime text-foreground px-3 py-2 flex-shrink-0"
                title="Copy to clipboard"
              >
                {copied ? (
                  <Check size={20} weight="bold" />
                ) : (
                  <Copy size={20} weight="bold" />
                )}
              </button>
            </div>
          </div>
          
          <div className="mt-4 p-4 bg-muted/50 beveled-inset">
            <p className="font-handwritten text-base text-foreground">
              ✅ <strong className="font-display font-black">REMEMBER:</strong> You'll need to enter this exact password 
              if you want to edit or delete your yearbook entry later.
            </p>
          </div>
        </div>

        <div className="flex justify-center">
          <button
            onClick={() => onOpenChange(false)}
            className="chunky-button gradient-hot-pink text-white px-6 py-3 font-display text-lg"
          >
            Got It!
          </button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
