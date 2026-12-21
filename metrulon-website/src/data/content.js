import { galleryImages } from './product-images.js'

/**
 * Editable page content: materials, process, benefits, certifications, testimonials, gallery.
 */

/** Material grid for the home page. Each tab lists grades and standards. */
export const materials = [
  {
    id: 'carbon',
    name: 'Carbon Steel',
    grades: ['ASTM A106 Gr.B', 'ASTM A53 Gr.B', 'API 5L X42-X70', 'ASTM A105', 'ASTM A234 WPB', 'ASTM A350 LF2', 'ASTM A516 Gr.70', 'IS 2062'],
    standards: ['ASTM', 'ASME B36.10M', 'ASME B16.9', 'ASME B16.5', 'API 5L', 'IS'],
  },
  {
    id: 'alloy',
    name: 'Alloy Steel',
    grades: ['ASTM A335 P5', 'P9', 'P11', 'P22', 'P91', 'ASTM A182 F11 / F22 / F91', 'ASTM A234 WP11 / WP22', 'ASTM A387'],
    standards: ['ASTM A335', 'ASTM A234', 'ASME B31.1', 'ASME B31.3'],
  },
  {
    id: 'stainless',
    name: 'Stainless Steel',
    grades: ['304 / 304L', '316 / 316L', '321 / 321H', '310S', '347 / 347H', '904L', '410 / 17-4PH'],
    standards: ['ASTM A312', 'ASTM A403', 'ASTM A182', 'ASTM A240', 'EN 10216-5', 'JIS G3459'],
  },
  {
    id: 'duplex',
    name: 'Duplex and Super Duplex',
    grades: ['UNS S31803', 'UNS S32205', 'UNS S32750', 'UNS S32760', 'UNS S32550'],
    standards: ['ASTM A790', 'ASTM A815', 'ASTM A182 F51 / F53 / F55', 'NORSOK M-630'],
  },
  {
    id: 'nickel',
    name: 'Nickel Alloys',
    grades: ['Inconel 600 / 625 / 825', 'Incoloy 800 / 800H / 825', 'Monel 400 / K500', 'Hastelloy C22 / C276', 'Alloy 20'],
    standards: ['ASTM B167', 'ASTM B444', 'ASTM B165', 'ASTM B366', 'ASTM B564'],
  },
]

export const standardsList = ['ASTM', 'ASME', 'EN', 'BS', 'DIN', 'JIS', 'IBR', 'API', 'IS']

export const benefits = [
  { icon: 'microscope', title: 'In-house testing', text: 'PMI, dimensional and hydro tests are done at our plants before dispatch.' },
  { icon: 'warehouse', title: 'Ex-stock availability', text: 'Common sizes and grades are held in stock for quick dispatch.' },
  { icon: 'ruler', title: 'Custom sizes', text: 'Non-standard sizes, schedules and lengths are made to your drawing.' },
  { icon: 'package', title: 'Export-ready packing', text: 'Crates, bundles, end caps and marking as per the purchase order.' },
  { icon: 'filecheck', title: 'MTC with every order', text: 'Mill test certificates to EN 10204 3.1, with 3.2 on request.' },
  { icon: 'timer', title: 'Fast quotation', text: 'Send your list and get a priced quote within 24 hours.' },
]

export const processSteps = [
  { title: 'Enquiry', text: 'You send a list with grade, size, quantity and standard. We check it and clarify any gaps.' },
  { title: 'Material selection', text: 'We confirm the grade, schedule and standard that suit the service conditions.' },
  { title: 'Manufacturing / Sourcing', text: 'Items are made at our Vasai plants or sourced from approved mills.' },
  { title: 'Testing and Inspection', text: 'PMI, dimensional and hydro tests, with third-party inspection if required.' },
  { title: 'Packing', text: 'Export-grade packing with markings, heat numbers and documents.' },
  { title: 'Dispatch', text: 'Delivery by road, rail or sea, with tracking details and a full document set.' },
]

/**
 * Quality tests. Nothing here claims a certification; see `certifications` for those.
 */
