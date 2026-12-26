import { z } from 'astro/zod'

import { authorSchema } from '@/configs/global'

/**
 * Date string validator that accepts ISO date strings (YYYY-MM or YYYY-MM-DD)
 */
const dateStringSchema = z
  .string()
  .regex(/^\d{4}-(?:0[1-9]|1[0-2])(?:-(?:0[1-9]|[12]\d|3[01]))?$/u, {
    message: 'Date must be in YYYY-MM or YYYY-MM-DD format',
  })

/**
 * End date validator that accepts date strings, 'present' (case-insensitive), or null
 */
const endDateSchema = z
  .union([
    dateStringSchema,
    z.string().refine((val) => val.toLowerCase() === 'present', {
      message: 'End date must be a date string or "present"',
    }),
    z.null(),
  ])
  .optional()

/**
 * Experience item schema
 */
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

/**
 * Education item schema
 */
const educationSchema = z.object({
  area: z.string().optional(),
  institution: z.string(),
  studyType: z.string().optional(),
})

/**
 * Award item schema
 */
const awardSchema = z.object({
  date: dateStringSchema.optional(),
  description: z.string().optional(),
  org: z.string().optional(),
  title: z.string(),
})

/**
 * Community item schema.
 * Strict so award items with date/org cannot match this branch and lose fields.
 */
const communitySchema = z
  .object({
    description: z.string().optional(),
    title: z.string(),
  })
  .strict()

/**
 * Location schema for basics
 */
const locationSchema = z.object({
  city: z.string().optional(),
  region: z.string().optional(),
})

/**
 * Basics schema
 */
const basicsSchema = z.object({
  email: authorSchema.shape.email.optional(),
  intro: z.string().optional(),
  label: z.string().optional(),
  location: locationSchema.optional(),
  name: authorSchema.shape.name.optional(),
  phone: z.string().optional(),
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

/**
 * Resume collection schema.
 * Validates all possible resume entry shapes:
 * - Experience items (single object)
 * - Education items (array or single object)
 * - Award items (array or single object)
 * - Basics (single object)
 * - Skills (array of categories with skill lists)
 * - Community items (array)
 * - Personal (array of strings)
 * Objects are strict so a malformed entry fails instead of matching another shape and losing fields.
 */
export function createResumeSchema() {
  return z.union([
    experienceSchema.strict(),
    educationSchema.strict(),
    awardSchema.strict(),
    basicsEntrySchema,
    z.array(skillCategorySchema),
    z.array(educationSchema.strict()),
    z.array(communitySchema),
    z.array(awardSchema.strict()),
    z.array(z.string()),
  ])
}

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
