/**
 * M+C / STUDIO — Editable site content
 * Update names, locations, links and copy here without touching components.
 */

import { asset } from "../lib/asset"

export const studio = {
  name: "M+C / STUDIO",
  logo: asset("images/logo.png"),
  tagline: "Diseño arquitectónico que equilibra estética, función y contexto.",
  email: "hola@mcstudio.mx",
  phone: "+52 81 0000 0000",
  location: "Monterrey, N.L.",
  instagram: "@mcstudio",
  instagramUrl: "https://instagram.com/",
  behanceUrl: "https://behance.net/",
  whatsappUrl: "https://wa.me/528100000000",
}

export const nav = [
  { label: "Proyectos", href: "#proyectos" },
  { label: "Servicios", href: "#servicios" },
  { label: "Estudio", href: "#estudio" },
  { label: "Proceso", href: "#proceso" },
  { label: "Contacto", href: "#contacto" },
]

export const hero = {
  headline: ["ESPACIOS", "CON INTENCIÓN."],
  supporting: "Diseño arquitectónico que equilibra estética, función y contexto.",
  categories: "RESIDENCIAL / COMERCIAL / INTERIORISMO",
  image: asset("images/projects/casa-bosques.png"),
  imageAlt: "Residencia contemporánea con volumen de madera y espejo de agua",
  projectNumber: "01",
  coordinates: "25°41' N  —  100°19' W",
  measurement: "12.40 m",
}

export const projects = [
  {
    id: "01",
    name: "Casa Altazano",
    type: "Residencial",
    location: "Monterrey, N.L.",
    year: "2024",
    image: asset("images/projects/casa-altazano.png"),
  },
  {
    id: "02",
    name: "Departamento Cumbres",
    type: "Interiorismo",
    location: "San Pedro, N.L.",
    year: "2024",
    image: asset("images/projects/dept-cumbres.png"),
  },
  {
    id: "03",
    name: "Oficinas Next",
    type: "Comercial",
    location: "Monterrey, N.L.",
    year: "2023",
    image: asset("images/projects/interior-lounge.png"),
  },
  {
    id: "04",
    name: "Casa Bosques",
    type: "Residencial",
    location: "Zona Sur, N.L.",
    year: "2023",
    image: asset("images/projects/casa-bosques.png"),
  },
  {
    id: "05",
    name: "Casa Cumbres",
    type: "Residencial",
    location: "Cumbres, N.L.",
    year: "2024",
    image: asset("images/projects/casa-cumbres.png"),
  },
  {
    id: "06",
    name: "Casa V",
    type: "Residencial",
    location: "Monterrey, N.L.",
    year: "2023",
    image: asset("images/projects/casa-v.png"),
  },
]

export const philosophy = {
  headline: ["NO DISEÑAMOS ESPACIOS AISLADOS.", "DISEÑAMOS EXPERIENCIAS."],
  body: "Cada proyecto nace del entendimiento profundo del cliente, del lugar y de las necesidades reales de quienes lo habitarán. Diseñamos con propósito, cuidando cada detalle desde el concepto hasta la construcción.",
  cta: "Conoce el estudio",
  planImage: asset("images/plans/planta-baja.png"),
}

export const services = [
  {
    id: "01",
    title: "Arquitectura residencial",
    description:
      "Viviendas contemporáneas pensadas desde el sitio, la luz y la vida cotidiana.",
  },
  {
    id: "02",
    title: "Arquitectura comercial",
    description:
      "Espacios de trabajo y marca con identidad clara y operación eficiente.",
  },
  {
    id: "03",
    title: "Remodelación y ampliaciones",
    description:
      "Intervenciones precisas que respetan lo existente y elevan lo posible.",
  },
  {
    id: "04",
    title: "Diseño interior",
    description:
      "Materialidad, mobiliario y atmósfera alineados a cada proyecto.",
  },
  {
    id: "05",
    title: "Modelado y visualización 3D",
    description:
      "Representaciones técnicas y atmosféricas para decidir con claridad.",
  },
  {
    id: "06",
    title: "Supervisión de obra",
    description:
      "Acompañamiento en sitio para cuidar intención, calidad y detalle.",
  },
]

export const process = [
  {
    id: "01",
    title: "Brief",
    description: "Escucha, contexto y definición de objetivos del proyecto.",
  },
  {
    id: "02",
    title: "Concepto",
    description: "Ideas espaciales, volumetría y dirección estética inicial.",
  },
  {
    id: "03",
    title: "Desarrollo",
    description: "Afinación de planta, materialidad y soluciones técnicas.",
  },
  {
    id: "04",
    title: "Documentación",
    description: "Planos, detalles y especificaciones para ejecución.",
  },
  {
    id: "05",
    title: "Ejecución",
    description: "Seguimiento en obra hasta la entrega del espacio.",
  },
]

export const gallery = [
  {
    id: "01",
    label: "Cocina",
    image: asset("images/gallery/kitchen.png"),
  },
  {
    id: "02",
    label: "Estar",
    image: asset("images/gallery/living.png"),
  },
  {
    id: "03",
    label: "Comedor",
    image: asset("images/gallery/dining.png"),
  },
  {
    id: "04",
    label: "Terraza",
    image: asset("images/gallery/terrace-view.png"),
  },
  {
    id: "05",
    label: "Exterior",
    image: asset("images/gallery/exterior-wood.png"),
  },
  {
    id: "06",
    label: "Fachada",
    image: asset("images/gallery/exterior-dusk.png"),
  },
]

export const cta = {
  headline: ["TU PRÓXIMO ESPACIO", "COMIENZA CON UNA CONVERSACIÓN."],
  primary: "Agenda una asesoría",
  secondary: "Escribir por WhatsApp",
}

export const footer = {
  note: "Propuesta conceptual por Valency Design. El diseño final se adapta completamente a la identidad, contenido y proyectos del estudio.",
}
