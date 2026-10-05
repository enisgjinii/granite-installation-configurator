import { z } from "zod";

export const customerSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Enter a valid email"),
  phone: z.string().min(6, "Enter a valid phone number"),
  postcode: z.string().min(3, "Enter a valid postcode"),
  address: z.string().optional().default(""),
  installDate: z.string().optional().default(""),
  projectType: z.string().optional().default(""),
  notes: z.string().optional().default(""),
  // Honeypot field: real users never see it (hidden input). See route.ts.
  website: z.string().optional().default(""),
});

export const MAX_FILE_SIZE = 10 * 1024 * 1024;
const ACCEPTED_MIME_TYPES = ["application/pdf", "image/jpeg", "image/png"];
const ACCEPTED_EXTENSIONS = [".pdf", ".jpg", ".jpeg", ".png"];

const positiveMm = z.number().positive().nullable().optional();

const fileSchema = z
  .object({
    name: z.string().min(1),
    size: z
      .number()
      .positive()
      .max(MAX_FILE_SIZE, "Each file must be 10MB or less"),
    type: z.string().refine((t) => ACCEPTED_MIME_TYPES.includes(t), {
      message: "PDF, JPG or PNG only",
    }),
  })
  .refine(
    (f) => {
      const ext = "." + (f.name.split(".").pop() ?? "").toLowerCase();
      return ACCEPTED_EXTENSIONS.includes(ext);
    },
    { message: "PDF, JPG or PNG only" }
  );

export const quoteRequestSchema = z.object({
  customer: customerSchema,
  configuration: z.object({
    surfaceId: z.string().min(1),
    thickness: z.union([z.literal(20), z.literal(30)]),
    layout: z.enum(["straight", "l-shaped", "u-shaped", "island", "worktops-island"]),
    dimensions: z.object({
      runA: positiveMm,
      runB: positiveMm,
      runC: positiveMm,
      depth: positiveMm,
      islandLength: positiveMm,
      islandWidth: positiveMm,
    }),
    edgeProfile: z.enum(["standard", "pencil", "bevel", "mitred"]),
    upstands: z.object({
      enabled: z.boolean(),
      height: z.number().positive(),
      linearMetres: positiveMm,
    }),
    splashback: z.enum(["none", "splashback", "full-height"]),
    splashbackMetres: positiveMm,
    waterfall: z.enum(["none", "left", "right", "both"]),
    sink: z.object({
      type: z.enum(["none", "undermount", "inset", "belfast", "other"]),
      bowls: z.union([z.literal(1), z.literal(2)]),
      drainerGrooves: z.boolean(),
      tapHole: z.boolean(),
    }),
    hob: z.object({ type: z.enum(["none", "standard", "flush", "other"]) }),
    notes: z.string().optional().default(""),
  }),
  files: z.array(fileSchema).max(5).optional().default([]),
});

export type QuoteRequest = z.infer<typeof quoteRequestSchema>;
