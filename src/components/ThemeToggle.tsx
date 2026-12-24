import { Moon, Sun } from 'lucide-react'

import { cx } from '../lib/cx'
import { useT } from '../lib/i18n'
import { useTheme } from '../lib/theme'

/** Header light ⇄ dark switch. Labels come from the app dictionary so both locales work. */
export function ThemeToggle({ className, withLabel = false }: { className?: string; withLabel?: boolean }) {
  const { theme, toggle } = useTheme()
  const t = useT()
  const dark = theme === 'dark'
  const label = t(dark ? 'Switch to light mode' : 'Switch to dark mode')
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className={cx(
        'inline-flex h-11 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-current/10',
        withLabel ? 'gap-1.5 px-2.5 text-[13px] font-medium' : 'w-11',
        className,
      )}
    >
      {dark ? <Sun className="size-[18px] shrink-0" strokeWidth={1.5} aria-hidden /> : <Moon className="size-[18px] shrink-0" strokeWidth={1.5} aria-hidden />}
      {withLabel && <span>{t(dark ? 'Light mode' : 'Dark mode')}</span>}
    </button>
  )
}
