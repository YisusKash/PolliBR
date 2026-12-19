# Polli Broaster y Arroz — sitio de pedidos

Sitio estático (HTML + CSS + JS), sin base de datos. El pedido sale por WhatsApp. Para verlo en local: `python3 -m http.server` dentro de esta carpeta.

## Archivos
- `index.html`: estructura. `css/styles.css`: sistema de diseño (variables al inicio). `js/app.js`: lógica (carrito, pedido, WhatsApp).
- `js/config.js`: **todos los datos**: negocio, categorías, productos, precios, disponibilidad, galería e imágenes.

## Fotos
Por ahora el hero y las categorías usan ilustraciones propias (`.svg` en `assets/hero/` y `assets/categories/`) y el menú va solo con texto (`MENU_IMAGES = false` en `js/config.js`). Las fotos reales que había siguen en `assets/` (hero-main.webp, arroces.webp y los cafés): para volver a usarlas cambia la ruta en `SITE_IMAGES`. Cuando tengas fotos de producto pon `MENU_IMAGES = true`.
Reemplaza el archivo en `assets/` conservando el nombre, o cambia la ruta en `js/config.js`:
- Logo y marca: `SITE_IMAGES.logo` y `SITE_IMAGES.mark` (`assets/brand/`).
- Hero: `SITE_IMAGES.hero.desktop` y `.mobile` (`assets/hero/`). Hoy ambas usan `hero-main.webp`; una foto vertical para móvil se vería mejor.
- Categorías: `SITE_IMAGES.categories` (`assets/categories/`).
- Producto: propiedad `image` de cada producto (`assets/products/`).
- Galería: agrega `{ src: "assets/gallery/local-01.webp", alt: "Descripción" }` a `SITE_IMAGES.gallery`; la sección aparece sola.
Si una ruta no existe se muestra un recuadro con el nombre de la categoría. Usa WebP, formato 4:3 para productos.

## Productos y categorías
- Producto nuevo: copia una línea de `products` y cambia `id` (único), `name`, `description`, `price`, `image` y `category`.
- Con presentaciones: `price: null` y `variants: [{label:"12 oz", price:16000}, ...]`.
- Categoría nueva: agrega una línea en `categories` y su foto en `SITE_IMAGES.categories`. `visible` y `order` controlan si aparece y en qué orden.
- Precio: cambia `price` (o el precio de cada variante). Disponibilidad: `available: false` marca «Agotado» y bloquea la compra.
- Destacados: `featured: true`. Etiqueta: `badge: "Más vendido"`, «Recomendado», «Nuevo» o «Favorito» (solo salen las que configures).
- Horarios, redes y mapa: en `settings` (`hours`, `social`, `map`).

## Fotos pendientes (placeholder)
- `assets/categories/bebidas.webp`
- `assets/categories/combos.webp`
- `assets/categories/porciones.webp`
- `assets/products/1-2-caja-de-arroz-chino.webp`
- `assets/products/1-2-caja-de-arroz.webp`
- `assets/products/1-2-pollo.webp`
- `assets/products/1-4-ala-pechuga.webp`
- `assets/products/1-4-muslo-contramuslo.webp`
- `assets/products/arepitas-fritas-x-6.webp`
- `assets/products/arroz-chino.webp`
- `assets/products/arroz-de-la-casa.webp`
- `assets/products/arroz-mexicano.webp`
- `assets/products/arroz-montanero.webp`
- `assets/products/arroz-paisa.webp`
- `assets/products/arroz-ranchero.webp`
- `assets/products/botella-de-agua-500-ml.webp`
- `assets/products/botella-de-agua-con-gas.webp`
- `assets/products/caja-de-arroz-chino.webp`
- `assets/products/caja-de-arroz.webp`
- `assets/products/combo-personal-con-pechuga.webp`
- `assets/products/combo-personal.webp`
- `assets/products/combo-super.webp`
- `assets/products/croquetas-de-yuca.webp`
- `assets/products/gaseosa-1-5-l.webp`
- `assets/products/gaseosa-litro.webp`
- `assets/products/gaseosa-personal.webp`
- `assets/products/jarra-de-jugo-en-agua.webp`
- `assets/products/jarra-de-jugo-en-leche.webp`
- `assets/products/jugo-del-valle-500-ml.webp`
- `assets/products/jugo-en-agua.webp`
- `assets/products/jugo-en-leche.webp`
- `assets/products/medio-combo.webp`
- `assets/products/papa-a-la-francesa-250-gr.webp`
- `assets/products/pollo-entero.webp`
