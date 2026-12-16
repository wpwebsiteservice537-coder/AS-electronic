// AS Electronic store settings
// Replace this demo number with your WhatsApp number including country code, without + or spaces.
const WHATSAPP_NUMBER = "923000000000";

const products = [
 ["Double Door Refrigerator","Kitchen",89999,"🧊","Popular"],["Automatic Washing Machine","Laundry",74999,"🫧","Popular"],["1.5 Ton Inverter AC","Cooling",189999,"❄️","Featured"],["43-inch Smart LED TV","Entertainment",99999,"📺","Featured"],
 ["Digital Microwave Oven","Kitchen",28999,"🍲",""],["Pedestal Fan","Cooling",11999,"🌀",""],["Room Heater","Cooling",8999,"♨️",""],["Water Dispenser","Kitchen",32999,"🚰",""],["Electric Kettle","Kitchen",4999,"🫖","Deal"],["Blender Machine","Kitchen",7999,"🥤",""],["Juicer Machine","Kitchen",10999,"🍹",""],["Pop-up Toaster","Kitchen",5999,"🍞",""],["Steam Iron","Home Care",5499,"👔",""],["Vacuum Cleaner","Home Care",18999,"🧹",""],["Air Cooler","Cooling",27999,"💨",""],["Electric Rice Cooker","Kitchen",6999,"🍚",""],["Electric Geyser","Home",24999,"🚿",""],["Sandwich Maker","Kitchen",4999,"🥪",""],["Food Processor","Kitchen",15999,"⚙️",""],["Deep Freezer","Kitchen",84999,"🧊",""],["Water Pump","Home",13999,"💧",""],["Exhaust Fan","Home",4999,"🌀",""],["Electric Oven","Kitchen",24999,"🍕",""],["Room Air Cooler","Cooling",31999,"🌬️",""],["Electric Stove","Kitchen",8999,"🔥",""],["Hand Mixer","Kitchen",3999,"🥣",""],["Hair Dryer","Personal Care",4499,"💨",""],["Air Fryer","Kitchen",17999,"🍟","Deal"],["Coffee Maker","Kitchen",12999,"☕",""],["Electric Chopper","Kitchen",5999,"🥕",""]
].map((p,i)=>({id:i+1,name:p[0],category:p[1],price:p[2],emoji:p[3],tag:p[4],image:'https://s3.ap-south-1.amazonaws.com/assetsv1.viveks.com/product/2083/JkZdxetUQwkzE4Wfv2kACzuGinpJGkPAov3TlQyn.webp'}));

