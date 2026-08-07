import type { ReactNode } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import AvatarRenderer from './AvatarRenderer'
import ThemeToggle from './ThemeToggle'

const navItems = [
  { to: '/dashboard', label: 'Нүүр', icon: '🏠' },
  { to: '/exercises', label: 'Дасгал', icon: '🏋️' },
  { to: '/nutrition', label: 'Хоол', icon: '🥗' },
  { to: '/ogtorgui', label: 'Огторгуй', icon: '🪐' },
  { to: '/leaderboard', label: 'Тэргүүлэгч', icon: '🥇' },
  { to: '/progress', label: 'Ахиц', icon: '📈' },
  { to: '/achievements', label: 'Амжилт', icon: '🏆' },
  { to: '/profile', label: 'Профайл', icon: '👤' },
]

// Mobile доод nav-д зөвхөн гол 5-ыг харуулна (найман бүгдийг харуулбал хэт нягт болно) —
// үлдсэн хэсгүүд Профайл/desktop sidebar-аас хүрдэг.
const mobileNavItems = [navItems[0], navItems[1], navItems[3], navItems[5], navItems[7]]

export default function AppShell({ children }: { children: ReactNode }) {
  const { profile } = useApp()
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-grad-soft dark:bg-ink-900 transition-colors">
      <div className="max-w-6xl mx-auto md:flex">
        <aside className="hidden md:flex md:flex-col w-64 shrink-0 h-screen sticky top-0 border-r border-ink-100/70 dark:border-white/10 px-5 py-6">
          <div className="flex items-center justify-between mb-8 px-2">
            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-2 font-display font-extrabold text-xl text-ink-900 dark:text-white"
            >
              <span className="w-8 h-8 rounded-xl bg-grad-primary flex items-center justify-center text-white text-sm">Ө</span>
              ӨНДӨР
            </button>
          </div>

          <nav className="flex flex-col gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-sm transition-colors ${
                    isActive
                      ? 'bg-violet-100 text-violet-700 dark:bg-violet-500/20 dark:text-violet-300'
                      : 'text-ink-500 dark:text-ink-300 hover:bg-ink-100/60 hover:text-ink-900 dark:hover:bg-white/5 dark:hover:text-white'
                  }`
                }
              >
                <span className="text-lg">{item.icon}</span>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-auto pt-6">
            <button
              onClick={() => navigate('/premium')}
              className="w-full rounded-xl2 bg-grad-primary p-4 text-left text-white shadow-glow"
            >
              <p className="font-display font-bold text-sm">Premium болох</p>
              <p className="text-xs text-white/80 mt-1">365 хоногийн бүрэн төлөвлөгөө нээх</p>
            </button>
            <div className="flex items-center justify-between gap-3 mt-4 px-2">
              <div className="flex items-center gap-3 min-w-0">
                <AvatarRenderer config={profile.avatar} size={36} className="shrink-0" />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-ink-900 dark:text-white truncate">{profile.name}</p>
                  <p className="text-xs text-ink-300">Түвшин {profile.level}</p>
                </div>
              </div>
              <ThemeToggle />
            </div>
          </div>
        </aside>

        <main className="flex-1 min-w-0 pb-24 md:pb-10">{children}</main>
      </div>

      <nav className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-white/90 dark:bg-ink-900/90 backdrop-blur-xl border-t border-ink-100/70 dark:border-white/10 px-2 py-2 flex items-center justify-around">
        {mobileNavItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl text-[11px] font-medium ${
                isActive ? 'text-violet-600 dark:text-violet-300' : 'text-ink-300'
              }`
            }
          >
            <span className="text-lg leading-none">{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
