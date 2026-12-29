/* ====== CONFIGURA TU TIENDA ====== */
const CONFIG = {
  whatsapp: "573242465945",   // 57 (Colombia) + tu número, sin + ni espacios
  shippingCost: 12000,
  // Wompi: se activa al poner la llave pública (publicKey). La firma y el webhook corren en la Edge Function «wompi» de Supabase.
  wompi: { publicKey: "", env: "test", signatureEndpoint: "https://llejdgbkqcfolyuwhzxs.supabase.co/functions/v1/wompi/sign" }
};

/* ====== PRECIO ====== */
const PRECIO = 35000; // precio base
const PRECIOS_CAT = {"Estampados":37000,"Diseños":38000,"Bodys y tops":40000}; // el resto usa PRECIO

/* ====== PRODUCTOS (una camiseta por imagen de img/teeNN.jpg) ====== */
const SIZES = ["S","M","L","XL"], SIZES_W = ["XS","S","M","L"];
const DESC = {
  "Clásicos":"Camiseta oversize clásica con la E. brújula de EXTRAORDINARY y etiqueta en la manga y en el ruedo.",
  "Wordmark":"Camiseta oversize con el logo y la palabra EXTRAORDINARY al frente. Tela suave, fresca y de alta durabilidad.",
  "Vertical":"Camiseta oversize con el logo vertical sobre el pecho. Hombro caído y corte boxy.",
  "Espalda":"Camiseta oversize con gran logo E. en la espalda. Una prenda que se nota desde cualquier lado."
};
const PRODUCTS = [
  {id:65,name:"Off Shoulder E",color:"Negro",cat:"Bodys y tops",gender:"mujer",price:PRECIO,img:"img/mujer29.jpg",photo:true,badge:"NUEVO",desc:"Body negro de manga larga y hombros descubiertos con la E. rosa y una estrella en el pecho."},
  {id:66,name:"Corset Bow",color:"Rosa",cat:"Bodys y tops",gender:"mujer",price:PRECIO,img:"img/mujer30.jpg",photo:true,badge:"TOP",desc:"Top corsé rosa con tirante de lazo, el nombre EXTRAORDINARY y un lazo negro."},
  {id:67,name:"Halter Orbit",color:"Blanco",cat:"Bodys y tops",gender:"mujer",price:PRECIO,img:"img/mujer31.jpg",photo:true,desc:"Body blanco con cuello halter y la E. en órbita al frente."},
  {id:68,name:"Asymmetric Wine",color:"Vino",cat:"Bodys y tops",gender:"mujer",price:PRECIO,img:"img/mujer32.jpg",photo:true,badge:"NUEVO",desc:"Body vino asimétrico con aberturas y EXTRAORDINARY con estrella en el pecho."},
  {id:69,name:"Bow Long Sleeve",color:"Blanco",cat:"Bodys y tops",gender:"mujer",price:PRECIO,img:"img/mujer33.jpg",photo:true,desc:"Body blanco de manga larga con un lazo rosa grande y la E. en la manga."},
  {id:70,name:"Sheer Stars",color:"Negro",cat:"Bodys y tops",gender:"mujer",price:PRECIO,img:"img/mujer34.jpg",photo:true,badge:"LIMITADO",desc:"Body de malla transparente con estrellas rosas y la E. de la marca."},
  {id:71,name:"Pink One Shoulder",color:"Rosa",cat:"Bodys y tops",gender:"mujer",price:PRECIO,img:"img/mujer35.jpg",photo:true,desc:"Top rosa de un hombro con EXTRAORDINARY y una estrella."},
  {id:72,name:"Puff Bow",color:"Negro",cat:"Bodys y tops",gender:"mujer",price:PRECIO,img:"img/mujer36.jpg",photo:true,desc:"Body negro con mangas abullonadas, escote cuadrado y un pequeño lazo rosa."},
  {id:73,name:"Lace Corset",color:"Vino",cat:"Bodys y tops",gender:"mujer",price:PRECIO,img:"img/mujer37.jpg",photo:true,badge:"TOP",desc:"Corsé de encaje vino strapless con la E. de la marca."},
  {id:74,name:"Sport Piping",color:"Blanco",cat:"Bodys y tops",gender:"mujer",price:PRECIO,img:"img/mujer38.jpg",photo:true,desc:"Body blanco de manga corta con ribetes negros y EXTRAORDINARY con estrella."},
  {id:75,name:"Cutout Halter",color:"Negro",cat:"Bodys y tops",gender:"mujer",price:PRECIO,img:"img/mujer39.jpg",photo:true,badge:"NUEVO",desc:"Body negro halter con abertura en la cintura y la E. rosa."},
  {id:76,name:"Lilac Off Shoulder",color:"Lila",cat:"Bodys y tops",gender:"mujer",price:PRECIO,img:"img/mujer40.jpg",photo:true,desc:"Body lila de manga larga y hombros descubiertos con EXTRAORDINARY."},
  {id:77,name:"Star Racer",color:"Negro",cat:"Bodys y tops",gender:"mujer",price:PRECIO,img:"img/mujer41.jpg",photo:true,desc:"Body negro sin mangas con paneles rosas y una estrella con la E."},
  {id:78,name:"Bandeau Bow",color:"Blanco",cat:"Bodys y tops",gender:"mujer",price:PRECIO,img:"img/mujer42.jpg",photo:true,desc:"Bandeau blanco con un lazo dibujado y estrellas."},
  {id:79,name:"Piping Long Sleeve",color:"Negro",cat:"Bodys y tops",gender:"mujer",price:PRECIO,img:"img/mujer43.jpg",photo:true,desc:"Body negro de cuello alto y manga larga con costuras rosas y EXTRAORDINARY."},
  {id:80,name:"Butterfly Cami",color:"Rosa",cat:"Bodys y tops",gender:"mujer",price:PRECIO,img:"img/mujer44.jpg",photo:true,badge:"NUEVO",desc:"Body rosa de tirantes con una mariposa y el nombre EXTRAORDINARY."},
  {id:37,name:"Varsity Bow",color:"Negro",cat:"Logo E.",gender:"mujer",price:PRECIO,img:"img/mujer01.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize negra con la E. universitaria en rosa, un lazo y el nombre en letra cursiva."},
  {id:38,name:"College Bow",color:"Blanco",cat:"Letras",gender:"mujer",price:PRECIO,img:"img/mujer02.jpg",photo:true,desc:"Crop top blanco con EXTRAORDINARY estilo universitario, EST. 2024 y un lazo."},
  {id:39,name:"Pink Initial",color:"Rosa",cat:"Logo E.",gender:"mujer",price:PRECIO,img:"img/mujer03.jpg",photo:true,desc:"Camiseta oversize rosa con la E. y una estrella en el pecho. Simple y suave."},
  {id:40,name:"Ribbon Bow",color:"Negro",cat:"Lazos",gender:"mujer",price:PRECIO,img:"img/mujer04.jpg",photo:true,badge:"TOP",desc:"Camiseta oversize negra con un gran lazo rosa y el nombre EXTRAORDINARY."},
  {id:41,name:"Graffiti Star",color:"Blanco",cat:"Gráficos",gender:"mujer",price:PRECIO,img:"img/mujer05.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize blanca con EXTRAORDINARY en grafiti rosa y una estrella dibujada."},
  {id:42,name:"Mini E",color:"Negro",cat:"Logo E.",gender:"mujer",price:PRECIO,img:"img/mujer06.jpg",photo:true,desc:"Crop top negro ajustado con una E. rosa pequeña y una estrella en el pecho."},
  {id:43,name:"Orbit E",color:"Blanco",cat:"Logo E.",gender:"mujer",price:PRECIO,img:"img/mujer07.jpg",photo:true,desc:"Camiseta oversize blanca con la E. en órbita, EXTRAORDINARY y la frase DREAM BIG."},
  {id:44,name:"Pink Mini Bow",color:"Rosa",cat:"Lazos",gender:"mujer",price:PRECIO,img:"img/mujer08.jpg",photo:true,desc:"Crop top rosa con EXTRAORDINARY y un lazo negro pequeño."},
  {id:45,name:"Sketch Bow",color:"Negro",cat:"Lazos",gender:"mujer",price:PRECIO,img:"img/mujer09.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize negra con un lazo rosa dibujado a mano y firma en cursiva."},
  {id:46,name:"Pink College",color:"Rosa",cat:"Letras",gender:"mujer",price:PRECIO,img:"img/mujer10.jpg",photo:true,desc:"Camiseta rosa con EXTRAORDINARY universitario, EST. 2024 y una estrella."},
  {id:47,name:"Orbit E Black",color:"Negro",cat:"Logo E.",gender:"mujer",price:PRECIO,img:"img/mujer11.jpg",photo:true,desc:"Crop top negro con la E. en órbita rosa y la frase MORE THAN A BRAND."},
  {id:48,name:"Girls Support Girls",color:"Blanco",cat:"Gráficos",gender:"mujer",price:PRECIO,img:"img/mujer12.jpg",photo:true,badge:"LIMITADO",desc:"Estampado en la espalda con EXTRAORDINARY en grafiti, lazo y código de barras. GIRLS SUPPORT GIRLS."},
  {id:49,name:"Chrome E",color:"Negro",cat:"Logo E.",gender:"mujer",price:PRECIO,img:"img/mujer13.jpg",photo:true,badge:"TOP",desc:"Camiseta oversize negra con una E. rosa metálica grande y el nombre EXTRAORDINARY."},
  {id:50,name:"Back Bow",color:"Blanco",cat:"Lazos",gender:"mujer",price:PRECIO,img:"img/mujer14.jpg",photo:true,desc:"Estampado en la espalda con EXTRAORDINARY universitario y un lazo rosa. DREAM BIG, LOOK AMAZING."},
  {id:51,name:"Script Pink",color:"Rosa",cat:"Letras",gender:"mujer",price:PRECIO,img:"img/mujer15.jpg",photo:true,desc:"Crop top rosa con Extraordinary en cursiva y una estrella pequeña."},
  {id:52,name:"Piping E",color:"Negro",cat:"Logo E.",gender:"mujer",price:PRECIO,img:"img/mujer16.jpg",photo:true,desc:"Crop top negro con costuras rosas y la E. de la marca en el pecho."},
  {id:53,name:"Varsity Star",color:"Blanco",cat:"Letras",gender:"mujer",price:PRECIO,img:"img/mujer17.jpg",photo:true,desc:"Camiseta oversize blanca con EXTRAORDINARY universitario y una estrella negra."},
  {id:54,name:"Butterfly",color:"Negro",cat:"Gráficos",gender:"mujer",price:PRECIO,img:"img/mujer18.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize negra con una mariposa rosa entre estrellas y el nombre de la marca."},
  {id:55,name:"Orbit E White",color:"Blanco",cat:"Logo E.",gender:"mujer",price:PRECIO,img:"img/mujer19.jpg",photo:true,desc:"Camiseta oversize blanca con la E. en órbita y EXTRAORDINARY."},
  {id:56,name:"Pink Statement",color:"Rosa",cat:"Letras",gender:"mujer",price:PRECIO,img:"img/mujer20.jpg",photo:true,desc:"Camiseta oversize rosa con EXTRAORDINARY y la frase MORE THAN A BRAND."},
  {id:57,name:"Tiny Bow",color:"Negro",cat:"Lazos",gender:"mujer",price:PRECIO,img:"img/mujer21b.jpg",photo:true,desc:"Crop top negro con un pequeño lazo rosa en el pecho."},
  {id:58,name:"Varsity Crop",color:"Blanco",cat:"Letras",gender:"mujer",price:PRECIO,img:"img/mujer22.jpg",photo:true,desc:"Crop top blanco con EXTRAORDINARY universitario y una estrella negra."},
  {id:59,name:"Star Back",color:"Negro",cat:"Gráficos",gender:"mujer",price:PRECIO,img:"img/mujer23b.jpg",photo:true,badge:"NUEVO",desc:"Estampado en la espalda con una estrella rosa desgastada, la E. y firma en cursiva."},
  {id:60,name:"Sketch Bow White",color:"Blanco",cat:"Lazos",gender:"mujer",price:PRECIO,img:"img/mujer24.jpg",photo:true,desc:"Camiseta blanca con un lazo rosa dibujado y Extraordinary en cursiva."},
  {id:61,name:"Extra Ordinary Pink",color:"Rosa",cat:"Letras",gender:"mujer",price:PRECIO,img:"img/mujer25.jpg",photo:true,badge:"TOP",desc:"Camiseta oversize rosa con EXTRA / ORDINARY grande y la frase GIRLS SUPPORT GIRLS."},
  {id:62,name:"Stitch E",color:"Negro",cat:"Logo E.",gender:"mujer",price:PRECIO,img:"img/mujer26.jpg",photo:true,desc:"Camiseta negra con costuras rosas y la E. de la marca."},
  {id:63,name:"Script Heart",color:"Blanco",cat:"Letras",gender:"mujer",price:PRECIO,img:"img/mujer27.jpg",photo:true,desc:"Camiseta oversize blanca con Extraordinary en cursiva grande y un corazón."},
  {id:64,name:"Bow Black",color:"Negro",cat:"Lazos",gender:"mujer",price:PRECIO,img:"img/mujer28.jpg",photo:true,desc:"Camiseta oversize negra con un lazo rosa y estrellas sobre el nombre EXTRAORDINARY."},
  {id:25,name:"Silver Dragon",color:"Negro",cat:"Diseños",price:PRECIO,img:"img/art01.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize negra con un dragón plateado en el costado, estrellas y la E. de la marca en el pecho."},
  {id:26,name:"Sakura Bloom",color:"Blanco",cat:"Gráficos",gender:"mujer",price:PRECIO,img:"img/art02b.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize blanca con ramas de cerezo en el costado y el nombre EXTRAORDINARY al frente."},
  {id:27,name:"Silver Flame",color:"Negro",cat:"Diseños",price:PRECIO,img:"img/art03.jpg",photo:true,badge:"TOP",desc:"Camiseta oversize negra con llamas plateadas en el costado y la E. en el pecho."},
  {id:28,name:"Ink Dragon",color:"Blanco",cat:"Gráficos",gender:"mujer",price:PRECIO,img:"img/art04b.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize blanca con un dragón negro al frente y el nombre EXTRAORDINARY en vertical sobre la manga."},
  {id:29,name:"Butterfly Star",color:"Negro",cat:"Gráficos",gender:"mujer",price:PRECIO,img:"img/art05b.jpg",photo:true,desc:"Camiseta oversize negra con una mariposa plateada entre estrellas y la E. de la marca."},
  {id:30,name:"Ink Splash",color:"Blanco",cat:"Diseños",price:PRECIO,img:"img/art06.jpg",photo:true,desc:"Camiseta oversize blanca con salpicadura de tinta negra en el costado y el nombre al frente."},
  {id:31,name:"Red Dragon",color:"Negro",cat:"Gráficos",gender:"mujer",price:PRECIO,img:"img/art07b.jpg",photo:true,badge:"TOP",desc:"Camiseta oversize negra con un dragón rojo y plateado entre nubes. Detalle de manga en estrella."},
  {id:32,name:"Angel Statue",color:"Blanco",cat:"Diseños",price:PRECIO,img:"img/art08.jpg",photo:true,badge:"LIMITADO",desc:"Camiseta oversize blanca con una estatua de ángel en tonos grises y el nombre en vertical."},
  {id:33,name:"Storm",color:"Negro",cat:"Diseños",price:PRECIO,img:"img/art09.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize negra con rayos plateados y el nombre EXTRAORDINARY en letra gótica."},
  {id:34,name:"Black Rose",color:"Blanco",cat:"Gráficos",gender:"mujer",price:PRECIO,img:"img/art10b.jpg",photo:true,desc:"Camiseta oversize blanca con rosas negras que suben por la manga y la E. en el pecho."},
  {id:35,name:"Crimson Serpent",color:"Negro",cat:"Diseños",price:PRECIO,img:"img/art11.jpg",photo:true,badge:"TOP",desc:"Camiseta oversize negra con una serpiente roja y plateada, rosas y el nombre en vertical."},
  {id:36,name:"Chrome Flames",color:"Negro",cat:"Gráficos",gender:"mujer",price:PRECIO,img:"img/art12b.jpg",photo:true,desc:"Camiseta oversize negra con llamas plateadas en la parte baja y el nombre en la manga."},
  {id:81,name:"Compass Night",color:"Negro",cat:"Diseños",price:PRECIO,img:"img/art13.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize negra con la E. brújula y NO SIGAS EL MOLDE en el pecho."},
  {id:82,name:"Dragon Sleeve",color:"Blanco",cat:"Diseños",price:PRECIO,img:"img/art14.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize blanca con dragón negro y EXTRAORDINARY en la manga."},
  {id:83,name:"Gothic Flames",color:"Negro",cat:"Diseños",price:PRECIO,img:"img/art15.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize negra con letras góticas, llamas plateadas en las mangas y CREATE YOUR LEGACY."},
  {id:84,name:"Star Sleeve",color:"Blanco",cat:"Diseños",price:PRECIO,img:"img/art16.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize blanca con la E. y estrella grande en la manga."},
  {id:85,name:"Butterfly Line",color:"Negro",cat:"Diseños",price:PRECIO,img:"img/art17.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize negra con mariposa en línea y la E. de la marca."},
  {id:86,name:"David Vertical",color:"Blanco",cat:"Diseños",price:PRECIO,img:"img/art18.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize blanca con escultura clásica y EXTRAORDINARY vertical."},
  {id:87,name:"Chrome E",color:"Negro",cat:"Diseños",price:PRECIO,img:"img/art19.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize negra con la E. cromada y efecto humo."},
  {id:88,name:"Barbed Wire",color:"Blanco",cat:"Diseños",price:PRECIO,img:"img/art20.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize blanca con alambre de púas y NEVER BLEND IN."},
  {id:89,name:"Great Wave",color:"Negro",cat:"Diseños",price:PRECIO,img:"img/art21.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize negra con la gran ola y EXTRAORDINARY vertical."},
  {id:90,name:"Metal Drip",color:"Blanco",cat:"Diseños",price:PRECIO,img:"img/art22.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize blanca con letras metal y DREAM BIG LOOK AMAZING."},
  {id:91,name:"Dragon Sun",color:"Negro",cat:"Diseños",price:PRECIO,img:"img/art23.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize negra con dragón, sol rojo y kanji."},
  {id:92,name:"Globe Barcode",color:"Blanco",cat:"Diseños",price:PRECIO,img:"img/art24.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize blanca con globo, código de barras y NO SIGAS EL MOLDE."},
  {id:93,name:"Compass Night II",color:"Negro",cat:"Diseños",price:PRECIO,img:"img/art25.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize negra con la E. brújula y NO SIGAS EL MOLDE; llamas en la manga."},
  {id:94,name:"Dragon Sleeve II",color:"Blanco",cat:"Diseños",price:PRECIO,img:"img/art26.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize blanca con dragón negro y EXTRAORDINARY en la manga."},
  {id:95,name:"Gothic Flames II",color:"Negro",cat:"Diseños",price:PRECIO,img:"img/art27.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize negra con letras góticas y llamas en las mangas."},
  {id:96,name:"Script Crown",color:"Blanco",cat:"Diseños",price:PRECIO,img:"img/art28.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize blanca con corona y EXTRAORDINARY en caligrafía."},
  {id:97,name:"Red Sun Dragon",color:"Blanco",cat:"Diseños",price:PRECIO,img:"img/art29.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize blanca con dragón rojo y negro y EXTRAORDINARY vertical."},
  {id:98,name:"Pink Butterfly",color:"Negro",cat:"Diseños",price:PRECIO,img:"img/art30.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize negra con mariposa rosa y la E. de la marca."},
  {id:99,name:"Globe Grid",color:"Blanco",cat:"Diseños",price:PRECIO,img:"img/art31.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize blanca con globo, código de barras y la E."},
  {id:100,name:"David Lightning",color:"Negro",cat:"Diseños",price:PRECIO,img:"img/art32.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize negra con escultura clásica y rayos."},
  {id:101,name:"Flame Sleeves",color:"Negro",cat:"Diseños",price:PRECIO,img:"img/art33.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize negra con llamas blancas y la E. en el pecho."},
  {id:102,name:"Crown Back",color:"Blanco",cat:"Diseños",price:PRECIO,img:"img/art34.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize blanca con corona, letras góticas y llamas."},
  {id:103,name:"Sakura Dragon",color:"Negro",cat:"Diseños",price:PRECIO,img:"img/art35.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize negra con dragón y flores de cerezo, kanji y la E."},
  {id:104,name:"Discipline Focus",color:"Blanco",cat:"Diseños",price:PRECIO,img:"img/art36.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize blanca con DISCIPLINE FOCUS PROGRESS y la E. en la manga."},
  {id:105,name:"Orbit E",color:"Blanco",cat:"Diseños",price:PRECIO,img:"img/art37.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize blanca con la E. en órbita y código de barras en la manga."},
  {id:106,name:"Dragon Back",color:"Negro",cat:"Diseños",price:PRECIO,img:"img/art38.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize negra con dragón en la espalda y GOOD VIBES ONLY."},
  {id:107,name:"Gothic Fire",color:"Blanco",cat:"Diseños",price:PRECIO,img:"img/art39.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize blanca con letras góticas y llamas negras."},
  {id:108,name:"Moon Storm",color:"Negro",cat:"Diseños",price:PRECIO,img:"img/art40.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize negra con luna, tormenta y la E. brújula."},
  {id:109,name:"Violet Core",color:"Morado",cat:"Clásicos",price:PRECIO,img:"img/art41.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize morada con la E. brújula pequeña en el pecho y etiqueta en la manga."},
  {id:110,name:"Cream Compass",color:"Crema",cat:"Clásicos",price:PRECIO,img:"img/art42.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize crema con la E. brújula grande en la espalda."},
  {id:111,name:"Navy Compass",color:"Azul marino",cat:"Clásicos",price:PRECIO,img:"img/art43.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize azul marino con la E. brújula grande en la espalda."},
  {id:112,name:"Black Molde",color:"Negro",cat:"Clásicos",price:PRECIO,img:"img/art44.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize negra con la E. brújula y EXTRAORDINARY en vertical, con la frase NO SIGAS EL MOLDE."},
  {id:113,name:"Sand Molde",color:"Beige",cat:"Clásicos",price:PRECIO,img:"img/art45.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize beige con la E. brújula y EXTRAORDINARY en vertical, con la frase NO SIGAS EL MOLDE."},
  {id:114,name:"Carbon Molde",color:"Gris oscuro",cat:"Clásicos",price:PRECIO,img:"img/art46.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize gris oscuro lavado con la E. brújula y EXTRAORDINARY en vertical."},
  {id:115,name:"Cobalt Chest",color:"Azul claro",cat:"Clásicos",price:PRECIO,img:"img/art47.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize azul con la E. brújula pequeña en el pecho y etiqueta en la manga."},
  {id:116,name:"Green Chest",color:"Verde",cat:"Clásicos",price:PRECIO,img:"img/art48.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize verde con la E. brújula pequeña en el pecho y etiqueta en la manga."},
  {id:117,name:"Midnight Chest",color:"Azul oscuro",cat:"Clásicos",price:PRECIO,img:"img/art49.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize azul oscuro con la E. brújula pequeña en el pecho y etiqueta en la manga."},
  {id:118,name:"White Chest",color:"Blanco",cat:"Clásicos",price:PRECIO,img:"img/art50.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize blanca con la E. brújula pequeña en el pecho y etiqueta en la manga."},
  {id:119,name:"Wine Emblem",color:"Vino",cat:"Clásicos",price:PRECIO,img:"img/art82.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize vino con la E. brújula pequeña al frente y el logo EXTRAORDINARY · NO SIGAS EL MOLDE en la espalda."},
  {id:120,name:"Olive Emblem",color:"Verde militar",cat:"Clásicos",price:PRECIO,img:"img/art83.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize verde militar con la E. brújula pequeña al frente y el logo EXTRAORDINARY · NO SIGAS EL MOLDE en la espalda."},
  {id:121,name:"Wine Mega E",color:"Vino",cat:"Clásicos",price:PRECIO,img:"img/art53.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize vino con la E. brújula grande al frente."},
  {id:122,name:"Green Mega E",color:"Verde",cat:"Clásicos",price:PRECIO,img:"img/art54.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize verde con la E. brújula grande al frente."},
  {id:123,name:"Purple Mega E",color:"Morado",cat:"Clásicos",price:PRECIO,img:"img/art55.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize morada con la E. brújula grande al frente."},
  {id:124,name:"Sand Chest",color:"Beige",cat:"Clásicos",price:PRECIO,img:"img/art56.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize beige con la E. brújula pequeña en el pecho."},
  {id:125,name:"Purple Chest",color:"Morado",cat:"Clásicos",price:PRECIO,img:"img/art57.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize morada con la E. brújula pequeña en el pecho."},
  {id:126,name:"Black Chest",color:"Negro",cat:"Clásicos",price:PRECIO,img:"img/art58.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize negra con la E. brújula pequeña en el pecho."},
  {id:127,name:"Black Red Chest",color:"Negro",cat:"Clásicos",price:PRECIO,img:"img/art59.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize negra con la E. brújula pequeña en el pecho, estampado en rojo."},
  {id:128,name:"Olive Chest",color:"Verde militar",cat:"Clásicos",price:PRECIO,img:"img/art60.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize verde militar con la E. brújula pequeña en el pecho."},
  {id:129,name:"Wine Chest",color:"Vino",cat:"Clásicos",price:PRECIO,img:"img/art61.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize vino con la E. brújula pequeña en el pecho."},
  {id:130,name:"White Compass",color:"Blanco",cat:"Clásicos",price:PRECIO,img:"img/art62.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize blanca con la E. brújula grande en la espalda."},
  {id:131,name:"Purple Compass",color:"Morado",cat:"Clásicos",price:PRECIO,img:"img/art63.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize morada con la E. brújula grande en la espalda."},
  {id:132,name:"Black Compass",color:"Negro",cat:"Clásicos",price:PRECIO,img:"img/art64.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize negra con la E. brújula grande en la espalda."},
  {id:133,name:"Black Red Compass",color:"Negro",cat:"Clásicos",price:PRECIO,img:"img/art65.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize negra con la E. brújula grande en la espalda, estampado en rojo."},
  {id:134,name:"Olive Compass",color:"Verde militar",cat:"Clásicos",price:PRECIO,img:"img/art66.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize verde militar con la E. brújula grande en la espalda."},
  {id:135,name:"Wine Compass",color:"Vino",cat:"Clásicos",price:PRECIO,img:"img/art67.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize vino con la E. brújula grande en la espalda."},
  {id:136,name:"Navy Mega E",color:"Azul marino",cat:"Clásicos",price:PRECIO,img:"img/art68.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize azul marino con la E. brújula grande al frente."},
  {id:137,name:"Sand Mega E",color:"Beige",cat:"Clásicos",price:PRECIO,img:"img/art69.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize beige con la E. brújula grande al frente."},
  {id:138,name:"White Mega E",color:"Blanco",cat:"Clásicos",price:PRECIO,img:"img/art70.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize blanca con la E. brújula grande al frente."},
  {id:139,name:"Black Mega E",color:"Negro",cat:"Clásicos",price:PRECIO,img:"img/art71.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize negra con la E. brújula grande al frente."},
  {id:140,name:"Black Red Mega E",color:"Negro",cat:"Clásicos",price:PRECIO,img:"img/art72.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize negra con la E. brújula grande al frente, estampado en rojo."},
  {id:141,name:"Olive Mega E",color:"Verde militar",cat:"Clásicos",price:PRECIO,img:"img/art73.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize verde militar con la E. brújula grande al frente."},
  {id:142,name:"Sky Molde",color:"Azul claro",cat:"Clásicos",price:PRECIO,img:"img/art74.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize azul claro con la E. brújula y EXTRAORDINARY en vertical, con la frase NO SIGAS EL MOLDE."},
  {id:143,name:"Navy Molde",color:"Azul marino",cat:"Clásicos",price:PRECIO,img:"img/art75.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize azul marino con la E. brújula y EXTRAORDINARY en vertical, con la frase NO SIGAS EL MOLDE."},
  {id:144,name:"Sand Red Molde",color:"Beige",cat:"Clásicos",price:PRECIO,img:"img/art76.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize beige con la E. brújula y EXTRAORDINARY en vertical, con la frase NO SIGAS EL MOLDE, estampado en rojo."},
  {id:145,name:"White Molde",color:"Blanco",cat:"Clásicos",price:PRECIO,img:"img/art77.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize blanca con la E. brújula y EXTRAORDINARY en vertical, con la frase NO SIGAS EL MOLDE."},
  {id:146,name:"Purple Molde",color:"Morado",cat:"Clásicos",price:PRECIO,img:"img/art78.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize morada con la E. brújula y EXTRAORDINARY en vertical, con la frase NO SIGAS EL MOLDE."},
  {id:147,name:"Black Red Molde",color:"Negro",cat:"Clásicos",price:PRECIO,img:"img/art79.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize negra con la E. brújula y EXTRAORDINARY en vertical, con la frase NO SIGAS EL MOLDE, estampado en rojo."},
  {id:148,name:"Olive Molde",color:"Verde militar",cat:"Clásicos",price:PRECIO,img:"img/art80.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize verde militar con la E. brújula y EXTRAORDINARY en vertical, con la frase NO SIGAS EL MOLDE."},
  {id:149,name:"Wine Molde",color:"Vino",cat:"Clásicos",price:PRECIO,img:"img/art81.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize vino con la E. brújula y EXTRAORDINARY en vertical, con la frase NO SIGAS EL MOLDE."},
  {id:150,name:"Black Emblem",color:"Negro",cat:"Clásicos",price:PRECIO,img:"img/art84.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize negra con la E. brújula pequeña al frente y el logo EXTRAORDINARY · NO SIGAS EL MOLDE en la espalda."},
  {id:151,name:"Black Red Emblem",color:"Negro",cat:"Clásicos",price:PRECIO,img:"img/art85.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize negra con la E. brújula pequeña al frente y el logo EXTRAORDINARY · NO SIGAS EL MOLDE en la espalda, estampado en rojo."},
  {id:152,name:"White Emblem",color:"Blanco",cat:"Clásicos",price:PRECIO,img:"img/art86.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize blanca con la E. brújula pequeña al frente y el logo EXTRAORDINARY · NO SIGAS EL MOLDE en la espalda."},
  {id:153,name:"Sand Emblem",color:"Beige",cat:"Clásicos",price:PRECIO,img:"img/art87.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize beige con la E. brújula pequeña al frente y el logo EXTRAORDINARY · NO SIGAS EL MOLDE en la espalda."},
  {id:154,name:"Navy Emblem",color:"Azul marino",cat:"Clásicos",price:PRECIO,img:"img/art88.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize azul marino con la E. brújula pequeña al frente y el logo EXTRAORDINARY · NO SIGAS EL MOLDE en la espalda."},
  {id:155,name:"Purple Emblem",color:"Morado",cat:"Clásicos",price:PRECIO,img:"img/art89.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize morada con la E. brújula pequeña al frente y el logo EXTRAORDINARY · NO SIGAS EL MOLDE en la espalda."},
].map(p=>({...p,price:p.gender==="mujer"&&p.cat!=="Bodys y tops"?38000:(PRECIOS_CAT[p.cat]||PRECIO),img:p.img||`img/tee${String(p.id).padStart(2,"0")}.jpg`,sizes:p.gender==="mujer"?SIZES_W:SIZES,gender:p.gender||"hombre",desc:p.desc||DESC[p.cat]}));

