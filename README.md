# DailyShop España

## Abrir la tienda

La entrega incluye un HTML autónomo. Abre DailyShop.html en un navegador moderno sin instalar dependencias. Los enlaces internos usan el fragmento de URL en este modo. Las imágenes y las fuentes quedan integradas. Los enlaces externos de información requieren internet. La persistencia de localStorage bajo file: depende del navegador.

## Desarrollo

Usa Node 22.12 o superior y npm. Ejecuta `npm ci`, después `npm run dev`. Para validar TypeScript y compilar ejecuta `npm run build`. Para generar además el HTML autónomo usa `npm run offline`. Revisa el resultado con `npm run preview`.

La aplicación usa React, TypeScript, Tailwind CSS, Vite, Lenis y Lucide. Las fuentes de Google Fraunces y DM Sans se sirven localmente mediante Fontsource. Los menús y la cesta usan desplazamiento nativo. La animación respeta el ajuste de movimiento reducido.

## GitHub Pages

El ZIP de producción está compilado para /dailyshop-es/. Descomprime su contenido en la raíz del origen de publicación de ese proyecto. En otro repositorio, vuelve a construir. La variable BASE_PATH tiene prioridad, después se deduce la subruta del nombre de GITHUB_REPOSITORY en Actions. En un dominio raíz define BASE_PATH como /. Usa la misma base al compilar y previsualizar.

```powershell
$env:BASE_PATH = "/dailyshop-es/"
npm ci
npm run build
npm run preview
```

Publica únicamente el contenido de dist cuando cuentes con autorización. routes.mjs genera entradas HTML para catálogo, categorías, fichas y páginas informativas, más 404.html. La aplicación requiere JavaScript. No se ha publicado ni conectado a producción. El documento incluye noindex y nofollow.

## Contenido

- [Tienda de referencia](https://dailyshop-es.com/). Selección editorial de nueve productos. src/list.json contiene identificadores y categorías. src/data.ts contiene opciones de compra, precios en euros y descripciones adaptadas. No hay sincronización de existencias.
- [API pública de productos](https://dailyshop-es.com/wp-json/wc/store/v1/products). src/facts.json conserva enlaces a fichas, precios anteriores de la opción inicial, valoraciones agregadas e identificadores de opiniones. Las reseñas proceden de /wp-json/wc/store/v1/products/reviews?product_id=ID. Se han omitido datos personales y fechas. No se atribuye compra verificada. El descuento solo se muestra donde se recogió un precio anterior.
- La foto de portada y las tres vistas por artículo son recreaciones generadas para la propuesta. Los detalles de envases, acabados, accesorios y etiquetas pueden diferir del original. No son fotografías documentales ni varían con el color seleccionado. Antes de una publicación, reemplázalas por material aprobado y revisa precios, testimonios, disponibilidad, instrucciones y derechos de uso.
- src/pages.json reúne ocho páginas informativas con enlaces al comercio. Revisa la auditoría adjunta antes de utilizar los textos en producción. La titularidad procede del aviso publicado. No se ha confirmado información fiscal adicional. Consulta el [texto refundido de la Ley de Consumidores](https://www.boe.es/buscar/act.php?id=BOE-A-2007-20555) para plazos de desistimiento, reintegros y conformidad.
- La cesta conserva identificadores, variantes y cantidades en el navegador. La selección de método de pago y la revisión son locales. No hay checkout, envío de pedidos, formularios de datos personales, analítica ni cargos.
- El empaquetado estático y el documento autónomo son entregas independientes. Para inspeccionar rutas profundas y errores HTTP, utiliza la versión web bajo su base correcta.

