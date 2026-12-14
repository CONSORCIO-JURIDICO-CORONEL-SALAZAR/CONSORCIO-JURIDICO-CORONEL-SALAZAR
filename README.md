# Coronel Salazar – Consorcio Jurídico

Sitio web del despacho, construido con **Next.js (App Router)**, **React**, **Tailwind CSS v4** y **TypeScript**.

## Requisitos

- Node.js 20.9 o superior (recomendado 22)
- npm o pnpm

## Uso

```bash
npm install
npm run dev      # http://localhost:3000
```

Con pnpm:

```bash
pnpm install
pnpm dev
```

Otros comandos: `npm run build` · `npm run start` · `npm run typecheck`

## Estructura

```
src/
├─ app/
│  ├─ layout.tsx      # HTML base, fuentes y metadatos
│  ├─ page.tsx        # Página principal (arma las secciones)
│  ├─ globals.css     # Tailwind + estilos del diseño (clases cs-*)
│  └─ icon.png        # Favicon
├─ components/        # Header, Hero, Areas, Contact, Footer, etc.
└─ lib/site.ts        # TODOS los textos y datos editables (teléfonos, áreas, FAQ…)
```

Para cambiar teléfonos, correos, áreas de práctica, preguntas frecuentes o el
logo, edite únicamente `src/lib/site.ts`.

## Logo

El monograma (fondo transparente) está en `public/logo.webp` y se usa en el
encabezado, el hero y el pie. Para cambiarlo, reemplace ese archivo; el favicon
está en `src/app/icon.png`.

## Pendiente de definir

- El formulario de contacto aún **no envía** los datos a ningún lado (solo muestra
  el mensaje de agradecimiento). Conéctelo a un servicio de correo o a un Route
  Handler de Next.js cuando decida el destino.
- Elementos marcados como "sugerido / por confirmar" (fotografías, dirección, horario).
