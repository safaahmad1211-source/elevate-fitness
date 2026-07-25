import { useState } from "react";
import type { MembershipPlan } from "../types";

const DEFAULT_DURATION_DAYS = "30";

export function usePlanForm() {
    const [editingId, setEditingId] = useState<number | null>(null);
    const [editingIsActive, setEditingIsActive] = useState(true);
    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [duration, setDuration] = useState(DEFAULT_DURATION_DAYS);
    const [description, setDescription] = useState("");

    function resetForm() {
        setEditingId(null);
        setEditingIsActive(true);
        setName("");
        setPrice("");
        setDuration(DEFAULT_DURATION_DAYS);
        setDescription("");
    }

    function startEditing(plan: MembershipPlan) {
        setEditingId(plan.id);
        setEditingIsActive(plan.is_active);
        setName(plan.name);
        setPrice(String(Number(plan.price)));
        setDuration(String(plan.duration_days));
        setDescription(plan.description ?? "");
    }

    return {
        editingId,
        editingIsActive,
        name,
        price,
        duration,
        description,
        setEditingIsActive,
        setName,
        setPrice,
        setDuration,
        setDescription,
        resetForm,
        startEditing,
    };
}
