import { z } from "zod";

export const CONTACT_TOPIC_VALUES = [
  "new-project",
  "venture-advisory",
  "partnership",
  "press",
  "careers",
  "other"
] as const;

export type ContactTopic = (typeof CONTACT_TOPIC_VALUES)[number];

export const CONTACT_TOPIC_OPTIONS: ReadonlyArray<{
  value: ContactTopic;
  label: string;
  description?: string;
}> = [
  {
    value: "new-project",
    label: "New product initiative",
    description: "Design and build a new digital experience with our product teams."
  },
  {
    value: "venture-advisory",
    label: "Venture advisory",
    description: "Validate a venture thesis, roadmap, or GTM strategy with Aurora Labs."
  },
  {
    value: "partnership",
    label: "Partnership exploration",
    description: "Collaborate on a joint programme, accelerator, or research initiative."
  },
  {
    value: "press",
    label: "Press & speaking",
    description: "Request interviews, event participation, or thought leadership."
  },
  {
    value: "careers",
    label: "Careers",
    description: "Introduce yourself for full-time roles, residencies, or apprenticeships."
  },
  {
    value: "other",
    label: "Something else",
    description: "Not sure where to start? We’ll route your note to the right team."
  }
];

export const CONTACT_BUDGET_VALUES = ["under-50k", "50k-100k", "100k-250k", "over-250k"] as const;

export type ContactBudget = (typeof CONTACT_BUDGET_VALUES)[number];

export const CONTACT_BUDGET_OPTIONS: ReadonlyArray<{
  value: ContactBudget;
  label: string;
}> = [
  { value: "under-50k", label: "Under $50k" },
  { value: "50k-100k", label: "$50k – $100k" },
  { value: "100k-250k", label: "$100k – $250k" },
  { value: "over-250k", label: "$250k+" }
];

const topicSchema = z.enum(CONTACT_TOPIC_VALUES, {
  required_error: "Choose the topic that best matches your enquiry.",
  invalid_type_error: "Choose the topic that best matches your enquiry."
});

const budgetSchema = z.enum(CONTACT_BUDGET_VALUES, {
  required_error: "Select a budget range.",
  invalid_type_error: "Select a budget range."
});

export const contactFormSchema = z
  .object({
    name: z
      .string({ required_error: "Please tell us your name." })
      .trim()
      .min(1, "Please tell us your name.")
      .max(120, "Name must be under 120 characters."),
    email: z
      .string({ required_error: "Add a contact email so we can reply." })
      .trim()
      .email("Enter a valid email address."),
    company: z
      .string()
      .optional()
      .transform((value) => (value ?? "").trim())
      .refine((value) => value.length === 0 || value.length >= 2, "Company name should be at least two characters.")
      .refine((value) => value.length <= 120, "Company name must be under 120 characters."),
    topic: z.preprocess(
      (value) => {
        if (typeof value !== "string") return value;
        const trimmed = value.trim();
        return trimmed === "" ? undefined : trimmed;
      },
      topicSchema
    ),
    budget: z
      .preprocess(
        (value) => {
          if (typeof value !== "string") return value;
          const trimmed = value.trim();
          return trimmed === "" ? undefined : trimmed;
        },
        budgetSchema.optional()
      ),
    message: z
      .string({ required_error: "Share a little detail about your project." })
      .trim()
      .min(20, "Share at least 20 characters so we know how to help.")
      .max(2000, "Keep your message under 2000 characters."),
    honeypot: z
      .string()
      .optional()
      .transform((value) => (value ?? "").trim())
      .refine((value) => value.length === 0, "Spam detected.")
  })
  .transform(({ honeypot: _honeypot, company, budget, ...rest }) => ({
    ...rest,
    company: company && company.length > 0 ? company : undefined,
    budget: budget ?? undefined
  }));

export type ContactFormValues = z.infer<typeof contactFormSchema>;
