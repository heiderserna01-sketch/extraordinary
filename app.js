/* ====== CONFIGURA TU TIENDA ====== */
const CONFIG = {
  whatsapp: "573242465945",   // 57 (Colombia) + tu número, sin + ni espacios
  freeShippingFrom: 200000,
  shippingCost: 12000
};

/* ====== PRECIO ======
   Costo: docena $200.000 + logo y bolsa $40.000 = $240.000 -> $20.000 por camisa.
   GANANCIA = lo que ganas por camisa. Precio de venta = costo + ganancia. */
const COSTO_DOCENA = 200000, PERSONALIZACION = 40000, GANANCIA = 40000;
const PRECIO = (COSTO_DOCENA + PERSONALIZACION) / 12 + GANANCIA;

/* ====== PRODUCTOS (una camiseta por imagen de img/teeNN.jpg) ====== */
const SIZES = ["S","M","L","XL"];
const DESC = {
  "Logo pecho":"Camiseta oversize 100% algodón premium con logo bordado en el pecho, etiqueta tejida en la manga y en el ruedo.",
  "Wordmark":"Camiseta oversize con el logo y la palabra EXTRAORDINARY al frente. Tela suave, fresca y de alta durabilidad.",
  "Vertical":"Camiseta oversize con el logo vertical sobre el pecho. Hombro caído y corte boxy.",
  "Espalda":"Camiseta oversize con gran logo E. en la espalda. Una prenda que se nota desde cualquier lado."
};
const PRODUCTS = [
  {id:25,name:"Silver Dragon",color:"Negro",cat:"Diseños",price:PRECIO,img:"img/art01.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize negra con un dragón plateado en el costado, estrellas y la E. de la marca en el pecho."},
  {id:26,name:"Sakura Bloom",color:"Blanco",cat:"Diseños",price:PRECIO,img:"img/art02.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize blanca con ramas de cerezo en el costado y el nombre EXTRAORDINARY al frente."},
  {id:27,name:"Silver Flame",color:"Negro",cat:"Diseños",price:PRECIO,img:"img/art03.jpg",photo:true,badge:"TOP",desc:"Camiseta oversize negra con llamas plateadas en el costado y la E. en el pecho."},
  {id:28,name:"Ink Dragon",color:"Blanco",cat:"Diseños",price:PRECIO,img:"img/art04.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize blanca con un dragón negro al frente y el nombre EXTRAORDINARY en vertical sobre la manga."},
  {id:29,name:"Butterfly Star",color:"Negro",cat:"Diseños",price:PRECIO,img:"img/art05.jpg",photo:true,desc:"Camiseta oversize negra con una mariposa plateada entre estrellas y la E. de la marca."},
  {id:30,name:"Ink Splash",color:"Blanco",cat:"Diseños",price:PRECIO,img:"img/art06.jpg",photo:true,desc:"Camiseta oversize blanca con salpicadura de tinta negra en el costado y el nombre al frente."},
  {id:31,name:"Red Dragon",color:"Negro",cat:"Diseños",price:PRECIO,img:"img/art07.jpg",photo:true,badge:"TOP",desc:"Camiseta oversize negra con un dragón rojo y plateado entre nubes. Detalle de manga en estrella."},
  {id:32,name:"Angel Statue",color:"Blanco",cat:"Diseños",price:PRECIO,img:"img/art08.jpg",photo:true,badge:"LIMITADO",desc:"Camiseta oversize blanca con una estatua de ángel en tonos grises y el nombre en vertical."},
  {id:33,name:"Storm",color:"Negro",cat:"Diseños",price:PRECIO,img:"img/art09.jpg",photo:true,badge:"NUEVO",desc:"Camiseta oversize negra con rayos plateados y el nombre EXTRAORDINARY en letra gótica."},
  {id:34,name:"Black Rose",color:"Blanco",cat:"Diseños",price:PRECIO,img:"img/art10.jpg",photo:true,desc:"Camiseta oversize blanca con rosas negras que suben por la manga y la E. en el pecho."},
  {id:35,name:"Crimson Serpent",color:"Negro",cat:"Diseños",price:PRECIO,img:"img/art11.jpg",photo:true,badge:"TOP",desc:"Camiseta oversize negra con una serpiente roja y plateada, rosas y el nombre en vertical."},
  {id:36,name:"Chrome Flames",color:"Negro",cat:"Diseños",price:PRECIO,img:"img/art12.jpg",photo:true,desc:"Camiseta oversize negra con llamas plateadas en la parte baja y el nombre en la manga."},
  {id:1, name:"Navy Classic",    color:"Azul marino", cat:"Logo pecho", price:PRECIO},
  {id:2, name:"Olive Classic",   color:"Verde militar",cat:"Logo pecho", price:PRECIO, badge:"NUEVO"},
  {id:3, name:"Sand Classic",    color:"Beige",       cat:"Logo pecho", price:PRECIO},
  {id:4, name:"Burgundy Classic",color:"Vino",        cat:"Logo pecho", price:PRECIO},
  {id:5, name:"Carbon Wordmark", color:"Carbón lavado",cat:"Wordmark",  price:PRECIO, badge:"TOP"},
  {id:6, name:"Steel Wordmark",  color:"Azul acero",  cat:"Wordmark",   price:PRECIO},
  {id:7, name:"Forest Wordmark", color:"Verde bosque",cat:"Wordmark",   price:PRECIO},
  {id:8, name:"Lilac Wordmark",  color:"Lila",        cat:"Wordmark",   price:PRECIO, badge:"NUEVO"},
  {id:9, name:"Cream Vertical",  color:"Crema",       cat:"Vertical",   price:PRECIO},
  {id:10,name:"Black Vertical",  color:"Negro",       cat:"Vertical",   price:PRECIO, badge:"TOP"},
  {id:11,name:"Sand Back Print", color:"Beige",       cat:"Espalda",    price:PRECIO},
  {id:12,name:"Olive Back Print",color:"Verde militar",cat:"Espalda",   price:PRECIO, badge:"LIMITADO"},
  {id:13,name:"Black Mega E",color:"Negro",cat:"Estampados",price:PRECIO,badge:"NUEVO",desc:"Camiseta oversize negra con la E. gigante al frente y el nombre EXTRAORDINARY debajo."},
  {id:14,name:"Cloud Tagline",color:"Crema",cat:"Estampados",price:PRECIO,desc:"Crema con el logo y la frase MORE THAN A BRAND en el pecho. Minimalista y limpia."},
  {id:15,name:"Sport Stripe",color:"Azul marino",cat:"Estampados",price:PRECIO,badge:"NUEVO",desc:"Azul marino con el nombre y una franja verde lima atravesando el pecho."},
  {id:16,name:"Lime Mega E",color:"Carbón",cat:"Estampados",price:PRECIO,badge:"TOP",desc:"Carbón lavado con la E. gigante en verde lima y el nombre de la marca. Llama la atención."},
  {id:18,name:"Olive Seal",color:"Verde militar",cat:"Estampados",price:PRECIO,desc:"Verde militar con sello circular EXTRAORDINARY · MORE THAN A BRAND y la E. al centro."},
  {id:19,name:"Split Duo",color:"Azul acero y negro",cat:"Estampados",price:PRECIO,badge:"LIMITADO",desc:"Diseño bicolor dividido a la mitad, con la E. en cada lado."},
  {id:21,name:"Lilac Pocket",color:"Lila",cat:"Estampados",price:PRECIO,desc:"Lila con bolsillo en el pecho y el logo EXTRAORDINARY."},
  {id:22,name:"Forest Badge",color:"Verde bosque",cat:"Estampados",price:PRECIO,desc:"Verde bosque con círculo verde lima, la E. y el nombre EXTRA al frente."},
  {id:23,name:"Navy Spine",color:"Azul marino",cat:"Estampados",price:PRECIO,desc:"Azul marino con el nombre EXTRAORDINARY en vertical y la E. en verde lima."},
  {id:24,name:"Lime Type",color:"Negro",cat:"Estampados",price:PRECIO,badge:"NUEVO",desc:"Negra con tipografía grande EXTRA / ORDINARY y la frase MORE THAN A BRAND."}
].map(p=>({...p,img:p.img||`img/tee${String(p.id).padStart(2,"0")}.jpg`,sizes:SIZES,desc:p.desc||DESC[p.cat]}));

