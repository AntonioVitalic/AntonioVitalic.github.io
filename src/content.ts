export type Lang = 'es' | 'en'
export type Text = string | Readonly<Record<Lang, string>>

export const links = {
  github: 'https://github.com/AntonioVitalic',
  linkedin: 'https://www.linkedin.com/in/antonio-vitalic-b7a5471a0/',
  // The easter eggs open this page, the joke that this site used to show.
  secret: 'https://users.dcc.uchile.cl/~avitalic/',
} as const

export const email = 'antonio.vitalic@ug.uchile.cl'

/** Public CVs, without ID number or phone. */
export const cv: Readonly<Record<Lang, string>> = {
  es: '/cv/CV_Antonio_Vitalic.pdf',
  en: '/cv/Resume_Antonio_Vitalic.pdf',
}

export const intro: Text = {
  es: 'Ingeniero Civil en Computación y Licenciado en Ciencias, mención en Astronomía, de la Universidad de Chile. Desarrollo aplicaciones web con Python, Django, React y Next.js.',
  en: 'Computer Science Engineer with a B.Sc. in Astronomy from Universidad de Chile. I build web applications with Python, Django, React, and Next.js.',
}

export const nav: { id: string; label: Text }[] = [
  { id: 'projects', label: { es: 'Proyectos', en: 'Projects' } },
  { id: 'experience', label: { es: 'Experiencia', en: 'Experience' } },
  { id: 'background', label: { es: 'Formación', en: 'Background' } },
  { id: 'contact', label: { es: 'Contacto', en: 'Contact' } },
]

/* Technologies placed as stars. x and y are percentages; `at` keeps labels clear of the lines. */
export const stars = {
  python: { label: 'Python', x: 15, y: 22, at: 'top' },
  django: { label: 'Django', x: 38, y: 40, at: 'top' },
  react: { label: 'React', x: 63, y: 26, at: 'top' },
  next: { label: 'Next.js', x: 86, y: 16, at: 'top' },
  typescript: { label: 'TypeScript', x: 83, y: 46, at: 'bottom' },
  vue: { label: 'Vue', x: 61, y: 57, at: 'bottom' },
  postgres: { label: 'PostgreSQL', x: 17, y: 62, at: 'right' },
  aws: { label: 'AWS', x: 13, y: 84, at: 'bottom' },
  neo4j: { label: 'Neo4j', x: 47, y: 80, at: 'bottom' },
  docker: { label: 'Docker', x: 80, y: 78, at: 'bottom' },
} as const

export type Star = keyof typeof stars
type Edge = readonly [Star, Star]

export const constellations: { id: string; label: Text; edges: readonly Edge[] }[] = [
  {
    id: 'mapa',
    label: 'MAPA',
    edges: [['python', 'django'], ['django', 'react'], ['react', 'typescript'], ['django', 'neo4j'], ['neo4j', 'docker']],
  },
  {
    id: 'cenia',
    label: 'CENIA',
    edges: [['python', 'django'], ['django', 'react'], ['react', 'vue'], ['django', 'postgres'], ['postgres', 'aws']],
  },
  {
    id: 'conergie',
    label: 'Conergie',
    edges: [['python', 'django'], ['django', 'react'], ['react', 'next'], ['django', 'postgres'], ['postgres', 'aws']],
  },
]

