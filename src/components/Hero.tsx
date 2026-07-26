import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { ArrowDown } from "lucide-react"
import { hero } from "../data/content"
import { LazyImage } from "./ui/LazyImage"
import { BlueprintOverlay } from "./ui/BlueprintOverlay"

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.12])
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 80])
  const textOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  return (
    <section
      id="inicio"
      ref={ref}
      className="relative min-h-[100svh] flex flex-col justify-end lg:justify-center pt-28 pb-16 lg:pb-0 overflow-hidden"
    >
      <div className="absolute inset-0 arch-grid opacity-30 pointer-events-none" aria-hidden />

      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-5 md:px-8 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-end lg:items-center min-h-[calc(100svh-7rem)]">
          {/* Text */}
          <motion.div style={{ opacity: textOpacity }} className="lg:col-span-5 xl:col-span-5 order-1">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35, ease }}
              className="label-caps text-warm-dim mb-8"
            >
              {hero.categories}
            </motion.p>

            <h1 className="font-display font-medium leading-[0.92] tracking-tight text-[clamp(2.75rem,8vw,6.5rem)] text-paper">
              {hero.headline.map((line, i) => (
                <span key={line} className="block overflow-hidden">
                  <motion.span
                    className="block"
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.9, delay: 0.4 + i * 0.12, ease }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.75, ease }}
              className="mt-8 max-w-md text-muted text-base md:text-lg leading-relaxed"
            >
              {hero.supporting}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.95, ease }}
              className="mt-10 flex flex-wrap gap-3"
            >
              <a
                href="#proyectos"
                className="inline-flex items-center justify-center bg-paper text-ink px-7 py-3.5 label-caps hover:bg-soft transition-colors duration-300"
              >
                Explorar proyectos
              </a>
              <a
                href="#contacto"
                className="inline-flex items-center justify-center border border-line px-7 py-3.5 label-caps text-paper hover:border-paper transition-colors duration-300"
              >
                Cotizar proyecto
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.3, duration: 0.8 }}
              className="mt-14 hidden lg:flex items-center gap-3 text-muted"
            >
              <motion.span
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                className="inline-flex"
              >
                <ArrowDown size={14} strokeWidth={1.5} />
              </motion.span>
              <span className="label-caps text-[10px]">Deslizar</span>
            </motion.div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4, delay: 0.25, ease }}
            className="lg:col-span-7 xl:col-span-7 order-2 relative"
          >
            <div className="relative aspect-[4/5] sm:aspect-[5/6] lg:aspect-[4/5] xl:aspect-[5/6] max-h-[72vh] w-full ml-auto overflow-hidden border border-line">
              <motion.div style={{ scale: imageScale, y: imageY }} className="absolute inset-0">
                <LazyImage
                  src={hero.image}
                  alt={hero.imageAlt}
                  loading="eager"
                  wrapperClassName="absolute inset-0 h-full w-full"
                  className="h-full w-full object-cover"
                />
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-ink/20 pointer-events-none" />
              <BlueprintOverlay
                measurement={hero.measurement}
                coordinates={hero.coordinates}
                projectNumber={hero.projectNumber}
              />
            </div>

            {/* Side annotation */}
            <div className="hidden xl:block absolute -left-6 top-8 bottom-8 w-px bg-line" aria-hidden />
            <p className="hidden xl:block absolute -left-5 top-1/2 -translate-y-1/2 -rotate-90 origin-left label-caps text-[10px] text-muted whitespace-nowrap">
              M+C  /  SECCIÓN  A-A
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
