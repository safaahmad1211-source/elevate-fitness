import type { z } from "zod";
import { memberFormSchema, memberSchema } from "./member.schemas";

export type MemberStatus = "active" | "expired" | "frozen" | "pending";

export type MemberStatusFilter = "All" | MemberStatus;

export type Member = z.infer<typeof memberSchema>;

export type MemberFormData = z.infer<typeof memberFormSchema>;

export type MemberFormField = keyof MemberFormData;

export type MemberFormErrors = Partial<Record<MemberFormField, string>>;

export const initialMemberFormData: MemberFormData = {
  full_name: "",
  email: "",
  phone: "",
  birth_date: "",
  gender: "",
  status: "active",
};