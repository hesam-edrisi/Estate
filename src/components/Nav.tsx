import { Heart, House, Mail, Menu, NotebookPen, UserRound, X, type LucideIcon } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link, NavLink, useLocation } from 'react-router'

import { NAV_LEFT, NAV_RIGHT, SITE } from '../data'
import { cx } from '../lib/cx'
import { useScrolled } from '../lib/useScrolled'
import { useShortlist } from '../lib/shortlist'
import { IconButton } from './Button'
import { LanguageSwitcher } from './LanguageSwitcher'
import { ThemeToggle } from './ThemeToggle'
import { useFocusTrap } from './Modal'

type MenuItem = { label: string; to: string; icon: LucideIcon }

// One menu list: Home and Homes are merged into Homes (/homes). Sold, Valuation and
// Saved homes are left out of the menu; they stay reachable from the site elsewhere.
const MENU_ITEMS: MenuItem[] = [
  { label: 'Homes', to: '/homes', icon: House },
  { label: 'About', to: '/about', icon: UserRound },
  { label: 'Blog', to: '/blog', icon: NotebookPen },
  { label: NAV_RIGHT.label, to: NAV_RIGHT.to, icon: Mail },
]

/** Transparent over the hero on the home page; turns solid once you scroll (and on every other page). */
export function Nav() {
  const { pathname } = useLocation()
  const scrolled = useScrolled(40)
  const overHero = pathname === '/'
  const solid = scrolled || !overHero
  const [open, setOpen] = useState(false)
  const { saved } = useShortlist()
  const panel = useRef<HTMLDivElement>(null)

  useEffect(() => setOpen(false), [pathname])
  useFocusTrap(open, panel, () => setOpen(false))

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    cx('link-underline py-1 transition-opacity', isActive && 'bg-[length:100%_1px]')

  return (
    <header
      className={cx(
        'fixed inset-x-0 top-0 z-50 transition-[background-color,color,box-shadow,backdrop-filter] duration-500 ease-[var(--ease-out-soft)]',
        solid ? 'bg-paper/92 text-ink shadow-[0_1px_0_var(--color-line)] backdrop-blur-md' : 'on-dark bg-transparent text-white',
      )}
    >
      <nav aria-label="Main" className="relative mx-auto flex h-[62px] items-center justify-between px-5 md:h-[62px] md:px-[34px]">
        <ul className="hidden items-center gap-[30px] text-[18px] font-normal md:flex">
          {NAV_LEFT.map((l) => (
            <li key={l.to}>
              <NavLink to={l.to} className={linkClass}>
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <IconButton tone="bare" className="-ml-2 md:hidden" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}>
          <Menu className="size-5" strokeWidth={1.5} />
        </IconButton>

        <Link
          to="/"
          className="absolute left-1/2 inline-flex min-h-11 -translate-x-1/2 items-center font-serif text-[15px] font-medium tracking-[0.03em] whitespace-nowrap md:text-[16px]"
          aria-label={`${SITE.name}, home`}
        >
          {SITE.name.toUpperCase()}
        </Link>

        <div className="flex items-center gap-1 md:gap-5">
          {/* Hidden on small screens so the centred wordmark keeps its room; the menu carries a labelled toggle there. */}
          <span className="hidden sm:block">
            <ThemeToggle />
          </span>
          <LanguageSwitcher />
          <Link
            to="/saved"
            aria-label={`Saved homes (${saved.length})`}
            className="relative inline-flex size-11 items-center justify-center rounded-full transition-colors hover:bg-current/10"
          >
            <Heart className="size-[18px]" strokeWidth={1.5} />
            {saved.length > 0 && (
              <span className={cx('absolute top-1.5 right-1 flex size-4 items-center justify-center rounded-full text-[10px] font-semibold', solid ? 'bg-ink text-paper' : 'bg-white text-ink')}>
                {saved.length}
              </span>
            )}
          </Link>
          <NavLink to={NAV_RIGHT.to} className={(s) => cx(linkClass(s), 'hidden text-[18px] md:inline')}>
            {NAV_RIGHT.label}
          </NavLink>
        </div>
      </nav>

      {/* Portal to body: the solid header's backdrop blur would otherwise clip this fixed overlay. */}
      {createPortal(
        <AnimatePresence>
        {open && (
          <motion.div
            ref={panel}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-ink px-5 pt-4 pb-8 text-paper on-dark"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="flex h-[50px] shrink-0 items-center justify-between">
              <span className="font-serif text-[17px] tracking-[0.06em]">{SITE.name.toUpperCase()}</span>
              <IconButton tone="bare" className="-mr-2" aria-label="Close menu" onClick={() => setOpen(false)}>
                <X className="size-5" strokeWidth={1.5} />
              </IconButton>
            </div>

            <nav aria-label="Navigation" className="mt-6">
              <ul className="flex flex-col gap-1 border-t border-white/10 pt-4">
                {MENU_ITEMS.map((l, i) => {
                  const Icon = l.icon
                  return (
                    <motion.li
                      key={l.to}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.05 + i * 0.04 }}
                    >
                      <NavLink
                        to={l.to}
                        end={l.to === '/'}
                        onClick={() => setOpen(false)}
                        className={({ isActive }) =>
                          cx(
                            'flex min-h-14 items-center gap-4 rounded-[var(--radius-sm)] px-4 py-3 text-[17px] leading-6 font-medium transition-colors duration-[var(--duration-fast)]',
                            isActive ? 'bg-paper/12 text-paper' : 'text-paper/75 hover:bg-paper/10 hover:text-paper',
                          )
                        }
                      >
                        <Icon className="size-5 shrink-0" strokeWidth={1.5} aria-hidden />
                        <span className="min-w-0 flex-1 truncate">{l.label}</span>
                      </NavLink>
                    </motion.li>
                  )
                })}
              </ul>
            </nav>

            <div className="mt-auto shrink-0 border-t border-white/10 pt-5">
              <p className="text-sm text-paper/70">
                <span dir="ltr">{SITE.phone}</span> · {SITE.email}
              </p>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <ThemeToggle withLabel className="text-paper" />
                <LanguageSwitcher className="text-paper" />
              </div>
            </div>
          </motion.div>
        )}
        </AnimatePresence>,
        document.body,
      )}
    </header>
  )
}