/* ====== ESTADO ====== */
const prod=id=>PRODUCTS.find(p=>p.id===id);
const $=s=>document.querySelector(s);
const money=n=>"$"+n.toLocaleString("es-CO");
/* Disponibilidad por talla (solo si hay Supabase): STOCK[id][talla]=false => agotada */
const STOCK={};const sizeOK=(id,sz)=>!(STOCK[id]&&STOCK[id][sz]===false);const soldOut=p=>p.sizes.every(z=>!sizeOK(p.id,z));
const MAX_QTY=10;
let cart=[];try{cart=JSON.parse(localStorage.getItem("xo_cart2")||"[]")}catch(e){}
let filter="Todo",current=null,size=null;
const save=()=>{try{localStorage.setItem("xo_cart2",JSON.stringify(cart))}catch(e){}};
$("#year").textContent=new Date().getFullYear();
$("#waLink").href=$("#waLink2").href=$("#waLink3").href=$("#waFab").href="https://wa.me/"+CONFIG.whatsapp;

/* Favoritos: se guardan solo en este navegador */
let favs=[];try{favs=JSON.parse(localStorage.getItem("xo_fav")||"[]")}catch(e){}
let onlyFav=false;
const isFav=id=>favs.includes(id);
const favBtn=id=>`<button type="button" class="fav${isFav(id)?" on":""}" data-fav="${id}" aria-pressed="${isFav(id)}" aria-label="Guardar en favoritos">${isFav(id)?"♥":"♡"}</button>`;

