import { Link } from 'react-router-dom'
import Icon from './Icon'

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-[#0e0e0e]/80 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-4">
        
        <Link to="/" className="text-xl font-bold text-white font-headline">
          لغة عرب
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link to="/docs" className="text-zinc-400 hover:text-white">
            الوثائق
          </Link>

          <Link to="/playground" className="text-zinc-400 hover:text-white">
            جرب الآن
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <Icon name="code" className="text-zinc-400" />

          <a
            href="https://github.com/adamgaafar/ArabicLang"
            target="_blank"
            rel="noreferrer"
            className="bg-primary px-4 py-2 rounded text-black font-bold"
          >
            GitHub
          </a>
        </div>
      </div>
    </nav>
  )
}