import { z } from "zod";
import { isValidPhoneNumber } from "react-phone-number-input";
import {
  memberGenderOptions,
  memberStatusOptions,
} from "../constants/memberForm.constants";

const allowedStatuses = new Set<string>(
  memberStatusOptions.map((item) => item.value)
);
const allowedGenders = new Set<string>(
  memberGenderOptions.map((item) => item.value)
);

export const memberSchema = z.object({
  id: z.number(),
  full_name: z.string(),
  email: z.string(),
  phone: z.string().nullable(),
  birth_date: z.string().nullable(),
  gender: z.string().nullable(),
  status: z.string().nullable(),
  membership_status: z.string().nullable().optional(),
  current_membership_status: z.string().nullable().optional(),
  membership: z
    .object({
      id: z.number().optional(),
      status: z.string().nullable().optional(),
      name: z.string().nullable().optional(),
    })
    .nullable()
    .optional(),
  created_at: z.string().optional(),
  updated_at: z.string().optional(),
});

export type MemberSchemaType = z.infer<typeof memberSchema>;

export const memberListResponseSchema = z.object({
  data: z.array(memberSchema),
  current_page: z.number(),
  per_page: z.number(),
  total: z.number(),
  last_page: z.number(),
});

export const memberSingleResponseSchema = z
  .union([
    memberSchema,
    z.object({
      data: memberSchema,
    }),
  ])
  .transform((payload) => ("data" in payload ? payload.data : payload));

export const memberFormSchema = z.object({
  full_name: z
    .string()
    .trim()
    .min(1, "Full name is required")
    .max(120, "Full name must be 120 characters or less"),
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Enter a valid email address")
    .max(255, "Email must be 255 characters or less"),
  phone: z
    .string()
    .trim()
    .max(30, "Phone must be 30 characters or less")
    .refine(
      (value) => value.length === 0 || isValidPhoneNumber(value),
      "Enter a valid phone number"
    ),
  birth_date: z.string().trim().max(30, "Birth date is invalid"),
  gender: z
    .string()
    .trim()
    .refine(
      (value) => value.length === 0 || allowedGenders.has(value),
      "Select a valid gender"
    ),
  status: z
    .string()
    .trim()
    .min(1, "Status is required")
    .refine((value) => allowedStatuses.has(value), "Select a valid status"),
});