export const mapa = {
  meta: { es: 'Memoria de título, 2025', en: 'Thesis project, 2025' },
  title: 'Inventario MAPA',
  body: {
    es: 'Plataforma web que centraliza el inventario del Museo de Arte Popular Americano y su documentación digital. Antes se gestionaba en Excel. La desarrollé desde cero junto al museo, que validó la solución.',
    en: "A web platform that brings together the Museo de Arte Popular Americano's inventory and its digital documentation, previously managed in Excel. I built it from scratch with the museum, which validated the solution.",
  },
  points: [
    { es: 'Grafo de conocimiento que relaciona piezas, autores y colecciones.', en: 'Knowledge graph connecting pieces, authors, and collections.' },
    { es: 'Carga masiva desde Excel y asociación automática de imágenes.', en: 'Bulk import from Excel with automatic image matching.' },
    { es: 'Nota final: 7,0.', en: 'Final grade: 7.0 out of 7.0.' },
  ],
  stack: ['Django REST', 'React', 'TypeScript', 'Neo4j', 'Docker'],
  href: 'https://github.com/AntonioVitalic/InventarioMAPA',
  link: { es: 'Código de Inventario MAPA', en: 'Inventario MAPA code' },
}

export const cenia = {
  meta: { es: 'Proyecto en equipo con cliente real, 2025', en: 'Team project with a real client, 2025' },
  title: { es: 'Gestión de horas para CENIA', en: 'Staff-hour management for CENIA' },
  body: {
    es: 'Plataforma para gestionar y optimizar la asignación de horas-hombre en proyectos del Centro Nacional de Inteligencia Artificial, desarrollada en el curso Proyecto de Software. Incluye dashboards interactivos, confirmación semanal de asignaciones y descuento automático en centros de costos.',
    en: "A platform to manage and optimize staff-hour assignments across projects at Chile's National Center for Artificial Intelligence, built in our Software Project course. It includes interactive dashboards, weekly assignment confirmation, and automatic cost center deductions.",
  },
  stack: ['Django REST', 'React', 'Vue', 'PostgreSQL', 'AWS'],
}

export const beauchef = {
  meta: { es: 'Curso de Ingeniería de Software, 2024', en: 'Software Engineering course, 2024' },
  title: { es: 'Reseñas Salas Beauchef', en: 'Beauchef Room Reviews' },
  body: {
    es: 'Aplicación web para que estudiantes de la Facultad de Ciencias Físicas y Matemáticas de la Universidad de Chile reseñen salas de estudio. Incluye calificaciones, filtros por edificio y un foro.',
    en: "A web application for students at Universidad de Chile's Faculty of Physical and Mathematical Sciences to review study rooms. It includes ratings, building filters, and a forum.",
  },
  stack: ['Python', 'Django', 'JavaScript', 'MySQL'],
  href: 'https://github.com/AntonioVitalic/ResenasSalasBeauchef---Proyecto-de-Ingenieria-de-Software',
  link: { es: 'Código de Reseñas Salas Beauchef', en: 'Beauchef Room Reviews code' },
}

export const mandelbrot = {
  meta: { es: 'Proyecto personal', en: 'Personal project' },
  title: { es: 'Mandelbrot en Wii', en: 'Mandelbrot on Wii' },
  body: {
    es: 'Aplicación que dibuja el conjunto de Mandelbrot en tiempo real. Con el control se puede mover la vista, acercarla, alejarla y cambiar el nivel de detalle.',
    en: 'An application that renders the Mandelbrot set in real time. Use the remote to move around, zoom in or out, and change the level of detail.',
  },
  alt: { es: 'Conjunto de Mandelbrot en el emulador Dolphin', en: 'Mandelbrot set running in the Dolphin emulator' },
  stack: ['C', 'libogc', 'devkitPro'],
  href: 'https://github.com/AntonioVitalic/Mandelbrot_Set_Grapher_Wii',
  link: { es: 'Código de Mandelbrot en Wii', en: 'Mandelbrot on Wii code' },
}

export type Project = {
  id: string
  meta: Text
  title: Text
  body: Text
  points?: readonly Text[]
  stack: readonly string[]
  href?: string
  link?: Text
}

/* Both modes read this list, so they always show the same projects. */
export const projects: readonly Project[] = [
  { id: 'mapa', ...mapa },
  { id: 'cenia', ...cenia },
  { id: 'beauchef', ...beauchef },
  { id: 'mandelbrot', ...mandelbrot },
]

