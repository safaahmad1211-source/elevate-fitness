import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ConfirmState } from "../types";

type PlanConfirmModalProps = {
    confirm: ConfirmState | null;
    loading: boolean;
    onConfirm: () => Promise<void>;
    onCancel: () => void;
};

export function PlanConfirmModal({
    confirm,
    loading,
    onConfirm,
    onCancel,
}: PlanConfirmModalProps) {
    if (!confirm) return null;

    return (
        <div className="fixed inset-0 bg-black/75 z-[60] flex items-center justify-center p-4">
            <div className="bg-background border border-border rounded-2xl w-full max-w-md p-6 shadow-2xl">
                <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${confirm.danger
                            ? "bg-destructive/10 text-destructive"
                            : "bg-primary/10 text-primary"
                        }`}
                >
                    <AlertTriangle className="w-5 h-5" />
                </div>

                <h3 className="text-xl font-bold font-display">{confirm.title}</h3>
                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                    {confirm.message}
                </p>

                <div className="flex gap-3 mt-6">
                    <Button
                        variant="outline"
                        className="flex-1"
                        disabled={loading}
                        onClick={onCancel}
                    >
                        Cancel
                    </Button>

                    <Button
                        className={`flex-1 ${confirm.danger
                                ? "bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                : "bg-primary text-primary-foreground"
                            }`}
                        disabled={loading}
                        onClick={onConfirm}
                    >
                        {loading ? "Processing..." : confirm.confirmLabel}
                    </Button>
                </div>
            </div>
        </div>
    );
}
