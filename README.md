# Business Dashboard

Panel de analítica comercial con React, Vite y una API de agregación en Node.js. Los datos son ficticios y reproducibles.

## Ejecutar

Requiere Node.js 22. Desde esta carpeta:

```bash
npm install
npm run dev
```

Abre la dirección que muestra Vite. La API local escucha en el puerto 3001. El panel permite filtrar por periodo y categoría.

## Pruebas y compilación

```bash
npm test
npm run build
```

Para revisar la compilación, inicia `npm run api` y en otra terminal `npm run preview`. El servidor de vista previa utiliza la API local.

Los datos de ejemplo y las agregaciones están en `server/data.mjs`.

## Demo en GitHub Pages

https://osmaick.github.io/business-dashboard/

La demo estática utiliza los mismos datos y cálculos de ejemplo. El servidor Node.js se ejecuta localmente con las instrucciones anteriores.
