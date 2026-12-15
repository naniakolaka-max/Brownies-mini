/* Shared demo data store. Data persists in this browser using localStorage. */
(function(){
  const KEY_PRODUCTS = "manismini_products_v1";
  const KEY_POSTS = "manismini_posts_v1";
  const seedProducts = [
    {id:"p1",name:"Classic Choco",description:"Brownies fudgy klasik dengan taburan choco chips.",price:8000,tag:"Best seller",emoji:"🍫"},
    {id:"p2",name:"Cheese Melt",description:"Perpaduan cokelat pekat dengan topping keju gurih.",price:10000,tag:"Favorit",emoji:"🧀"},
    {id:"p3",name:"Almond Crunch",description:"Brownies cokelat dengan sentuhan almond renyah.",price:10000,tag:"Crunchy",emoji:"🌰"},
    {id:"p4",name:"Double Choco",description:"Untuk pencinta cokelat: ekstra choco chips di setiap gigitan.",price:12000,tag:"Rich taste",emoji:"🍪"},
    {id:"p5",name:"Matcha Mini",description:"Rasa matcha lembut dengan manis yang seimbang.",price:11000,tag:"New menu",emoji:"🍵"},
    {id:"p6",name:"Mini Mix Box",description:"Paket campur untuk mencoba beberapa rasa sekaligus.",price:25000,tag:"Hemat",emoji:"🎁"}
  ];
  const seedPosts = [
    {id:"n1",title:"Rahasia brownies tetap fudgy",category:"Tips Dapur",date:"2026-12-10",excerpt:"Simpan brownies dalam wadah tertutup agar teksturnya tetap lembut. Hindari paparan udara terlalu lama."},
    {id:"n2",title:"Teman manis untuk hari sibuk",category:"Cerita",date:"2026-12-06",excerpt:"Kadang, jeda singkat dan camilan favorit sudah cukup untuk mengembalikan semangat."},
    {id:"n3",title:"Paket mini untuk berbagi",category:"Info Menu",date:"2026-12-01",excerpt:"Mini Mix Box cocok dibawa saat kumpul bersama teman atau sebagai hadiah kecil yang berkesan."}
  ];
  const clone = value => JSON.parse(JSON.stringify(value));
  function read(key, fallback){
    try { const raw=localStorage.getItem(key); if(!raw) return clone(fallback); const parsed=JSON.parse(raw); return Array.isArray(parsed)?parsed:clone(fallback); }
    catch(error){ console.warn("Manis Mini storage read failed:",error); return clone(fallback); }
  }
  function write(key,value){ try{localStorage.setItem(key,JSON.stringify(value));return true;}catch(error){console.error(error);return false;} }
  const api = {
    getProducts(){return read(KEY_PRODUCTS,seedProducts);},
    saveProducts(items){return write(KEY_PRODUCTS,items);},
    getPosts(){return read(KEY_POSTS,seedPosts);},
    savePosts(items){return write(KEY_POSTS,items);},
    money(value){return new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(Number(value)||0);},
    escape(value){return String(value??"").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));},
    date(value){try{return new Intl.DateTimeFormat("id-ID",{day:"numeric",month:"long",year:"numeric"}).format(new Date(value+"T00:00:00"));}catch(e){return value;}}
  };
  window.ManisStore=api;
})();