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
  {id:13,name:"Black Mega E",       color:"Negro",        cat:"Espalda",    badge:"NUEVO", price:PRECIO, desc:"Camiseta oversize negra con la E. gigante en la espalda y el nombre EXTRAORDINARY debajo."},
  {id:14,name:"Cloud Tagline",      color:"Blanco hueso", cat:"Estampados", price:PRECIO, desc:"Blanca con el logo y la frase MORE THAN A BRAND bordada en el pecho. Minimalista y limpia."},
  {id:15,name:"Sport Stripe",       color:"Blanco hueso", cat:"Estampados", badge:"NUEVO", price:PRECIO, desc:"Logo en el pecho y rayas verde lima y negro en las mangas. Look deportivo."},
  {id:16,name:"Lime Mega E",        color:"Negro",        cat:"Estampados", badge:"TOP", price:PRECIO, desc:"Negra con la E. gigante en verde lima y el nombre de la marca al frente. Llama la atención."},
  {id:17,name:"Sand Monogram",      color:"Arena",        cat:"Estampados", price:PRECIO, desc:"Estampado completo con el monograma E. repetido en todo el frente."},
  {id:18,name:"Navy Seal",          color:"Azul marino",  cat:"Espalda",    price:PRECIO, desc:"Sello circular EXTRAORDINARY · MORE THAN A BRAND con la E. al centro, en la espalda."},
  {id:19,name:"Split Duo",          color:"Gris y negro", cat:"Estampados", badge:"LIMITADO", price:PRECIO, desc:"Diseño bicolor dividido a la mitad con la E. invertida en cada lado."},
  {id:20,name:"Team 01",            color:"Rojo",         cat:"Estampados", badge:"TOP", price:PRECIO, desc:"Estilo universitario con el número 01 grande y el nombre EXTRAORDINARY."},
  {id:21,name:"Pocket Mark",        color:"Crema",        cat:"Estampados", price:PRECIO, desc:"Camiseta crema con bolsillo en el pecho y el logo de la marca."},
  {id:22,name:"Lilac Badge",        color:"Lila",         cat:"Estampados", price:PRECIO, desc:"Lila con círculo negro y la E. en verde lima. Fuerte y juvenil."},
  {id:23,name:"Forest Spine",       color:"Verde bosque", cat:"Espalda",    price:PRECIO, desc:"Nombre EXTRAORDINARY en vertical sobre la espalda y la E. en verde lima."},
  {id:24,name:"Lime Type",          color:"Negro",        cat:"Estampados", badge:"NUEVO", price:PRECIO, desc:"Tipografía grande EXTRA / ORDINARY en el pecho, con la frase MORE THAN A BRAND y la E."}
].map(p=>({...p,img:`img/tee${String(p.id).padStart(2,"0")}.jpg`,sizes:SIZES,desc:p.desc||DESC[p.cat]}));

/* ====== ESTADO ====== */
const $=s=>document.querySelector(s);
const money=n=>"$"+n.toLocaleString("es-CO");
let cart=[];try{cart=JSON.parse(localStorage.getItem("xo_cart2")||"[]")}catch(e){}
let filter="Todo",current=null,size=null;
const save=()=>{try{localStorage.setItem("xo_cart2",JSON.stringify(cart))}catch(e){}};
$("#year").textContent=new Date().getFullYear();
$("#waLink").href="https://wa.me/"+CONFIG.whatsapp;

/* ====== CATÁLOGO ====== */
function renderFilters(){
  const cats=["Todo",...new Set(PRODUCTS.map(p=>p.cat))];
  $("#filters").innerHTML=cats.map(c=>`<button class="chip ${c===filter?"on":""}" data-c="${c}">${c}</button>`).join("");
}
function renderGrid(){
  $("#grid").innerHTML=PRODUCTS.filter(p=>filter==="Todo"||p.cat===filter).map(p=>`
  <article class="card" data-id="${p.id}" tabindex="0">
    <div class="art">${p.badge?`<span class="badge">${p.badge}</span>`:""}<img src="${p.img}" alt="${p.name}" loading="lazy"><div class="add">+ AGREGAR A LA BOLSA</div></div>
    <div class="meta"><div><h3>${p.name}</h3><small>${p.color}</small></div><div class="price">${money(p.price)}</div></div>
  </article>`).join("");
}
function setFilter(c){filter=c;renderFilters();renderGrid()}
renderFilters();renderGrid();
$("#filters").addEventListener("click",e=>{const c=e.target.closest(".chip");if(c)setFilter(c.dataset.c)});
document.querySelectorAll("[data-go]").forEach(a=>a.addEventListener("click",()=>setFilter(a.dataset.go)));
$("#grid").addEventListener("click",e=>{const c=e.target.closest(".card");if(c)openProduct(+c.dataset.id)});
$("#grid").addEventListener("keydown",e=>{if(e.key==="Enter"){const c=e.target.closest(".card");if(c)openProduct(+c.dataset.id)}});

/* ====== PRODUCTO ====== */
function openProduct(id){
  current=PRODUCTS.find(p=>p.id===id);size=null;
  $("#mImg").src=current.img;$("#mImg").alt=current.name;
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
const prod=id=>PRODUCTS.find(p=>p.id===id);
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
