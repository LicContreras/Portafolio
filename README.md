# PortafolioContre

Portafolio de **Ramsés Contreras** — Abogado Digital especializado en Propiedad Intelectual y Derecho Digital.

Sitio multipágina construido con [Astro](https://astro.build) y Tailwind CSS, basado en el modelo de `PortafolioWeb`.

## Páginas

| Ruta | Contenido |
|------|-----------|
| `/` | Perfil: hero, servicios y dossier |
| `/experiencia/` | Timeline profesional |
| `/estudios/` | Formación académica |
| `/habilidades/` | Skills, idiomas y cita |
| `/contacto/` | Datos de contacto y formulario |

## Desarrollo local

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Despliegue

El workflow en `.github/workflows/deploy.yml` publica en GitHub Pages con `BASE_PATH=/PortafolioContre`.
