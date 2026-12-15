export const profile = {
  name: 'Luis Ignacio Ditieri',
  role: 'Desarrollador backend y full stack',
  introduction: 'Soy desarrollador backend y full stack de San Juan, Argentina. Trabajo con .NET, PHP y Laravel en aplicaciones web, APIs REST y bases de datos. En ServicesYa, mi proyecto propio, desarrollo y mantengo un marketplace de servicios, desde la autenticación y los perfiles profesionales hasta el panel administrativo y el despliegue en producción. Me formé en Desarrollo de Software en la Universidad Católica de Cuyo.',
  avatar: 'foto-luis-ditieri.png',
  cv: 'cv-luis-ditieri.pdf',
  email: 'ditieriluis@gmail.com',
  github: 'https://github.com/Luigix456',
  linkedin: 'https://www.linkedin.com/in/luis-ignacio-ditieri-597a0a215/',
  experienceYears: 4,
  skills: [
    { name: 'C#', icon: 'csharp' },
    { name: '.NET', icon: 'dotnet' },
    { name: 'EF Core', icon: 'ef-core' },
    { name: 'PHP', icon: 'php' },
    { name: 'Laravel', icon: 'laravel' },
    { name: 'React', icon: 'react' },
    { name: 'TypeScript', icon: 'typescript' },
    { name: 'PostgreSQL', icon: 'postgresql' },
    { name: 'SQL Server', icon: 'sql-server' },
    { name: 'MySQL', icon: 'mysql' },
    { name: 'Git', icon: 'git' },
    { name: 'Docker', icon: 'docker' },
  ],
  translations: {
    en: {
      role: 'Backend and full-stack developer',
      introduction: 'I’m a backend and full-stack developer from San Juan, Argentina. I work with .NET, PHP and Laravel on web applications, REST APIs and databases. I build and maintain ServicesYa, my own services marketplace, covering authentication, professional profiles, the admin panel and production deployment. I studied Software Development at Universidad Católica de Cuyo.',
    },
  },
}

const assets = import.meta.glob([
  '../imagenes/*/*.{png,jpg,jpeg,webp}',
  '../imagenes/*/web/*.{png,jpg,jpeg,webp,mp4}',
], { eager: true, query: '?url', import: 'default' })

function media(folder, entries) {
  return entries.map(([file, es, en]) => {
    const path = `../imagenes/${folder}/${file}`
    const src = assets[path]
    if (!src) throw new Error(`Archivo multimedia faltante: ${path}`)

    return { src, kind: file.endsWith('.mp4') ? 'video' : 'image', es, en }
  })
}

const surveyMedia = media('Encuestas academicas', [
  ['Captura de pantalla 2026-12-15 154233.png', 'Panel principal', 'Main dashboard'],
  ['Captura de pantalla 2026-12-15 154306.png', 'Unidades académicas', 'Academic units'],
  ['Captura de pantalla 2026-12-15 154543.png', 'Plantillas de encuesta', 'Survey templates'],
  ['Captura de pantalla 2026-12-15 154617.png', 'Seguimiento académico', 'Academic monitoring'],
  ['Captura de pantalla 2026-12-15 154720.png', 'Encuestas asignadas', 'Assigned surveys'],
  ['Captura de pantalla 2026-12-15 154739.png', 'Sesiones de encuesta', 'Survey sessions'],
])

const eventMedia = media('eventosEconomicas', [
  ['Captura de pantalla 2026-12-05 202617.png', 'Listado de eventos', 'Event listing'],
  ['web/recorrido.mp4', 'Recorrido del sitio', 'Website walkthrough'],
  ['web/conecta-360.mp4', 'Conecta 360', 'Conecta 360'],
  ['web/seminario-federalismo.mp4', 'Seminario de Federalismo Fiscal', 'Fiscal Federalism Seminar'],
])

const transportMedia = media('transportes', [
  ['Captura de pantalla 2026-12-05 203031.png', 'Panel de Transporte Graziano', 'Transporte Graziano dashboard'],
  ['web/presentacion.mp4', 'Presentación del sistema', 'System presentation'],
  ['web/recorrido.mp4', 'Recorrido en el navegador', 'Browser walkthrough'],
])

const servicesCover = media('ServicesYa', [
  ['web/portada.jpg', 'Vista de ServicesYa', 'ServicesYa preview'],
])[0]

export const projects = [
  {
    id: 'encuestas-academicas',
    title: 'Encuestas académicas',
    category: 'Aplicación web',
    summary: 'Sistema de encuestas académicas, con plantillas, asignaciones y seguimiento de sesiones.',
    cover: surveyMedia[0],
    media: surveyMedia,
    translations: {
      en: {
        title: 'Academic surveys',
        category: 'Web application',
        summary: 'Academic survey system with templates, assignments and session tracking.',
      },
    },
  },
  {
    id: 'eventos-economicas',
    title: 'Eventos de Ciencias Económicas',
    category: 'Sitio web',
    summary: 'Portal de eventos de la UCCuyo con páginas para Conecta 360 y el Seminario de Federalismo Fiscal.',
    cover: eventMedia[0],
    media: eventMedia,
    translations: {
      en: {
        title: 'Economics events',
        category: 'Website',
        summary: 'UCCuyo events portal with pages for Conecta 360 and the Fiscal Federalism Seminar.',
      },
    },
  },
  {
    id: 'transportes',
    title: 'Transporte Graziano',
    category: 'Aplicación web',
    summary: 'Sistema de gestión para Transporte Graziano con un panel de actividad.',
    cover: transportMedia[0],
    media: transportMedia,
    translations: {
      en: {
        category: 'Web application',
        summary: 'Management system for Transporte Graziano with an activity dashboard.',
      },
    },
  },
  {
    id: 'services-ya',
    title: 'ServicesYa',
    category: 'Aplicación web',
    summary: 'Demostración en video del recorrido por ServicesYa.',
    cover: servicesCover,
    media: media('ServicesYa', [
      ['web/recorrido.mp4', 'Demostración de ServicesYa', 'ServicesYa demo'],
    ]),
    translations: {
      en: {
        category: 'Web application',
        summary: 'Video walkthrough of ServicesYa.',
      },
    },
  },
]