/* ====== CATÁLOGO ====== */
let query="",sortBy="feat",gender="todo",fSize="",fColor="",fPrice="";
/* Imágenes: WebP (completa) y miniatura 400 px para listas. Las URLs externas (Supabase) se usan tal cual. */
const LOCAL=src=>/^img\/[^/]+\.jpg$/.test(src);
const webp=src=>LOCAL(src)?src.replace(/\.jpg$/,".webp"):src;
const thumb=src=>LOCAL(src)?src.replace("img/","img/t/").replace(/\.jpg$/,".webp"):src;
/* URL amigable de producto (página estática generada por tools/build-seo.js; existe para ids <= STATIC_MAX) */
const STATIC_MAX=155;
const slug=p=>p.name.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")+"-"+p.id;
const priceHTML=p=>p.cmp&&p.cmp>p.price?`<s class="was">${money(p.cmp)}</s> ${money(p.price)} <em class="off">-${Math.round((1-p.price/p.cmp)*100)}%</em>`:money(p.price);
/* Analítica (GA4) — solo si hay ID en store-config.js Y el visitante acepta */
const GA=(window.XO_ANALYTICS||{}).ga4;
const consent=()=>{try{return localStorage.getItem("xo_consent")}catch(e){return null}};
function loadGA(){if(!GA||window.__ga)return;window.__ga=1;const g=document.createElement("script");g.async=true;g.src="https://www.googletagmanager.com/gtag/js?id="+encodeURIComponent(GA);document.head.appendChild(g);window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag("js",new Date());gtag("config",GA,{anonymize_ip:true})}
const track=(n,o)=>{if(window.gtag&&consent()==="yes")gtag("event",n,o)};
const gaItem=p=>({item_id:String(p.id),item_name:p.name,item_category:p.cat,price:p.price});
const card=p=>`
  <article class="card" data-id="${p.id}" tabindex="0">
    <div class="art${p.photo?" tall":""}${soldOut(p)?" sold":""}"><img class="${p.photo?"ph":""}" src="${thumb(p.img)}" alt="${p.name} — camiseta ${p.color} ${p.gender==="mujer"?"de mujer ":""}EXTRAORDINARY" loading="lazy" decoding="async">${favBtn(p.id)}${p.badge?`<span class="flag">${p.badge==="NUEVO"?"Lo último":p.badge==="TOP"?"Destacado":p.badge==="LIMITADO"?"Edición limitada":p.badge}</span>`:""}</div>
    <div class="info">${p.badge==="NUEVO"?'<div class="tag">Lo último</div>':p.badge==="TOP"?'<div class="tag">Destacado</div>':'<div class="tag">&nbsp;</div>'}<h3>${p.name}</h3><div class="sub2">${p.cat} · ${p.color}</div><div class="price">${priceHTML(p)}</div></div>
  </article>`;
