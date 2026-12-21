import nodemailer from 'nodemailer'
import { enquirySchema, fileProblem } from '@/lib/enquirySchema'
import { company } from '@/data/company'

export const runtime = 'nodejs'

// Basic in-memory rate limit: 5 requests per IP per 10 minutes.
// On serverless hosts each instance has its own memory, so this is best-effort. Add Upstash or similar for strict limits.
const WINDOW_MS = 10 * 60 * 1000
const MAX_HITS = 5
const hits = new Map()

function limited(ip) {
  const now = Date.now()
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS)
  recent.push(now)
  hits.set(ip, recent)
  if (hits.size > 5000) hits.clear()
  return recent.length > MAX_HITS
}

const json = (body, status = 200) => Response.json(body, { status })

export async function POST(request) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  if (limited(ip)) return json({ ok: false, error: 'Too many requests. Please try again in a few minutes.' }, 429)

  let form
  try {
    form = await request.formData()
  } catch {
    return json({ ok: false, error: 'Invalid request.' }, 400)
  }

  const raw = {}
  for (const [k, v] of form.entries()) if (typeof v === 'string') raw[k] = v

  // Honeypot filled: pretend success so bots do not retry.
  if (raw.website) return json({ ok: true })

  const parsed = enquirySchema.safeParse(raw)
  if (!parsed.success) {
    return json({ ok: false, error: parsed.error.issues[0]?.message || 'Invalid details.' }, 400)
  }
  const d = parsed.data

  const file = form.get('file')
  const hasFile = file && typeof file !== 'string' && file.size > 0
  if (hasFile) {
    const problem = fileProblem(file)
    if (problem) return json({ ok: false, error: problem }, 400)
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM } = process.env
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.error('Enquiry email is not configured. Set SMTP_* in .env.local')
    return json(
      { ok: false, error: 'Email delivery is not configured yet. Please use WhatsApp or call us.' },
      503,
    )
  }

  const lines = [
    `Name: ${d.name}`,
    `Company: ${d.company || '-'}`,
    `Email: ${d.email || '-'}`,
    `Phone: ${d.phone}`,
    `Country: ${d.country || '-'}`,
    `Quantity: ${d.quantity || '-'}`,
    '',
    'Products:',
    d.products || '-',
    '',
    'Message:',
    d.message || '-',
  ]

  try {
    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT) || 465,
      secure: (Number(SMTP_PORT) || 465) === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    })
    await transporter.sendMail({
      from: SMTP_FROM || SMTP_USER,
      to: company.email,
      replyTo: d.email || undefined,
      subject: `Website enquiry from ${d.name}${d.company ? ` (${d.company})` : ''}`,
      text: lines.join('\n'),
      attachments: hasFile ? [{ filename: file.name, content: Buffer.from(await file.arrayBuffer()) }] : [],
    })
    return json({ ok: true })
  } catch (err) {
    console.error('Enquiry email failed', err)
    return json({ ok: false, error: 'Could not send your enquiry. Please use WhatsApp or call us.' }, 502)
  }
}
