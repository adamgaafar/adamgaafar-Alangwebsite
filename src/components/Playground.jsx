import { useState } from 'react'
import Icon from './Icon'

const starterCode = `عرف س = 50؛
عرف قائمة = [1, 2, 3]؛

اذا (س == 0) 
}
    اطبع("صفر")؛
{
    
وإلا

}
    اطبع("ليس صفر")؛
{

اطبع(قائمة)؛
اطبع(قائمة[1])؛`



const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001'

export default function Playground() {
  const [code, setCode] = useState(starterCode)
  const [logs, setLogs] = useState(['> بانتظار تنفيذ الكود...'])
  const [isRunning, setIsRunning] = useState(false)

  const runCode = async () => {
    setIsRunning(true)
    setLogs(['> جاري تنفيذ الكود...'])

    try {
      const res = await fetch(`${API_URL}/api/run`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ code }),
      })

      const data = await res.json()

      if (!res.ok) {
        setLogs([
          '> فشل التنفيذ',
          data.error || 'حدث خطأ غير متوقع',
        ])
        return
      }

      const outputLines =
        data.output && data.output.trim().length > 0
          ? data.output.trim().split('\n')
          : ['> تم التنفيذ بدون مخرجات']

      setLogs(outputLines)
    } catch (error) {
      setLogs([
        '> تعذر الاتصال بالخادم',
        error.message || 'حدث خطأ أثناء التنفيذ',
      ])
    } finally {
      setIsRunning(false)
    }
  }

  return (
    <section className="py-24 bg-background border-y border-white/5" id="playground">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-16">
          <label className="text-primary text-[10px] font-bold tracking-[0.3em] uppercase font-label">
            التجربة الحية
          </label>

          <h2 className="text-4xl md:text-5xl font-bold font-headline tracking-tighter mt-4">
            جرّب لغة عرب الآن
          </h2>

          <p className="text-on-surface-variant mt-4 max-w-2xl mx-auto">
            اكتب كود ArabicLang وشغّله مباشرة من المتصفح.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="syntax-editor bg-surface-container-highest rounded-t-xl overflow-hidden border-outline-variant/30">
            <div className="bg-surface-container-low px-6 py-4 flex flex-row-reverse justify-between items-center border-b border-outline-variant/10">
              <div className="flex flex-row-reverse gap-2">
                <div className="w-3 h-3 rounded-full bg-error-dim"></div>
                <div className="w-3 h-3 rounded-full bg-outline"></div>
                <div className="w-3 h-3 rounded-full bg-secondary-dim"></div>
              </div>

              <div className="flex items-center gap-4">
                <span className="text-xs font-mono text-zinc-500">playground.alam</span>

                <button
                  className="flex items-center gap-2 bg-primary/20 hover:bg-primary/30 text-primary px-4 py-1.5 rounded text-xs font-bold font-headline transition-all active:scale-95 border border-primary/30 disabled:opacity-60"
                  onClick={runCode}
                  disabled={isRunning}
                >
                  <Icon name="play_arrow" className="text-sm" />
                  {isRunning ? 'جاري التنفيذ...' : 'تنفيذ'}
                </button>
              </div>
            </div>

            <div className="flex h-[420px] bg-surface-container-highest">
              <div className="w-12 bg-surface-container-low/50 py-6 text-right px-3 text-zinc-600 font-mono text-sm border-l border-outline-variant/10 select-none">
                {Array.from({ length: Math.max(code.split('\n').length, 12) }, (_, i) => (
                  <div key={i}>{String(i + 1).padStart(2, '0')}</div>
                ))}
              </div>

             <textarea
  value={code}
  onChange={(e) => setCode(e.target.value)}
  dir="ltr"
  spellCheck={false}
  className="flex-grow p-6 font-mono text-base leading-relaxed bg-transparent text-white resize-none outline-none editor-scrollbar text-right"
  style={{ unicodeBidi: 'plaintext' }}
/>
            </div>
          </div>

          <div className="bg-black/80 rounded-b-xl border-x border-b border-outline-variant/30 p-6 font-mono text-sm shadow-2xl">
            <div className="flex items-center gap-2 mb-4 text-zinc-500 text-[10px] font-bold tracking-widest uppercase">
              <Icon name="terminal" className="text-sm" />
              مخرجات النظام
            </div>

            <div className="space-y-2 whitespace-pre-wrap">
              {logs.map((log, index) => (
                <div
                  key={index}
                  className={
                    log.includes('خطأ') || log.includes('فشل')
                      ? 'text-red-400'
                      : 'text-white'
                  }
                >
                  {log}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