const productImages = ['https://s3.ap-south-1.amazonaws.com/assetsv1.viveks.com/product/2083/JkZdxetUQwkzE4Wfv2kACzuGinpJGkPAov3TlQyn.webp', 'https://cdn.prod.website-files.com/67caf167d4ec246a17e7256d/685919fbe2923e4d458c8f75_ChatGPT%20Image%2023%20%D0%B8%D1%8E%D0%BD.%202025%20%D0%B3.%2C%2012_08_17%20%282%29%20%281%29.webp', 'https://afzalelectronics.com/cdn/shop/files/home-appliances-1080x1080.png?crop=center&height=2048&v=1754121492&width=2048', 'https://i03.appmifile.com/685_item_in/27/02/2024/c3032f5f8126ec739a50cf7751baa01e%21600x600%2185.png', 'https://www.netonnet.se/GetFile/ProductImagePrimary/%28P2669%29_589838_largeHD.webp', 'https://tm-prd-cdn.themarket.co.nz/resizer/view?b=productimages&h=1080&key=0b02f45daa453b671758cc085a6d9963&w=1080', 'https://www.mitre10.co.nz/medias/sys_master/productimages/h40/hf6/10947626532894/2068087xlg/2068087xlg.jpg', 'https://www.cnyuzao.com/cnyuzao/2025/11/17/YX-2509-s.png-1.png', 'https://www.aircold.sg/cdn/shop/collections/WhatsApp_Image_2026-01-20_at_08.35.17.jpg?v=1768875219&width=1536', 'https://oechsle.vteximg.com.br/arquivos/ids/24914048-800-800/3080331.jpg?v=639119748160930000', 'https://image.made-in-china.com/2f0j00blFWuyVtnnYi/High-Nutrient-Fruit-Juicer-Extractor-Squeezer-Wide-Mouth-Centrifugal-Electric-Juicer-Mango-Extractor-Machine-Cold-Presser-Fruit-Blender-Juicer.webp', 'https://www.aircold.sg/cdn/shop/collections/WhatsApp_Image_2026-01-20_at_08.35.17.jpg?v=1768875219&width=1536', 'https://cdn.awsli.com.br/2507/2507782/produto/2483839660eba00b825.jpg', 'https://dkwholesale.com/cdn/shop/collections/appliances-bg.png?v=1762275823', 'https://cdn.bestsuppliers.com/seo_products_img/maxesc/635c550ba63d3a3fa6470a614d42cbd3.jpg%21/rotate/180', 'https://image.makewebcdn.com/makeweb/m_1920x0/MTA9mKOUO/Product/LRE18M1_%E0%B8%A0%E0%B8%B2%E0%B8%9E%E0%B8%A1%E0%B8%B8%E0%B8%A1%E0%B8%95%E0%B8%A3%E0%B8%87_copy.jpg', 'https://orientelectric.com/cdn/shop/files/maverick-5-star-rated-polymer-storage-water-heater-geyser-orient-electric-1.png?v=1696835252&width=940', 'https://cdn.awsli.com.br/2507/2507782/produto/2483839660eba00b825.jpg', 'https://http2.mlstatic.com/D_NQ_NP_955139-MLM76150055737_052024-O-procesador-de-alimentos-electrica-2l-tres-velocidades-vidrio.webp', 'https://www.guzelevim.com.tr/images_buyuk/f92/ugur-udd-660-bk-sandik-tipi-deri_NjY5MjM4MDc%3D_1.jpg', 'https://image.made-in-china.com/2f0j00blFWuyVtnnYi/High-Nutrient-Fruit-Juicer-Extractor-Squeezer-Wide-Mouth-Centrifugal-Electric-Juicer-Mango-Extractor-Machine-Cold-Presser-Fruit-Blender-Juicer.webp', 'https://image.made-in-china.com/2f0j00wyWcZLbPyuqj/Window-Wall-Mount-Plastic-Ventilation-for-Bathroom-Corridor-Office-Laundry-Room-Shop.webp', 'https://www.juropro.gr/sites/default/files/styles/product_card/public/product-images/%CE%97%CE%9A7311SPF-1.png?itok=lIfsMo5-', 'https://cdn.bestsuppliers.com/seo_products_img/maxesc/635c550ba63d3a3fa6470a614d42cbd3.jpg%21/rotate/180', 'https://www.juropro.gr/sites/default/files/styles/product_card/public/product-images/%CE%97%CE%9A7311SPF-1.png?itok=lIfsMo5-', 'https://static-01.daraz.pk/p/58a7a58e47ec4a73a0535bf784875954.jpg', 'https://image.vidoly.ai/20260602/amazon-main-imaba49c85535fc57b0952fec8f612e171cdca836ae.webp?x-oss-process=image%2Fformat%2Cwebp', 'https://www.megaaudio.com.mx/cdn/shop/files/Combo-Cocina-Ideal-Tfal-EY13CM2LN8_01.jpg?v=1691450337&width=1346', 'https://www.aircold.sg/cdn/shop/collections/WhatsApp_Image_2026-01-20_at_08.35.17.jpg?v=1768875219&width=1536', 'https://media.cdn.kaufland.de/product-images/original/43a0218c08b7d6452e3a236e3592731a.jpg'];
products.forEach((product,index)=>product.image=productImages[index]);