/* ====== ESTADO ====== */
const prod=id=>PRODUCTS.find(p=>p.id===id);
const $=s=>document.querySelector(s);
const money=n=>"$"+n.toLocaleString("es-CO");
let cart=[];try{cart=JSON.parse(localStorage.getItem("xo_cart2")||"[]")}catch(e){}
let filter="Todo",current=null,size=null;
const save=()=>{try{localStorage.setItem("xo_cart2",JSON.stringify(cart))}catch(e){}};
$("#year").textContent=new Date().getFullYear();
$("#waLink").href=$("#waLink2").href="https://wa.me/"+CONFIG.whatsapp;

/* ====== CATÁLOGO ====== */
let query="",sortBy="feat";
const card=p=>`
  <article class="card" data-id="${p.id}" tabindex="0">
    <div class="art"><img class="${p.photo?"ph":""}" src="${p.img}" alt="${p.name}" loading="lazy">${p.badge?`<span class="flag">${p.badge==="NUEVO"?"Lo último":p.badge==="TOP"?"Más vendido":p.badge==="LIMITADO"?"Edición limitada":p.badge}</span>`:""}</div>
    <div class="info">${p.badge==="NUEVO"?'<div class="tag">Lo último</div>':p.badge==="TOP"?'<div class="tag">Más vendido</div>':'<div class="tag">&nbsp;</div>'}<h3>${p.name}</h3><div class="sub2">${p.cat} · ${p.color}</div><div class="price">${money(p.price)}</div></div>
  </article>`;
