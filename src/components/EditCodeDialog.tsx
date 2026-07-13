import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Key, X } from "@phosphor-icons/react"

interface EditCodeDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onConfirm: (password: string) => void
  title: string
  description: string
}

export function EditCodeDialog({ 
  open, 
  onOpenChange, 
  onConfirm,
  title,
  description
}: EditCodeDialogProps) {
  const [password, setPassword] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (password.trim()) {
      onConfirm(password.trim())
      setPassword("")
    }
  }

  const handleClose = () => {
    setPassword("")
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="chunky-card max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl font-black uppercase flex items-center gap-2">
            <Key size={28} weight="fill" />
            {title}
          </DialogTitle>
          <DialogDescription className="font-display text-base">
            {description}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <div className="space-y-4 py-4">
            <div>
              <Label htmlFor="password" className="font-display font-semibold">
                Enter Your Password
              </Label>
              <Input
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="e.g. sunshine123"
                className="font-display mt-2"
                autoFocus
                required
              />
            </div>
          </div>

          <DialogFooter className="gap-2">
            <button
              type="button"
              onClick={handleClose}
              className="chunky-button gradient-metallic-blue text-white px-4 py-2 text-sm"
            >
              <X size={16} className="inline mr-2" />
              Cancel
            </button>
            <button
              type="submit"
              className="chunky-button gradient-lime text-foreground px-4 py-2 text-sm"
              disabled={!password.trim()}
            >
              <Key size={16} weight="fill" className="inline mr-2" />
              Confirm
            </button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
