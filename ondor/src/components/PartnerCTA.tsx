import Card from './Card'
import { ERUUL_MN_URL } from '../config'

export default function PartnerCTA() {
  return (
    <section className="max-w-6xl mx-auto px-5 sm:px-8 pb-20">
      <Card className="!p-0 overflow-hidden">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 p-8 sm:p-10 bg-grad-soft">
          <div className="max-w-lg text-center sm:text-left">
            <span className="text-xs font-semibold text-violet-500 bg-violet-100 px-3 py-1 rounded-full">
              Манай гэр бүлийн бүтээгдэхүүн
            </span>
            <h3 className="font-display font-bold text-xl text-ink-900 dark:text-white mt-3">
              Эцэг эх та бас өөрийгөө анхаараарай
            </h3>
            <p className="text-ink-500 dark:text-ink-300 text-sm mt-2 leading-relaxed">
              EruulMN — насанд хүрэгчдэд зориулсан хувийн дасгал, хоолны төлөвлөгөө бүхий фитнес
              платформ. Хүүхдийнхээ хажуугаар өөрийн эрүүл мэндээ ч тэгш анхаараарай.
            </p>
          </div>
          <a
            href={ERUUL_MN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-2 bg-grad-primary text-white font-display font-semibold px-6 py-3 rounded-2xl shadow-glow hover:brightness-105 transition-all whitespace-nowrap"
          >
            EruulMN-ийг үзэх →
          </a>
        </div>
      </Card>
    </section>
  )
}
