import type { FormEvent } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { memberGenderOptions, memberStatusOptions } from "../constants/memberForm.constants";
import type { MemberFormData, MemberFormErrors } from "../types/member.types";
import FormField from "./form/FormField";
import InputField from "./form/InputField";
import PhoneInputField from "./form/PhoneInputField";
import SelectField from "./form/SelectField";

interface MemberFormModalProps {
  open: boolean;
  isEditing: boolean;
  formData: MemberFormData;
  fieldErrors: MemberFormErrors;
  submitting: boolean;
  onClose: () => void;
  onChange: (field: keyof MemberFormData, value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void | Promise<void>;
}

export default function MemberFormModal({
  open,
  isEditing,
  formData,
  fieldErrors,
  submitting,
  onClose,
  onChange,
  onSubmit,
}: MemberFormModalProps) {
  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen && !submitting) {
          onClose();
        }
      }}
    >
      <DialogContent
        overlayClassName="bg-black/45 backdrop-blur-[2px]"
        className="w-[calc(100vw-2rem)] max-w-2xl p-0 sm:rounded-xl border-border/70 bg-background/95 shadow-2xl"
        onPointerDownOutside={(event) => {
          const target = event.target as HTMLElement;
          const isRadixPopper =
            target.closest("[data-radix-popper-content-wrapper]") !== null;

          if (!isRadixPopper) {
            event.preventDefault();
          }
        }}
      >
        <div className="flex max-h-[90vh] min-h-[420px] flex-col">
          <DialogHeader className="border-b border-border/50 px-6 py-4 pr-12 text-left">
            <DialogTitle>{isEditing ? "Edit Member" : "Add Member"}</DialogTitle>
            <DialogDescription>
              {isEditing
                ? "Update member profile details and membership status."
                : "Create a new member profile and set their initial status."}
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={onSubmit} className="flex min-h-0 flex-1 flex-col">
            <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-6 py-4">
              <FormField
                id="member-full-name"
                label="Full Name"
                required
                error={fieldErrors.full_name}
              >
                <InputField
                  id="member-full-name"
                  name="full_name"
                  value={formData.full_name}
                  onChange={(value) => onChange("full_name", value)}
                  placeholder="Enter full name"
                  required
                  hasError={Boolean(fieldErrors.full_name)}
                />
              </FormField>

              <FormField
                id="member-email"
                label="Email"
                required
                error={fieldErrors.email}
              >
                <InputField
                  id="member-email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={(value) => onChange("email", value)}
                  placeholder="Enter email"
                  required
                  hasError={Boolean(fieldErrors.email)}
                />
              </FormField>

              <FormField
                id="member-phone"
                label="Phone"
                error={fieldErrors.phone}
              >
                <PhoneInputField
                  value={formData.phone}
                  onChange={(value) => onChange("phone", value)}
                  hasError={Boolean(fieldErrors.phone)}
                />
              </FormField>

              <FormField
                id="member-birth-date"
                label="Birth Date"
                error={fieldErrors.birth_date}
              >
                <InputField
                  id="member-birth-date"
                  name="birth_date"
                  type="date"
                  value={formData.birth_date}
                  onChange={(value) => onChange("birth_date", value)}
                  hasError={Boolean(fieldErrors.birth_date)}
                />
              </FormField>

              <FormField id="member-gender" label="Gender" error={fieldErrors.gender}>
                <SelectField
                  value={formData.gender}
                  placeholder="Select gender"
                  options={memberGenderOptions}
                  onChange={(value) => onChange("gender", value)}
                  hasError={Boolean(fieldErrors.gender)}
                />
              </FormField>

              <FormField
                id="member-status"
                label="Status"
                required
                error={fieldErrors.status}
              >
                <SelectField
                  value={formData.status}
                  placeholder="Select status"
                  options={memberStatusOptions}
                  onChange={(value) => onChange("status", value)}
                  hasError={Boolean(fieldErrors.status)}
                />
              </FormField>
            </div>

            <div className="shrink-0 flex justify-end gap-2 border-t border-border/50 bg-background/95 px-6 py-4">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                disabled={submitting}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={submitting}>
                {submitting
                  ? isEditing
                    ? "Updating..."
                    : "Saving..."
                  : isEditing
                    ? "Update Member"
                    : "Save Member"}
              </Button>
            </div>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
