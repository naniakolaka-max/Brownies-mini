(function(){
  const $=s=>document.querySelector(s);
  const loginPanel=$("#loginPanel"),dashboard=$("#dashboardPanel"),dialog=$("#editDialog"),toast=$("#toast");
  let activeType="products",editingId=null,toastTimer;
  const DEMO_USER="admin",DEMO_PASS="manismini123";
  function notify(message){toast.textContent=message;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2400);}
  function loggedIn(){return sessionStorage.getItem("manismini_demo_session")==="active";}
  function showDashboard(){loginPanel.classList.add("hidden");dashboard.classList.remove("hidden");renderAll();}
  function showLogin(){dashboard.classList.add("hidden");loginPanel.classList.remove("hidden");}
  $("#loginForm").addEventListener("submit",e=>{e.preventDefault();const user=$("#username").value.trim(),pass=$("#password").value; if(user===DEMO_USER&&pass===DEMO_PASS){sessionStorage.setItem("manismini_demo_session","active");$("#loginError").textContent="";showDashboard();}else{$("#loginError").textContent="Username atau password belum sesuai. Coba lagi."; }});
  $("#logoutButton").addEventListener("click",()=>{sessionStorage.removeItem("manismini_demo_session");showLogin();notify("Kamu sudah keluar dari dashboard.");});
  function renderAll(){renderProducts();renderPosts();$("#productCount").textContent=ManisStore.getProducts().length;$("#postCount").textContent=ManisStore.getPosts().length;}
  function renderProducts(){
    const list=$("#adminProductList"),items=ManisStore.getProducts();
    list.innerHTML=items.length?items.map(p=>`<article class="admin-row"><span class="admin-row-icon">${ManisStore.escape(p.emoji||"🍫")}</span><div class="admin-row-main"><strong>${ManisStore.escape(p.name)}</strong><small>${ManisStore.escape(p.description)}</small></div><span class="admin-row-price">${ManisStore.money(p.price)}</span><div class="row-actions"><button data-edit="${p.id}">Ubah</button><button class="delete-button" data-delete="${p.id}">Hapus</button></div></article>`).join(""):'<div class="empty-state">Belum ada produk. Klik “Tambah Produk” untuk memulai.</div>';
  }
  function renderPosts(){
    const list=$("#adminPostList"),items=ManisStore.getPosts().sort((a,b)=>String(b.date).localeCompare(String(a.date)));
    list.innerHTML=items.length?items.map(p=>`<article class="admin-row"><span class="admin-row-icon">✎</span><div class="admin-row-main"><strong>${ManisStore.escape(p.title)}</strong><small>${ManisStore.escape(p.category)} · ${ManisStore.date(p.date)} · ${ManisStore.escape(p.excerpt)}</small></div><div class="row-actions"><button data-edit="${p.id}">Ubah</button><button class="delete-button" data-delete="${p.id}">Hapus</button></div></article>`).join(""):'<div class="empty-state">Belum ada kabar. Klik “Tambah Kabar” untuk menulis.</div>';
  }
  function switchTab(tab){
    activeType=tab;document.querySelectorAll(".tab-button").forEach(b=>{const active=b.dataset.tab===tab;b.classList.toggle("active",active);b.setAttribute("aria-selected",String(active));});
    $("#productsTab").classList.toggle("hidden",tab!=="products");$("#postsTab").classList.toggle("hidden",tab!=="posts");
  }
  document.querySelectorAll(".tab-button").forEach(b=>b.addEventListener("click",()=>switchTab(b.dataset.tab)));
  function openEditor(type,id=null){
    activeType=type;editingId=id;const isProduct=type==="products";
    $("#dialogKicker").textContent=isProduct?"FORM PRODUK":"FORM KABAR";$("#dialogTitle").textContent=(id?"Ubah ":"Tambah ")+(isProduct?"Produk":"Kabar");
    $("#productFields").classList.toggle("hidden",!isProduct);$("#postFields").classList.toggle("hidden",isProduct);$("#editError").textContent="";
    $("#editForm").reset();
    const item=id?(isProduct?ManisStore.getProducts():ManisStore.getPosts()).find(x=>x.id===id):null;
    if(item){if(isProduct){$("#itemName").value=item.name;$("#itemDescription").value=item.description;$("#itemPrice").value=item.price;$("#itemTag").value=item.tag||"";$("#itemEmoji").value=item.emoji||"🍫";}else{$("#postTitle").value=item.title;$("#postCategory").value=item.category;$("#postDate").value=item.date;$("#postExcerpt").value=item.excerpt;}}
    else if(!isProduct)$("#postDate").value=new Date().toISOString().slice(0,10);
    dialog.showModal();
  }
  $("#addProductButton").addEventListener("click",()=>openEditor("products"));
  $("#addPostButton").addEventListener("click",()=>openEditor("posts"));
  $("#closeDialog").addEventListener("click",()=>dialog.close());$("#cancelDialog").addEventListener("click",()=>dialog.close());
  $("#editForm").addEventListener("submit",e=>{
    e.preventDefault();const isProduct=activeType==="products";let item;
    if(isProduct){
      item={id:editingId||"p"+Date.now(),name:$("#itemName").value.trim(),description:$("#itemDescription").value.trim(),price:Number($("#itemPrice").value),tag:$("#itemTag").value.trim(),emoji:$("#itemEmoji").value.trim()||"🍫"};
      if(!item.name||!item.description||!Number.isFinite(item.price)||item.price<1000){$("#editError").textContent="Lengkapi nama, deskripsi, dan harga minimal Rp1.000.";return;}
    }else{
      item={id:editingId||"n"+Date.now(),title:$("#postTitle").value.trim(),category:$("#postCategory").value.trim()||"Kabar",date:$("#postDate").value,excerpt:$("#postExcerpt").value.trim()};
      if(!item.title||!item.date||!item.excerpt){$("#editError").textContent="Lengkapi judul, tanggal, dan isi singkat kabar.";return;}
    }
    const all=isProduct?ManisStore.getProducts():ManisStore.getPosts(),index=all.findIndex(x=>x.id===editingId);
    if(index>=0)all[index]=item;else all.unshift(item);
    const ok=isProduct?ManisStore.saveProducts(all):ManisStore.savePosts(all);
    if(!ok){$("#editError").textContent="Penyimpanan browser penuh atau tidak tersedia. Coba kurangi data.";return;}
    dialog.close();renderAll();notify(isProduct?"Produk berhasil disimpan.":"Kabar berhasil disimpan.");
  });
  function handleListClick(e,type){
    const edit=e.target.closest("[data-edit]"),del=e.target.closest("[data-delete]");
    if(edit){openEditor(type,edit.dataset.edit);return;}
    if(del){const id=del.dataset.delete;if(!confirm("Yakin ingin menghapus item ini?"))return;const items=(type==="products"?ManisStore.getProducts():ManisStore.getPosts()).filter(x=>x.id!==id);const ok=type==="products"?ManisStore.saveProducts(items):ManisStore.savePosts(items);if(ok){renderAll();notify("Item berhasil dihapus.");}else notify("Gagal menyimpan perubahan.");}
  }
  $("#adminProductList").addEventListener("click",e=>handleListClick(e,"products"));
  $("#adminPostList").addEventListener("click",e=>handleListClick(e,"posts"));
  if(loggedIn())showDashboard();else showLogin();
})();