const PR={a:p=>p.price<=36000,b:p=>p.price>36000&&p.price<=38000,c:p=>p.price>38000};
// pass(p,skip): ¿el producto cumple todos los filtros (menos el indicado)? Sirve para contar resultados por opción.
const pass=(p,skip)=>(!onlyFav||isFav(p.id))&&(skip==="g"||gender==="todo"||p.gender===gender)&&(skip==="c"||filter==="Todo"||p.cat===filter)&&(skip==="s"||!fSize||p.sizes.includes(fSize))&&(skip==="k"||!fColor||p.color===fColor)&&(skip==="p"||!fPrice||PR[fPrice](p))&&(skip==="q"||!query||(p.name+" "+p.color+" "+p.cat+" "+p.desc).toLowerCase().includes(query));
function renderFilters(){
  const cats=["Todo",...new Set(PRODUCTS.filter(p=>gender==="todo"||p.gender===gender).map(p=>p.cat))];
  if(!cats.includes(filter))filter="Todo";
  $("#filters").innerHTML=cats.map(c=>{const n=PRODUCTS.filter(p=>pass(p,"c")&&(c==="Todo"||p.cat===c)).length;return`<button class="chip ${c===filter?"on":""}" data-c="${c}" ${n===0&&c!==filter?"disabled":""}>${c} <small>${n}</small></button>`}).join("");
}
function renderFacets(){
  const opt=(v,t,n,sel)=>`<option value="${v}" ${sel?"selected":""} ${n===0&&!sel?"disabled":""}>${t}${n==null?"":" ("+n+")"}</option>`;
  $("#fSize").innerHTML=opt("","Talla: todas",null,!fSize)+["XS","S","M","L","XL"].map(z=>opt(z,"Talla "+z,PRODUCTS.filter(p=>pass(p,"s")&&p.sizes.includes(z)).length,fSize===z)).join("");
  $("#fColor").innerHTML=opt("","Color: todos",null,!fColor)+[...new Set(PRODUCTS.map(p=>p.color))].sort().map(c=>opt(c,c,PRODUCTS.filter(p=>pass(p,"k")&&p.color===c).length,fColor===c)).join("");
  $("#fPrice").innerHTML=opt("","Precio: todos",null,!fPrice)+[["a","Hasta $36.000"],["b","$36.000 – $38.000"],["c","Más de $38.000"]].map(([k,t])=>opt(k,t,PRODUCTS.filter(p=>pass(p,"p")&&PR[k](p)).length,fPrice===k)).join("");
}
const PASO=12;let limits={},lastKey="";
const more=(k,L)=>{const n=limits[k]||PASO;return L.length>n?`<button type="button" class="more" data-more="${k}">Ver más <small>(${L.length-n} por ver)</small></button>`:""};
const top_=(k,L)=>L.slice(0,limits[k]||PASO);
function renderGrid(){
  const key=[gender,filter,fSize,fColor,fPrice,query,sortBy,onlyFav].join("|");if(key!==lastKey){limits={};lastKey=key}
  let list=PRODUCTS.filter(p=>pass(p));
  if(sortBy==="az")list=[...list].sort((a,b)=>a.name.localeCompare(b.name));
  if(sortBy==="new")list=[...list].sort((a,b)=>b.id-a.id);
  if(sortBy==="pa")list=[...list].sort((a,b)=>a.price-b.price||b.id-a.id);
  if(sortBy==="pd")list=[...list].sort((a,b)=>b.price-a.price||b.id-a.id);
  const g=$("#grid");
  if(gender==="todo"){
    // "Todo": un bloque por género (Hombre / Mujer), cada uno con su encabezado
    g.classList.add("grouped");
    g.innerHTML=[["hombre","Hombre"],["mujer","Mujer"]].map(([k,t])=>{const L=list.filter(p=>p.gender===k);return L.length?`<section class="gblock"><div class="gh"><h3>${t} <small>(${L.length})</small></h3><button type="button" class="gh-link" data-g="${k}">Ver solo ${t.toLowerCase()} →</button></div><div class="grid">${top_(k,L).map(card).join("")}</div>${more(k,L)}</section>`:""}).join("");
  }else{g.classList.remove("grouped");g.innerHTML=top_("uno",list).map(card).join("")+more("uno",list)}
  $("#count").textContent=`(${list.length})`;$("#none").hidden=list.length>0;
  renderFilters();renderFacets();renderActive();
  if($("#fShow"))$("#fShow").textContent=`Ver ${list.length} producto${list.length===1?"":"s"}`;
}
function activeList(){
  const L=[];
  if(gender!=="todo")L.push(["g",gender==="mujer"?"Mujer":"Hombre"]);
  if(filter!=="Todo")L.push(["c",filter]);
  if(fSize)L.push(["s","Talla "+fSize]);
  if(fColor)L.push(["k","Color "+fColor]);
  if(fPrice)L.push(["p",{a:"Hasta $36.000",b:"$36.000 – $38.000",c:"Más de $38.000"}[fPrice]]);
  if(query)L.push(["q","Búsqueda: "+query]);
  if(onlyFav)L.push(["f","Favoritos"]);
  return L;
}
function renderActive(){
  const L=activeList(),el=$("#active");
  el.innerHTML=L.length?L.map(([k,t])=>`<button type="button" class="af" data-k="${k}">${t} ✕</button>`).join("")+`<button type="button" class="clear" data-k="all">Limpiar todo</button>`:"";
  const ob=$("#openFilters");if(ob)ob.textContent=L.length?`☰ Filtrar (${L.length})`:"☰ Filtrar";
}
function clearFilter(k){
  if(k==="all"||k==="g"){gender="todo";document.querySelectorAll("#gender button").forEach(b=>b.classList.toggle("on",b.dataset.g==="todo"))}
  if(k==="all"||k==="f")onlyFav=false;
  if(k==="all"||k==="c")filter="Todo";
  if(k==="all"||k==="s"){fSize="";$("#fSize").value=""}
  if(k==="all"||k==="k"){fColor="";$("#fColor").value=""}
  if(k==="all"||k==="p"){fPrice="";$("#fPrice").value=""}
  if(k==="all"||k==="q"){query="";$("#q").value=""}
  renderFilters();renderGrid();
}
function setGender(g,scroll){gender=g;filter="Todo";if(!PRODUCTS.some(p=>pass(p)))fSize=fColor=fPrice="";document.querySelectorAll("#gender button").forEach(b=>b.classList.toggle("on",b.dataset.g===g));renderFilters();renderGrid();if(scroll)$("#tienda").scrollIntoView({behavior:"smooth"})}
document.querySelectorAll("#gender button").forEach(b=>b.addEventListener("click",()=>setGender(b.dataset.g)));
$("#grid").addEventListener("click",e=>{const b=e.target.closest(".gh-link");if(b)setGender(b.dataset.g);
  const m=e.target.closest(".more");if(m){const k=m.dataset.more;limits[k]=(limits[k]||PASO)+PASO;renderGrid()}});
