# Portfolio personal

Portfolio estático en React y Vite con vistas de inicio, presentación personal y proyectos. Incluye modo claro y oscuro, interfaz en español e inglés y una galería con filtros, fichas y paginación cuando hay más de cuatro proyectos en la selección.

## Vista local

Con Node.js 24, ejecutá:

```bash
npm ci
npm run dev
```

Para probar la versión de producción, usá `npm run build` y luego `npm run preview`.

## Agregar tus proyectos

1. Editá el perfil y los proyectos en [src/portfolio.js](src/portfolio.js). Cada proyecto tiene un `id` único, un título, una categoría, una descripción, una portada (`cover`) y una lista multimedia (`media`). Las categorías del filtro salen de la lista de proyectos.
2. Guardá las capturas en la subcarpeta del proyecto dentro de [imagenes](imagenes) y las versiones web de los videos MP4 en su subcarpeta `web/`. Agregá cada archivo a la lista con su nombre y una descripción en español e inglés. Los videos originales en la raíz de cada carpeta de proyecto se conservan localmente y Git ignora esos archivos. Las versiones de `web/` son las que se publican.
3. Si están disponibles, agregá las tecnologías y las URL completas de la demo (`demo`) y del repositorio (`repository`).
4. Completá el correo, la URL de GitHub o la de LinkedIn para mostrar esos enlaces en el inicio. Para agregar una foto o un CV, guardá el archivo en `public` e indicá su nombre en `avatar` o `cv`. Completá `skills` para mostrar tus tecnologías en **Sobre mí**.
5. Si querés traducir tu perfil o tus proyectos, completá sus campos `translations.en`. Los campos sin traducción usan el contenido en español. Podés cambiar el título de la pestaña y la descripción en [index.html](index.html).

## Publicar en GitHub Pages

1. En el repositorio `Luigix456/PORTFOLIO`, abrí **Settings → Pages**. GitHub Free requiere un repositorio público para usar Pages. Para mantenerlo privado, usá un plan compatible. [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
2. En **Build and deployment → Source**, seleccioná **GitHub Actions**. Si el flujo anterior falló en `actions/configure-pages` con `Get Pages site failed`, revisá esta configuración.
3. En **Actions → Publicar en GitHub Pages**, seleccioná **Run workflow** y ejecutalo desde `main`. Cuando termine, **Settings → Pages** muestra la URL del sitio.

Con Pages habilitado, el [flujo de publicación](.github/workflows/deploy.yml) compila y publica el sitio con cada push a `main`. GitHub Actions genera `dist/` a partir del código fuente. Las rutas relativas de Vite permiten servir el sitio dentro de la ruta del repositorio.
