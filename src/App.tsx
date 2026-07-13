import { useState } from "react"
import { useYearbookEntries } from "@/hooks/use-yearbook-entries"
import { YearbookEntry } from "@/lib/types"
import { CoverPage } from "@/components/CoverPage"
import { SigningForm } from "@/components/SigningForm"
import { YearbookGallery } from "@/components/YearbookGallery"
import { EditCodeDialog } from "@/components/EditCodeDialog"
import { EditCodeDisplayDialog } from "@/components/EditCodeDisplayDialog"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Toaster } from "@/components/ui/sonner"
import { toast } from "sonner"
import { Sparkle } from "@phosphor-icons/react"

type View = 'cover' | 'signing' | 'gallery'

function App() {
  const [view, setView] = useState<View>('cover')
  const { entries, addEntry, updateEntry, deleteEntry } = useYearbookEntries()
  const [editingEntry, setEditingEntry] = useState<YearbookEntry | null>(null)
  const [entryToEdit, setEntryToEdit] = useState<YearbookEntry | null>(null)
  const [entryToDelete, setEntryToDelete] = useState<YearbookEntry | null>(null)
  const [showEditCodeDialog, setShowEditCodeDialog] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [editCodeAction, setEditCodeAction] = useState<'edit' | 'delete'>('edit')
  const [generatedCode, setGeneratedCode] = useState<string | null>(null)
  const [showCodeDisplay, setShowCodeDisplay] = useState(false)

  const handleAddSignature = async (data: {
    name: string
    nickname: string
    message: string
    quote: string
    photo: string | null
    githubUsername: string
  }) => {
    const themeColors = ['blue', 'pink', 'sunset', 'purple', 'gold', 'lavender']
    const randomColor = themeColors[Math.floor(Math.random() * themeColors.length)]

    if (editingEntry) {
      const updatedEntry: YearbookEntry = {
        ...editingEntry,
        ...data,
        themeColor: editingEntry.themeColor || randomColor,
        timestamp: editingEntry.timestamp
      }

      try {
        await updateEntry(updatedEntry)
      } catch {
        toast.error("Couldn't update entry", {
          description: "Something went wrong saving your changes. Please try again."
        })
        return
      }

      toast.success("Entry updated!", {
        description: "Your yearbook entry has been updated!",
        icon: <Sparkle size={20} weight="fill" />
      })

      setEditingEntry(null)
      setView('gallery')
    } else {
      const newEntry: YearbookEntry = {
        id: crypto.randomUUID(),
        ...data,
        themeColor: randomColor,
        timestamp: Date.now()
      }

      try {
        await addEntry(newEntry)
      } catch {
        toast.error("Couldn't save your signature", {
          description: "Something went wrong. Please try again."
        })
        return
      }

      setGeneratedCode(data.githubUsername)
      setShowCodeDisplay(true)

      setView('gallery')
    }
  }

  const handleRequestEdit = (entry: YearbookEntry) => {
    setEntryToEdit(entry)
    setEditCodeAction('edit')
    setShowEditCodeDialog(true)
  }

  const handleRequestDelete = (entry: YearbookEntry) => {
    setEntryToDelete(entry)
    setEditCodeAction('delete')
    setShowEditCodeDialog(true)
  }

  const handleVerifyEditCode = (username: string) => {
    const normalizedInput = username.trim().toLowerCase()
    
    if (editCodeAction === 'edit' && entryToEdit) {
      if (normalizedInput === entryToEdit.githubUsername.toLowerCase()) {
        setEditingEntry(entryToEdit)
        setView('signing')
        setShowEditCodeDialog(false)
        setEntryToEdit(null)
        toast.success("Access granted!", {
          description: "You can now edit your entry",
          icon: <Sparkle size={20} weight="fill" />
        })
      } else {
        toast.error("Incorrect password", {
          description: "The password you entered doesn't match"
        })
      }
    } else if (editCodeAction === 'delete' && entryToDelete) {
      if (normalizedInput === entryToDelete.githubUsername.toLowerCase()) {
        setShowEditCodeDialog(false)
        setShowDeleteConfirm(true)
      } else {
        toast.error("Incorrect password", {
          description: "The password you entered doesn't match"
        })
      }
    }
  }

  const handleConfirmDelete = async () => {
    if (entryToDelete) {
      try {
        await deleteEntry(entryToDelete.id)
      } catch {
        toast.error("Couldn't delete entry", {
          description: "Something went wrong. Please try again."
        })
        return
      }

      toast.success("Entry deleted", {
        description: "Your signature has been removed from the yearbook",
        icon: <Sparkle size={20} weight="fill" />
      })

      setEntryToDelete(null)
      setShowDeleteConfirm(false)
    }
  }

  const entriesArray = entries

  return (
    <>
      {view === 'cover' && (
        <CoverPage
          onAddSignature={() => {
            setEditingEntry(null)
            setView('signing')
          }}
          onReadYearbook={() => setView('gallery')}
          signatureCount={entriesArray.length}
        />
      )}

      {view === 'signing' && (
        <SigningForm
          onSubmit={handleAddSignature}
          onCancel={() => {
            setEditingEntry(null)
            setView('cover')
          }}
          initialData={editingEntry || undefined}
          isEditing={editingEntry !== null}
        />
      )}

      {view === 'gallery' && (
        <YearbookGallery
          entries={entriesArray}
          onBack={() => setView('cover')}
          onAddSignature={() => {
            setEditingEntry(null)
            setView('signing')
          }}
          onEdit={handleRequestEdit}
          onDelete={handleRequestDelete}
        />
      )}

      <EditCodeDialog
        open={showEditCodeDialog}
        onOpenChange={setShowEditCodeDialog}
        onConfirm={handleVerifyEditCode}
        title={editCodeAction === 'edit' ? 'Edit Entry' : 'Delete Entry'}
        description={`Enter your password to ${editCodeAction} this entry`}
      />

      <AlertDialog open={showDeleteConfirm} onOpenChange={setShowDeleteConfirm}>
        <AlertDialogContent className="chunky-card">
          <AlertDialogHeader>
            <AlertDialogTitle className="font-display text-2xl font-black">
              Delete Your Signature?
            </AlertDialogTitle>
            <AlertDialogDescription className="font-display text-base">
              Are you sure you want to remove your signature from Kelli's yearbook? 
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="gap-2">
            <button
              onClick={() => setShowDeleteConfirm(false)}
              className="chunky-button gradient-metallic-blue text-white px-4 py-2 font-display"
            >
              Cancel
            </button>
            <button
              onClick={handleConfirmDelete}
              className="chunky-button gradient-sunset text-white px-4 py-2 font-display"
            >
              Delete
            </button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <EditCodeDisplayDialog
        open={showCodeDisplay}
        onOpenChange={setShowCodeDisplay}
        editCode={generatedCode || ""}
      />

      <Toaster />
    </>
  )
}

export default App