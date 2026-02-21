import { z } from "zod";

export type Role = "Creator" | "Reviewer";

export const RequestStatusSchema = z.enum(["Draft", "Submitted", "Approved", "Rejected", "Cancelled"]);
export type RequestStatus = z.infer<typeof RequestStatusSchema>;

export const UserSchema = z.object({
  id: z.string(),
  name: z.string(),
  role: z.enum(["Creator", "Reviewer"]),
});

export type User = z.infer<typeof UserSchema>;

export const RequestSchema = z.object({
  id: z.string(),
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  status: z.enum(["Draft", "Submitted", "Approved", "Rejected", "Cancelled"]),
  createdBy: z.string(), // User ID
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type Request = z.infer<typeof RequestSchema>;

export const CreateRequestSchema = RequestSchema.pick({
  title: true,
  description: true,
});

export type CreateRequestInput = z.infer<typeof CreateRequestSchema>;
