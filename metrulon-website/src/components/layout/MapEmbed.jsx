'use client'

import { mapEmbedUrl } from '@/data/company'

/** Google Map of the Girgaon, Mumbai office. Loaded on demand through LazyMap. */
export default function MapEmbed({ className = 'h-72 w-full' }) {
  return (
    <iframe
      title="Map of the Metrulon Steel office in Girgaon, Mumbai"
      src={mapEmbedUrl}
      className={className}
      style={{ border: 0 }}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      allowFullScreen
    />
  )
}
