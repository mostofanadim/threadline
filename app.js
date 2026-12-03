const products = [
  {id:'tl-01',name:'Second Skin Tee',category:'women',price:68,image:'assets/images/lookbook-01.jpg',badge:'New'},
  {id:'tl-02',name:'Transit Overshirt',category:'men',price:128,image:'assets/images/lookbook-03.webp',badge:'New'},
  {id:'tl-03',name:'Soft Orbit Hoodie',category:'kids',price:74,image:'assets/images/lookbook-04.jpg',badge:'Drop 01'},
  {id:'tl-04',name:'Signal Tote',category:'accessories',price:54,image:'assets/images/lookbook-02.jpg',badge:'New'},
  {id:'tl-05',name:'After Hours Coat',category:'women',price:210,image:'assets/images/hero.jpg',badge:'Limited'},
  {id:'tl-06',name:'Everyday Cargo',category:'men',price:116,image:'assets/images/lookbook-03.webp',badge:'Core'},
  {id:'tl-07',name:'Mini Uniform Set',category:'kids',price:92,image:'assets/images/lookbook-04.jpg',badge:'Core'},
  {id:'tl-08',name:'Form Cap',category:'accessories',price:42,image:'assets/images/lookbook-02.jpg',badge:'Core'}
];
const bestSellers = ['tl-05','tl-06','tl-01','tl-04'];
const featuredProducts = ['tl-05','tl-02','tl-04','tl-07'];
let cart = JSON.parse(localStorage.getItem('threadline-cart') || '[]');
const $ = (selector, scope=document) => scope.querySelector(selector);
const $$ = (selector, scope=document) => [...scope.querySelectorAll(selector)];
const money = value => `$${value.toFixed(2)}`;
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function renderProducts(target, items){
  const grid = $(target); if(!grid) return;
  grid.innerHTML = items.map(product => `<article class="product-card reveal-up" data-product-id="${product.id}" data-category="${product.category}">
    <div class="product-visual"><span class="product-badge">${product.badge}</span><img src="${product.image}" alt="${product.name}" loading="lazy"/><button class="quick-add" data-add-to-cart="${product.id}" type="button">Add to bag <span>↗</span></button></div>
    <div class="product-info"><div><div>${product.name}</div><div class="product-meta">${product.category}</div></div><div class="product-price">${money(product.price)}</div></div>
  </article>`).join('');
  if(!prefersReducedMotion) animateReveals(grid);
}
function renderAll(){
  renderProducts('#product-grid', products.slice(0,4));
  renderProducts('#best-grid', bestSellers.map(id => products.find(product => product.id === id)));
  renderProducts('#featured-grid', featuredProducts.map(id => products.find(product => product.id === id)));
  updateCartCount();
}
function updateCartCount(){
  const count = cart.reduce((sum,item)=>sum+item.qty,0);
  $$('.cart-count').forEach(el=>el.textContent=count);
}
function saveCart(){localStorage.setItem('threadline-cart',JSON.stringify(cart));updateCartCount();renderCart();}
function addToCart(id){
  const existing=cart.find(item=>item.id===id); if(existing) existing.qty+=1; else cart.push({id,qty:1}); saveCart(); openCart();
}
function renderCart(){
  const itemsEl=$('[data-cart-items]'), subtotalEl=$('[data-cart-subtotal]'); if(!itemsEl) return;
  if(!cart.length){itemsEl.innerHTML='<p class="empty-cart">Your bag is waiting for something with a point of view.</p>'; subtotalEl.textContent=money(0); return;}
  let subtotal=0;
  itemsEl.innerHTML=cart.map(item=>{const product=products.find(p=>p.id===item.id); const line=product.price*item.qty; subtotal+=line; return `<div class="cart-item"><img src="${product.image}" alt="${product.name}"/><div><h3>${product.name}</h3><p>${product.category}</p><div class="quantity-controls"><button data-quantity="${product.id}" data-change="-1" type="button">−</button><span>${item.qty}</span><button data-quantity="${product.id}" data-change="1" type="button">+</button></div><button class="remove-item" data-remove="${product.id}" type="button">Remove</button></div><div class="cart-item-price">${money(line)}</div></div>`}).join('');
  subtotalEl.textContent=money(subtotal);
}
function openCart(){renderCart();$('[data-cart-drawer]').classList.add('is-open');$('[data-cart-drawer]').setAttribute('aria-hidden','false');$('[data-overlay]').classList.add('is-visible');document.body.classList.add('is-locked')}
function closeCart(){ $('[data-cart-drawer]').classList.remove('is-open');$('[data-cart-drawer]').setAttribute('aria-hidden','true'); if(!$('[data-checkout-modal]').classList.contains('is-open')){$('[data-overlay]').classList.remove('is-visible');document.body.classList.remove('is-locked')} }
function openCheckout(){if(!cart.length){openCart();return}closeCart();$('[data-checkout-modal]').classList.add('is-open');$('[data-checkout-modal]').setAttribute('aria-hidden','false');document.body.classList.add('is-locked')}
function closeCheckout(){$('[data-checkout-modal]').classList.remove('is-open');$('[data-checkout-modal]').setAttribute('aria-hidden','true');$('[data-overlay]').classList.remove('is-visible');document.body.classList.remove('is-locked')}
function animateReveals(scope=document){if(!window.gsap||prefersReducedMotion)return; gsap.utils.toArray('.reveal-up',scope).forEach((el,i)=>{if(el.dataset.animated)return;el.dataset.animated='true';gsap.fromTo(el,{y:35,opacity:0},{y:0,opacity:1,duration:.85,delay:i*.06,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%',once:true}})});gsap.utils.toArray('.reveal-scale',scope).forEach(el=>{if(el.dataset.animated)return;el.dataset.animated='true';gsap.fromTo(el,{scale:.94,opacity:0},{scale:1,opacity:1,duration:1,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 90%',once:true}})})}
function initMotion(){
  if(!window.gsap||prefersReducedMotion){$('.page-loader').classList.add('is-hidden');$$('.reveal-up,.reveal-scale').forEach(el=>{el.style.opacity=1;el.style.transform='none'});return}
  gsap.registerPlugin(ScrollTrigger);
  const intro=gsap.timeline({defaults:{ease:'power3.out'}});
  intro.to('.page-loader',{opacity:0,duration:.7,delay:.35,onComplete:()=>$('.page-loader').classList.add('is-hidden')}).from('.hero-media img',{scale:1.17,duration:2.2,ease:'power2.out'},'-=.5').from('.hero-eyebrow',{y:18,opacity:0,duration:.8},'-=1.4').from('.hero h1',{y:70,opacity:0,duration:1.1,stagger:.05},'-=.5').from('.hero-cta',{y:20,opacity:0,duration:.7},'-=.5');
  gsap.to('.hero-media img',{yPercent:12,scale:1.02,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
  gsap.to('.hero-content',{y:-80,opacity:.15,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
  animateReveals();
}
function initLookbook(){const viewport=$('.lookbook-viewport'),track=$('.lookbook-track');if(!viewport||!track)return;let down=false,startX=0,startScroll=0;viewport.addEventListener('pointerdown',e=>{down=true;startX=e.clientX;startScroll=viewport.scrollLeft;viewport.setPointerCapture(e.pointerId)});viewport.addEventListener('pointermove',e=>{if(!down)return;viewport.scrollLeft=startScroll-(e.clientX-startX)});['pointerup','pointercancel'].forEach(event=>viewport.addEventListener(event,()=>down=false));if(!prefersReducedMotion&&window.gsap){gsap.to(track,{x:()=>-(track.scrollWidth-window.innerWidth*.95),ease:'none',scrollTrigger:{trigger:'.lookbook',start:'top bottom',end:'bottom top',scrub:1}})}}
function wireEvents(){
  document.addEventListener('click',e=>{
    const add=e.target.closest('[data-add-to-cart]'); if(add){addToCart(add.dataset.addToCart);return}
    const qty=e.target.closest('[data-quantity]'); if(qty){const item=cart.find(i=>i.id===qty.dataset.quantity);item.qty+=Number(qty.dataset.change);if(item.qty<=0)cart=cart.filter(i=>i.id!==item.id);saveCart();return}
    const remove=e.target.closest('[data-remove]');if(remove){cart=cart.filter(i=>i.id!==remove.dataset.remove);saveCart();return}
    if(e.target.closest('[data-open-cart]'))openCart();if(e.target.closest('[data-close-cart]'))closeCart();if(e.target.matches('[data-overlay]'))closeCart();
    if(e.target.closest('[data-open-checkout]'))openCheckout();if(e.target.closest('[data-close-checkout]'))closeCheckout();
    if(e.target.closest('[data-menu-toggle]')){const menu=$('[data-mobile-menu]'),button=$('[data-menu-toggle]');const isOpen=menu.classList.toggle('is-open');button.setAttribute('aria-expanded',String(isOpen));button.setAttribute('aria-label',isOpen?'Close menu':'Open menu')}
    if(e.target.closest('[data-mobile-menu] a')){$('[data-mobile-menu]').classList.remove('is-open');$('[data-menu-toggle]').setAttribute('aria-expanded','false');$('[data-menu-toggle]').setAttribute('aria-label','Open menu')}
    if(e.target.closest('[data-open-search]')){$('[data-search-panel]').classList.add('is-open');$('[data-search-panel]').setAttribute('aria-hidden','false');document.body.classList.add('is-locked');setTimeout(()=>$('.search-panel input')?.focus(),50)}
    if(e.target.closest('[data-close-search]')){$('[data-search-panel]').classList.remove('is-open');document.body.classList.remove('is-locked')}
    const category=e.target.closest('[data-filter-category]');if(category){const filter=category.dataset.filterCategory;$$('.filter-button').forEach(b=>b.classList.toggle('is-active',b.dataset.filter===filter));applyFilter(filter)}
  });
  $$('.filter-button').forEach(button=>button.addEventListener('click',()=>{$$('.filter-button').forEach(b=>b.classList.remove('is-active'));button.classList.add('is-active');applyFilter(button.dataset.filter)}));
  $('[data-newsletter-form]').addEventListener('submit',e=>{e.preventDefault();$('[data-newsletter-message]').textContent='You’re on the list. See you in the next drop.';e.target.reset()});
  $('[data-checkout-form]').addEventListener('submit',e=>{e.preventDefault();$('[data-checkout-message]').textContent='Order received — this demo checkout is ready to connect to your payment provider.';cart=[];saveCart();e.target.reset()});
  $('[data-search-form]').addEventListener('submit',e=>{e.preventDefault();const term=new FormData(e.target).get('search').toLowerCase().trim();const matches=products.filter(p=>`${p.name} ${p.category}`.toLowerCase().includes(term));if(matches.length){renderProducts('#product-grid',matches);$$('.filter-button').forEach(b=>b.classList.toggle('is-active',b.dataset.filter==='all'));document.querySelector('#new-arrivals').scrollIntoView({behavior:prefersReducedMotion?'auto':'smooth',block:'start'});$('[data-search-result]').textContent=`${matches.length} piece${matches.length>1?'s':''} found — showing results in New Arrivals.`}else{$('[data-search-result]').textContent='No exact match. Try “tee”, “cargo”, or “accessories”.'};});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeCart();closeCheckout();$('[data-search-panel]').classList.remove('is-open');$('[data-mobile-menu]').classList.remove('is-open');$('[data-menu-toggle]').setAttribute('aria-expanded','false');$('[data-menu-toggle]').setAttribute('aria-label','Open menu');document.body.classList.remove('is-locked')}});
}
function applyFilter(filter){if(filter==='all'&&$$('#product-grid .product-card').length!==4)renderProducts('#product-grid',products.slice(0,4));$$('#product-grid .product-card').forEach(card=>card.classList.toggle('is-hidden',filter!=='all'&&card.dataset.category!==filter));document.querySelector('#new-arrivals').scrollIntoView({behavior:prefersReducedMotion?'auto':'smooth',block:'start'})}
function initSmoothScroll(){if(prefersReducedMotion||!window.Lenis)return;const lenis=new Lenis({duration:1.1,smoothWheel:true});function raf(time){lenis.raf(time);requestAnimationFrame(raf)}requestAnimationFrame(raf);if(window.ScrollTrigger)lenis.on('scroll',ScrollTrigger.update)}
window.addEventListener('load',()=>{if(window.gsap&&window.ScrollTrigger)gsap.registerPlugin(ScrollTrigger);renderAll();wireEvents();initMotion();initLookbook();initSmoothScroll()});
