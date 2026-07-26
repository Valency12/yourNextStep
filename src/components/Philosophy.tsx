import { motion } from "framer-motion"
import { philosophy } from "../data/content"
import { SectionLabel } from "./ui/SectionLabel"
import { WireframeHouse } from "./ui/WireframeHouse"
import { LazyImage } from "./ui/LazyImage"

const ease = [0.22, 1, 0.36, 1] as const

export function Philosophy() {
  return (
    <section id="estudio" className="relative py-24 md:py-32 border-t border-line overflow-hidden">
      <div className="absolute inset-0 arch-grid opacity-20 pointer-events-none" aria-hidden />

      <div className="relative mx-auto max-w-[1600px] px-5 md:px-8 lg:px-12">
        <SectionLabel number="02" label="Filosofía" className="mb-12 md:mb-16" />

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, ease }}
            className="lg:col-span-5 relative"
          >
            <div className="absolute inset-[12%] opacity-[0.12] mix-blend-lighten pointer-events-none">
              <LazyImage
                src={philosophy.planImage}
                alt=""
                wrapperClassName="h-full w-full"
                className="h-full w-full object-contain invert"
              />
            </div>
            <WireframeHouse />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, delay: 0.1, ease }}
            className="lg:col-span-7"
          >
            <h2 className="font-display font-medium text-[clamp(1.75rem,4vw,3.25rem)] leading-[1.1] tracking-tight text-balance">
              {philosophy.headline.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h2>

            <p className="mt-8 max-w-xl text-muted text-base md:text-lg leading-relaxed">
              {philosophy.body}
            </p>

            <a
              href="#contacto"
              className="mt-10 inline-flex items-center gap-3 border border-line px-7 py-3.5 label-caps text-paper hover:border-paper transition-colors duration-300"
            >
              {philosophy.cta}
            </a>

            <div className="mt-14 flex flex-wrap gap-8 label-caps text-muted">
              <div>
                <p className="text-warm-dim mb-1">Enfoque</p>
                <p className="text-soft">Sitio · Luz · Habitar</p>
              </div>
              <div className="w-px bg-line hidden sm:block" aria-hidden />
              <div>
                <p className="text-warm-dim mb-1">Escala</p>
                <p className="text-soft">Residencial · Comercial</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
