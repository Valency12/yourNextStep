import { useState } from "react"

type LazyImageProps = {
  src: string
  alt: string
  className?: string
  wrapperClassName?: string
  loading?: "lazy" | "eager"
}

export function LazyImage({
  src,
  alt,
  className = "",
  wrapperClassName = "",
  loading = "lazy",
}: LazyImageProps) {
  const [failed, setFailed] = useState(false)
  const [loaded, setLoaded] = useState(false)

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center bg-ink-elevated border border-line arch-grid ${wrapperClassName}`}
        role="img"
        aria-label={alt}
      >
        <span className="label-caps text-muted px-4 text-center">Imagen no disponible</span>
      </div>
    )
  }

  return (
    <div className={`relative overflow-hidden bg-ink-elevated ${wrapperClassName}`}>
      {!loaded && (
        <div className="absolute inset-0 arch-grid animate-pulse" aria-hidden />
      )}
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`${className} transition-opacity duration-700 ${loaded ? "opacity-100" : "opacity-0"}`}
      />
    </div>
  )
}
