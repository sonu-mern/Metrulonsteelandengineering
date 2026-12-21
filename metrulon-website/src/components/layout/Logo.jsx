import Image from 'next/image'
import Link from 'next/link'
import { cn } from '@/lib/utils'

/**
 * Logo lockup: the M mark plus the wordmark in live text.
 * TODO: replace public/images/logo/*.svg with the client's final logo files (same names).
 */
export default function Logo({ white = false, small = false, className }) {
  return (
    <Link href="/" aria-label="Metrulon Steel and Engineering, home" className={cn('flex items-center gap-2.5', className)}>
      <Image
        src={white ? '/images/logo/metrulon-mark-white.svg' : '/images/logo/metrulon-mark.svg'}
        alt=""
        width={48}
        height={40}
        priority
        className={cn('transition-all duration-300', small ? 'h-8 w-auto' : 'h-10 w-auto')}
      />
      <span className="leading-none">
        <span
          className={cn(
            'block font-display text-2xl font-bold tracking-[0.12em]',
            white ? 'text-white' : 'text-navy',
          )}
        >
          METRULON
        </span>
        <span
          className={cn(
            'block font-display text-[0.62rem] font-medium tracking-[0.22em]',
            white ? 'text-steel' : 'text-gunmetal',
          )}
        >
          STEEL AND ENGINEERING
        </span>
      </span>
    </Link>
  )
}
