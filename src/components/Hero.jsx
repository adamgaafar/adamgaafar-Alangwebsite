import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-primary/10 blur-[120px] rounded-full -z-10"></div>

      <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        <div className="lg:col-span-6 space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-high border border-outline-variant/20">
            <span className="w-2 h-2 rounded-full bg-secondary"></span>
            <span className="text-[10px] font-bold tracking-[0.2em] text-on-surface-variant uppercase font-label">
              إصدار مستقر v1.0.0
            </span>
          </div>

          <h1 className="text-6xl md:text-8xl font-bold font-headline tracking-tighter leading-tight">
            لغة <span className="text-primary italic">عرب</span>
          </h1>

          <p className="text-2xl md:text-3xl text-on-surface-variant font-light tracking-tight max-w-xl">
            لغة برمجة مبنية{" "}
            <span className="text-white font-medium underline underline-offset-8 decoration-secondary/50">
              بمنطق عربي
            </span>
            .
          </p>

          <p className="text-zinc-500 text-lg max-w-lg leading-relaxed">
           لغة برمجية مبنيه بالكامل بمنطق عربي لتمكين المبرمجين العرب من كتابة 
           البرامج الحاسوبية و بناء جمل و تراكيب برمجية بديهية
           تجسد التراث الثقافي باحدث تقنيات هندسة البرمجيات
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
           <Link
  to="/playground"
  className="bg-gradient-to-br from-primary to-primary-dim text-on-primary px-8 py-4 rounded-md font-bold tracking-tight text-lg hover:scale-[1.05] active:scale-95 transition-all neon-glow inline-block"
>
  جرب الآن
</Link>

            <a
              className="border border-outline-variant/30 text-white px-8 py-4 rounded-md font-bold tracking-tight text-lg hover:bg-white/5 transition-all active:scale-95 inline-block"
              href="https://github.com/adamgaafar/ArabicLang"
              target="_blank"
              rel="noreferrer"
            >
              شاهد على GitHub
            </a>
          </div>
        </div>

        <div className="lg:col-span-6 relative">
          <div className="syntax-editor bg-surface-container-highest rounded-xl overflow-hidden shadow-2xl scale-105 lg:scale-110 origin-right">
            <div className="bg-surface-container-low px-4 py-3 flex flex-row-reverse gap-2 border-b border-outline-variant/10">
              <div className="w-3 h-3 rounded-full bg-error-dim/40"></div>
              <div className="w-3 h-3 rounded-full bg-outline/20"></div>
              <div className="w-3 h-3 rounded-full bg-secondary-dim/40"></div>
              <span className="mr-4 text-xs font-mono text-zinc-500">
                main.ar
              </span>
            </div>

            <div className="p-6 font-mono text-sm leading-relaxed" dir="rtl">
              <div className="flex gap-4">
                <span className="text-zinc-600 w-4">1</span>
                <div>
                  <span className="text-primary-fixed-dim">دالة</span>{" "}
                  <span className="text-secondary">ترحيب</span>(الاسم) {"{"}
                </div>
              </div>

              <div className="flex gap-4">
                <span className="text-zinc-600 w-4">2</span>
                <div className="pr-4 text-zinc-400">
                  // طباعة رسالة ترحيبية
                </div>
              </div>

              <div className="flex gap-4">
                <span className="text-zinc-600 w-4">3</span>
                <div className="pr-4 text-white">
                  اطبع(
                  <span className="text-tertiary-fixed-dim">"أهلاً "</span> +
                  الاسم)
                </div>
              </div>

              <div className="flex gap-4">
                <span className="text-zinc-600 w-4">4</span>
                <div>{"}"}</div>
              </div>

              <div className="flex gap-4">
                <span className="text-zinc-600 w-4">5</span>
                <span>&nbsp;</span>
              </div>

              <div className="flex gap-4">
                <span className="text-zinc-600 w-4">6</span>
                <div>
                  <span className="text-secondary">ترحيب</span>(
                  <span className="text-tertiary-fixed-dim">"آدم"</span>)
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}