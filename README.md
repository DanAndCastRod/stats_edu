# Stats Edu (URiT)

Plataforma educativa de estadística e ingeniería industrial operada bajo el ecosistema tecnológico de **URiT** (casa matriz).

- **Producción:** `https://statsedu.urit.services`
- **Despliegue:** Cloudflare Pages (exportación estática `output: "export"` -> directorio `out/`)
- **Stack:** Next.js 15, React, Tailwind CSS, KaTeX, Recharts, D3 y Pyodide (Python/NumPy/SciPy en WebAssembly)

## Desarrollo local

```bash
npm install
npm run dev
```

Abrir `http://localhost:3000`.

## Validación y compilación estática

```bash
npm run build
```

La compilación genera el sitio estático completo en `out/`, consumido directamente por Cloudflare Pages según `wrangler.jsonc`.

## Despliegue obligatorio en Cloudflare

Todo despliegue de este repositorio sale exclusivamente por **Cloudflare Pages** (`stats-edu`). Consultar [CLOUDFLARE_DEPLOY.md](./CLOUDFLARE_DEPLOY.md) para la configuración de compilación y variables de entorno. No configurar ni mantener integraciones de Vercel u otros proveedores de hosting sobre este repositorio.