function paintFavs(){
  const n=favs.filter(id=>prod(id)).length;$("#favCount").textContent=n;
  document.querySelectorAll("[data-fav]").forEach(b=>{const on=isFav(+b.dataset.fav);b.classList.toggle("on",on);b.setAttribute("aria-pressed",on);b.firstChild.textContent=on?"♥":"♡"});
}
// En captura, para que tocar el corazón no abra el producto
document.addEventListener("click",e=>{const b=e.target.closest("[data-fav]");if(!b)return;e.stopPropagation();e.preventDefault();
  const id=+b.dataset.fav;favs=isFav(id)?favs.filter(x=>x!==id):[...favs,id];
  try{localStorage.setItem("xo_fav",JSON.stringify(favs))}catch(x){}
  toast(isFav(id)?"Guardado en favoritos ♥":"Quitado de favoritos");paintFavs();if(onlyFav)renderGrid()},true);
document.addEventListener("keydown",e=>{if(e.target.closest("[data-fav]"))e.stopPropagation()},true);
$("#openFavs").onclick=()=>{
  if(!onlyFav&&!favs.some(id=>prod(id))){toast("Toca el ♡ de una prenda para guardarla");return}
  const on=!onlyFav;clearFilter("all");onlyFav=on;renderGrid();$("#tienda").scrollIntoView({behavior:"smooth"})};
paintFavs();
document.querySelectorAll("[data-gender]").forEach(a=>a.addEventListener("click",e=>{e.preventDefault();setGender(a.dataset.gender,true)}));
function setFilter(c,scroll){filter=c;renderFilters();renderGrid();if(scroll)$("#tienda").scrollIntoView({behavior:"smooth"})}
renderFilters();renderGrid();
/* Filtros avanzados */
const uniq=arr=>[...new Set(arr)];
const fMap={fSize:v=>fSize=v,fColor:v=>fColor=v,fPrice:v=>fPrice=v};
for(const id in fMap)$("#"+id).addEventListener("change",e=>{fMap[id](e.target.value);renderGrid()});
$("#fClear").onclick=()=>clearFilter("all");
$("#filters").addEventListener("click",e=>{const c=e.target.closest(".chip");if(c)setFilter(c.dataset.c)});
const sug=document.createElement("div");sug.className="sug";sug.hidden=true;$("#q").parentElement.appendChild(sug);
$("#q").addEventListener("input",e=>{query=e.target.value.trim().toLowerCase();renderGrid();
  const m=query.length>1?PRODUCTS.filter(p=>(p.name+" "+p.color+" "+p.cat).toLowerCase().includes(query)).slice(0,6):[];
  sug.innerHTML=m.map(p=>`<button type="button" data-id="${p.id}"><img src="${thumb(p.img)}" alt=""><span>${p.name}<small>${p.cat} · ${p.color}</small></span><b>${money(p.price)}</b></button>`).join("");sug.hidden=!m.length;
  if(query&&!m.length)$("#tienda").scrollIntoView({behavior:"smooth"})});
