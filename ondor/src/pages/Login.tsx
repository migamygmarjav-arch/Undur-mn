import { Link, useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import { motion } from 'framer-motion'
import Button from '../components/Button'
import Card from '../components/Card'
import { useApp } from '../context/AppContext'
import AuthLayout from '../components/AuthLayout'

export default function Login() {
  const navigate = useNavigate()
  const { loginWithGoogle, isAuthenticated, authLoading, authError, firebaseConfigured, questionnaireDone } = useApp()

  useEffect(() => {
    if (!authLoading && isAuthenticated) navigate(questionnaireDone ? '/dashboard' : '/questionnaire')
  }, [authLoading, isAuthenticated, questionnaireDone, navigate])

  return (
    <AuthLayout>
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <Card className="w-full max-w-md !p-8 text-center">
          <h1 className="font-display font-extrabold text-2xl text-ink-900 dark:text-white">Тавтай морил 👋</h1>
          <p className="text-ink-500 dark:text-ink-300 text-sm mt-1">Google акаунтаараа нэвтэрч, өсөлтийн аяллаа үргэлжлүүл</p>

          {!firebaseConfigured && (
            <div className="mt-6 bg-amber-400/10 border border-amber-400/30 rounded-xl p-4 text-left">
              <p className="text-xs text-amber-700 dark:text-amber-400 leading-relaxed">
                ⚠️ Firebase тохируулагдаагүй байна. <code>.env</code> файлдаа <code>VITE_FIREBASE_*</code>{' '}
                хувьсагчдыг тавьж, Google нэвтрэлт идэвхжүүлнэ үү (README-ийн "Firebase тохируулах" хэсгийг үзнэ үү).
              </p>
            </div>
          )}

          {authError && (
            <div className="mt-6 bg-coral-400/10 border border-coral-400/30 rounded-xl p-4 text-left">
              <p className="text-xs text-coral-600">{authError}</p>
            </div>
          )}

          <Button variant="outline" full size="lg" className="mt-8" onClick={loginWithGoogle} disabled={!firebaseConfigured}>
            <span className="text-lg">🔵</span> Google-ээр нэвтрэх
          </Button>

          <p className="text-center text-xs text-ink-300 mt-6 max-w-xs mx-auto">
            Зөвхөн Google (Gmail) акаунтаар нэвтэрдэг тул нууц үг мартах эрсдэлгүй бөгөөд аль ч төхөөрөмжөөс
            орсон таны мэдээлэл хэвээр байна.
          </p>

          <p className="text-center text-sm text-ink-500 dark:text-ink-300 mt-6">
            Бүртгэлгүй юу?{' '}
            <Link to="/register" className="text-violet-600 font-semibold">
              Бүртгүүлэх
            </Link>
          </p>
        </Card>
      </motion.div>
    </AuthLayout>
  )
}
