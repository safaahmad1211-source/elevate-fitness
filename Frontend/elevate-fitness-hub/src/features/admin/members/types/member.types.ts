import type { z } from "zod";
import { memberFormSchema, memberSchema } from "./member.schemas";

export type MemberStatus = "active" | "inactive" | "frozen" | "expired" | "pending";

export type MemberStatusFilter = "All" | MemberStatus;

export type Member = z.infer<typeof memberSchema>;

export type MemberFormData = z.infer<typeof memberFormSchema>;

export type MemberFormField = keyof MemberFormData;

export type MemberFormErrors = Partial<Record<MemberFormField, string>>;

export type MembersListQueryParams = {
  search?: string;
  status?: string;
  page?: number;
  per_page?: number;
};

export type MembersListResponse = {
  data: Member[];
  current_page: number;
  per_page: number;
  total: number;
  last_page: number;
};

export const initialMemberFormData: MemberFormData = {
  full_name: "",
  email: "",
  phone: "",
  birth_date: "",
  gender: "",
  status: "active",
};