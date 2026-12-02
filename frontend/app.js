const API = (window.APP_CONFIG?.API_BASE_URL || "/api").replace(/\/$/,"");
const $ = (id) => document.getElementById(id);
let products = [], cart = [], activeCategory = "All";
const categories = [{name:"All",icon:"🛍️"},{name:"Fruits",icon:"🍎"},{name:"Vegetables",icon:"🥦"},{name:"Dairy",icon:"🥛"},{name:"Bakery",icon:"🍞"},{name:"Snacks",icon:"🍪"}];
async function request(path, options={}) {
  const {data:{session}} = await window.supabaseClient.auth.getSession();
  if (!session) { location.replace("login.html"); throw new Error("Please log in again."); }
  const res=await fetch(`${API}${path}`,{...options,headers:{"Content-Type":"application/json","Authorization":`Bearer ${session.access_token}`,...(options.headers||{})}});
  const data=await res.json().catch(()=>({}));
  if(res.status===401){await window.supabaseClient.auth.signOut();location.replace("login.html");}
  if(!res.ok) throw new Error(data.error||`Request failed (${res.status})`);
  return data;
}
function renderCategories(){ $("categories").innerHTML=categories.map(c=>`<button class="category ${activeCategory===c.name?"active":""}" data-cat="${c.name}"><span>${c.icon}</span>${c.name}</button>`).join(""); document.querySelectorAll("[data-cat]").forEach(b=>b.onclick=()=>{activeCategory=b.dataset.cat;renderCategories();renderProducts();}); }
function renderProducts(){const q=$("searchInput").value.trim().toLowerCase();const list=products.filter(p=>(activeCategory==="All"||p.category===activeCategory)&&(!q||p.name.toLowerCase().includes(q)||p.category.toLowerCase().includes(q)));$("resultCount").textContent=`${list.length} items`; $("productsGrid").innerHTML=list.map(p=>`<article class="product"><div class="product-art">${p.emoji||"🛒"}</div><h3>${escapeHtml(p.name)}</h3><div class="meta">${escapeHtml(p.category)} · ${escapeHtml(p.unit||"1 item")}</div><div class="product-bottom"><span class="price">₹${Number(p.price).toFixed(2)}</span><button class="add-btn" data-add="${p.id}">+ Add</button></div></article>`).join("")||'<p class="muted">No products found.</p>';document.querySelectorAll("[data-add]").forEach(b=>b.onclick=()=>addToCart(b.dataset.add));}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
async function loadProducts(){try{$("message").textContent="";const data=await request("/products");products=data.products||[];renderProducts();}catch(e){$("message").className="message error";$("message").textContent=`Could not load products: ${e.message}. Check backend and Supabase configuration.`;}}
function addToCart(id){const p=products.find(x=>String(x.id)===String(id));if(!p)return;const item=cart.find(x=>String(x.product.id)===String(id));if(item)item.quantity++;else cart.push({product:p,quantity:1});renderCart();openCart();}
function changeQty(id,delta){const item=cart.find(x=>String(x.product.id)===String(id));if(item)item.quantity+=delta;cart=cart.filter(x=>x.quantity>0);renderCart();}
function renderCart(){$("cartCount").textContent=cart.reduce((s,x)=>s+x.quantity,0);$("cartItems").innerHTML=cart.map(x=>`<div class="cart-line"><div class="cart-emoji">${x.product.emoji||"🛒"}</div><div class="cart-info"><b>${escapeHtml(x.product.name)}</b><small>₹${Number(x.product.price).toFixed(2)} each</small></div><div class="qty"><button data-dec="${x.product.id}">−</button>${x.quantity}<button data-inc="${x.product.id}">+</button></div></div>`).join("")||'<p class="muted">Your cart is empty. Add a few fresh picks!</p>';$("cartTotal").textContent="₹"+cart.reduce((s,x)=>s+Number(x.product.price)*x.quantity,0).toFixed(2);document.querySelectorAll("[data-dec]").forEach(b=>b.onclick=()=>changeQty(b.dataset.dec,-1));document.querySelectorAll("[data-inc]").forEach(b=>b.onclick=()=>changeQty(b.dataset.inc,1));}
function openCart(){$("cartDrawer").classList.add("open");$("drawerBackdrop").classList.add("show");}
function closeCart(){$("cartDrawer").classList.remove("open");$("drawerBackdrop").classList.remove("show");}
async function checkout(){if(!cart.length)return alert("Your cart is empty.");const name=prompt("Enter your name for this demo order:");if(!name)return;const address=prompt("Enter delivery address:");if(!address)return;try{const result=await request("/orders",{method:"POST",body:JSON.stringify({customer_name:name,delivery_address:address,items:cart.map(x=>({product_id:x.product.id,quantity:x.quantity}))})});alert(`Order placed! Order ID: ${result.order.id}`);cart=[];renderCart();closeCart();}catch(e){alert(`Could not place order: ${e.message}`);}}
$("searchBtn").onclick=renderProducts;$("searchInput").addEventListener("input",renderProducts);$("cartOpen").onclick=openCart;$("cartClose").onclick=closeCart;$("drawerBackdrop").onclick=closeCart;$("checkoutBtn").onclick=checkout;
function startApp(){if(!window.authReady)return;renderCategories();renderCart();loadProducts();}
window.addEventListener("freshcart-auth-ready",startApp);
if(window.authReady)startApp();
