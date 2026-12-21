'use client'

import dynamic from 'next/dynamic'
import { useState } from 'react'
import { Play } from 'lucide-react'
import { buttonClass } from '@/components/ui/Button'

const VideoModal = dynamic(() => import('./VideoModal'), { ssr: false })

export default function WatchButton() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={buttonClass('outline')}>
        <Play className="size-4 fill-current" aria-hidden="true" />
        Watch Our Products
      </button>
      {open && <VideoModal onClose={() => setOpen(false)} />}
    </>
  )
}
