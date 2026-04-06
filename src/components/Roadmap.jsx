export default function Roadmap() {
  return (
    <section className="py-24" id="roadmap">
      <div className="max-w-7xl mx-auto px-8">
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <label className="text-tertiary text-[10px] font-bold tracking-[0.3em] uppercase font-label">
              المستقبل
            </label>

            <h2 className="text-4xl md:text-5xl font-bold font-headline tracking-tighter mt-4">
              خريطة الطريق 2024
            </h2>
          </div>

          <p className="text-on-surface-variant max-w-md">
            رحلتنا بدأت للتو. نحن ملتزمون ببناء نظام بيئي شامل للتطوير المرتكز
            على اللغة العربية.
          </p>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-8 p-6 bg-surface-container-high rounded-lg border-r-4 border-secondary border-l-0">
            <span className="text-sm font-mono text-zinc-500 w-24">
              الربع الأول
            </span>

            <div className="flex-grow">
              <h5 className="font-bold">الدوال والمنطق المتقدم</h5>
              <p className="text-xs text-on-surface-variant">
                دعم معزز للبرمجة الوظيفية وهياكل الدوال المتكررة.
              </p>
            </div>

            <span className="px-2 py-1 bg-secondary/20 text-secondary text-[10px] font-bold rounded">
              تم الإطلاق
            </span>
          </div>

          <div className="flex items-center gap-8 p-6 bg-surface-container-high rounded-lg border-r-4 border-primary border-l-0">
            <span className="text-sm font-mono text-zinc-500 w-24">
              الربع الثاني
            </span>

            <div className="flex-grow">
              <h5 className="font-bold">الحلقات والتكرار</h5>
              <p className="text-xs text-on-surface-variant">
                أنماط حلقات ذكية من اليمين لليسار وصيغ شاملة للقوائم.
              </p>
            </div>

            <span className="px-2 py-1 bg-primary/20 text-primary text-[10px] font-bold rounded">
              قيد التنفيذ
            </span>
          </div>

          <div className="flex items-center gap-8 p-6 bg-surface-container-high rounded-lg border-r-4 border-outline-variant/30 border-l-0">
            <span className="text-sm font-mono text-zinc-500 w-24">
              الربع الرابع
            </span>

            <div className="flex-grow">
              <h5 className="font-bold">مترجم النسخة ألفا</h5>
              <p className="text-xs text-on-surface-variant">
                الترجمة المباشرة إلى LLVM IR لملفات ثنائية أصلية عالية الأداء.
              </p>
            </div>

            <span className="px-2 py-1 bg-zinc-800 text-zinc-500 text-[10px] font-bold rounded">
              قيد التخطيط
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}