import { AlertTriangle, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NoticeState } from "../types";

type PlanNoticeModalProps = {
    notice: NoticeState | null;
    onClose: () => void;
};

export function PlanNoticeModal({ notice, onClose }: PlanNoticeModalProps) {
    if (!notice) return null;

    return (
        <div className="fixed inset-0 bg-black/60 z-[70] flex items-center justify-center p-4">
            <div className="bg-background border border-border rounded-2xl w-full max-w-sm p-6 shadow-2xl text-center">
                <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4 ${notice.danger
                            ? "bg-destructive/10 text-destructive"
                            : "bg-primary/10 text-primary"
                        }`}
                >
                    {notice.danger ? (
                        <AlertTriangle className="w-5 h-5" />
                    ) : (
                        <Check className="w-5 h-5" />
                    )}
                </div>

                <h3 className="text-lg font-bold font-display">{notice.title}</h3>
                <p className="text-sm text-muted-foreground mt-2">{notice.message}</p>

                <Button className="w-full mt-5" onClick={onClose}>
                    OK
                </Button>
            </div>
        </div>
    );
}