sug.addEventListener("click",e=>{const b=e.target.closest("button");if(b){sug.hidden=true;openProduct(+b.dataset.id)}});
document.addEventListener("click",e=>{if(!e.target.closest(".search"))sug.hidden=true});
/* Panel lateral: SOLO filtros (en celular/tablet). Los controles se mueven al panel y vuelven en escritorio. */
const mq=matchMedia("(max-width:1000px)");
const movers=[$("#gender"),document.querySelector("#tienda .bar"),document.querySelector("#tienda .adv")];
const homes=movers.map(n=>{const c=document.createComment("slot");n.parentNode.insertBefore(c,n);return c});
function placeFilters(){movers.forEach((n,i)=>mq.matches?$("#fpBody").appendChild(n):homes[i].after(n));if(!mq.matches)setFP(false)}
const setFP=o=>{document.body.classList.toggle("fp-open",o);$("#burger").setAttribute("aria-expanded",o);$("#fpanel").setAttribute("aria-hidden",!o);document.body.style.overflow=o?"hidden":($("#pdp").hidden?"":"hidden")};
mq.addEventListener("change",placeFilters);placeFilters();
$("#burger").addEventListener("click",()=>setFP(!document.body.classList.contains("fp-open")));
$("#openFilters").onclick=()=>setFP(true);
const closeFP=()=>{setFP(false);setTimeout(()=>$("#tienda").scrollIntoView({behavior:"smooth"}),60)};
$("#fpOv").onclick=$("#fpX").onclick=$("#fShow").onclick=closeFP;
$("#active").addEventListener("click",e=>{const b=e.target.closest("[data-k]");if(b)clearFilter(b.dataset.k)});
$("#noneClear").onclick=()=>clearFilter("all");
$("#fpClear").onclick=()=>clearFilter("all");
const goTop=e=>{e&&e.preventDefault();scrollTo({top:0,behavior:"smooth"})};
$("#toTop").onclick=$("#footTop").onclick=goTop;
addEventListener("scroll",()=>{$("#toTop").hidden=scrollY<700},{passive:true});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&document.body.classList.contains("fp-open"))setFP(false)});
$("#sort").addEventListener("change",e=>{sortBy=e.target.value;renderGrid()});
for(const id of ["#grid","#newRow"]){
  $(id).addEventListener("click",e=>{const c=e.target.closest(".card");if(c)openProduct(+c.dataset.id)});
  $(id).addEventListener("keydown",e=>{if(e.key==="Enter"){const c=e.target.closest(".card");if(c)openProduct(+c.dataset.id)}});
}
/* Lo último */
function renderSections(){
$("#newRow").innerHTML=[...PRODUCTS].sort((a,b)=>(b.badge?1:0)-(a.badge?1:0)||b.id-a.id).slice(0,10).map(card).join("");
/* Destacados (selección de la marca) */
$("#featRow").innerHTML=PRODUCTS.filter(p=>p.badge==="TOP").map(card).join("");
}
renderSections();
$("#featRow").addEventListener("click",e=>{const c=e.target.closest(".card");if(c)openProduct(+c.dataset.id)});
$("#dpv").onclick=()=>scrollBy($("#featRow"),-1);$("#dnx").onclick=()=>scrollBy($("#featRow"),1);
/* Compra por estilo */
const TILES=[["Clásicos",112],["Diseños",25]];
$("#tiles").innerHTML=`<a class="tile" href="#tienda" data-gender="mujer"><img src="img/t/mujer04.webp" alt="Mujer" loading="lazy" decoding="async"><span>Mujer</span></a>`+TILES.map(([c,id])=>`<a class="tile" href="#tienda" data-go="${c}"><img src="${thumb(prod(id).img)}" alt="${c}" loading="lazy" decoding="async"><span>${c}</span></a>`).join("");
$("#tiles").addEventListener("click",e=>{const t=e.target.closest(".tile");if(!t)return;e.preventDefault();if(t.dataset.gender){setGender(t.dataset.gender,true)}else{setGender("todo");setFilter(t.dataset.go,true)}});
/* Compra el look */
const lookHTML=p=>`<div class="look-card" data-id="${p.id}"><img src="${webp(p.img)}" alt="Look ${p.name} — EXTRAORDINARY" loading="lazy" decoding="async"><div class="lbl"><span>${p.name}</span><i>→</i></div></div>`;
function renderLooks(){$("#lookRow").innerHTML=PRODUCTS.filter(p=>p.photo&&p.gender==="hombre").map(lookHTML).join("");
$("#lookRowW").innerHTML=PRODUCTS.filter(p=>p.photo&&p.gender==="mujer").map(lookHTML).join("")}
renderLooks();
for(const id of ["#lookRow","#lookRowW"])$(id).addEventListener("click",e=>{const t=e.target.closest(".look-card");if(t)openProduct(+t.dataset.id)});
/* Carruseles */
const scrollBy=(el,d)=>el.scrollBy({left:d*el.clientWidth*.8,behavior:"smooth"});
$("#pv").onclick=()=>scrollBy($("#newRow"),-1);$("#nx").onclick=()=>scrollBy($("#newRow"),1);
$("#lpv").onclick=()=>scrollBy($("#lookRow"),-1);$("#lnx").onclick=()=>scrollBy($("#lookRow"),1);
$("#wpv").onclick=()=>scrollBy($("#lookRowW"),-1);$("#wnx").onclick=()=>scrollBy($("#lookRowW"),1);
/* Hero: cambia de look cada 5 s */
const slides=[...document.querySelectorAll(".slide")];let si=0,st;
$("#dots").innerHTML=slides.map((_,i)=>`<button data-i="${i}" aria-label="Foto ${i+1}"></button>`).join("");
function showSlide(i){si=i;slides.forEach((s,k)=>s.classList.toggle("on",k===i));[...$("#dots").children].forEach((d,k)=>d.classList.toggle("on",k===i))}
function loop(){clearInterval(st);st=setInterval(()=>showSlide((si+1)%slides.length),5000)}
$("#dots").addEventListener("click",e=>{const b=e.target.closest("button");if(b){showSlide(+b.dataset.i);loop()}});
showSlide(0);if(!matchMedia("(prefers-reduced-motion: reduce)").matches)loop();

