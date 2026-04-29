import { MembershipPlan } from "../types";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? "http://127.0.0.1:8000/api";

function getToken(): string {
  return localStorage.getItem("token") ?? "";
}

export async function getAdminPlans(): Promise<MembershipPlan[]> {
  const token = getToken();

  const res = await fetch(`${API_BASE_URL}/admin/plans`, {
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Failed to load plans");

  return res.json();
}

export async function createAdminPlan(payload: {
  name: string;
  price: string;
  duration_days: string;
  description: string;
}): Promise<MembershipPlan> {
  const token = getToken();

  const res = await fetch(`${API_BASE_URL}/admin/plans`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      name: payload.name,
      price: payload.price,
      duration_days: payload.duration_days,
      description: payload.description,
      is_active: true,
    }),
  });

  if (!res.ok) throw new Error("Failed to create plan");

  return res.json();
}

export async function updateAdminPlan(
  id: number,
  payload: {
    name: string;
    price: string;
    duration_days: string;
    description: string;
    is_active: boolean;
  }
): Promise<MembershipPlan> {
  const token = getToken();

  const res = await fetch(`${API_BASE_URL}/admin/plans/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) throw new Error("Failed to update plan");

  return res.json();
}

export async function deleteAdminPlan(id: number): Promise<void> {
  const token = getToken();

  const res = await fetch(`${API_BASE_URL}/admin/plans/${id}`, {
    method: "DELETE",
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Failed to delete plan");
}
