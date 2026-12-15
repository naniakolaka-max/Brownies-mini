(function(){
  const $ = s => document.querySelector(s);
  const productGrid=$("#productGrid"), postGrid=$("#postGrid"), toast=$("#toast");
  let toastTimer;
  function notify(message){toast.textContent=message;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2600);}
  function renderProducts(){
    const items=ManisStore.getProducts();
    if(!items.length){productGrid.innerHTML='<div class="empty-state">Menu sedang disiapkan. Coba kunjungi lagi nanti, ya!</div>';return;}
    productGrid.innerHTML=items.map(item=>`<article class="product-card">
      <div class="product-visual"><span class="product-tag">${ManisStore.escape(item.tag||"Homemade")}</span><span class="product-emoji" aria-hidden="true">${ManisStore.escape(item.emoji||"🍫")}</span></div>
      <div class="product-info"><h3>${ManisStore.escape(item.name)}</h3><p>${ManisStore.escape(item.description)}</p>
      <div class="product-bottom"><strong class="product-price">${ManisStore.money(item.price)}</strong><button class="add-order" data-order="${ManisStore.escape(item.name)}">Pesan ↗</button></div></div>
    </article>`).join("");
  }
  function renderPosts(){
    const posts=ManisStore.getPosts().sort((a,b)=>String(b.date).localeCompare(String(a.date)));
    if(!posts.length){postGrid.innerHTML='<div class="empty-state">Belum ada kabar terbaru. Nantikan cerita manis berikutnya!</div>';return;}
    postGrid.innerHTML=posts.slice(0,3).map(post=>`<article class="post-card"><div class="post-meta"><span>${ManisStore.escape(post.category||"Kabar")}</span><span>·</span><time>${ManisStore.date(post.date)}</time></div><h3>${ManisStore.escape(post.title)}</h3><p>${ManisStore.escape(post.excerpt)}</p></article>`).join("");
  }
  function orderProduct(name){
    const phone="6280000000000";
    const message=`Halo Manis Mini! Saya ingin pesan ${name}. Apakah masih tersedia?`;
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`,"_blank","noopener");
  }
  productGrid.addEventListener("click",e=>{const button=e.target.closest("[data-order]");if(button)orderProduct(button.dataset.order);});
  $("#menuToggle").addEventListener("click",()=>{const nav=$("#mainNav"),opened=nav.classList.toggle("open");$("#menuToggle").setAttribute("aria-expanded",String(opened));});
  $("#mainNav").addEventListener("click",e=>{if(e.target.closest("a")){$("#mainNav").classList.remove("open");$("#menuToggle").setAttribute("aria-expanded","false");}});
  $("#year").textContent=new Date().getFullYear();
  // Change this sample WhatsApp number in main.js to your active business number.
  $("#footerWhatsApp").href="https://wa.me/6280000000000";
  try{renderProducts();renderPosts();}catch(error){console.error(error);productGrid.innerHTML='<div class="empty-state">Menu belum dapat dimuat. Muat ulang halaman untuk mencoba lagi.</div>';}
})();