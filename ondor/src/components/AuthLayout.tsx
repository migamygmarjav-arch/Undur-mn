import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import RingGauge from './RingGauge'

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex bg-white">
      <div className="hidden lg:flex lg:w-1/2 bg-grad-primary relative overflow-hidden items-center justify-center p-12">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 80% 10%, white 0%, transparent 40%)' }} />
        <div className="relative text-white max-w-sm">
          <Link to="/" className="flex items-center gap-2 font-display font-extrabold text-2xl mb-10">
            <span className="w-9 h-9 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center text-lg">Ө</span>
            ӨНДӨР
          </Link>
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl3 p-6">
            <div className="flex justify-center py-2">
              <RingGauge value={81} label="81" sublabel="Өсөлтийн оноо" colorFrom="#FFFFFF" colorTo="#DCEBFF" size={130} />
            </div>
          </div>
          <h2 className="font-display font-bold text-2xl mt-8 leading-snug">
            Өдөр бүр жаахан ахиц — эрүүл ирээдүйн зам
          </h2>
          <p className="text-white/70 text-sm mt-3">
            Мянга мянган хүүхэд, өсвөр насныхан аль хэдийн эрүүл дадал зуршлаа ӨНДӨРтэй хамт тогтмолжуулж байна.
          </p>
        </div>
      </div>
      <div className="flex-1 flex items-center justify-center p-6 bg-grad-soft">{children}</div>
    </div>
  )
}
