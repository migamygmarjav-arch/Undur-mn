import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import AppShell from '../components/AppShell'
import Card from '../components/Card'
import Button from '../components/Button'
import AvatarRenderer from '../components/AvatarRenderer'
import { useApp } from '../context/AppContext'
import { useTheme } from '../context/ThemeContext'
import {
  enablePushNotifications,
  disablePushNotifications,
  getNotificationPermissionState,
  type NotificationPermissionState,
} from '../lib/notifications'

const mnMonths = [
  '1 сар', '2 сар', '3 сар', '4 сар', '5 сар', '6 сар',
  '7 сар', '8 сар', '9 сар', '10 сар', '11 сар', '12 сар',
]

function formatJoinedDate(iso: string) {
  const d = new Date(iso)
  return `${d.getFullYear()} оны ${mnMonths[d.getMonth()]}ын ${d.getDate()}`
}

export default function Profile() {
  const { profile, logout, cancelPremium, isAdmin, uid } = useApp()
  const [copied, setCopied] = useState(false)

  const inviteLink = uid ? `${window.location.origin}/register?ref=${uid.slice(0, 8)}` : ''

  const copyInviteLink = async () => {
    try {
      await navigator.clipboard.writeText(inviteLink)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // clipboard API-д хандах эрхгүй үед алгасна
    }
  }
  const { theme, toggleTheme } = useTheme()
  const navigate = useNavigate()
  const [notifExercise, setNotifExercise] = useState(true)
  const [notifSleep, setNotifSleep] = useState(true)
  const [notifWater, setNotifWater] = useState(false)
  const [notifWeekly, setNotifWeekly] = useState(true)
  const [pushState, setPushState] = useState<NotificationPermissionState>('default')
  const [pushToken, setPushToken] = useState<string | null>(null)

  useEffect(() => {
    setPushState(getNotificationPermissionState())
  }, [])

  const pushEnabled = pushState === 'granted' && Boolean(pushToken)

  const handlePushToggle = async (next: boolean) => {
    if (!uid) return
    if (next) {
      const token = await enablePushNotifications(uid)
      setPushToken(token)
      setPushState(getNotificationPermissionState())
    } else if (pushToken) {
      await disablePushNotifications(uid, pushToken)
      setPushToken(null)
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <AppShell>
      <div className="px-5 sm:px-8 pt-8 max-w-2xl mx-auto pb-10">
        <h1 className="font-display font-extrabold text-2xl text-ink-900 dark:text-white">Профайл</h1>

        <Card className="mt-6 flex items-center gap-5">
          <AvatarRenderer config={profile.avatar} size={64} className="shrink-0" />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <h2 className="font-display font-bold text-lg text-ink-900 dark:text-white truncate">{profile.name}</h2>
              {profile.isPremium && (
                <span className="text-[10px] font-bold bg-amber-400/20 text-amber-500 px-2 py-0.5 rounded-full shrink-0">
                  {profile.trialActive ? 'ТУРШИЛТ' : 'PREMIUM'}
                </span>
              )}
            </div>
            <p className="text-ink-400 dark:text-ink-300 text-sm truncate">{profile.email || 'Имэйл тохируулаагүй'}</p>
            <p className="text-ink-300 text-xs mt-1">
              Түвшин {profile.level} • {profile.streak} өдрийн дараалал • Элссэн: {formatJoinedDate(profile.joinedAt)}
            </p>
          </div>
          <Button variant="outline" size="md" onClick={() => navigate('/avatar')}>
            Аватар засах
          </Button>
        </Card>

        <div className="grid sm:grid-cols-3 gap-4 mt-5">
          <ProfileField label="Нас" value={profile.age ? `${profile.age}` : '—'} />
          <ProfileField label="Өндөр" value={profile.height ? `${profile.height} см` : '—'} />
          <ProfileField label="Жин" value={profile.weight ? `${profile.weight} кг` : '—'} />
          <ProfileField label="Хүйс" value={profile.gender} />
          <ProfileField label="Зорилго" value={profile.goal || 'Тодорхойлоогүй'} />
          <ProfileField label="Элссэн огноо" value={formatJoinedDate(profile.joinedAt)} />
        </div>

        <Card className="mt-5">
          <h3 className="font-display font-bold text-ink-900 dark:text-white text-sm mb-1">Мэдэгдэл</h3>
          <p className="text-[11px] text-ink-300 mb-4">
            Доорх товчийг асаавал browser таны зөвшөөрлийг асууна. Тохируулсан цагт автоматаар сануулга
            илгээх нь одоогоор хийгдэж буй ажил — идэвхжүүлсний дараа Firebase Console-с (эсвэл ирээдүйд
            backend-с) илгээсэн мэдэгдлийг хүлээн авах боломжтой болно.
          </p>
          <ToggleRow
            label="Push мэдэгдэл идэвхжүүлэх"
            desc={
              pushState === 'granted'
                ? '✓ Идэвхтэй — энэ төхөөрөмж бүртгэгдсэн'
                : pushState === 'denied'
                ? 'Browser-ийн тохиргооноос зөвшөөрсний дараа дахин оролдоно уу'
                : pushState === 'unsupported'
                ? 'Энэ browser push мэдэгдэл дэмждэггүй'
                : 'Дарж зөвшөөрөл өгнө үү'
            }
            checked={pushEnabled}
            onChange={handlePushToggle}
          />
          <div className="flex flex-col divide-y divide-ink-100 dark:divide-white/10 mt-2 opacity-70">
            <ToggleRow label="Дасгалын сануулга" desc="Одоогоор хувийн тохиргоо, цаашид backend илгээнэ" checked={notifExercise} onChange={setNotifExercise} />
            <ToggleRow label="Унтах цагийн сануулга" desc="Одоогоор хувийн тохиргоо, цаашид backend илгээнэ" checked={notifSleep} onChange={setNotifSleep} />
            <ToggleRow label="Усны сануулга" desc="Одоогоор хувийн тохиргоо, цаашид backend илгээнэ" checked={notifWater} onChange={setNotifWater} />
            <ToggleRow label="Долоо хоногийн тайлан" desc="Одоогоор хувийн тохиргоо, цаашид backend илгээнэ" checked={notifWeekly} onChange={setNotifWeekly} />
          </div>
        </Card>

        <Card className="mt-5">
          <h3 className="font-display font-bold text-ink-900 dark:text-white text-sm mb-4">Тохиргоо</h3>
          <div className="flex flex-col divide-y divide-ink-100">
            <SettingRow label="Хэл" value="Монгол" />
            <ToggleRow
              label="Харанхуй горим"
              desc="Нүдэнд ээлтэй, шөнийн цагт тохиромжтой"
              checked={theme === 'dark'}
              onChange={toggleTheme}
            />
            <SettingRow label="Данс" value="Удирдах" />
            {isAdmin && (
              <button onClick={() => navigate('/admin')} className="w-full text-left py-3.5 flex items-center justify-between">
                <p className="text-sm font-medium text-ink-900 dark:text-white">Админ панел (demo)</p>
                <span className="text-ink-300">→</span>
              </button>
            )}
          </div>
        </Card>

        {profile.isPremium ? (
          <Card className="mt-5 flex items-center justify-between gap-4">
            <div>
              <p className="font-display font-bold text-ink-900 dark:text-white text-sm">
                {profile.trialActive ? '7 хоногийн үнэгүй туршилт идэвхтэй' : `${profile.planMonths} сарын багц идэвхтэй`}
              </p>
              <p className="text-xs text-ink-400 dark:text-ink-300 mt-0.5">Хэзээ ч цуцлах боломжтой</p>
            </div>
            <button onClick={cancelPremium} className="text-sm font-semibold text-coral-500 shrink-0">
              Цуцлах
            </button>
          </Card>
        ) : (
          <Card className="mt-5 bg-grad-primary !border-0 text-center !py-8">
            <p className="text-white font-display font-bold text-lg">Premium болж, бүх боломжийг нээ</p>
            <Button className="mt-4 !bg-white !text-violet-700" onClick={() => navigate('/premium')}>
              Дэлгэрэнгүй үзэх
            </Button>
          </Card>
        )}

        <Card className="mt-5">
          <h3 className="font-display font-bold text-ink-900 dark:text-white text-sm flex items-center gap-2">
            <span>🎁</span> Найзаа урих
          </h3>
          <p className="text-xs text-ink-400 dark:text-ink-300 mt-1">
            Энэ линкээр шинээр бүртгүүлсэн найз чинь +30 EXP урамшуулал авна.
          </p>
          <div className="flex gap-2 mt-3">
            <input
              readOnly
              value={inviteLink}
              onClick={(e) => (e.target as HTMLInputElement).select()}
              className="flex-1 min-w-0 rounded-xl border border-ink-100 dark:border-white/10 dark:bg-ink-900 dark:text-white px-3 py-2 text-xs"
            />
            <Button size="md" onClick={copyInviteLink}>
              {copied ? '✓' : 'Хуулах'}
            </Button>
          </div>
        </Card>

        <Card className="mt-5">
          <h3 className="font-display font-bold text-ink-900 dark:text-white text-sm flex items-center gap-2">
            <span>👨‍👩‍👧</span> Эцэг эхэд харуулах код
          </h3>
          <p className="text-xs text-ink-400 dark:text-ink-300 mt-1">
            Энэ кодыг эцэг эхдээ өг — тэд <span className="font-mono">/parent</span> хаягаар орж, ерөнхий
            явцыг чинь (өнөөдрийн даалгавар, оноо, дараалал) харах боломжтой болно. Асуулгын дэлгэрэнгүй
            хариулт харагдахгүй.
          </p>
          <input
            readOnly
            value={uid ?? ''}
            onClick={(e) => (e.target as HTMLInputElement).select()}
            className="w-full mt-3 rounded-xl border border-ink-100 dark:border-white/10 dark:bg-ink-900 dark:text-white px-3 py-2 text-xs font-mono"
          />
        </Card>

        <button onClick={handleLogout} className="w-full text-center text-coral-500 font-medium text-sm mt-6 py-3">
          Гарах
        </button>
      </div>
    </AppShell>
  )
}

function ProfileField({ label, value }: { label: string; value: string }) {
  return (
    <Card className="!p-4">
      <p className="text-[11px] text-ink-300">{label}</p>
      <p className="font-display font-semibold text-ink-900 dark:text-white text-sm mt-0.5 capitalize">{value}</p>
    </Card>
  )
}

function ToggleRow({
  label,
  desc,
  checked,
  onChange,
}: {
  label: string
  desc: string
  checked: boolean
  onChange: (v: boolean) => void
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-3.5">
      <div className="min-w-0">
        <p className="text-sm font-medium text-ink-900 dark:text-white">{label}</p>
        <p className="text-xs text-ink-300 mt-0.5">{desc}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`w-12 h-7 rounded-full shrink-0 transition-colors relative shadow-inner focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 ${
          checked ? 'bg-grad-primary' : 'bg-ink-100'
        }`}
      >
        <span
          className={`absolute top-1 left-1 w-5 h-5 rounded-full bg-white shadow-md transition-transform ${
            checked ? 'translate-x-5' : 'translate-x-0'
          }`}
        />
      </button>
    </div>
  )
}

function SettingRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-3.5">
      <p className="text-sm font-medium text-ink-900 dark:text-white">{label}</p>
      <p className="text-sm text-ink-300">{value}</p>
    </div>
  )
}