function renderFilters(){
  const cats=["Todo",...new Set(PRODUCTS.map(p=>p.cat))];
  $("#filters").innerHTML=cats.map(c=>`<button class="chip ${c===filter?"on":""}" data-c="${c}">${c}</button>`).join("");
}
function renderGrid(){
  let list=PRODUCTS.filter(p=>(filter==="Todo"||p.cat===filter)&&(!query||(p.name+" "+p.color+" "+p.cat+" "+p.desc).toLowerCase().includes(query)));
  if(sortBy==="az")list=[...list].sort((a,b)=>a.name.localeCompare(b.name));
  if(sortBy==="za")list=[...list].sort((a,b)=>b.name.localeCompare(a.name));
  $("#grid").innerHTML=list.map(card).join("");
  $("#count").textContent=`(${list.length})`;$("#none").hidden=list.length>0;
}
function setFilter(c,scroll){filter=c;renderFilters();renderGrid();if(scroll)$("#tienda").scrollIntoView({behavior:"smooth"})}
renderFilters();renderGrid();
$("#filters").addEventListener("click",e=>{const c=e.target.closest(".chip");if(c)setFilter(c.dataset.c)});
$("#q").addEventListener("input",e=>{query=e.target.value.trim().toLowerCase();renderGrid();if(query)$("#tienda").scrollIntoView({behavior:"smooth"})});
$("#sort").addEventListener("change",e=>{sortBy=e.target.value;renderGrid()});
for(const id of ["#grid","#newRow"]){
  $(id).addEventListener("click",e=>{const c=e.target.closest(".card");if(c)openProduct(+c.dataset.id)});
  $(id).addEventListener("keydown",e=>{if(e.key==="Enter"){const c=e.target.closest(".card");if(c)openProduct(+c.dataset.id)}});
}
/* Lo último */
$("#newRow").innerHTML=[...PRODUCTS].sort((a,b)=>(b.badge?1:0)-(a.badge?1:0)||b.id-a.id).slice(0,10).map(card).join("");
/* Compra por estilo */
const TILES=[["Logo pecho",2],["Wordmark",5],["Vertical",10],["Espalda",12],["Estampados",16],["Diseños",25]];
$("#tiles").innerHTML=TILES.map(([c,id])=>`<a class="tile" href="#tienda" data-go="${c}"><img src="${prod(id).img}" alt="${c}" loading="lazy"><span>${c}</span></a>`).join("");
$("#tiles").addEventListener("click",e=>{const t=e.target.closest(".tile");if(t){e.preventDefault();setFilter(t.dataset.go,true)}});
/* Compra el look */
$("#lookRow").innerHTML=PRODUCTS.filter(p=>p.photo).map(p=>`<div class="look-card" data-id="${p.id}"><img src="${p.img}" alt="Look ${p.name}" loading="lazy"><div class="lbl"><span>${p.name}</span><i>→</i></div></div>`).join("");
$("#lookRow").addEventListener("click",e=>{const t=e.target.closest(".look-card");if(t)openProduct(+t.dataset.id)});
/* Carruseles */
const scrollBy=(el,d)=>el.scrollBy({left:d*el.clientWidth*.8,behavior:"smooth"});
$("#pv").onclick=()=>scrollBy($("#newRow"),-1);$("#nx").onclick=()=>scrollBy($("#newRow"),1);
$("#lpv").onclick=()=>scrollBy($("#lookRow"),-1);$("#lnx").onclick=()=>scrollBy($("#lookRow"),1);
/* Hero: cambia de look cada 5 s */
const slides=[...document.querySelectorAll(".slide")];let si=0,st;
$("#dots").innerHTML=slides.map((_,i)=>`<button data-i="${i}" aria-label="Foto ${i+1}"></button>`).join("");
function showSlide(i){si=i;slides.forEach((s,k)=>s.classList.toggle("on",k===i));[...$("#dots").children].forEach((d,k)=>d.classList.toggle("on",k===i))}
function loop(){clearInterval(st);st=setInterval(()=>showSlide((si+1)%slides.length),5000)}
$("#dots").addEventListener("click",e=>{const b=e.target.closest("button");if(b){showSlide(+b.dataset.i);loop()}});
showSlide(0);if(!matchMedia("(prefers-reduced-motion: reduce)").matches)loop();

