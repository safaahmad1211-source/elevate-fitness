export function getPlanFeatures(description: string | null): string[] {
    return (description ?? "")
        .split("\n")
        .map((item) => item.trim())
        .filter(Boolean);
}

export function formatMonthlyPrice(price: string | number): string {
    return `$${Number(price).toFixed(0)}`;
}
