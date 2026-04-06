export default function About() {
  return (
    <section className="py-24 bg-surface-container-low" id="about">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <label className="text-secondary text-[10px] font-bold tracking-[0.3em] uppercase font-label">
              خلف الكواليس
            </label>

            <h2 className="text-4xl md:text-5xl font-bold font-headline tracking-tighter">
              أكثر من مجرد ترجمة
            </h2>

            <p className="text-on-surface-variant text-lg leading-relaxed">
              لغة عرب ليست مجرد "بايثون بالعربية". إنها إعادة تصور أساسية
              لكيفية تدفق المنطق. صُممت لعقلية الكتابة من اليمين إلى اليسار،
              وهي تزيل الاحتكاك الإدراكي الذي يواجهه ملايين المتحدثين بالعربية
              عند التنقل بين أفكارهم الأصلية والصيغ اللاتينية.
            </p>

            <p className="text-zinc-500 leading-relaxed">
              تأسست من قبل مجموعة من المطورين واللغويين، وتهدف لغة عرب إلى
              خفض حاجز تعليم علوم الكمبيوتر في المنطقة العربية مع توفير بيئة
              عالية الأداء للمهندسين المتمرسين.
            </p>
          </div>

          <div className="relative group">
            <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-xl blur-2xl opacity-50 group-hover:opacity-100 transition duration-1000"></div>

            <img
              alt="Advanced code structure"
              className="relative rounded-xl border border-outline-variant/20 shadow-2xl"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDj55mO9YRagme3xL07NS3siBuBBkgTfBCePI5dnU0ggX4QRIfXi-fmAjRQzGkO5ZeXa8BDFVH7Uyd9wr9Dgqr9pNIp2qmQWy5xRJ-loUgiiMig70PRwcnkjChBvaRAs9S2kNXBKEzwOHrBjMb1vUSoIq-GoGsJOjZaYN61yEuQk_rWCLksuz02BsE1ICHoIp0Uij9k_hDjORpcGoj-YxSrtPErpkhjq1oAMbo9cGDC0QZQPcGpNxDEK0SL3AduxccTgJNYh5a7v4A"
            />
          </div>
        </div>
      </div>
    </section>
  )
}