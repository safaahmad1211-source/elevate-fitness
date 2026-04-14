import { apiRequest } from "@/lib/api/apiClient";
import { env } from "@/lib/env";
import type { Member, MemberFormData } from "../types/member.types";
import {
  memberListResponseSchema,
  memberSingleResponseSchema,
} from "../types/member.schemas";

type MemberPayload = {
  full_name: string;
  email: string;
  phone: string | null;
  birth_date: string | null;
  gender: string | null;
  status: string;
};

const MEMBERS_API_URL = `${env.laravelApiBaseUrl.replace(/\/+$/, "")}/members`;

function toNullable(value: string): string | null {
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function toMemberPayload(formData: MemberFormData): MemberPayload {
  return {
    full_name: formData.full_name.trim(),
    email: formData.email.trim(),
    phone: toNullable(formData.phone),
    birth_date: toNullable(formData.birth_date),
    gender: toNullable(formData.gender),
    status: formData.status || "active",
  };
}

export async function getMembers(): Promise<Member[]> {
  const response = await apiRequest(MEMBERS_API_URL, {
    method: "GET",
    schema: memberListResponseSchema,
  });

  return response as Member[];
}

export async function createMember(formData: MemberFormData): Promise<Member> {
  const response = await apiRequest(MEMBERS_API_URL, {
    method: "POST",
    body: toMemberPayload(formData),
    schema: memberSingleResponseSchema,
  });

  return response as Member;
}

export async function updateMember(
  memberId: number,
  formData: MemberFormData
): Promise<Member> {
  const response = await apiRequest(`${MEMBERS_API_URL}/${memberId}`, {
    method: "PUT",
    body: toMemberPayload(formData),
    schema: memberSingleResponseSchema,
  });

  return response as Member;
}

export async function deleteMember(memberId: number): Promise<void> {
  await apiRequest(`${MEMBERS_API_URL}/${memberId}`, {
    method: "DELETE",
    expectJson: false,
  });
}