/* ====== PRODUCTO (página de detalle: #/producto/ID) ====== */
/* Datos reales del producto: llénalos y aparecerán en la ficha. Vacío = no se muestra. */
const DETALLES={material:"",cuidado:"",corte:"Oversize",guiaTallas:null}; // guiaTallas: [["S","ancho cm","largo cm"],…]
let qty=1,fromSite=false;
const baseURL=()=>location.origin+location.pathname.replace(/[^/]*$/,"");
const pageURL=id=>{const p=prod(id);return p&&id<=STATIC_MAX?baseURL()+"producto/"+slug(p)+"/":baseURL()+"#/producto/"+id};
function openProduct(id){fromSite=true;location.hash="#/producto/"+id}
/* Camisetas con estampado por los dos lados: la foto principal es la espalda y aquí va el frente. */
const FRENTE={119:"img/art82-frente.jpg",120:"img/art83-frente.jpg",150:"img/art84-frente.jpg",151:"img/art85-frente.jpg",152:"img/art86-frente.jpg",153:"img/art87-frente.jpg",154:"img/art88-frente.jpg",155:"img/art89-frente.jpg"};
function paintViews(p){
  const box=$("#pViews"),f=FRENTE[p.id];box.hidden=!f||!LOCAL(p.img);if(box.hidden){box.innerHTML="";return}
  const v=[["Espalda",p.img],["Frente",f]];
  box.innerHTML=v.map(([t,src],i)=>`<button type="button" class="${i?"":"on"}" data-src="${webp(src)}" aria-pressed="${!i}"><img src="${thumb(src)}" alt=""><span>${t}</span></button>`).join("");
  box.querySelectorAll("button").forEach(b=>b.onclick=()=>{box.querySelectorAll("button").forEach(x=>{x.classList.toggle("on",x===b);x.setAttribute("aria-pressed",x===b)});$("#zoom").classList.remove("on");$("#pImg").src=b.dataset.src;$("#pImg").alt=p.name+" — "+b.textContent.trim().toLowerCase()});
}
function showPdp(id){
  const p=prod(id);if(!p){location.hash="";return}
  current=p;size=null;qty=1;
  $("#pImg").src=webp(p.img);$("#pImg").alt=p.name+" — EXTRAORDINARY";$("#zoom").classList.remove("on");
  paintViews(p);
  $("#pCat").textContent=(p.cat+" · "+p.color).toUpperCase();$("#pName").textContent=p.name;
  $("#pPrice").innerHTML=priceHTML(p);$("#sPrice").innerHTML=priceHTML(p);$("#pDesc").textContent=p.desc;$("#pErr").textContent="";$("#qVal").textContent=1;
  const rows=[["Color",p.color],["Corte",DETALLES.corte],["Material",DETALLES.material],["Cuidado",DETALLES.cuidado]].filter(r=>r[1]);
  $("#pSpecs").innerHTML=rows.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");
  paintSizes();
  $("#crumbs").innerHTML=`<a href="#" data-x="home">Inicio</a> › <a href="#tienda" data-x="shop">${p.gender==="mujer"?"Mujer":"Hombre"}</a> › <a href="#tienda" data-x="cat" data-c="${p.cat}">${p.cat}</a> › <span>${p.name}</span>`;
  $("#pFav").dataset.fav=p.id;paintFavs();
  $("#pSizeHelp").href="https://wa.me/"+CONFIG.whatsapp+"?text="+encodeURIComponent("Hola! Tengo dudas con la talla de "+p.name);
  $("#shWa").href="https://wa.me/?text="+encodeURIComponent(p.name+" — EXTRAORDINARY "+pageURL(p.id));
  const rel=PRODUCTS.filter(x=>x.id!==p.id&&x.gender===p.gender);
  const same=rel.filter(x=>x.cat===p.cat);$("#related").innerHTML=[...same,...rel.filter(x=>x.cat!==p.cat)].slice(0,4).map(card).join("");
  document.title=p.name+" — EXTRAORDINARY";track("view_item",{currency:"COP",value:p.price,items:[gaItem(p)]});
  let ld=document.getElementById("ldp");if(!ld){ld=document.createElement("script");ld.type="application/ld+json";ld.id="ldp";document.head.appendChild(ld)}
  ld.textContent=JSON.stringify({"@context":"https://schema.org","@type":"Product",name:p.name,description:p.desc,color:p.color,image:new URL(p.img,location.href).href,url:pageURL(p.id),brand:{"@type":"Brand",name:"EXTRAORDINARY"},offers:{"@type":"Offer",priceCurrency:"COP",price:p.price,url:pageURL(p.id)}});
  $("#pdp").hidden=false;$("#pdp").scrollTop=0;document.body.style.overflow="hidden";
}
function hidePdp(){if($("#pdp").hidden)return;$("#pdp").hidden=true;document.body.style.overflow="";document.title="EXTRAORDINARY — More than a brand";document.getElementById("ldp")?.remove()}
function route(){const m=location.hash.match(/^#\/producto\/(\d+)/);m?showPdp(+m[1]):hidePdp()}
window.addEventListener("hashchange",route);
$("#pdpClose").onclick=()=>{if(fromSite){fromSite=false;history.back()}else location.hash=""};
$("#crumbs").addEventListener("click",e=>{const a=e.target.closest("a");if(!a)return;e.preventDefault();location.hash="";if(a.dataset.x==="cat"){setGender(current.gender);setFilter(a.dataset.c,true)}else if(a.dataset.x==="shop"){setGender(current.gender,true)}else scrollTo(0,0)});
$("#related").addEventListener("click",e=>{const c=e.target.closest(".card");if(c)openProduct(+c.dataset.id)});
$("#zoom").addEventListener("click",e=>{$("#zoom").classList.toggle("on");const r=$("#zoom").getBoundingClientRect();$("#pImg").style.transformOrigin=((e.clientX-r.left)/r.width*100)+"% "+((e.clientY-r.top)/r.height*100)+"%"});
$("#zoom").addEventListener("mousemove",e=>{if(!$("#zoom").classList.contains("on"))return;const r=$("#zoom").getBoundingClientRect();$("#pImg").style.transformOrigin=((e.clientX-r.left)/r.width*100)+"% "+((e.clientY-r.top)/r.height*100)+"%"});
function paintSizes(){$("#pSizes").innerHTML=current.sizes.map(s=>`<button class="sz ${s===size?"on":""}" data-s="${s}" aria-pressed="${s===size}" ${sizeOK(current.id,s)?"":"disabled title=\"Agotada\""}>${s}${sizeOK(current.id,s)?"":"<small>agotada</small>"}</button>`).join("")}
$("#pSizes").addEventListener("click",e=>{const b=e.target.closest(".sz:not([disabled])");if(b){size=b.dataset.s;$("#pErr").textContent="";paintSizes()}});
$("#qDec").onclick=()=>{qty=Math.max(1,qty-1);$("#qVal").textContent=qty};$("#qInc").onclick=()=>{qty=Math.min(10,qty+1);$("#qVal").textContent=qty};
function addCurrent(){
  if(!size){$("#pErr").textContent="Elige una talla para continuar.";$("#pSizes").scrollIntoView({block:"center",behavior:"smooth"});return false}
  const key=`${current.id}|${size}`,ex=cart.find(i=>i.key===key);
  ex?ex.qty=Math.min(10,ex.qty+qty):cart.push({key,id:current.id,size,qty});
  save();renderCart();track("add_to_cart",{currency:"COP",value:current.price*qty,items:[{...gaItem(current),quantity:qty}]});return true;
}
$("#pAdd").onclick=()=>{if(addCurrent()){toast("Agregado al carrito ✓");openCart()}};
$("#pBuy").onclick=()=>{if(addCurrent()){openCart();$("#checkout").hidden=false;$("#goBtn").textContent="ENVIAR PEDIDO POR WHATSAPP"}};
$("#shCopy").onclick=async()=>{try{await navigator.clipboard.writeText(pageURL(current.id));toast("Enlace copiado ✓")}catch(e){toast("No se pudo copiar. Copia la dirección del navegador.")}};

/* ====== BOLSA ====== */
let cpn=null; // {code,discount,sub}: cupón validado por el servidor para ese subtotal
// Envío gratis en Medellín (misma regla que create_order en el servidor)
const inMedellin=()=>$("#cCity").value==="Medellín";
function totals(){
  const sub=cart.reduce((s,i)=>s+prod(i.id).price*i.qty,0);
  const disc=cpn&&cpn.sub===sub?cpn.discount:0;
  const ship=sub===0||inMedellin()?0:CONFIG.shippingCost;
  return{sub,ship,disc,total:sub-disc+ship};
}
function renderCart(){
  cart=cart.filter(i=>prod(i.id));
  cart.forEach(i=>i.qty=Math.min(MAX_QTY,i.qty)); // el servidor rechaza más de 10 por renglón
  $("#cartCount").textContent=cart.reduce((s,i)=>s+i.qty,0);
  $("#cartItems").innerHTML=cart.length?cart.map(i=>{const p=prod(i.id);return`
   <div class="item"><img src="${thumb(p.img)}" alt="">
   <div><h4>${p.name}</h4><small>${p.color} · Talla ${i.size}</small><br>
   <span class="qty"><button data-a="dec" data-k="${i.key}">−</button>${i.qty}<button data-a="inc" data-k="${i.key}">+</button></span></div>
   <div style="text-align:right"><b class="price">${money(p.price*i.qty)}</b><br><button class="rm" data-a="rm" data-k="${i.key}">Quitar</button></div></div>`}).join(""):`<div class="empty">Tu bolsa está vacía.<br>Elige algo extraordinario.</div>`;
  $("#goBtn").disabled=!cart.length;$("#goBtn").style.opacity=cart.length?1:.4;
  const t=totals();
  $("#subtotal").textContent=money(t.sub);$("#shipping").textContent=t.ship?money(t.ship):"Gratis";$("#total").textContent=money(t.total);
  $("#discRow").hidden=!t.disc;$("#discount").textContent="−"+money(t.disc);
  if(cpn&&cpn.sub!==t.sub){cpn=null;$("#cpMsg").textContent="Tu carrito cambió: vuelve a aplicar el cupón."}
  $("#shipBar").textContent=t.sub===0?"":inMedellin()?"¡Envío gratis en Medellín!":"Envío gratis en Medellín.";
}
$("#cartItems").addEventListener("click",e=>{
  const b=e.target.closest("[data-a]");if(!b)return;
  const i=cart.find(x=>x.key===b.dataset.k);if(!i)return;
  if(b.dataset.a==="inc"){if(i.qty>=MAX_QTY){toast("Máximo "+MAX_QTY+" unidades por talla");return}i.qty++}if(b.dataset.a==="dec")i.qty--;
  if(b.dataset.a==="rm"||i.qty<=0)cart=cart.filter(x=>x!==i);
  save();renderCart();
});
function openCart(){$("#drawer").classList.add("open");$("#overlay").hidden=false;$("#drawer").setAttribute("aria-hidden","false")}
function closeCart(){$("#drawer").classList.remove("open");$("#overlay").hidden=true;$("#drawer").setAttribute("aria-hidden","true");$("#checkout").hidden=true;$("#goBtn").textContent="FINALIZAR PEDIDO"}
$("#openCart").onclick=openCart;$("#closeCart").onclick=closeCart;$("#overlay").onclick=closeCart;
document.addEventListener("keydown",e=>{if(e.key==="Escape"){if(!$("#drawer").classList.contains("open")&&!$("#pdp").hidden)$("#pdpClose").click();closeCart()}});

// Solo se entrega en el Valle de Aburrá (Antioquia).
const DEP="Antioquia",MUNICIPIOS=["Medellín","Bello","Itagüí","Envigado","Sabaneta","La Estrella","Caldas","Copacabana","Girardota","Barbosa"];
$("#cCity").innerHTML+=MUNICIPIOS.map(m=>`<option>${m}</option>`).join("");
const WOMPI_ON=!!(CONFIG.wompi&&CONFIG.wompi.publicKey&&CONFIG.wompi.signatureEndpoint);
if(WOMPI_ON)$("#cPay").insertAdjacentHTML("afterbegin",'<option value="WOMPI">Pagar en línea (tarjeta, PSE, Nequi) — Wompi</option>');
const FIELDS=["#cName","#cPhone","#cMail","#cCity","#cAddr","#cOk"];
FIELDS.forEach(f=>$(f).addEventListener("input",()=>$(f).classList.remove("bad")));
$("#cCity").addEventListener("change",renderCart);
$("#goBtn").onclick=async()=>{
  const co=$("#checkout");
  if(co.hidden){co.hidden=false;$("#goBtn").textContent="ENVIAR PEDIDO POR WHATSAPP";track("begin_checkout",{currency:"COP",value:totals().total,items:cart.map(i=>({...gaItem(prod(i.id)),quantity:i.qty}))});return}
  const v=id=>$(id).value.trim(),name=v("#cName"),phone=v("#cPhone").replace(/[\s-]/g,""),mail=v("#cMail"),dep=DEP,city=v("#cCity"),addr=v("#cAddr"),note=v("#cNote"),pay=v("#cPay");
  const bad=[];
  if(name.split(/\s+/).length<2)bad.push(["#cName","Escribe tu nombre y apellido."]);
  if(!/^(\+?57)?3\d{9}$/.test(phone))bad.push(["#cPhone","Escribe un celular colombiano válido (10 dígitos, empieza por 3)."]);
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail))bad.push(["#cMail","Escribe un correo válido."]);
  if(!MUNICIPIOS.includes(city))bad.push(["#cCity","Selecciona el municipio."]);
  if(addr.length<6)bad.push(["#cAddr","Escribe la dirección completa."]);
  if(!$("#cOk").checked)bad.push(["#cOk","Marca la casilla para aceptar los términos y la política de datos."]);
  FIELDS.forEach(f=>$(f).classList.toggle("bad",bad.some(b=>b[0]===f)));
  if(bad.length){$("#cErr").textContent=bad[0][1];$(bad[0][0]).focus();return}
  $("#cErr").textContent="";
  let t=totals(),ref=null;
  const lines=cart.map(i=>{const p=prod(i.id);return`• ${i.qty}x ${p.name} (${p.color}, talla ${i.size}) — ${money(p.price*i.qty)}`});
  if(SB.enabled()){
    // El pedido se registra en el servidor: precios, inventario y cupón se validan allí.
    const btn=$("#goBtn"),txt=btn.textContent;btn.disabled=true;btn.textContent="REGISTRANDO PEDIDO…";
    ref="EXTRA-"+Date.now().toString(36).toUpperCase()+"-"+Math.random().toString(36).slice(2,6).toUpperCase();
    try{
      const r=await SB.rpc("create_order",{p:{reference:ref,name,phone,email:mail,dep,city,address:addr,note,accept:true,pay_method:pay==="WOMPI"?"Wompi":pay,coupon:cpn&&cpn.sub===t.sub?cpn.code:"",items:cart.map(i=>({id:i.id,size:i.size,qty:i.qty}))}});
      t={sub:r.subtotal,ship:r.shipping,disc:r.discount,total:r.total};
    }catch(e){$("#cErr").textContent=orderError(e);btn.disabled=false;btn.textContent=txt;if(/AGOTADO/.test(e.message))loadRemote();return}
    btn.disabled=false;btn.textContent=txt;
  }
  const msg=`Hola EXTRAORDINARY! Quiero hacer este pedido:${ref?"\nPedido N°: "+ref:""}\n\n${lines.join("\n")}\n\nSubtotal: ${money(t.sub)}${t.disc?"\nDescuento: −"+money(t.disc):""}\nEnvío: ${t.ship?money(t.ship):"Gratis"}\nTOTAL: ${money(t.total)}\n\nMedio de pago: ${pay==="WOMPI"?"Wompi (en línea)":pay}\n\nNombre: ${name}\nTeléfono: ${phone}\nCorreo: ${mail}\nDepartamento: ${dep}\nCiudad: ${city}\nDirección: ${addr}${note?"\nNota: "+note:""}\n\nAcepto los términos y la política de datos.`;
  if(pay==="WOMPI"){payWompi({name,phone,mail,dep,city,addr,msg,lines,ref});return}
  track("generate_lead",{currency:"COP",value:t.total,transaction_id:ref||undefined});
  const w=window.open("https://wa.me/"+CONFIG.whatsapp+"?text="+encodeURIComponent(msg),"_blank");
  if(!w){location.href="https://wa.me/"+CONFIG.whatsapp+"?text="+encodeURIComponent(msg)}
  cart=[];cpn=null;save();renderCart();closeCart();toast("Abrimos WhatsApp para enviar tu pedido ✓");
};
function orderError(e){
  const m=e.message||"";
  if(m.includes("AGOTADO:"))return "Se agotó "+m.split("AGOTADO:")[1].trim()+". Actualizamos la disponibilidad: ajusta tu carrito.";
  if(m.includes("CUPON_MINIMO"))return "El cupón requiere una compra mínima de "+money(+m.split("CUPON_MINIMO:")[1]||0)+".";
  if(m.includes("CUPON_INVALIDO"))return "Ese cupón no es válido o ya venció.";
  if(m.includes("PRODUCTO_NO_DISPONIBLE"))return "Un producto de tu carrito ya no está disponible.";
  return "No pudimos registrar tu pedido. Revisa tus datos o inténtalo de nuevo.";
}
$("#cpWrap").hidden=!SB.enabled();
$("#cApply").onclick=async()=>{
  const code=$("#cCoupon").value.trim().toUpperCase(),t=totals();
  if(!code){$("#cpMsg").textContent="Escribe un código.";return}
  if(!t.sub){$("#cpMsg").textContent="Tu bolsa está vacía.";return}
  try{const d=await SB.rpc("validate_coupon",{code,subtotal:t.sub});cpn={code,discount:d,sub:t.sub};renderCart();$("#cpMsg").textContent="Cupón aplicado: −"+money(d)+" ✓"}
  catch(e){cpn=null;renderCart();$("#cpMsg").textContent=orderError(e)}
};
/* Consentimiento de analítica */
if(GA){if(consent()==="yes")loadGA();else if(!consent())$("#consent").hidden=false}
$("#cYes").onclick=()=>{try{localStorage.setItem("xo_consent","yes")}catch(e){}$("#consent").hidden=true;loadGA()};
$("#cNo").onclick=()=>{try{localStorage.setItem("xo_consent","no")}catch(e){}$("#consent").hidden=true};
/* Suscripción a novedades (requiere Supabase; sin él se muestra el enlace a Instagram) */
$("#nl").hidden=!SB.enabled();$("#nlAlt").hidden=SB.enabled();
$("#nl").addEventListener("submit",async e=>{e.preventDefault();const m=$("#nlMail").value.trim(),b=e.target.querySelector("button");
  if(!$("#nlOk").checked){$("#nlMsg").textContent="Debes aceptar el tratamiento de tus datos para suscribirte.";return}
  b.disabled=true;
  try{await SB.insert("subscribers",[{email:m,consent:true}],true);$("#nlMsg").textContent="¡Listo! Ya estás en la lista ✓";e.target.reset()}
  catch(err){$("#nlMsg").textContent=err.status===409?"Ese correo ya estaba suscrito ✓":"No pudimos suscribirte. Revisa el correo e inténtalo de nuevo."}
  b.disabled=false});