const money = n => "Rs. " + Number(n).toLocaleString("en-PK");
let cart = JSON.parse(localStorage.getItem("asElectronicCart") || "[]");
let wishlist = JSON.parse(localStorage.getItem("asElectronicWishlist") || "[]");
let activeCategory = "All";
let toastTimer;

const $ = id => document.getElementById(id);
const categories = ["All",...new Set(products.map(p=>p.category))];

function save(){localStorage.setItem("asElectronicCart",JSON.stringify(cart));localStorage.setItem("asElectronicWishlist",JSON.stringify(wishlist));}
function notify(message){const t=$("toast");t.textContent=message;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("show"),2300);}
function renderFilters(){
 $("categoryFilters").innerHTML=categories.map(c=>`<button class="filter-chip ${c===activeCategory?"active":""}" data-category="${c}">${c}</button>`).join("");
 $("categoryFilters").querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{activeCategory=b.dataset.category;renderFilters();renderProducts();}));
}
function renderProducts(){
 let list=products.filter(p=>(activeCategory==="All"||p.category===activeCategory)&&p.name.toLowerCase().includes($("searchInput").value.toLowerCase().trim()));
 const sort=$("sortSelect").value;
 if(sort==="low")list.sort((a,b)=>a.price-b.price);if(sort==="high")list.sort((a,b)=>b.price-a.price);if(sort==="name")list.sort((a,b)=>a.name.localeCompare(b.name));
 $("resultCount").textContent=`Showing ${list.length} of 30 products`;
 $("emptyState").classList.toggle("hidden",list.length!==0);
 $("productGrid").innerHTML=list.map(p=>`<article class="product-card">
  <div class="product-visual">${p.tag?`<span class="product-tag">${p.tag}</span>`:""}<button class="wish-btn ${wishlist.includes(p.id)?"active":""}" data-wish="${p.id}" aria-label="Add ${p.name} to wishlist">${wishlist.includes(p.id)?"♥":"♡"}</button><img class="product-image" src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='block'"><span class="product-emoji image-fallback">${p.emoji}</span></div>
  <div class="product-info"><p class="product-category">${p.category}</p><h3 class="product-name">${p.name}</h3><div class="product-bottom"><span class="product-price">${money(p.price)}</span><button class="add-btn" data-add="${p.id}">+ Add</button></div></div></article>`).join("");
 $("productGrid").querySelectorAll("[data-add]").forEach(b=>b.addEventListener("click",()=>addToCart(+b.dataset.add)));
 $("productGrid").querySelectorAll("[data-wish]").forEach(b=>b.addEventListener("click",()=>toggleWish(+b.dataset.wish)));
}
function addToCart(id){const found=cart.find(x=>x.id===id);if(found)found.qty++;else cart.push({id,qty:1});save();renderCart();notify("Added to your cart!");}
function toggleWish(id){wishlist=wishlist.includes(id)?wishlist.filter(x=>x!==id):[...wishlist,id];save();renderProducts();updateCounts();notify(wishlist.includes(id)?"Added to wishlist":"Removed from wishlist");}
function updateCounts(){$("cartCount").textContent=cart.reduce((s,x)=>s+x.qty,0);$("wishCount").textContent=wishlist.length;}
function cartTotal(){return cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0);}
function renderCart(){
 updateCounts();$("drawerItems").textContent=`${cart.reduce((s,x)=>s+x.qty,0)} items`;
 $("cartSubtotal").textContent=money(cartTotal());$("cartTotal").textContent=money(cartTotal());$("checkoutTotal").textContent=money(cartTotal());
 $("cartItems").innerHTML=cart.length?cart.map(x=>{const p=products.find(p=>p.id===x.id);return `<div class="cart-row"><div class="cart-thumb"><img src="${p.image}" alt="" onerror="this.style.display='none';this.nextElementSibling.style.display='block'"><span class="cart-emoji-fallback">${p.emoji}</span></div><div><h4>${p.name}</h4><p>${money(p.price)} each</p><div class="qty-controls"><button data-dec="${p.id}">−</button><b>${x.qty}</b><button data-inc="${p.id}">+</button></div><button class="remove-btn" data-remove="${p.id}">Remove</button></div><b class="text-xs">${money(p.price*x.qty)}</b></div>`}).join(""):`<div class="text-center py-20"><div class="text-5xl">🛒</div><h3 class="font-extrabold mt-4">Your cart is empty</h3><p class="text-sm text-slate-500 mt-2">Add a few home essentials to get started.</p></div>`;
 $("cartItems").querySelectorAll("[data-inc]").forEach(b=>b.onclick=()=>changeQty(+b.dataset.inc,1));
 $("cartItems").querySelectorAll("[data-dec]").forEach(b=>b.onclick=()=>changeQty(+b.dataset.dec,-1));
 $("cartItems").querySelectorAll("[data-remove]").forEach(b=>b.onclick=()=>{cart=cart.filter(x=>x.id!==+b.dataset.remove);save();renderCart();});
}
function changeQty(id,d){const item=cart.find(x=>x.id===id);if(!item)return;item.qty+=d;if(item.qty<1)cart=cart.filter(x=>x.id!==id);save();renderCart();}
function openCart(){$("cartDrawer").classList.add("open");$("drawerBackdrop").classList.add("open");$("cartDrawer").setAttribute("aria-hidden","false");}
function closeCart(){$("cartDrawer").classList.remove("open");$("drawerBackdrop").classList.remove("open");$("cartDrawer").setAttribute("aria-hidden","true");}
function openCheckout(){if(!cart.length){notify("Your cart is empty");return;}closeCart();$("checkoutModal").classList.add("open");}
function closeCheckout(){$("checkoutModal").classList.remove("open");}
function orderText(data){
 const lines=cart.map(x=>{const p=products.find(p=>p.id===x.id);return `• ${p.name} x ${x.qty} = ${money(p.price*x.qty)}`;}).join("\n");
 return `*New Order - AS Electronic*\n\n*Customer:* ${data.name}\n*Phone:* ${data.phone}\n*Address:* ${data.address}\n*Payment:* ${data.payment}\n\n*Items:*\n${lines}\n\n*Total: ${money(cartTotal())}*`;
}
function sendWhatsApp(text){const number=WHATSAPP_NUMBER.replace(/\D/g,"");if(number==="923000000000"){notify("Demo WhatsApp number: update it in script.js");}window.open(`https://wa.me/${number}?text=${encodeURIComponent(text)}`,"_blank","noopener");}

