import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import type { Member } from "../types/member.types";

interface MemberDeleteDialogProps {
  open: boolean;
  member: Member | null;
  deleting: boolean;
  onClose: () => void;
  onConfirm: () => void | Promise<void>;
}

export default function MemberDeleteDialog({
  open,
  member,
  deleting,
  onClose,
  onConfirm,
}: MemberDeleteDialogProps) {
  return (
    <AlertDialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen && !deleting) {
          onClose();
        }
      }}
    >
      <AlertDialogContent className="border-border/70 bg-background/95 shadow-2xl">
        <AlertDialogHeader>
          <AlertDialogTitle>Delete Member</AlertDialogTitle>
          <AlertDialogDescription className="text-left">
            {member
              ? `Are you sure you want to delete "${member.full_name}"? This action cannot be undone.`
              : "Are you sure you want to delete this member? This action cannot be undone."}
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel disabled={deleting}>Cancel</AlertDialogCancel>
          <AlertDialogAction
            className="bg-destructive text-destructive-foreground hover:bg-destructive/90 focus-visible:ring-destructive/30"
            disabled={deleting || !member}
            onClick={(event) => {
              event.preventDefault();
              void onConfirm();
            }}
          >
            {deleting ? "Deleting..." : "Delete Member"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
