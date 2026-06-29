# Portafolio — Ramsés Contreras

Portafolio profesional de **Ramsés Contreras**, Abogado Digital especializado en Propiedad Intelectual y Derecho Digital.

Sitio multipágina construido con [Astro](https://astro.build) y [Tailwind CSS](https://tailwindcss.com).

**Sitio en producción:** [liccontreras.github.io/Portafolio](https://liccontreras.github.io/Portafolio/)

## Páginas

| Ruta | Contenido |
|------|-----------|
| `/` | Perfil: hero, servicios y dossier |
| `/experiencia/` | Timeline profesional |
| `/estudios/` | Formación académica |
| `/habilidades/` | Skills, idiomas y cita |
| `/contacto/` | Datos de contacto y formulario |

## Stack

- Astro 5 (salida estática)
- Tailwind CSS 3
- TypeScript
- GitHub Pages (despliegue automático)

## Desarrollo local

```bash
npm install
npm run dev
```

El servidor de desarrollo arranca en `http://localhost:4321`.

## Build y preview

```bash
npm run build
npm run preview
```

Para probar el build con la misma configuración que GitHub Pages:

```bash
BASE_PATH=/Portafolio PUBLIC_SITE_URL=https://liccontreras.github.io npm run build
npm run preview
```

## Despliegue

El workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) publica automáticamente en GitHub Pages al hacer push a `main`.

| Variable | Valor | Descripción |
|----------|-------|-------------|
| `BASE_PATH` | `/Portafolio` | Debe coincidir con el nombre del repositorio en GitHub |
| `PUBLIC_SITE_URL` | `https://liccontreras.github.io` | URL base del sitio (opcional vía variable de repositorio) |

> **Importante:** si el repositorio se renombra, actualiza `BASE_PATH` en `astro.config.mjs` y en el workflow. Una ruta incorrecta impide que carguen CSS y JS.

## Estructura del proyecto

```
src/
├── components/   # Hero, Header, Services, Experience, etc.
├── config/       # Datos del sitio (site.ts)
├── layouts/      # Layout base y layout de página
├── lib/          # Utilidades (navegación, assets, transiciones)
├── pages/        # Rutas del sitio
└── styles/       # Estilos globales
```