/* ====== PRODUCTO ====== */
function openProduct(id){
  current=PRODUCTS.find(p=>p.id===id);size=null;
  $("#mImg").src=current.img;$("#mImg").className=current.photo?"ph":"";$("#mImg").alt=current.name;
  $("#mCat").textContent=(current.cat+" · "+current.color).toUpperCase();
  $("#mName").textContent=current.name;
  $("#mPrice").textContent=money(current.price);
  $("#mDesc").textContent=current.desc;$("#mErr").textContent="";
  paintSizes();$("#modal").hidden=false;document.body.style.overflow="hidden";
}
function paintSizes(){$("#mSizes").innerHTML=current.sizes.map(s=>`<button class="sz ${s===size?"on":""}" data-s="${s}">${s}</button>`).join("")}
$("#mSizes").addEventListener("click",e=>{const b=e.target.closest(".sz");if(b){size=b.dataset.s;$("#mErr").textContent="";paintSizes()}});
function closeModal(){$("#modal").hidden=true;document.body.style.overflow=""}
$("#closeModal").onclick=closeModal;
$("#modal").addEventListener("click",e=>{if(e.target.id==="modal")closeModal()});
$("#addBtn").onclick=()=>{
  if(!size){$("#mErr").textContent="Elige una talla para continuar.";return}
  const key=`${current.id}|${size}`,ex=cart.find(i=>i.key===key);
  ex?ex.qty++:cart.push({key,id:current.id,size,qty:1});
  save();renderCart();closeModal();toast("Agregado a la bolsa ✓");openCart();
};

