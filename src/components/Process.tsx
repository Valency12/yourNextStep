import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { process } from "../data/content"
import { SectionLabel } from "./ui/SectionLabel"

const ease = [0.22, 1, 0.36, 1] as const

export function Process() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 50%"],
  })
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section
      id="proceso"
      ref={ref}
      className="relative py-24 md:py-32 border-t border-line overflow-hidden"
    >
      <div className="mx-auto max-w-[1600px] px-5 md:px-8 lg:px-12">
        <SectionLabel number="04" label="Metodología" className="mb-6" />
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease }}
          className="font-display font-medium text-[clamp(2.25rem,5vw,4.5rem)] leading-[0.95] tracking-tight mb-14 md:mb-20"
        >
          PROCESO
        </motion.h2>

        {/* Desktop timeline */}
        <div className="relative hidden md:block">
          <div className="absolute top-5 left-0 right-0 h-px bg-line" aria-hidden />
          <motion.div
            style={{ scaleX: lineScale, transformOrigin: "left center" }}
            className="absolute top-5 left-0 right-0 h-px bg-warm-dim"
            aria-hidden
          />

          <ol className="grid grid-cols-5 gap-4">
            {process.map((step, i) => (
              <motion.li
                key={step.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08, ease }}
                className="relative pt-12"
              >
                <div className="absolute top-2.5 left-0 w-5 h-5 -translate-y-1/2 rounded-full border border-paper bg-ink flex items-center justify-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-paper" />
                </div>
                <p className="label-caps text-warm-dim mb-3">{step.id}</p>
                <h3 className="font-display text-xl tracking-tight text-paper mb-3">
                  {step.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed max-w-[200px]">
                  {step.description}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>

        {/* Mobile vertical timeline */}
        <ol className="md:hidden relative border-l border-line ml-2 space-y-10">
          {process.map((step, i) => (
            <motion.li
              key={step.id}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.05, ease }}
              className="relative pl-8"
            >
              <span className="absolute left-0 top-1.5 -translate-x-1/2 w-3 h-3 rounded-full border border-paper bg-ink" />
              <p className="label-caps text-warm-dim mb-2">{step.id}</p>
              <h3 className="font-display text-xl text-paper mb-2">{step.title}</h3>
              <p className="text-sm text-muted leading-relaxed">{step.description}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
