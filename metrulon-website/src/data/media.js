/**
 * Video settings.
 * To use your own videos: copy the files into public/videos/ and set `enabled: true`.
 * Keep the poster image next to the video (public/videos/hero-poster.jpg).
 * TODO: client to supply hero.mp4 (muted background loop, under 8 MB) and products.mp4 (full "Watch Our Products" video).
 */
export const heroVideo = {
  enabled: true, // public/videos/video-1.mp4 (client video). Set false to show the image slider instead
  src: '/videos/video-1.mp4',
  poster: '/videos/hero-poster.jpg',
}

export const productsVideo = {
  enabled: true,
  src: '/videos/video-2.mp4',
  poster: '/videos/hero-poster.jpg',
}

/**
 * Hero slider slides. Edit text, photos and links here.
 * The first slide carries the page h1 and plays the hero video when heroVideo.enabled is true.
 * @typedef {Object} HeroSlide
 * @property {string} eyebrow
 * @property {string[]} lines      headline, one string per line
 * @property {string} text
 * @property {string} image        background photo (public/ path)
 * @property {{label: string, href: string}} cta
 * @property {{label: string, href: string} | 'watch'} secondary   'watch' opens the product video modal
 */

/** @type {HeroSlide[]} */
export const heroSlides = [
  {
    eyebrow: 'Mumbai · Vasai · Exports worldwide',
    lines: ['Pipes.', 'Fittings.', 'Delivered with Precision.'],
    text: 'Steel pipes, butt weld fittings, flanges and forgings made and supplied to ASTM, ASME, EN, BS and IBR requirements, with a mill test certificate on every order.',
    image: '/images/products/carbon-steel-seamless-pipes-1.webp',
    cta: { label: 'Request a Quote', href: '/contact' },
    secondary: 'watch',
  },
  {
    eyebrow: 'Butt weld and forged fittings',
    lines: ['Elbows. Tees.', 'Reducers. Caps.', 'Ready to weld.'],
    text: 'ASME B16.9 butt weld fittings in carbon, alloy and stainless steel, from 1/2" to 48" NB, with bevelled ends and full heat-number traceability.',
    image: '/images/products/butt-weld-tees-1.webp',
    cta: { label: 'View fittings', href: '/products/butt-weld-fittings' },
    secondary: { label: 'Request a Quote', href: '/contact' },
  },
  {
    eyebrow: 'Flanges',
    lines: ['Weld neck. Slip-on.', 'Blind. Orifice.', 'Every class.'],
    text: 'Forged flanges to ASME B16.5 and B16.47, DIN, EN and BS in Class 150 to 2500, in carbon, alloy and stainless steel.',
    image: '/images/products/weld-neck-flanges-2.webp',
    cta: { label: 'View flanges', href: '/products/flanges' },
    secondary: { label: 'Request a Quote', href: '/contact' },
  },
  {
    eyebrow: 'Quality and inspection',
    lines: ['Tested', 'before it', 'ships.'],
    text: 'PMI, dimensional and hydro tests at our plants, MTC to EN 10204 3.1, and third-party inspection on request.',
    image: '/images/gallery/plant-workshop-crane-pipes.webp',
    cta: { label: 'Quality and testing', href: '/quality' },
    secondary: { label: 'Request a Quote', href: '/contact' },
  },
]
