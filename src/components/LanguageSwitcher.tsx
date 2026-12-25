import { Languages } from 'lucide-react'

import { cx } from '../lib/cx'
import { useLang } from '../lib/i18n'

/** Header language switch: English ⇄ فارسی. */
export function LanguageSwitcher({ className }: { className?: string }) {
  const { lang, setLang } = useLang()
  const fa = lang === 'fa'
  return (
    <button
      type="button"
      data-no-i18n
      onClick={() => setLang(fa ? 'en' : 'fa')}
      aria-label={fa ? 'تغییر زبان به انگلیسی' : 'تغییر زبان به فارسی'}
      className={cx(
        'inline-flex h-11 items-center gap-1.5 rounded-full px-2.5 text-[13px] font-medium transition-colors hover:bg-current/10',
        className,
      )}
    >
      <Languages className="size-[18px]" strokeWidth={1.5} aria-hidden />
      <span>{fa ? 'EN' : 'فارسی'}</span>
    </button>
  )
}
