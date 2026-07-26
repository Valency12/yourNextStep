import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { services } from "../data/content"
import { SectionLabel } from "./ui/SectionLabel"

const ease = [0.22, 1, 0.36, 1] as const

export function Services() {
  const [active, setActive] = useState<string | null>(null)

  return (
    <section id="servicios" className="relative py-24 md:py-32 border-t border-line">
      <div className="mx-auto max-w-[1600px] px-5 md:px-8 lg:px-12">
        <SectionLabel number="03" label="Oferta" className="mb-6" />
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease }}
          className="font-display font-medium text-[clamp(2.25rem,5vw,4.5rem)] leading-[0.95] tracking-tight mb-14 md:mb-20"
        >
          SERVICIOS
        </motion.h2>

        <ul className="border-t border-line">
          {services.map((service, i) => {
            const isActive = active === service.id
            return (
              <motion.li
                key={service.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.55, delay: i * 0.05, ease }}
                onMouseEnter={() => setActive(service.id)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(service.id)}
                onBlur={() => setActive(null)}
                className="group relative border-b border-line"
              >
                <a
                  href="#contacto"
                  className="grid grid-cols-[auto_1fr_auto] md:grid-cols-[7rem_1fr_auto] items-start md:items-center gap-4 md:gap-8 py-6 md:py-8 outline-none"
                >
                  <span
                    className={`font-display text-3xl md:text-5xl font-light tracking-tight transition-all duration-500 ${
                      isActive
                        ? "text-paper translate-x-2"
                        : "text-muted/50"
                    }`}
                  >
                    {service.id}
                  </span>

                  <div className="min-w-0">
                    <div className="flex items-center gap-4">
                      <h3
                        className={`font-display text-lg md:text-2xl tracking-tight transition-colors duration-300 ${
                          isActive ? "text-paper" : "text-soft"
                        }`}
                      >
                        {service.title}
                      </h3>
                      <span
                        className={`hidden md:block h-px flex-1 max-w-0 group-hover:max-w-32 bg-line transition-all duration-500 ${
                          isActive ? "max-w-32 bg-warm-dim" : ""
                        }`}
                        aria-hidden
                      />
                    </div>
                    <AnimatePresence>
                      {isActive && (
                        <motion.p
                          initial={{ opacity: 0, height: 0, marginTop: 0 }}
                          animate={{ opacity: 1, height: "auto", marginTop: 12 }}
                          exit={{ opacity: 0, height: 0, marginTop: 0 }}
                          transition={{ duration: 0.35, ease }}
                          className="text-muted text-sm md:text-base max-w-xl overflow-hidden"
                        >
                          {service.description}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>

                  <span className="label-caps text-muted group-hover:text-paper transition-colors pt-2 md:pt-0">
                    Ver más
                  </span>
                </a>

                {/* Vertical divider accent on desktop */}
                <span
                  className={`pointer-events-none absolute left-[6.5rem] top-0 bottom-0 w-px bg-line transition-opacity duration-300 hidden md:block ${
                    isActive ? "opacity-100" : "opacity-0"
                  }`}
                  aria-hidden
                />
              </motion.li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
