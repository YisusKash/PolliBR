/* Polli Broaster y Arroz — configuración central.
   Imágenes: cambia solo las rutas de SITE_IMAGES y de cada producto (image).
   Si una imagen no existe se muestra un placeholder con el nombre de la categoría. */
/* false = el menú va solo con texto; true = muestra la foto de cada producto (ruta en su propiedad image) */
const MENU_IMAGES = false;
const SITE_IMAGES = {
 "logo": "assets/brand/logo.jpg",
 "mark": "assets/brand/mark.jpg",
 "hero": {
  "desktop": "assets/hero/hero-main.svg",
  "mobile": "assets/hero/hero-main.svg"
 },
 "categories": {
  "broaster": "assets/categories/broaster.svg",
  "combos": "assets/categories/combos.svg",
  "porciones": "assets/categories/porciones.svg",
  "arroces": "assets/categories/arroces.svg",
  "cafes": "assets/categories/cafes.svg",
  "bebidas": "assets/categories/bebidas.svg"
 },
 "gallery": []
};
/* Galería: agrega objetos { src: "assets/gallery/local-01.webp", alt: "Descripción" } */

const SITE = {
settings: {
 "name": "Polli Broaster y Arroz",
 "wa": "573115380277",
 "phone": "311 5380277",
 "address": "Calle 1 # 8A-16 Este, Barrio Paraíso",
 "hours": "",
 "social": {},
 "pay": [],
 "map": "",
 "deliv": [
  {
   "id": "domicilio",
   "label": "Domicilio",
   "addr": true
  }
 ],
 "about": "Pollo broaster crujiente, arroces para todos los antojos y granizados de café bien fríos. Pide por WhatsApp y recibe tu pedido a domicilio."
},
testimonials: [],  /* { name, text, rating, published: true } */
categories: [  /* visible: true/false, order: número de orden */
{"id": "broaster", "name": "Pollo broaster", "description": "Ese sabor que hace que quieras repetir.", "visible": true, "order": 1},
{"id": "combos", "name": "Combos pollo + arroz", "description": "", "visible": true, "order": 2},
{"id": "porciones", "name": "Porciones", "description": "", "visible": true, "order": 3},
{"id": "arroces", "name": "Arroces", "description": "Porciones deliciosas para disfrutar hasta el último bocado.", "visible": true, "order": 4},
{"id": "cafes", "name": "Granizados de café", "description": "Una combinación de café, hielo y sabores para refrescar tus momentos.", "visible": true, "order": 5},
{"id": "bebidas", "name": "Bebidas", "description": "", "visible": true, "order": 6}
],
products: [  /* available: true/false · featured: true/false · badge: "Más vendido" | "Recomendado" | "Nuevo" | "Favorito" | null · variants: [{label, price}] */
{"id": "1-4-muslo-contramuslo", "name": "1/4 muslo, contramuslo", "description": "Con papa francesa y arepa", "price": 12000, "image": "assets/products/1-4-muslo-contramuslo.webp", "category": "broaster", "available": true, "featured": false, "badge": null, "variants": []},
{"id": "1-4-ala-pechuga", "name": "1/4 ala pechuga", "description": "Con papa francesa y arepa", "price": 14000, "image": "assets/products/1-4-ala-pechuga.webp", "category": "broaster", "available": true, "featured": false, "badge": null, "variants": []},
{"id": "1-2-pollo", "name": "1/2 pollo", "description": "Con papa francesa y arepa", "price": 24900, "image": "assets/products/1-2-pollo.webp", "category": "broaster", "available": true, "featured": true, "badge": null, "variants": []},
{"id": "pollo-entero", "name": "Pollo entero", "description": "Con papa francesa y arepa", "price": 44900, "image": "assets/products/pollo-entero.webp", "category": "broaster", "available": true, "featured": false, "badge": null, "variants": []},
{"id": "combo-personal", "name": "Combo personal", "description": "Presa de pollo broaster, porción de arroz y papa francesa", "price": 16000, "image": "assets/products/combo-personal.webp", "category": "combos", "available": true, "featured": true, "badge": null, "variants": []},
{"id": "combo-personal-con-pechuga", "name": "Combo personal con pechuga", "description": "Presa de pollo broaster (pechuga), porción de arroz y papa francesa", "price": 19000, "image": "assets/products/combo-personal-con-pechuga.webp", "category": "combos", "available": true, "featured": false, "badge": null, "variants": []},
{"id": "medio-combo", "name": "Medio combo", "description": "1/2 pollo, 1/2 caja de arroz y papa francesa", "price": 49900, "image": "assets/products/medio-combo.webp", "category": "combos", "available": true, "featured": false, "badge": null, "variants": []},
{"id": "combo-super", "name": "Combo súper", "description": "1 pollo entero, 1 caja de arroz y papa francesa", "price": 89900, "image": "assets/products/combo-super.webp", "category": "combos", "available": true, "featured": false, "badge": null, "variants": []},
{"id": "papa-a-la-francesa-250-gr", "name": "Papa a la francesa 250 gr", "description": "", "price": 7000, "image": "assets/products/papa-a-la-francesa-250-gr.webp", "category": "porciones", "available": true, "featured": false, "badge": null, "variants": []},
{"id": "arepitas-fritas-x-6", "name": "Arepitas fritas x 6", "description": "", "price": 5000, "image": "assets/products/arepitas-fritas-x-6.webp", "category": "porciones", "available": true, "featured": false, "badge": null, "variants": []},
{"id": "croquetas-de-yuca", "name": "Croquetas de yuca", "description": "", "price": 5000, "image": "assets/products/croquetas-de-yuca.webp", "category": "porciones", "available": true, "featured": false, "badge": null, "variants": []},
{"id": "arroz-de-la-casa", "name": "Arroz de la casa", "description": "Carne de cerdo, chorizo, jamón, madurito picado y maicitos", "price": 15000, "image": "assets/products/arroz-de-la-casa.webp", "category": "arroces", "available": true, "featured": false, "badge": null, "variants": []},
{"id": "arroz-ranchero", "name": "Arroz ranchero", "description": "Carne de cerdo, salchicha ranchera, jamón, vegetales y maicitos", "price": 15000, "image": "assets/products/arroz-ranchero.webp", "category": "arroces", "available": true, "featured": false, "badge": null, "variants": []},
{"id": "arroz-mexicano", "name": "Arroz mexicano", "description": "Carne de cerdo, chorizo, jamón, jalapeños, vegetales y maicitos", "price": 15000, "image": "assets/products/arroz-mexicano.webp", "category": "arroces", "available": true, "featured": false, "badge": null, "variants": []},
{"id": "arroz-paisa", "name": "Arroz paisa", "description": "Costillita ahumada, pollo, chorizo, jamón, madurito picado y maicitos", "price": 15000, "image": "assets/products/arroz-paisa.webp", "category": "arroces", "available": true, "featured": true, "badge": null, "variants": []},
{"id": "arroz-montanero", "name": "Arroz montañero", "description": "Carne de cerdo, chorizo, longaniza, maicitos, mix de verduras y madurito picado", "price": 15000, "image": "assets/products/arroz-montanero.webp", "category": "arroces", "available": true, "featured": false, "badge": null, "variants": []},
{"id": "arroz-chino", "name": "Arroz chino", "description": "Carne de cerdo, pollo, camarones y raíces chinas", "price": 17000, "image": "assets/products/arroz-chino.webp", "category": "arroces", "available": true, "featured": false, "badge": null, "variants": []},
{"id": "1-2-caja-de-arroz", "name": "1/2 caja de arroz", "description": "", "price": 30000, "image": "assets/products/1-2-caja-de-arroz.webp", "category": "arroces", "available": true, "featured": false, "badge": null, "variants": []},
{"id": "caja-de-arroz", "name": "Caja de arroz", "description": "", "price": 50000, "image": "assets/products/caja-de-arroz.webp", "category": "arroces", "available": true, "featured": false, "badge": null, "variants": []},
{"id": "1-2-caja-de-arroz-chino", "name": "1/2 caja de arroz chino", "description": "", "price": 36000, "image": "assets/products/1-2-caja-de-arroz-chino.webp", "category": "arroces", "available": true, "featured": false, "badge": null, "variants": []},
{"id": "caja-de-arroz-chino", "name": "Caja de arroz chino", "description": "", "price": 56000, "image": "assets/products/caja-de-arroz-chino.webp", "category": "arroces", "available": true, "featured": false, "badge": null, "variants": []},
{"id": "cafe-bajo-cero", "name": "Café bajo cero", "description": "", "price": null, "image": "assets/products/cafe-bajo-cero.webp", "category": "cafes", "available": true, "featured": false, "badge": null, "variants": [{"label": "7 oz", "price": 5000}, {"label": "9 oz", "price": 7000}, {"label": "12 oz", "price": 10000}]},
{"id": "cafe-menos-1", "name": "Café menos 1", "description": "Con chantilly", "price": null, "image": "assets/products/cafe-menos-1.webp", "category": "cafes", "available": true, "featured": false, "badge": null, "variants": [{"label": "12 oz", "price": 16000}, {"label": "16 oz", "price": 18000}, {"label": "22 oz", "price": 21000}]},
{"id": "cafe-menos-2", "name": "Café menos 2", "description": "Con M&M’s y masmelos", "price": null, "image": "assets/products/cafe-menos-2.webp", "category": "cafes", "available": true, "featured": true, "badge": null, "variants": [{"label": "12 oz", "price": 15000}, {"label": "16 oz", "price": 17000}, {"label": "22 oz", "price": 20000}]},
{"id": "cafe-menos-3", "name": "Café menos 3", "description": "Con galleta Oreo triturada y galleta Quimbaya", "price": null, "image": "assets/products/cafe-menos-3.webp", "category": "cafes", "available": true, "featured": false, "badge": null, "variants": [{"label": "12 oz", "price": 16000}, {"label": "16 oz", "price": 18000}, {"label": "22 oz", "price": 21000}]},
{"id": "cafe-enwiskado", "name": "Café enwiskado", "description": "Whisky, maní y masmelos", "price": null, "image": "assets/products/cafe-enwiskado.webp", "category": "cafes", "available": true, "featured": false, "badge": null, "variants": [{"label": "12 oz", "price": 18000}, {"label": "16 oz", "price": 20000}, {"label": "22 oz", "price": 22000}]},
{"id": "cafe-salvador", "name": "Café Salvador", "description": "Con helado y galleta Quimbaya", "price": null, "image": "assets/products/cafe-salvador.webp", "category": "cafes", "available": true, "featured": false, "badge": null, "variants": [{"label": "12 oz", "price": 16000}, {"label": "16 oz", "price": 18000}, {"label": "22 oz", "price": 22000}]},
{"id": "jugo-en-agua", "name": "Jugo en agua", "description": "", "price": 8000, "image": "assets/products/jugo-en-agua.webp", "category": "bebidas", "available": true, "featured": false, "badge": null, "variants": []},
{"id": "jugo-en-leche", "name": "Jugo en leche", "description": "", "price": 9000, "image": "assets/products/jugo-en-leche.webp", "category": "bebidas", "available": true, "featured": false, "badge": null, "variants": []},
{"id": "jarra-de-jugo-en-agua", "name": "Jarra de jugo en agua", "description": "", "price": 15000, "image": "assets/products/jarra-de-jugo-en-agua.webp", "category": "bebidas", "available": true, "featured": false, "badge": null, "variants": []},
{"id": "jarra-de-jugo-en-leche", "name": "Jarra de jugo en leche", "description": "", "price": 17000, "image": "assets/products/jarra-de-jugo-en-leche.webp", "category": "bebidas", "available": true, "featured": false, "badge": null, "variants": []},
{"id": "gaseosa-personal", "name": "Gaseosa personal", "description": "", "price": 4000, "image": "assets/products/gaseosa-personal.webp", "category": "bebidas", "available": true, "featured": false, "badge": null, "variants": []},
{"id": "jugo-del-valle-500-ml", "name": "Jugo del Valle 500 ml", "description": "", "price": 5000, "image": "assets/products/jugo-del-valle-500-ml.webp", "category": "bebidas", "available": true, "featured": false, "badge": null, "variants": []},
{"id": "gaseosa-litro", "name": "Gaseosa litro", "description": "", "price": 7000, "image": "assets/products/gaseosa-litro.webp", "category": "bebidas", "available": true, "featured": false, "badge": null, "variants": []},
{"id": "gaseosa-1-5-l", "name": "Gaseosa 1.5 L", "description": "", "price": 9000, "image": "assets/products/gaseosa-1-5-l.webp", "category": "bebidas", "available": true, "featured": false, "badge": null, "variants": []},
{"id": "botella-de-agua-500-ml", "name": "Botella de agua 500 ml", "description": "", "price": 2500, "image": "assets/products/botella-de-agua-500-ml.webp", "category": "bebidas", "available": true, "featured": false, "badge": null, "variants": []},
{"id": "botella-de-agua-con-gas", "name": "Botella de agua con gas", "description": "", "price": 3000, "image": "assets/products/botella-de-agua-con-gas.webp", "category": "bebidas", "available": true, "featured": false, "badge": null, "variants": []}
]
};
