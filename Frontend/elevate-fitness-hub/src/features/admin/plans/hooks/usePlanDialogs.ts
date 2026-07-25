import { useState } from "react";
import type { ConfirmState, NoticeState } from "../types";

export function usePlanDialogs() {
    const [planModalOpen, setPlanModalOpen] = useState(false);
    const [confirm, setConfirm] = useState<ConfirmState | null>(null);
    const [notice, setNotice] = useState<NoticeState | null>(null);

    return {
        planModalOpen,
        confirm,
        notice,
        setPlanModalOpen,
        setConfirm,
        setNotice,
    };
}
