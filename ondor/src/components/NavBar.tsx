import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Button from './Button'
import ThemeToggle from './ThemeToggle'

const links = [
  { href: '#features', label: 'Боломжууд' },
  { href: '#how', label: 'Хэрхэн ажилладаг' },
  { href: '#pricing', label: 'Үнэ' },
  { href: '#faq', label: 'Түгээмэл асуулт' },
]

export default function NavBar() {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()

  return (
    <header className="sticky top-0 z-50 bg-white/75 dark:bg-ink-900/80 backdrop-blur-xl border-b border-ink-100/70 dark:border-white/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-display font-extrabold text-xl text-ink-900 dark:text-white">
          <span className="w-8 h-8 rounded-xl bg-grad-primary flex items-center justify-center text-white text-sm">Ө</span>
          ӨНДӨР
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-ink-500 dark:text-ink-300 hover:text-ink-900 dark:hover:text-white transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <ThemeToggle />
          <Button variant="ghost" size="md" onClick={() => navigate('/login')}>
            Нэвтрэх
          </Button>
          <Button variant="primary" size="md" onClick={() => navigate('/register')}>
            Үнэгүй эхлэх
          </Button>
        </div>

        <div className="md:hidden flex items-center gap-2">
          <ThemeToggle />
          <button
            className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-ink-100/60 dark:hover:bg-white/10"
            onClick={() => setOpen((v) => !v)}
            aria-label="Цэс нээх"
          >
            <div className="w-5 flex flex-col gap-1.5">
              <span className={`h-0.5 bg-ink-900 dark:bg-white rounded transition-transform ${open ? 'translate-y-2 rotate-45' : ''}`} />
              <span className={`h-0.5 bg-ink-900 dark:bg-white rounded transition-opacity ${open ? 'opacity-0' : ''}`} />
              <span className={`h-0.5 bg-ink-900 dark:bg-white rounded transition-transform ${open ? '-translate-y-2 -rotate-45' : ''}`} />
            </div>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden border-t border-ink-100/70 dark:border-white/10 bg-white dark:bg-ink-900"
          >
            <div className="flex flex-col p-5 gap-4">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="text-ink-700 dark:text-ink-100 font-medium"
                >
                  {l.label}
                </a>
              ))}
              <div className="flex gap-3 pt-2">
                <Button variant="outline" full onClick={() => navigate('/login')}>
                  Нэвтрэх
                </Button>
                <Button variant="primary" full onClick={() => navigate('/register')}>
                  Эхлэх
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
