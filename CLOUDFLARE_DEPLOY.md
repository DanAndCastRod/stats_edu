# Guía de Despliegue en Cloudflare Pages

Este proyecto (`stats_edu`, producto del ecosistema **URiT**) está configurado para desplegarse exclusivamente en **Cloudflare Pages** mediante **Exportación Estática (SSG)** con Next.js 15.

---

## Pasos para desplegar desde el Dashboard de Cloudflare

1. Entra a [Cloudflare Dashboard](https://dash.cloudflare.com/).
2. En el menú lateral izquierdo, ve a **Workers y Pages** > **Crear aplicación** > pestaña **Pages**.
3. Selecciona **Conectar a Git** y elige el repositorio:
   - **Repositorio:** `DanAndCastRod/stats_edu`
   - **Rama de producción:** `master`
4. En **Configuración de compilación (Build configuration)**:
   - **Framework preset:** `Next.js (Static HTML Export)` (o `Ninguno`)
   - **Comando de compilación (Build command):** `npm run build`
   - **Directorio de salida (Build output directory):** `out`
   - **Directorio raíz (Root directory):** `/` (o vacío)
5. En **Variables de entorno (Environment variables)** agrega:
   - `NODE_VERSION` = `20`
6. Guarda y despliega (**Save and Deploy**).

---

## Características de la arquitectura en Cloudflare Pages

- **Velocidad en Edge:** Todo el catálogo (4 cursos oficiales, 50+ temas y 10 herramientas interactivas) se compila a HTML estático servido desde la red global de Cloudflare.
- **Laboratorios de Python (Pyodide):** Ejecutan código Python (NumPy y SciPy) en WebAssembly dentro del navegador del estudiante, sin requerir backend.
- **Visualizadores interactivos:** Gráficos dinámicos con Recharts, D3 y fórmulas matemáticas KaTeX.
- **Persistencia local:** Quizzes y progreso de lecciones se almacenan en `localStorage`.
- **PWA:** Service Worker generado por Serwist para carga rápida y soporte offline.

## Desconexión de proveedores heredados (Vercel)

Este repositorio no usa workflows de GitHub Actions para Vercel; si el check `Vercel` aparece en Pull Requests, corresponde a la integración de la **GitHub App de Vercel** conectada al proyecto heredado `stats-edu`. Debe permanecer desconectada desde Vercel Dashboard (`Settings -> Git -> Disconnect`) o revocada para `DanAndCastRod/stats_edu` en GitHub (`Settings -> Applications -> Installed GitHub Apps -> Vercel`).
