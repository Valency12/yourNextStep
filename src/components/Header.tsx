import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Menu, X } from "lucide-react"
import { nav, studio } from "../data/content"

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 inset-x-0 z-50 transition-colors duration-500 ${
          scrolled || open
            ? "bg-ink/90 border-b border-line backdrop-blur-sm"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="mx-auto max-w-[1600px] px-5 md:px-8 lg:px-12 h-[72px] md:h-20 flex items-center justify-between gap-6">
          <a href="#inicio" className="relative z-50 shrink-0" aria-label={studio.name}>
            <img
              src={studio.logo}
              alt={studio.name}
              className="h-8 md:h-9 w-auto object-contain"
            />
          </a>

          <nav className="hidden lg:flex items-center gap-8 xl:gap-10" aria-label="Principal">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="label-caps text-soft/80 hover:text-paper transition-colors duration-300"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#contacto"
              className="hidden sm:inline-flex items-center border border-paper/80 px-5 py-2.5 label-caps text-paper hover:bg-paper hover:text-ink transition-colors duration-300"
            >
              Iniciar proyecto
            </a>
            <button
              type="button"
              className="lg:hidden relative z-50 w-11 h-11 flex items-center justify-center border border-line text-paper"
              aria-label={open ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-40 bg-ink lg:hidden"
          >
            <div className="arch-grid absolute inset-0 opacity-50" aria-hidden />
            <nav
              className="relative h-full flex flex-col justify-center px-8 gap-2"
              aria-label="Móvil"
            >
              {nav.map((item, i) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={close}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 * i + 0.1, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="font-display text-3xl sm:text-4xl tracking-tight text-paper py-3 border-b border-line"
                >
                  <span className="label-caps text-muted mr-4">{String(i + 1).padStart(2, "0")}</span>
                  {item.label}
                </motion.a>
              ))}
              <motion.a
                href="#contacto"
                onClick={close}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-10 inline-flex w-fit border border-paper px-6 py-3 label-caps text-paper"
              >
                Iniciar proyecto
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
