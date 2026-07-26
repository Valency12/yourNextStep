import { useRef } from "react"
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { projects } from "../data/content"
import { SectionLabel } from "./ui/SectionLabel"
import { LazyImage } from "./ui/LazyImage"

const ease = [0.22, 1, 0.36, 1] as const

function ProjectCard({
  project,
}: {
  project: (typeof projects)[number]
}) {
  const ref = useRef<HTMLElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 120, damping: 20 })
  const springY = useSpring(y, { stiffness: 120, damping: 20 })
  const rotateX = useTransform(springY, [-40, 40], [1.5, -1.5])
  const rotateY = useTransform(springX, [-40, 40], [-1.5, 1.5])

  const onMove = (e: { clientX: number; clientY: number }) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    x.set(e.clientX - rect.left - rect.width / 2)
    y.set(e.clientY - rect.top - rect.height / 2)
  }

  const onLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.article
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      className="group relative shrink-0 w-[72vw] sm:w-[46vw] lg:w-[22vw] min-w-[240px] max-w-[340px] snap-start"
    >
      <div className="relative aspect-[3/4] overflow-hidden border border-line bg-ink-elevated">
        <LazyImage
          src={project.image}
          alt={project.name}
          wrapperClassName="absolute inset-0 h-full w-full"
          className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-ink/35 group-hover:bg-ink/50 transition-colors duration-500" />

        <div className="absolute top-4 left-4 flex items-center gap-2">
          <span className="label-caps text-white/70">{project.id}</span>
          <span className="h-px w-6 bg-white/30" aria-hidden />
        </div>

        <div className="absolute inset-x-0 bottom-0 p-5 translate-y-2 opacity-90 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
          <p className="label-caps text-white/55 mb-2">{project.type}</p>
          <h3 className="font-display text-xl md:text-2xl text-paper tracking-tight">
            {project.name}
          </h3>
          <div className="mt-3 flex items-center justify-between gap-3 border-t border-white/15 pt-3">
            <span className="label-caps text-[10px] text-white/50">{project.location}</span>
            <span className="label-caps text-[10px] text-white/50">{project.year}</span>
          </div>
        </div>
      </div>
    </motion.article>
  )
}

export function FeaturedProjects() {
  const scrollerRef = useRef<HTMLDivElement>(null)

  const scrollBy = (dir: -1 | 1) => {
    const el = scrollerRef.current
    if (!el) return
    const amount = el.clientWidth * 0.55
    el.scrollBy({ left: dir * amount, behavior: "smooth" })
  }

  return (
    <section id="proyectos" className="relative py-24 md:py-32 border-t border-line">
      <div className="mx-auto max-w-[1600px] px-5 md:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-12 md:mb-16">
          <div>
            <SectionLabel number="01" label="Portafolio" className="mb-6" />
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, ease }}
              className="font-display font-medium text-[clamp(2.25rem,5vw,4.5rem)] leading-[0.95] tracking-tight"
            >
              PROYECTOS
              <br />
              DESTACADOS
            </motion.h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollBy(-1)}
              aria-label="Proyectos anteriores"
              className="w-12 h-12 border border-line flex items-center justify-center text-soft hover:border-paper hover:text-paper transition-colors"
            >
              <ArrowLeft size={16} strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={() => scrollBy(1)}
              aria-label="Proyectos siguientes"
              className="w-12 h-12 border border-line flex items-center justify-center text-soft hover:border-paper hover:text-paper transition-colors"
            >
              <ArrowRight size={16} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={scrollerRef}
        className="flex gap-4 md:gap-5 overflow-x-auto hide-scrollbar snap-x snap-mandatory px-5 md:px-8 lg:px-12 pb-4 cursor-grab active:cursor-grabbing"
        style={{ scrollPaddingInline: "1.25rem" }}
      >
        {projects.map((project, i) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.7, delay: i * 0.06, ease }}
          >
            <ProjectCard project={project} />
          </motion.div>
        ))}
      </div>

      <div className="mx-auto max-w-[1600px] px-5 md:px-8 lg:px-12 mt-12">
        <a
          href="#galeria"
          className="inline-flex items-center gap-3 label-caps text-soft hover:text-paper transition-colors group"
        >
          Ver todos los proyectos
          <span className="w-10 h-px bg-line group-hover:bg-paper group-hover:w-16 transition-all duration-500" />
        </a>
      </div>
    </section>
  )
}