$("searchInput").addEventListener("input",renderProducts);$("sortSelect").addEventListener("change",renderProducts);
$("clearFilters").onclick=()=>{$("searchInput").value="";$("sortSelect").value="featured";activeCategory="All";renderFilters();renderProducts();};
$("cartButton").onclick=openCart;$("closeCart").onclick=closeCart;$("drawerBackdrop").onclick=closeCart;
$("checkoutButton").onclick=openCheckout;$("closeCheckout").onclick=closeCheckout;
$("checkoutModal").addEventListener("click",e=>{if(e.target===$("checkoutModal"))closeCheckout();});
$("checkoutForm").addEventListener("submit",e=>{e.preventDefault();if(!cart.length){closeCheckout();notify("Your cart is empty");return;}
 const data={name:$("customerName").value.trim(),phone:$("customerPhone").value.trim(),address:$("customerAddress").value.trim(),payment:$("paymentMethod").value};
 const message=orderText(data);sendWhatsApp(message);cart=[];save();renderCart();closeCheckout();$("checkoutForm").reset();notify("Order message prepared. Please send it in WhatsApp.");});
$("footerWhatsapp").onclick=()=>sendWhatsApp("Hello AS Electronic, I would like to ask about your products.");
$("wishlistShortcut").onclick=()=>{activeCategory="All";$("searchInput").value="";renderFilters();renderProducts();$("products").scrollIntoView({behavior:"smooth"});notify(`You have ${wishlist.length} wishlist item(s). Hearts show saved products.`);};
$("year").textContent=new Date().getFullYear();
renderFilters();renderProducts();renderCart();