import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogPopup,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@registry/providers/ark-ui/components/ui/alert-dialog"
import { Button } from "@registry/providers/ark-ui/components/ui/button"

export function Preview() {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="destructive-outline">Delete field note</Button>
      </AlertDialogTrigger>
      <AlertDialogPopup frameTitle="Delete note">
        <AlertDialogHeader>
          <AlertDialogTitle>Delete this field note?</AlertDialogTitle>
          <AlertDialogDescription>
            This removes the note and its attached observations. You cannot
            restore them after deletion.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogClose asChild>
            <Button variant="ghost">Cancel</Button>
          </AlertDialogClose>
          <AlertDialogClose asChild>
            <Button variant="destructive">Delete field note</Button>
          </AlertDialogClose>
        </AlertDialogFooter>
      </AlertDialogPopup>
    </AlertDialog>
  )
}
