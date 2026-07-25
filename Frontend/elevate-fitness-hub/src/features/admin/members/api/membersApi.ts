import { laravelAuthedRequest } from "@/lib/api/laravelClient";
import type {
  Member,
  MemberFormData,
  MembersListQueryParams,
  MembersListResponse,
} from "../types/member.types";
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

function buildMembersListPath(params: MembersListQueryParams): string {
  const searchParams = new URLSearchParams();

  if (params.search?.trim()) {
    searchParams.set("search", params.search.trim());
  }

  if (params.status && params.status.toLowerCase() !== "all") {
    searchParams.set("status", params.status);
  }

  searchParams.set("page", String(params.page ?? 1));
  searchParams.set("per_page", String(params.per_page ?? 10));

  const queryString = searchParams.toString();
  return queryString ? `/members?${queryString}` : "/members";
}

export async function getMembers(
  params: MembersListQueryParams
): Promise<MembersListResponse> {
  const response = await laravelAuthedRequest(buildMembersListPath(params), {
    method: "GET",
  });

  return memberListResponseSchema.parse(response) as MembersListResponse;
}

export async function createMember(formData: MemberFormData): Promise<Member> {
  const response = await laravelAuthedRequest("/members", {
    method: "POST",
    body: toMemberPayload(formData),
  });

  return memberSingleResponseSchema.parse(response) as Member;
}

export async function updateMember(
  memberId: number,
  formData: MemberFormData
): Promise<Member> {
  const response = await laravelAuthedRequest(`/members/${memberId}`, {
    method: "PUT",
    body: toMemberPayload(formData),
  });

  return memberSingleResponseSchema.parse(response) as Member;
}

export async function deleteMember(memberId: number): Promise<void> {
  await laravelAuthedRequest(`/members/${memberId}`, {
    method: "DELETE",
    expectJson: false,
  });
}