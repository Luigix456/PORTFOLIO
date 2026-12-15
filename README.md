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

1. Subí el proyecto a la rama `main` de tu repositorio de GitHub, incluyendo [el flujo de publicación](.github/workflows/deploy.yml) y `package-lock.json`.
2. En **Settings → Pages → Build and deployment → Source**, seleccioná **GitHub Actions**.
3. En **Actions → Publicar en GitHub Pages**, elegí **Run workflow** si el primer despliegue todavía no se ejecutó. La URL aparece en **Settings → Pages** después del despliegue.

Cada push a `main` vuelve a compilar y publicar el sitio. Las rutas relativas de Vite permiten publicarlo desde la raíz o dentro de la ruta del repositorio.
