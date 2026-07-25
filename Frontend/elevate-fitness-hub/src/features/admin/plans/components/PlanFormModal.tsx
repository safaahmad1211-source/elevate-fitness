import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

type PlanFormModalProps = {
    open: boolean;
    editingId: number | null;
    name: string;
    price: string;
    duration: string;
    description: string;
    saving: boolean;
    onNameChange: (value: string) => void;
    onPriceChange: (value: string) => void;
    onDurationChange: (value: string) => void;
    onDescriptionChange: (value: string) => void;
    onSubmit: () => Promise<void>;
    onClose: () => void;
};

export function PlanFormModal({
    open,
    editingId,
    name,
    price,
    duration,
    description,
    saving,
    onNameChange,
    onPriceChange,
    onDurationChange,
    onDescriptionChange,
    onSubmit,
    onClose,
}: PlanFormModalProps) {
    if (!open) return null;

    return (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
            <div className="bg-background border border-border rounded-xl w-full max-w-md p-6 space-y-4 shadow-2xl">
                <div className="flex justify-between items-center">
                    <h3 className="text-lg font-bold">
                        {editingId === null ? "Create Plan" : "Edit Plan"}
                    </h3>

                    <button
                        onClick={onClose}
                        className="text-muted-foreground hover:text-foreground"
                    >
                        <X className="w-4 h-4" />
                    </button>
                </div>

                <input
                    className="w-full border border-border bg-transparent p-2 rounded"
                    placeholder="Plan name"
                    value={name}
                    onChange={(e) => onNameChange(e.target.value)}
                />

                <input
                    className="w-full border border-border bg-transparent p-2 rounded"
                    placeholder="Price"
                    value={price}
                    onChange={(e) => onPriceChange(e.target.value)}
                />

                <input
                    className="w-full border border-border bg-transparent p-2 rounded"
                    placeholder="Duration days"
                    value={duration}
                    onChange={(e) => onDurationChange(e.target.value)}
                />

                <textarea
                    className="w-full border border-border bg-transparent p-2 rounded"
                    placeholder="One feature per line"
                    rows={5}
                    value={description}
                    onChange={(e) => onDescriptionChange(e.target.value)}
                />

                <Button onClick={onSubmit} disabled={saving} className="w-full">
                    {saving
                        ? editingId === null
                            ? "Creating..."
                            : "Saving..."
                        : editingId === null
                            ? "Create Plan"
                            : "Save Changes"}
                </Button>
            </div>
        </div>
    );
}
