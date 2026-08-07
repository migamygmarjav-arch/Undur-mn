import { Link } from 'react-router-dom'
import { ERUUL_MN_URL } from '../config'

export default function Footer() {
  return (
    <footer className="bg-ink-900 text-ink-100">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 grid grid-cols-2 md:grid-cols-4 gap-10">
        <div className="col-span-2">
          <div className="flex items-center gap-2 font-display font-extrabold text-xl text-white mb-3">
            <span className="w-8 h-8 rounded-xl bg-grad-primary flex items-center justify-center text-white text-sm">Ө</span>
            ӨНДӨР
          </div>
          <p className="text-sm text-ink-300 max-w-xs leading-relaxed">
            Монголын хамгийн ухаалаг өсөлтийн платформ. Эрүүл дадал зуршлаараа дамжуулан
            өсөлтийн потенциалаа дэмж.
          </p>
        </div>
        <div>
          <h4 className="font-display font-semibold text-white mb-3 text-sm">Платформ</h4>
          <ul className="space-y-2 text-sm text-ink-300">
            <li><a href="#features" className="hover:text-white">Боломжууд</a></li>
            <li><a href="#how" className="hover:text-white">Хэрхэн ажилладаг</a></li>
            <li><a href="#pricing" className="hover:text-white">Үнэ</a></li>
            <li><Link to="/parent" className="hover:text-white">👨‍👩‍👧 Эцэг эхийн горим</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-display font-semibold text-white mb-3 text-sm">Компани</h4>
          <ul className="space-y-2 text-sm text-ink-300">
            <li>Бидний тухай</li>
            <li>Нууцлалын бодлого</li>
            <li>Үйлчилгээний нөхцөл</li>
            <li>Холбоо барих</li>
            <li>
              <a href={ERUUL_MN_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                EruulMN (насанд хүрэгчдэд)
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-6">
        <p className="text-center text-xs text-ink-300 px-5">
          © 2026 ӨНДӨР. Энэхүү платформ нь эмнэлгийн зөвлөгөө биш бөгөөд өндөр нэмэгдэхийг баталгаажуулдаггүй.
          Эрүүл дадал зуршлыг дэмжих зорилготой.
        </p>
      </div>
    </footer>
  )
}
