import { z } from 'astro/zod'

import { authorSchema } from '@/configs/global'

const dateStringSchema = z
  .string()
  .regex(/^\d{4}-(?:0[1-9]|1[0-2])(?:-(?:0[1-9]|[12]\d|3[01]))?$/u, {
    message: 'Date must be in YYYY-MM or YYYY-MM-DD format',
  })

const endDateSchema = z
  .union([
    dateStringSchema,
    z.string().refine((val) => val.toLowerCase() === 'present', {
      message: 'End date must be a date string or "present"',
    }),
  ])
  .optional()

const experienceSchema = z.object({
  company: z.string(),
  endDate: endDateSchema,
  highlights: z.array(z.string()).optional(),
  id: z.string().optional(),
  location: z.string().optional(),
  page: z.string().startsWith('/').optional(),
  position: z.string(),
  startDate: dateStringSchema,
  summary: z.string().optional(),
  website: z.url().optional(),
})

const educationSchema = z.object({
  area: z.string().optional(),
  institution: z.string(),
  studyType: z.string().optional(),
})

const awardSchema = z.object({
  date: dateStringSchema.optional(),
  description: z.string().optional(),
  org: z.string().optional(),
  title: z.string(),
})

/** Strict so award items with date/org cannot match this branch and lose fields. */
const communitySchema = z
  .object({
    description: z.string().optional(),
    title: z.string(),
  })
  .strict()

const locationSchema = z.object({
  city: z.string().optional(),
  region: z.string().optional(),
})

const basicsSchema = z.object({
  email: authorSchema.shape.email.optional(),
  intro: z.string().optional(),
  label: z.string().optional(),
  location: locationSchema.optional(),
  name: authorSchema.shape.name.optional(),
  profiles: authorSchema.shape.profiles.optional(),
  website: authorSchema.shape.url.optional(),
})

const skillCategorySchema = z.object({
  category: z.string(),
  items: z.array(z.string()),
})

/** `updated` only feeds the sitemap, so it is dropped from the entry. */
const basicsEntrySchema = basicsSchema
  .extend({ updated: z.coerce.date().optional() })
  .strict()
  .transform(({ updated: _updated, ...basics }) => basics)

/** Objects are strict so a malformed entry fails instead of matching another shape and losing fields. */
export const resumeSchema = z.union([
  experienceSchema.strict(),
  basicsEntrySchema,
  z.array(skillCategorySchema),
  z.array(educationSchema.strict()),
  z.array(communitySchema),
  z.array(awardSchema.strict()),
  z.array(z.string()),
])

/** Assembled resume document. Section keys are the get_resume enum. */
export const resumeDataSchema = z.object({
  awards: z.array(awardSchema),
  basics: basicsSchema,
  community: z.array(communitySchema),
  education: z.array(educationSchema),
  experience: z.array(experienceSchema),
  personal: z.array(z.string()),
  skills: z.array(skillCategorySchema),
})
