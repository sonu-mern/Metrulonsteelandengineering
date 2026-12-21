import Link from 'next/link'
import { cn } from '@/lib/utils'

const base =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-sm px-6 py-3 font-display text-base font-semibold uppercase tracking-wider transition-colors'

const variants = {
  // Orange is used for calls to action only. Navy text on orange gives 6.5:1 contrast.
  cta: 'bg-molten text-navy-deep hover:bg-molten-dark',
  primary: 'bg-navy text-white hover:bg-royal',
  outline: 'border-2 border-white/70 text-white hover:bg-white hover:text-navy',
  outlineDark: 'border-2 border-navy text-navy hover:bg-navy hover:text-white',
  ghost: 'text-navy hover:bg-navy/10',
}

export function buttonClass(variant = 'primary', className) {
  return cn(base, variants[variant], className)
}

export default function Button({ href, variant = 'primary', className, children, external, ...rest }) {
  const cls = buttonClass(variant, className)
  if (!href) {
    return (
      <button className={cls} {...rest}>
        {children}
      </button>
    )
  }
  if (external || /^(https?:|tel:|mailto:)/.test(href)) {
    return (
      <a
        href={href}
        className={cls}
        {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...rest}
      >
        {children}
      </a>
    )
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
    </Link>
  )
}
