import Icon from './Icon'

const features = [
  {
    icon: 'auto_awesome',
    color: 'text-primary',
    title: 'بناء بسيط',
    desc: 'مصممة بطريقة بسيطة في جوهرها ',
  },
  {
    icon: 'translate',
    color: 'text-secondary',
    title: 'كلمات مفتاحية عربية',
    desc: "كلمات أصلية مثل 'دالة'، 'شرط'، و 'كرر' تسمح لك بكتابة منطق يتدفق بشكل طبيعي مثل الكلام.",
  },
  {
    icon: 'school',
    color: 'text-tertiary',
    title: 'سهلة التعلم',
    desc: 'منحنى تعلم لطيف يجعلها نقطة انطلاق مثالية للطلاب في العالم العربي.',
  },
  {
    icon: 'bolt',
    color: 'text-error',
    title: 'تنفيذ سريع',
    desc: 'مترجم برمجي اصلي شامل',
  },
  {
    icon: 'grid_view',
    color: 'text-primary-fixed-dim',
    title: 'تصميم مرن',
    desc: 'دعم الهندسة المعيارية يسمح ببناء كل شيء من "السكربتات" بدء من الاوامر التنفيذيه البسيطة .',
  },
]

export default function Features() {
  return (
    <section className="py-24 bg-background" id="features">
      <div className="max-w-7xl mx-auto px-8">
        <div className="mb-16">
          <label className="text-primary text-[10px] font-bold tracking-[0.3em] uppercase font-label">
            القدرات
          </label>

          <h2 className="text-4xl md:text-5xl font-bold font-headline tracking-tighter mt-4">
            مصممة للمستقبل
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <div
              key={i}
              className="group p-8 bg-surface-container rounded-lg border border-outline-variant/10 hover:bg-surface-bright transition-all duration-500 text-right"
            >
              <Icon
                name={feature.icon}
                className={`${feature.color} text-4xl mb-6 block`}
              />

              <h3 className="text-xl font-bold font-headline mb-3">
                {feature.title}
              </h3>

              <p className="text-on-surface-variant text-sm leading-relaxed">
                {feature.desc}
              </p>
            </div>
          ))}

          <div className="group p-8 bg-gradient-to-br from-primary/10 to-transparent rounded-lg border border-primary/20 flex items-center justify-center">
            <div className="text-center">
              <p className="text-primary font-bold mb-2">وأكثر من ذلك بكثير...</p>
              <a
                className="text-white underline underline-offset-4 font-label text-xs tracking-widest"
                href="#"
              >
                عرض الوثائق
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}