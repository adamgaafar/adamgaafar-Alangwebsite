export default function Footer() {
  return (
    <footer className="bg-[#0e0e0e] border-t border-zinc-900 w-full py-12 px-8 transition-opacity duration-300">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-8">
        <div className="space-y-4">
          <div className="text-lg font-bold text-white font-headline uppercase">
            لغة عرب
          </div>

          <p className="text-zinc-500 max-w-xs font-headline text-sm tracking-wide">
            لغة برمجة تجريبية مبنية بمنطق عربي للمطورين والمتعلمين العرب.
          </p>
        </div>

        <div className="flex flex-col gap-3 text-sm text-zinc-400">
          <a
            href="https://github.com/adamgaafar/ArabicLang"
            target="_blank"
            rel="noreferrer"
            className="hover:text-white transition-colors"
          >
            GitHub Repository
          </a>

         
          <p className="text-zinc-500">Built by Adam Gaafar</p>
        </div>
      </div>
    </footer>
  )
}