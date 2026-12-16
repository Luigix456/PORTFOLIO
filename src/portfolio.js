export const profile = {
  name: 'Luis Ignacio Ditieri',
  role: 'Desarrollador Backend | Full stack',
  introduction: [
    'Soy Luis Ignacio Ditieri, desarrollador de San Juan, Argentina. Me formé en Desarrollo de Software en la Universidad Católica de Cuyo.',
    'Me especializo en backend y también desarrollo interfaces web. Trabajo con .NET y Laravel para diseñar APIs REST, con PostgreSQL para modelar datos y con React para construir interfaces. Apliqué estas tecnologías en proyectos de gestión de flota, encuestas académicas y búsqueda de servicios.',
  ],
  avatar: 'foto-luis-ditieri.png',
  cv: 'cv-luis-ditieri.pdf',
  email: 'ditieriluis@gmail.com',
  github: 'https://github.com/Luigix456',
  linkedin: 'https://www.linkedin.com/in/luis-ignacio-ditieri-597a0a215/',
  experienceYears: 4,
  skillGroups: [
    {
      label: { es: 'Lenguajes', en: 'Languages' },
      items: [
        { name: 'C#', icon: 'csharp' },
        { name: 'PHP', icon: 'php' },
        { name: 'TypeScript', icon: 'typescript' },
      ],
    },
    {
      label: { es: 'Backend', en: 'Backend' },
      items: [
        { name: '.NET', icon: 'dotnet', aliases: ['ASP.NET Core'] },
        { name: 'Laravel', icon: 'laravel' },
      ],
    },
    {
      label: { es: 'Frontend', en: 'Frontend' },
      items: [{ name: 'React', icon: 'react' }],
    },
    {
      label: { es: 'Bases de datos', en: 'Databases' },
      items: [
        { name: 'PostgreSQL', icon: 'postgresql' },
        { name: 'SQL Server', icon: 'sql-server' },
        { name: 'MySQL', icon: 'mysql' },
      ],
    },
    {
      label: { es: 'Acceso a datos', en: 'Data access' },
      items: [{ name: 'EF Core', icon: 'ef-core', aliases: ['Entity Framework Core'] }],
    },
    {
      label: { es: 'Herramientas de desarrollo', en: 'Development tools' },
      items: [
        { name: 'Git', icon: 'git' },
        { name: 'Docker', icon: 'docker' },
      ],
    },
  ],
  translations: {
    en: {
      role: 'Backend / Full-stack developer',
      introduction: [
        'I’m Luis Ignacio Ditieri, a developer from San Juan, Argentina. I studied Software Development at Universidad Católica de Cuyo.',
        'I specialize in backend development and also build web interfaces. I use .NET and Laravel to design REST APIs, PostgreSQL to model data, and React to build interfaces. I’ve used these technologies in fleet management, academic surveys and service discovery projects.',
      ],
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
])

const transportMedia = media('transportes', [
  ['Captura de pantalla 2026-12-05 203031.png', 'Panel de Transporte Graziano', 'Transporte Graziano dashboard'],
  ['web/demo-flota.mp4', 'Recorrido del sistema de gestión de flota', 'Fleet management system walkthrough'],
])

const servicesCover = media('ServicesYa', [
  ['web/portada.png', 'Vista de ServicesYa', 'ServicesYa preview'],
])[0]

export const projects = [
  {
    id: 'encuestas-academicas',
    title: 'Sistema Web de Gestión de Encuestas Académicas',
    category: 'Aplicación web',
    summary: 'Sistema de encuestas académicas, con plantillas, asignaciones y seguimiento de sesiones.',
    technologies: ['C#', 'ASP.NET Core', 'Entity Framework Core', 'PostgreSQL', 'React', 'TypeScript', 'SignalR', 'QuestPDF', 'xUnit', 'Docker', 'Render'],
    study: {
      role: 'Desarrollo full stack.',
      objective: 'Centralizar la creación, distribución y análisis de encuestas académicas en una aplicación web. El sistema permite que los estudiantes respondan de forma anónima mediante un código QR y que los equipos directivos consulten los resultados según sus permisos.',
      responsibilities: [
        'Diseñé el backend con Clean Architecture, desarrollé la API en ASP.NET Core y modelé los datos académicos en PostgreSQL con Entity Framework Core.',
        'Desarrollé la interfaz en React y TypeScript e implementé el flujo de encuestas, desde la creación de formularios y su asignación a carreras y materias hasta la recolección anónima y el seguimiento de respuestas en tiempo real.',
        'Implementé la autenticación y el control de acceso por roles y permisos, así como los paneles de resultados y la generación de informes PDF.',
        'Incorporé pruebas unitarias y de integración y preparé el despliegue de la primera versión funcional con Docker y Render.',
      ],
      steps: [
        ['Modelar el flujo académico', 'Separé las plantillas reutilizables de sus asignaciones a docentes, materias y ciclos. Así, una misma plantilla puede aplicarse en distintos contextos sin mezclar sus respuestas.'],
        ['Conectar el backend con la interfaz', 'Organicé el backend en capas de dominio, aplicación, infraestructura y API. ASP.NET Core expone las operaciones, EF Core persiste los datos en PostgreSQL y React con TypeScript presenta las pantallas de administración y seguimiento.'],
        ['Acompañar la sesión y el análisis', 'Incorporé sesiones con QR temporal y actualizaciones con SignalR. Para consultar el resultado después del cierre, el sistema aplica el alcance por carrera y genera informes descargables con QuestPDF.'],
      ],
      result: 'El equipo académico puede recorrer en un mismo sistema las plantillas, las asignaciones, el avance de una sesión y sus resultados. Las capturas muestran ese flujo desde el panel principal hasta el seguimiento de respuestas.',
      learning: 'Aprendí a traducir necesidades de distintos perfiles institucionales en flujos de trabajo, reglas de negocio y permisos. También afiancé mi capacidad para integrar frontend, API y base de datos, y para validar un flujo completo que combina participación anónima con acceso restringido a los resultados.',
    },
    cover: surveyMedia[0],
    media: surveyMedia,
    translations: {
      en: {
        title: 'Academic Survey Management System',
        category: 'Web application',
        summary: 'Academic survey system with templates, assignments and session tracking.',
        study: {
          role: 'Full-stack development.',
          objective: 'Bring the creation, distribution and analysis of academic surveys into one web application. Students can respond anonymously using a QR code, and academic leaders can view results according to their permissions.',
          responsibilities: [
            'I designed the backend with Clean Architecture, built the API in ASP.NET Core, and modeled academic data in PostgreSQL using Entity Framework Core.',
            'I built the React and TypeScript interface and implemented the survey workflow, from creating forms and assigning them to degree programs and courses to collecting anonymous responses and tracking them in real time.',
            'I implemented authentication and access control based on roles and permissions, along with results dashboards and PDF reports.',
            'I added unit and integration tests and prepared the first working version for deployment with Docker and Render.',
          ],
          steps: [
            ['Model the academic workflow', 'I separated reusable templates from assignments to instructors, courses and academic terms. The same template can be used in several contexts while keeping their responses separate.'],
            ['Connect the backend and interface', 'I organized the backend into domain, application, infrastructure and API layers. ASP.NET Core exposes the operations, EF Core stores the data in PostgreSQL, and React with TypeScript powers the administration and monitoring screens.'],
            ['Support live sessions and reporting', 'I added sessions with temporary QR codes and SignalR updates. After a session closes, the system scopes results by degree program and generates downloadable reports with QuestPDF.'],
          ],
          result: 'Academic staff can manage templates and assignments, track sessions and review their results in one place. The screenshots show this workflow from the main dashboard through response monitoring.',
          learning: 'I learned to translate the needs of different institutional roles into workflows, business rules and permissions. I also strengthened my ability to integrate the frontend, API and database, and to validate an end-to-end workflow that combines anonymous participation with restricted access to results.',
        },
      },
    },
  },
  {
    id: 'eventos-economicas',
    title: 'Eventos de Ciencias Económicas',
    category: 'Sitio web',
    summary: 'Portal de eventos de la UCCuyo con páginas para Conecta 360 y el Seminario de Federalismo Fiscal.',
    technologies: ['Next.js', 'React', 'Vercel'],
    demo: 'https://eventos-economicas.vercel.app/',
    study: {
      challenge: 'La Facultad de Ciencias Económicas necesitaba un punto de entrada para encontrar actividades, consultar el programa e inscribirse. El mismo portal debía servir para jornadas de un día y seminarios con varias sesiones y materiales.',
      steps: [
        ['Organizar el catálogo', 'La portada destaca un evento y ofrece búsqueda y filtros por categoría. El listado histórico permite volver a consultar actividades finalizadas.'],
        ['Dar a cada evento su propia página', 'La interfaz en Next.js y React reúne fecha, modalidad, lugar y cronograma en una ficha por evento. El seminario de dos días también reúne documentos y grabaciones.'],
        ['Conectar la consulta con la inscripción', 'La ficha muestra el estado de la actividad y orienta al visitante hacia la inscripción cuando está disponible. El portal publicado en Vercel incluye un acceso a Mis registros.'],
      ],
      result: 'Conecta 360 y el XXIX Seminario de Federalismo Fiscal muestran cómo la misma estructura admite una jornada presencial y un seminario híbrido de dos días. La galería incluye un recorrido por el portal.',
    },
    cover: eventMedia[0],
    media: eventMedia,
    translations: {
      en: {
        title: 'Economics events',
        category: 'Website',
        summary: 'UCCuyo events portal with pages for Conecta 360 and the Fiscal Federalism Seminar.',
        study: {
          challenge: 'The Faculty of Economics needed one place for visitors to find events, see the schedule and register. The portal had to support both single-day events and seminars with multiple sessions and resources.',
          steps: [
            ['Organize the event catalog', 'The homepage highlights a featured event and provides search and category filters. An archive makes past events easy to find.'],
            ['Give each event a dedicated page', 'The Next.js and React interface brings the date, format, location and schedule together on one page. The two-day seminar also includes documents and recordings.'],
            ['Connect browsing and registration', 'The event page shows its current status and directs visitors to registration when available. The Vercel-hosted portal includes a My Registrations section.'],
          ],
          result: 'Conecta 360 and the 29th Fiscal Federalism Seminar show how the same structure supports an in-person event and a two-day hybrid seminar. The gallery includes a walkthrough of the portal.',
        },
      },
    },
  },
  {
    id: 'transportes',
    title: 'Sistema de gestión de flota · Transporte Graziano',
    category: 'Aplicación web',
    summary: 'Sistema de gestión para Transporte Graziano con un panel de actividad.',
    technologies: ['PHP', 'Laravel', 'PostgreSQL', 'OpenAPI', 'React', 'Recharts', 'PHPUnit', 'Docker', 'Nginx'],
    study: {
      role: 'Desarrollo backend. El frontend en React estuvo a cargo de Federico Rocha.',
      objective: 'Centralizar la gestión de la flota en una aplicación web para consultar la documentación de los vehículos, anticipar vencimientos y dar seguimiento al mantenimiento y al consumo de combustible.',
      responsibilities: 'Me encargué del desarrollo backend con Laravel y PostgreSQL. Implementé una API REST para la gestión de vehículos, documentos y alertas, con autenticación, permisos por rol y exportación de reportes en PDF y Excel. Documenté la API con OpenAPI, colaboré en su integración con el frontend en React y preparé un entorno de demostración con Docker y Nginx.',
      steps: [
        ['Acordar el contrato REST', 'Implementé primero el acceso y los roles en Laravel. Documenté los endpoints con OpenAPI para integrar el frontend a medida que se incorporaban módulos.'],
        ['Modelar la operación por etapas', 'Continué con camiones, choferes, renovaciones documentales y combustible en PostgreSQL. Separé las compras de combustible de las mediciones de consumo porque registran operaciones distintas.'],
        ['Consolidar indicadores y exportaciones', 'Amplié la API con gastos, mantenimiento, pagos y alertas. El panel de React usa Recharts para visualizar los indicadores. El backend agrega los datos y genera exportaciones PDF y XLSX.'],
      ],
      result: 'El sistema reúne fichas operativas, vencimientos y gastos de flota. La demostración muestra el panel que consume la API y permite consultar el gasto por categoría.',
      learning: 'Aprendí a convertir necesidades operativas en reglas de negocio y modelos de datos. También profundicé en el diseño de APIs, la gestión de sesiones entre frontend y backend y el uso de pruebas automatizadas para verificar flujos como el acceso a documentos privados y la generación de reportes.',
    },
    cover: transportMedia[0],
    media: transportMedia,
    translations: {
      en: {
        title: 'Fleet Management System · Transporte Graziano',
        category: 'Web application',
        summary: 'Management system for Transporte Graziano with an activity dashboard.',
        study: {
          role: 'Backend development. Federico Rocha built the React frontend.',
          objective: 'Centralize fleet management in a web application to look up vehicle documents, stay ahead of expiration dates, and track maintenance and fuel consumption.',
          responsibilities: 'I led backend development with Laravel and PostgreSQL. I implemented a REST API to manage vehicles, documents and alerts, with authentication, role-based permissions, and PDF and Excel report exports. I documented the API with OpenAPI, helped integrate it with the React frontend, and prepared a demo environment with Docker and Nginx.',
          steps: [
            ['Define the REST contract', 'I first implemented access and roles in Laravel. I documented the endpoints with OpenAPI so the frontend could integrate each module as it was added.'],
            ['Model the operation in stages', 'I added trucks, drivers, document renewals and fuel records in PostgreSQL. I kept fuel purchases separate from consumption measurements because they describe different operations.'],
            ['Combine indicators and exports', 'I extended the API with expenses, maintenance, payments and alerts. The React dashboard uses Recharts to visualize indicators. The backend combines the data and generates PDF and XLSX exports.'],
          ],
          result: 'The system brings together operational records, expiration dates and fleet expenses. The demo shows the dashboard consuming the API and presenting spending by category.',
          learning: 'I learned to turn operational needs into business rules and data models. I also deepened my understanding of API design, session management between frontend and backend, and automated testing for workflows such as accessing private documents and generating reports.',
        },
      },
    },
  },
  {
    id: 'services-ya',
    title: 'ServicesYa',
    logo: assets['../imagenes/ServicesYa/ServicesYa-logo-transparente(1).png'],
    category: 'Aplicación web',
    summary: 'Marketplace de servicios y oficios con búsqueda por ubicación, perfiles y solicitudes.',
    technologies: ['PHP', 'Laravel', 'JavaScript', 'TypeScript', 'React', 'Inertia.js', 'Tailwind CSS', 'PostgreSQL', 'PostGIS', 'Redis', 'Meilisearch', 'Git'],
    demo: 'https://servicesya.com/',
    study: {
      role: 'Desarrollador Full Stack',
      objective: 'Desarrollar una plataforma web que conecte a personas que necesitan un servicio con profesionales y prestadores que quieren dar a conocer su trabajo. La plataforma permite publicar servicios, buscarlos por rubro y ubicación, y contactar al prestador.',
      responsibilities: [
        'Desarrollé funcionalidades de frontend y backend para el registro, el inicio de sesión y la gestión de perfiles de clientes y prestadores.',
        'Implementé la publicación de servicios con imágenes y la búsqueda con filtros por ubicación, categoría y subcategoría.',
        'Incorporé herramientas de administración y moderación de textos e imágenes en perfiles, publicaciones y conversaciones.',
        'Gestioné la base de datos PostgreSQL, participé en despliegues a entornos de prueba y producción, y trabajé en la resolución de errores y la optimización de tiempos de respuesta.',
      ],
      steps: [
        ['Definir los recorridos de clientes y prestadores', 'Organicé la plataforma alrededor de perfiles, publicaciones y solicitudes. Definí permisos según el tipo de cuenta y reservé las acciones de moderación para los perfiles autorizados.'],
        ['Integrar la interfaz con el dominio', 'Usé Laravel para la lógica de negocio e Inertia.js para conectarla con las pantallas en React. PostgreSQL guarda los datos principales y PostGIS incorpora la dimensión geográfica.'],
        ['Resolver búsqueda y operación', 'Usé Meilisearch para indexar la búsqueda y Redis para caché, sesiones y colas. Acompañé los cambios con pruebas automatizadas y despliegue en producción.'],
      ],
      result: 'El producto publicado permite explorar categorías, servicios y prestadores según la provincia seleccionada. El video recorre esas pantallas y el enlace permite visitar la aplicación.',
      learning: 'Fortalecí mis conocimientos en Laravel, JavaScript, TypeScript y PostgreSQL al participar en el ciclo completo de una aplicación en producción. Aprendí a diagnosticar problemas a partir de registros y métricas, validar correcciones en un entorno de prueba y sostener la evolución de la plataforma después del lanzamiento.',
    },
    cover: servicesCover,
    media: media('ServicesYa', [
      ['web/recorrido.mp4', 'Demostración de ServicesYa', 'ServicesYa demo'],
    ]),
    translations: {
      en: {
        category: 'Web application',
        summary: 'Marketplace for local services and trades, with location-based search, profiles and requests.',
        study: {
          role: 'Full-stack developer on ServicesYa, my own project.',
          objective: 'Build a web platform that connects people who need a service with professionals and providers who want to showcase their work. The platform lets users publish services, search by category and location, and contact providers.',
          responsibilities: [
            'I built frontend and backend features for registration, sign-in and profile management for customers and service providers.',
            'I implemented service listings with images and search filters for location, category and subcategory.',
            'I added administration tools and moderation for text and images in profiles, listings and conversations.',
            'I managed the PostgreSQL database, took part in deployments to test and production environments, and worked on troubleshooting and improving response times.',
          ],
          steps: [
            ['Define customer and provider workflows', 'I organized the platform around profiles, listings and requests. I set permissions by account type and limited moderation actions to authorized roles.'],
            ['Connect the interface to the domain', 'I used Laravel for business logic and Inertia.js to connect it to React screens. PostgreSQL stores the main records, and PostGIS adds geographic queries.'],
            ['Support search and operations', 'I used Meilisearch for indexing and Redis for caching, sessions and queues. I supported changes with automated tests and production deployments.'],
          ],
          result: 'The live product lets visitors browse categories, services and providers for their selected province. The video walks through those screens, and the link opens the application.',
          learning: 'I strengthened my skills in Laravel, JavaScript, TypeScript and PostgreSQL by working across the full lifecycle of a production application. I learned to diagnose issues using logs and metrics, validate fixes in a test environment, and continue improving the platform after launch.',
        },
      },
    },
  },
]