/* ====== BOLSA ====== */
function totals(){
  const sub=cart.reduce((s,i)=>s+prod(i.id).price*i.qty,0);
  const ship=sub===0||sub>=CONFIG.freeShippingFrom?0:CONFIG.shippingCost;
  return{sub,ship,total:sub+ship};
}
function renderCart(){
  cart=cart.filter(i=>prod(i.id));
  $("#cartCount").textContent=cart.reduce((s,i)=>s+i.qty,0);
  $("#cartItems").innerHTML=cart.length?cart.map(i=>{const p=prod(i.id);return`
   <div class="item"><img src="${p.img}" alt="">
   <div><h4>${p.name}</h4><small>${p.color} · Talla ${i.size}</small><br>
   <span class="qty"><button data-a="dec" data-k="${i.key}">−</button>${i.qty}<button data-a="inc" data-k="${i.key}">+</button></span></div>
   <div style="text-align:right"><b class="price">${money(p.price*i.qty)}</b><br><button class="rm" data-a="rm" data-k="${i.key}">Quitar</button></div></div>`}).join(""):`<div class="empty">Tu bolsa está vacía.<br>Elige algo extraordinario.</div>`;
  $("#goBtn").disabled=!cart.length;$("#goBtn").style.opacity=cart.length?1:.4;
  const t=totals(),left=CONFIG.freeShippingFrom-t.sub;
  $("#subtotal").textContent=money(t.sub);$("#shipping").textContent=t.ship?money(t.ship):"Gratis";$("#total").textContent=money(t.total);
  $("#shipBar").innerHTML=t.sub===0?"":(left>0?`Te faltan ${money(left)} para envío gratis`:"¡Tienes envío gratis!")+`<i><u style="width:${Math.min(100,t.sub/CONFIG.freeShippingFrom*100)}%"></u></i>`;
}
$("#cartItems").addEventListener("click",e=>{
  const b=e.target.closest("[data-a]");if(!b)return;
  const i=cart.find(x=>x.key===b.dataset.k);if(!i)return;
  if(b.dataset.a==="inc")i.qty++;if(b.dataset.a==="dec")i.qty--;
  if(b.dataset.a==="rm"||i.qty<=0)cart=cart.filter(x=>x!==i);
  save();renderCart();
});
function openCart(){$("#drawer").classList.add("open");$("#overlay").hidden=false;$("#drawer").setAttribute("aria-hidden","false")}
function closeCart(){$("#drawer").classList.remove("open");$("#overlay").hidden=true;$("#drawer").setAttribute("aria-hidden","true");$("#checkout").hidden=true;$("#goBtn").textContent="FINALIZAR PEDIDO"}
$("#openCart").onclick=openCart;$("#closeCart").onclick=closeCart;$("#overlay").onclick=closeCart;
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeModal();closeCart()}});

$("#goBtn").onclick=()=>{
  const co=$("#checkout");
  if(co.hidden){co.hidden=false;$("#goBtn").textContent="ENVIAR PEDIDO POR WHATSAPP";return}
  const v=id=>$(id).value.trim(),name=v("#cName"),phone=v("#cPhone"),city=v("#cCity"),addr=v("#cAddr");
  if(!name||!phone||!city||!addr){$("#cErr").textContent="Completa todos los datos de envío.";return}
  $("#cErr").textContent="";
  const t=totals();
  const lines=cart.map(i=>{const p=prod(i.id);return`• ${i.qty}x ${p.name} (${p.color}, talla ${i.size}) — ${money(p.price*i.qty)}`});
  const msg=`Hola EXTRAORDINARY! Quiero hacer este pedido:\n\n${lines.join("\n")}\n\nSubtotal: ${money(t.sub)}\nEnvío: ${t.ship?money(t.ship):"Gratis"}\nTOTAL: ${money(t.total)}\n\nNombre: ${name}\nTeléfono: ${phone}\nCiudad: ${city}\nDirección: ${addr}`;
  window.open("https://wa.me/"+CONFIG.whatsapp+"?text="+encodeURIComponent(msg),"_blank");
  cart=[];save();renderCart();closeCart();toast("¡Pedido enviado! Te confirmamos por WhatsApp");
};
renderCart();
let tt;function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("show");clearTimeout(tt);tt=setTimeout(()=>t.classList.remove("show"),2600)}
