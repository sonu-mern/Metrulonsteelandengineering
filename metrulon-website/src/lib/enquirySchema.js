import { z } from 'zod'

const optionalText = (max) => z.string().trim().max(max).optional()

/** Server schema: also used by the quick form. Name and phone are required. */
export const enquirySchema = z.object({
  name: z.string().trim().min(2, 'Enter your name').max(100),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[\d\s()-]{7,20}$/, 'Enter a valid phone number'),
  email: z.union([z.literal(''), z.string().trim().email('Enter a valid email').max(160)]).optional(),
  company: optionalText(120),
  country: optionalText(80),
  products: optionalText(4000),
  quantity: optionalText(200),
  message: optionalText(3000),
  // Honeypot: real users never fill this. Bots usually do.
  website: z.string().max(0).optional(),
})

/** Full contact form: email is required as well. */
export const fullEnquirySchema = enquirySchema.extend({
  email: z.string().trim().email('Enter a valid email').max(160),
})

export const MAX_FILE_BYTES = 5 * 1024 * 1024
export const ALLOWED_FILE_EXT = ['pdf', 'png', 'jpg', 'jpeg', 'dwg', 'dxf', 'xls', 'xlsx', 'doc', 'docx']

export function fileProblem(file) {
  if (!file || !file.size) return null
  const ext = file.name.split('.').pop()?.toLowerCase()
  if (!ext || !ALLOWED_FILE_EXT.includes(ext)) return `File type not allowed. Use: ${ALLOWED_FILE_EXT.join(', ')}.`
  if (file.size > MAX_FILE_BYTES) return 'File is larger than 5 MB.'
  return null
}