export const tests = [
  { name: 'Mill Test Certificate (MTC)', text: 'EN 10204 3.1 certificate with heat number, chemistry and mechanical properties for every order.' },
  { name: 'Positive Material Identification (PMI)', text: 'Handheld XRF checks on alloy and stainless items to confirm grade.' },
  { name: 'Hydrostatic test', text: 'Pressure testing of pipes and fittings to the applicable standard.' },
  { name: 'UT and RT', text: 'Ultrasonic and radiographic examination of welds and forgings on request.' },
  { name: 'Dimensional inspection', text: 'Checks of OD, wall thickness, length and end preparation against the standard.' },
  { name: 'Third-party inspection', text: 'Buyers may appoint an inspection agency of their choice to witness testing before dispatch.' },
]

/** TODO: confirm with client. Do not publish any certificate that the company does not hold. */
export const certifications = [
  { name: 'ISO 9001 quality management', status: 'TODO: confirm with client' },
  { name: 'Mill / vendor approvals', status: 'TODO: confirm with client' },
  { name: 'IBR approval', status: 'TODO: confirm with client' },
  { name: 'Third-party inspection agencies', status: 'TODO: confirm with client' },
]

/**
 * Home page "Our certificates" cards. To publish a certificate, put its scan in
 * public/images/certificates/ and set `image` (and optionally `number`, `validUntil`).
 * Entries without an image show a "copy on request" placeholder.
 * TODO: confirm with client which certificates the company holds before adding any image.
 */
export const certificateCards = [
  { name: 'ISO 9001', text: 'Quality management system.', image: '', number: '', validUntil: '' },
  { name: 'IBR approval', text: 'For boiler tubes and pressure piping.', image: '', number: '', validUntil: '' },
  { name: 'Mill and vendor approvals', text: 'Approved supply sources and vendor listings.', image: '', number: '', validUntil: '' },
  { name: 'Inspection agency reports', text: 'Third-party inspection on buyer request.', image: '', number: '', validUntil: '' },
]

/** Home page "Our business" section. Only describes what the rest of the site already states. */
export const businessLines = [
  { icon: 'forged', title: 'Manufacturing', text: 'Butt weld fittings, flanges, olets and bends made at our two plants in Vasai.' },
  { icon: 'package', title: 'Stockist and supplier', text: 'Pipes, plates and bars supplied from approved mills, with a mill test certificate.' },
  { icon: 'ship', title: 'Export', text: 'Export-grade packing, marking and documents, shipped from near Mumbai port.' },
  { icon: 'ruler', title: 'Custom orders', text: 'Non-standard sizes, schedules and lengths made to your drawing.' },
]

/** TODO: replace with real, permitted testimonials. These are marked placeholders. */
export const testimonials = [
  { quote: 'Placeholder testimonial. Replace with a real customer comment on delivery, documents or quality.', name: 'Customer name', role: 'Role, Company' },
  { quote: 'Placeholder testimonial. Replace with a real customer comment on responsiveness or material quality.', name: 'Customer name', role: 'Role, Company' },
  { quote: 'Placeholder testimonial. Replace with a real customer comment on packing or export handling.', name: 'Customer name', role: 'Role, Company' },
]

export const missionVision = [
  { title: 'Mission', text: 'Supply piping materials that match the specification, with correct documents, at the agreed date.' },
  { title: 'Vision', text: 'To be the first name buyers call for pipes, fittings and flanges in India and for export.' },
  { title: 'Quality', text: 'Every item is traceable to a heat number and tested before it leaves our plant.' },
  { title: 'On-time delivery', text: 'We plan stock, production and shipping together so dispatch dates hold.' },
]

/** Gallery photos come from src/data/product-images.js (files in public/images/gallery/). */
export const galleryPhotos = galleryImages

/** Client videos in public/videos/. Titles are generic: rename them once you know what each shows. */
export const galleryVideos = [1, 2, 3, 4, 5, 6].map((n) => ({
  src: `/videos/video-${n}.mp4`,
  poster: '/videos/hero-poster.jpg',
  title: `Product and plant video ${n}`,
}))