export const jobs: { when: Text; role: Text; org: string; href: string; body?: Text; result?: { value: string; label: Text } }[] = [
  {
    when: { es: 'Mar. – nov. 2026', en: 'Mar – Nov 2026' },
    role: 'Full Stack Developer',
    org: 'Conergie',
    href: 'https://www.conergie.cl',
    body: {
      es: 'Desarrollé nuevas funcionalidades y mejoré vistas para usuarios en una plataforma web para cotizar contratos de suministro eléctrico. También implementé un prompt de IA para automatizar la lectura de documentos.',
      en: 'Developed new features and improved user-facing views on a web platform for quoting electricity supply contracts. Also implemented an AI prompt to automate document reading.',
    },
  },
  {
    when: { es: 'Feb. 2026', en: 'Feb 2026' },
    role: { es: 'Consultoría Full Stack', en: 'Full Stack Consulting' },
    org: 'Maquintel Robotic Services',
    href: 'https://www.maquintel.com/',
  },
  {
    when: { es: 'Ene. – feb. 2025', en: 'Jan – Feb 2025' },
    role: { es: 'Práctica como Software Engineer', en: 'Software Engineer Intern' },
    org: 'Haulmer',
    href: 'https://www.haulmer.com/',
    body: {
      es: 'Migré 30 endpoints de PHP Laravel a ASP.NET (C#). En promedio, quedaron 10 veces más rápidos. También los documenté en Swagger.',
      en: 'Migrated 30 endpoints from PHP Laravel to ASP.NET (C#), making them 10 times faster on average, and documented them in Swagger.',
    },
    result: { value: '10×', label: { es: 'más rápidos en promedio', en: 'faster on average' } },
  },
  {
    when: { es: 'Ene. – feb. 2024', en: 'Jan – Feb 2024' },
    role: { es: 'Práctica como Software Engineer', en: 'Software Engineer Intern' },
    org: 'Pricemaker',
    href: 'https://pricemaker.io/',
    body: {
      es: 'Participé en la estandarización y modularización de la plataforma web, y en la gestión y migración de bases de datos. También desarrollé un chatbot con la API de OpenAI.',
      en: 'Helped standardize and modularize the web platform, and manage and migrate databases. Also developed a chatbot using the OpenAI API.',
    },
  },
]

export const education: { when: string; title: Text; org: string; note?: Text }[] = [
  {
    when: '2025 – 2026',
    title: { es: 'Diplomado en IA Generativa y Modelos de Lenguaje', en: 'Diploma in Generative AI and Language Models' },
    org: 'CENIA',
  },
  {
    when: '2018 – 2025',
    title: { es: 'Ingeniería Civil en Computación', en: 'Computer Science Engineering' },
    org: 'Universidad de Chile',
    note: { es: 'Alumno destacado en 2023', en: 'Outstanding Student in 2023' },
  },
  {
    when: '2018 – 2022',
    title: { es: 'Licenciatura en Ciencias, mención en Astronomía', en: 'B.Sc. in Astronomy' },
    org: 'Universidad de Chile',
  },
]

export const skills: { title: Text; items: Text }[] = [
  { title: 'Backend', items: 'Python, Django, Django REST, Flask' },
  { title: 'Frontend', items: 'React, Next.js, TypeScript, Tailwind CSS' },
  { title: { es: 'Datos', en: 'Data' }, items: 'PostgreSQL, MySQL, Neo4j' },
  { title: { es: 'IA', en: 'AI' }, items: { es: 'API de OpenAI, TensorFlow, PyTorch', en: 'OpenAI API, TensorFlow, PyTorch' } },
  { title: { es: 'Nube y herramientas', en: 'Cloud and tools' }, items: 'AWS, Docker, Git, Vercel' },
  { title: { es: 'Idiomas', en: 'Languages' }, items: { es: 'Español nativo, inglés B2', en: 'Native Spanish, B2 English' } },
]
