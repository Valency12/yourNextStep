import { motion } from "framer-motion"
import { cta, studio } from "../data/content"
import { SectionLabel } from "./ui/SectionLabel"

const ease = [0.22, 1, 0.36, 1] as const

export function CTA() {
  return (
    <section
      id="contacto"
      className="relative py-28 md:py-40 border-t border-line overflow-hidden"
    >
      <div className="absolute inset-0 arch-grid-dense opacity-40" aria-hidden />
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 30%, #b8a99a 0%, transparent 45%), radial-gradient(circle at 80% 70%, #8a8a8a 0%, transparent 40%)",
        }}
        aria-hidden
      />

      {/* Animated construction lines */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease }}
        className="absolute top-16 left-8 right-8 h-px bg-line origin-left"
        aria-hidden
      />
      <motion.div
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, delay: 0.2, ease }}
        className="absolute top-16 bottom-16 left-8 w-px bg-line origin-top hidden md:block"
        aria-hidden
      />

      <div className="relative mx-auto max-w-[1600px] px-5 md:px-8 lg:px-12 text-center">
        <SectionLabel number="06" label="Contacto" className="mb-10 justify-center" />

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.9, ease }}
          className="font-display font-medium text-[clamp(2rem,6vw,5rem)] leading-[1.02] tracking-tight text-balance max-w-5xl mx-auto"
        >
          {cta.headline.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15, ease }}
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <a
            href={`mailto:${studio.email}`}
            className="inline-flex items-center justify-center w-full sm:w-auto bg-paper text-ink px-8 py-4 label-caps hover:bg-soft transition-colors"
          >
            {cta.primary}
          </a>
          <a
            href={studio.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center w-full sm:w-auto border border-line px-8 py-4 label-caps text-paper hover:border-paper transition-colors"
          >
            {cta.secondary}
          </a>
        </motion.div>
      </div>
    </section>
  )
}
