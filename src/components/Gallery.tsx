import { useRef } from "react"
import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { gallery, studio } from "../data/content"
import { SectionLabel } from "./ui/SectionLabel"
import { LazyImage } from "./ui/LazyImage"

const ease = [0.22, 1, 0.36, 1] as const

export function Gallery() {
  const scrollerRef = useRef<HTMLDivElement>(null)

  return (
    <section id="galeria" className="relative py-24 md:py-32 border-t border-line">
      <div className="mx-auto max-w-[1600px] px-5 md:px-8 lg:px-12 mb-12 md:mb-16">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <div>
            <SectionLabel number="05" label="Instagram" className="mb-6" />
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, ease }}
              className="font-display font-medium text-[clamp(1.85rem,4.5vw,3.75rem)] leading-[1.02] tracking-tight"
            >
              ENCONTRAR INSPIRACIÓN
              <br />
              EN CADA DETALLE.
            </motion.h2>
          </div>

          <a
            href={studio.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 label-caps text-soft hover:text-paper transition-colors group shrink-0"
          >
            Síguenos en Instagram
            <span className="w-10 h-10 border border-line flex items-center justify-center group-hover:border-paper transition-colors">
              <ArrowUpRight size={16} strokeWidth={1.5} />
            </span>
          </a>
        </div>
        <p className="mt-4 label-caps text-muted">{studio.instagram}</p>
      </div>

      <div
        ref={scrollerRef}
        className="flex gap-3 md:gap-4 overflow-x-auto hide-scrollbar snap-x snap-mandatory px-5 md:px-8 lg:px-12"
      >
        {gallery.map((item, i) => (
          <motion.figure
            key={item.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: i * 0.05, ease }}
            className="group relative shrink-0 w-[70vw] sm:w-[40vw] md:w-[28vw] lg:w-[18vw] aspect-[4/5] snap-start border border-line overflow-hidden"
          >
            <LazyImage
              src={item.image}
              alt={item.label}
              wrapperClassName="absolute inset-0 h-full w-full"
              className="h-full w-full object-cover transition-transform duration-[1000ms] ease-out group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-ink/20 group-hover:bg-ink/40 transition-colors duration-500" />
            <figcaption className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
              <span className="label-caps text-white/80">{item.label}</span>
              <span className="label-caps text-white/45">{item.id}</span>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  )
}
