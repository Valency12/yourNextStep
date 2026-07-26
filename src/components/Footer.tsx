import { motion } from "framer-motion"
import { ArrowUp } from "lucide-react"
import { footer, studio } from "../data/content"

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-line bg-ink">
      <div className="mx-auto max-w-[1600px] px-5 md:px-8 lg:px-12 py-16 md:py-20">
        <div className="grid md:grid-cols-12 gap-12 md:gap-8">
          <div className="md:col-span-4">
            <img
              src={studio.logo}
              alt={studio.name}
              className="h-9 w-auto object-contain mb-6"
            />
            <p className="text-muted text-sm max-w-xs leading-relaxed">
              {studio.tagline}
            </p>
          </div>

          <div className="md:col-span-4 space-y-4">
            <p className="label-caps text-warm-dim mb-4">Contacto</p>
            <a
              href={`mailto:${studio.email}`}
              className="block text-soft hover:text-paper transition-colors"
            >
              {studio.email}
            </a>
            <a
              href={`tel:${studio.phone.replace(/\s/g, "")}`}
              className="block text-soft hover:text-paper transition-colors"
            >
              {studio.phone}
            </a>
            <p className="text-muted">{studio.location}</p>
          </div>

          <div className="md:col-span-3 space-y-4">
            <p className="label-caps text-warm-dim mb-4">Redes</p>
            <a
              href={studio.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="block label-caps text-soft hover:text-paper transition-colors"
            >
              Instagram
            </a>
            <a
              href={studio.behanceUrl}
              target="_blank"
              rel="noreferrer"
              className="block label-caps text-soft hover:text-paper transition-colors"
            >
              Behance
            </a>
          </div>

          <div className="md:col-span-1 flex md:justify-end items-start">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Volver arriba"
              className="w-12 h-12 border border-line flex items-center justify-center text-soft hover:border-paper hover:text-paper transition-colors"
            >
              <ArrowUp size={16} strokeWidth={1.5} />
            </button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 pt-8 border-t border-line flex flex-col md:flex-row md:items-end md:justify-between gap-6"
        >
          <p className="text-xs text-muted max-w-2xl leading-relaxed">
            {footer.note}
          </p>
          <p className="label-caps text-[10px] text-muted shrink-0">
            © {year} {studio.name}
          </p>
        </motion.div>
      </div>
    </footer>
  )
}