$("#sAdd").onclick=()=>$("#pAdd").click();
async function loadRemote(){
  if(!SB.enabled())return;
  try{
    const [rows,stk,st]=await Promise.all([SB.select("products",{select:"*",active:"eq.true",order:"id.asc"}),SB.select("stock_public",{select:"*"}),SB.select("settings",{select:"*"})]);
    if(!rows.length)return; // base vacía: se conserva el catálogo estático
    PRODUCTS.length=0;
    rows.forEach(r=>PRODUCTS.push({id:r.id,name:r.name,color:r.color,cat:r.cat,gender:r.gender,price:r.price,cmp:r.compare_price||undefined,img:r.img,photo:r.photo,badge:r.badge||undefined,desc:r.description||DESC[r.cat],sizes:r.gender==="mujer"?SIZES_W:SIZES}));
    for(const k in STOCK)delete STOCK[k];
    stk.forEach(x=>{(STOCK[x.product_id]=STOCK[x.product_id]||{})[x.size]=x.available});
    const S=Object.fromEntries(st.map(x=>[x.key,x.value]));
    if(S.shipping_cost!==undefined&&S.shipping_cost!=="")CONFIG.shippingCost=+S.shipping_cost;
    renderFilters();renderGrid();renderSections();renderLooks();renderCart();paintFavs();route();
  }catch(e){console.warn("Catálogo remoto no disponible; se usa el catálogo estático.",e)}
}
async function payWompi(d){
  const btn=$("#goBtn");btn.disabled=true;const txt=btn.textContent;btn.textContent="PREPARANDO PAGO…";
  try{
    const reference=d.ref||("EXTRA-"+Date.now().toString(36).toUpperCase()+"-"+Math.random().toString(36).slice(2,6).toUpperCase());
    const r=await fetch(CONFIG.wompi.signatureEndpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(d.ref?{reference}:{reference,items:cart.map(i=>({id:i.id,qty:i.qty}))})});
    if(!r.ok)throw new Error("firma "+r.status);
    const sg=await r.json();
    localStorage.setItem("xo_pending",JSON.stringify({reference,env:CONFIG.wompi.env,amount:sg.amountInCents,msg:d.msg.replace("Quiero hacer este pedido:","Pedido PAGADO en línea con Wompi (ref. "+reference+"):"),ts:Date.now()}));
    const q=new URLSearchParams({"public-key":CONFIG.wompi.publicKey,currency:sg.currency,"amount-in-cents":sg.amountInCents,reference:sg.reference,"signature:integrity":sg.signature,
      "redirect-url":location.origin+location.pathname.replace(/[^/]*$/,"")+"pago.html","customer-data:email":d.mail,"customer-data:full-name":d.name,"customer-data:phone-number":d.phone.replace(/^\+?57/,""),"customer-data:phone-number-prefix":"+57",
      "shipping-address:address-line-1":d.addr,"shipping-address:city":d.city,"shipping-address:region":d.dep,"shipping-address:country":"CO","shipping-address:phone-number":d.phone.replace(/^\+?57/,"")});
    location.href="https://checkout.wompi.co/p/?"+q.toString();
  }catch(e){$("#cErr").textContent="No pudimos iniciar el pago en línea. Intenta de nuevo o elige otro medio de pago.";btn.disabled=false;btn.textContent=txt}
}
renderCart();route();loadRemote();
let tt;function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("show");clearTimeout(tt);tt=setTimeout(()=>t.classList.remove("show"),2600)}
