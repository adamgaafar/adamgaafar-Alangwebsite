import './docs.css'

export default function DocsPage() {
  return (
    <main className="pt-32 px-8 pb-20 max-w-6xl mx-auto">
      <div className="mb-14 animate-[fadeIn_.7s_ease]">
        <h1 className="text-4xl md:text-5xl font-bold font-headline mb-4 text-white">
          الوثائق
        </h1>
        <p className="text-zinc-400 text-lg max-w-3xl leading-8">
          ابدأ مع ArabicLang وتعرّف على أساسيات اللغة، طريقة التشغيل، الصياغة الحالية،
          والخصائص المدعومة حالياً. صفحة المحرر التفاعلي ما زالت قيد التطوير.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <aside className="lg:col-span-1">
          <div className="sticky top-28 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 transition duration-300 hover:border-cyan-400/30 hover:shadow-[0_0_30px_rgba(34,211,238,0.08)]">
            <h2 className="text-white font-semibold mb-4">المحتويات</h2>
            <nav className="space-y-3 text-sm">
              <a
                href="#intro"
                className="block text-zinc-400 hover:text-white hover:translate-x-1 transition duration-300"
              >
                مقدمة
              </a>

              <a
                href="#quick-setup"
                className="block text-zinc-400 hover:text-cyan-300 hover:translate-x-1 transition duration-300"
              >
                الإعداد السريع
              </a>

              <a
                href="#install"
                className="block text-zinc-400 hover:text-white hover:translate-x-1 transition duration-300"
              >
                التثبيت والتشغيل
              </a>

              <a
                href="#features"
                className="block text-zinc-400 hover:text-white hover:translate-x-1 transition duration-300"
              >
                الخصائص الحالية
              </a>

              <a
                href="#syntax"
                className="block text-zinc-400 hover:text-white hover:translate-x-1 transition duration-300"
              >
                الصياغة الأساسية
              </a>

              <a
                href="#examples"
                className="block text-zinc-400 hover:text-white hover:translate-x-1 transition duration-300"
              >
                أمثلة
              </a>

              <a
                href="#coming-soon"
                className="block text-zinc-400 hover:text-amber-300 hover:translate-x-1 transition duration-300"
              >
                قريباً
              </a>
            </nav>
          </div>
        </aside>

        <section className="lg:col-span-3 space-y-8">
          <section
            id="intro"
            className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 transition duration-300 hover:-translate-y-1 hover:border-zinc-700 hover:shadow-[0_12px_40px_rgba(0,0,0,0.25)] animate-[fadeInUp_.7s_ease]"
          >
            <h2 className="text-2xl font-bold text-white mb-4">مقدمة</h2>
            <p className="text-zinc-300 leading-8">
              ArabicLang هي لغة برمجة عربية بتجربة كتابة موجهة للعربية، مع صياغة
              مناسبة للعرض من اليمين إلى اليسار. الهدف منها هو تقديم تجربة برمجية
              عربية واضحة، بسيطة، وقابلة للتطور لاحقاً إلى أدوات أكبر مثل محرر،
              واجهة تنفيذ، وتطبيقات أكثر تقدماً.
            </p>
          </section>

          <section
            id="install"
            className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/20 hover:shadow-[0_12px_40px_rgba(34,211,238,0.06)] animate-[fadeInUp_.8s_ease]"
          >
            <h2 className="text-2xl font-bold text-white mb-4">التثبيت والتشغيل</h2>
            <div className="space-y-4 text-zinc-300 leading-8">
              <p>لتشغيل ArabicLang حالياً تحتاج إلى Java ثم ملف التنفيذ الخاص باللغة.</p>

              <div className="rounded-xl bg-black/40 border border-zinc-800 p-4 overflow-x-auto transition duration-300 hover:border-cyan-400/30 hover:bg-black/50 hover:shadow-[0_0_20px_rgba(34,211,238,0.08)]">
                <pre className="text-sm text-zinc-200 whitespace-pre-wrap">
{`alang examples/test.alam`}
                </pre>
              </div>

              <p>
                يتم تشغيل ملفات اللغة بامتداد <span className="text-white">.alam</span>.
              </p>
            </div>
          </section>

          <section
            id="quick-setup"
            className="rounded-2xl border border-cyan-500/20 bg-cyan-500/5 p-6 overflow-hidden relative transition duration-300 hover:border-cyan-400/40 hover:shadow-[0_0_40px_rgba(34,211,238,0.12)] animate-[fadeInUp_.9s_ease]"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.12),transparent_35%)] pointer-events-none"></div>

            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-3 h-3 rounded-full bg-cyan-400 animate-pulse"></div>
                <h2 className="text-2xl font-bold text-white">إعداد Alang بسرعة</h2>
              </div>

              <p className="text-zinc-300 leading-8 mb-8 max-w-3xl">
                يمكنك إعداد ArabicLang في دقائق قليلة فقط. افتح GitHub، نزّل آخر Release،
                ثم أضف المجلد إلى متغيرات البيئة، وبعدها يمكنك تشغيل <span className="text-white">alang</span>
                من أي مكان في الطرفية.
              </p>

              <div className="grid md:grid-cols-4 gap-4">
                {[
                  {
                    step: '01',
                    title: 'افتح GitHub',
                    desc: 'اذهب إلى مستودع ArabicLang الرسمي على GitHub.'
                  },
                  {
                    step: '02',
                    title: 'نزّل Release',
                    desc: 'حمّل أحدث إصدار جاهز للتشغيل على جهازك.'
                  },
                  {
                    step: '03',
                    title: 'أضف المسار للبيئة',
                    desc: 'ضع مجلد التنفيذ داخل PATH في Environment Variables.'
                  },
                  {
                    step: '04',
                    title: 'ابدأ التشغيل',
                    desc: 'افتح Terminal واستخدم alang لتشغيل ملفات .alam.'
                  }
                ].map((item, index) => (
                  <div
                    key={item.step}
                    className="relative rounded-2xl border border-zinc-800 bg-zinc-950/70 p-5 group transition duration-300 hover:-translate-y-2 hover:scale-[1.02] hover:border-cyan-400/40 hover:shadow-[0_12px_30px_rgba(34,211,238,0.10)]"
                  >
                    <div className="text-cyan-400 text-sm font-bold tracking-[0.2em] mb-3 transition duration-300 group-hover:scale-110 group-hover:text-cyan-300">
                      {item.step}
                    </div>

                    <h3 className="text-white text-lg font-semibold mb-2 transition duration-300 group-hover:text-cyan-200">
                      {item.title}
                    </h3>

                    <p className="text-zinc-400 text-sm leading-7 transition duration-300 group-hover:text-zinc-300">
                      {item.desc}
                    </p>

                    <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition duration-300 bg-gradient-to-br from-cyan-400/5 to-transparent pointer-events-none"></div>

                    {index !== 3 && (
                      <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-[2px] bg-cyan-400/40 transition duration-300 group-hover:bg-cyan-300"></div>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-xl bg-black/40 border border-zinc-800 p-4 overflow-x-auto transition duration-300 hover:border-cyan-400/30 hover:bg-black/50 hover:shadow-[0_0_20px_rgba(34,211,238,0.08)]">
                <pre className="text-sm text-zinc-200 whitespace-pre-wrap">
{`alang examples/test.alam`}
                </pre>
              </div>
            </div>
          </section>

          <section
            id="features"
            className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 transition duration-300 hover:-translate-y-1 hover:border-fuchsia-400/20 hover:shadow-[0_12px_40px_rgba(168,85,247,0.06)] animate-[fadeInUp_1s_ease]"
          >
            <h2 className="text-2xl font-bold text-white mb-5">الخصائص الحالية</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                'تعريف المتغيرات',
                'إعادة إسناد القيم',
                'الطباعة',
                'الشروط if / else',
                'حلقة while',
                'حلقة for',
                'الدوال',
                'return',
                'القيم المنطقية',
                'المصفوفات',
                'الوصول للعناصر بالفهرس',
                'التشغيل من CLI',
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-xl border border-zinc-800 bg-zinc-950/60 px-4 py-3 text-zinc-200 transition duration-300 hover:-translate-y-1 hover:border-fuchsia-400/30 hover:bg-zinc-900 hover:text-white"
                >
                  {item}
                </div>
              ))}
            </div>
          </section>

          <section
            id="syntax"
            className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 transition duration-300 hover:-translate-y-1 hover:border-violet-400/20 hover:shadow-[0_12px_40px_rgba(139,92,246,0.06)] animate-[fadeInUp_1.1s_ease]"
          >
            <h2 className="text-2xl font-bold text-white mb-5">الصياغة الأساسية</h2>

            <div className="space-y-6">
              {[
                {
                  title: 'تعريف متغير',
                  code: `عرف س = 10؛`,
                },
                {
                  title: 'الطباعة',
                  code: `اطبع("مرحباً")؛
اطبع(س)؛`,
                },
                {
                  title: 'الشروط',
                  code: `اذا (س == 10)

{
    اطبع("القيمة صحيحة")؛
}

وإلا
{
    اطبع("القيمة مختلفة")؛
}`,
                },
                {
                  title: 'الحلقات',
                  code: `طالما (س < 5)
{
    اطبع(س)؛
    س = س + 1؛
}

لكل (عرف i = 0؛ i < 3؛ i = i + 1)
{
    اطبع(i)؛
}`,
                },
                {
                  title: 'الدوال',
                  code: `دالة اجمع(أ, ب) {
    ارجع أ + ب؛
}

اطبع(اجمع(2, 3))؛`,
                },
                {
                  title: 'المصفوفات والفهرسة',
                  code: `عرف قائمة = [1, 2, 3]؛
اطبع(قائمة)؛
اطبع(قائمة[0])؛`,
                },
              ].map((block) => (
                <div key={block.title}>
                  <h3 className="text-lg font-semibold text-white mb-3 transition duration-300 hover:text-violet-300">
                    {block.title}
                  </h3>
                  <div className="rounded-xl bg-black/40 border border-zinc-800 p-4 overflow-x-auto transition duration-300 hover:border-violet-400/30 hover:bg-black/50 hover:shadow-[0_0_20px_rgba(139,92,246,0.08)]">
                    <pre className="text-sm text-zinc-200 whitespace-pre-wrap">
{block.code}
                    </pre>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section
            id="examples"
            className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 transition duration-300 hover:-translate-y-1 hover:border-emerald-400/20 hover:shadow-[0_12px_40px_rgba(16,185,129,0.06)] animate-[fadeInUp_1.2s_ease]"
          >
            <h2 className="text-2xl font-bold text-white mb-5">مثال كامل</h2>
            <div className="rounded-xl bg-black/40 border border-zinc-800 p-4 overflow-x-auto transition duration-300 hover:border-emerald-400/30 hover:bg-black/50 hover:shadow-[0_0_20px_rgba(16,185,129,0.08)]">
              <pre className="text-sm text-zinc-200 whitespace-pre-wrap">
{`عرف س = 50؛
عرف قائمة = [1, 2, 3]؛

دالة اجمع(أ, ب) {
    ارجع أ + ب؛
}

اذا (س == 0) {
    اطبع("صفر")؛
}
وإلا
{
    اطبع("ليس صفر")؛
}

لكل (عرف i = 0؛ i < 3؛ i = i + 1)
{
    اطبع(i)؛
}

اطبع(قائمة)؛
اطبع(قائمة[1])؛`}
              </pre>
            </div>
          </section>

          <section
            id="coming-soon"
            className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-6 transition duration-300 hover:-translate-y-1 hover:border-amber-400/40 hover:shadow-[0_12px_40px_rgba(251,191,36,0.08)] animate-[fadeInUp_1.3s_ease]"
          >
            <h2 className="text-2xl font-bold text-white mb-4">قريباً</h2>
            <div className="space-y-3 text-zinc-300 leading-8">
              <p>الخصائص القادمة التي سيتم العمل عليها:</p>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  'صفحة محرر تفاعلي',
                  'تشغيل مباشر من المتصفح',
                  'توثيق أوسع لكل جزء من اللغة',
                  'مكتبة قياسية أكبر',
                  'تحسين الرسائل والأخطاء',
                  'أمثلة أكثر ومشاريع جاهزة',
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-xl border border-zinc-800 bg-zinc-950/50 px-4 py-3 text-zinc-200 transition duration-300 hover:-translate-y-1 hover:border-amber-400/30 hover:bg-amber-500/10 hover:text-white"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </section>
        </section>
      </div>
    </main>
  )
}