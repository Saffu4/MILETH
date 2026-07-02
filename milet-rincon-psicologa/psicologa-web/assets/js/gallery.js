/* ============================================
   GALLERY.JS — Milet Rincón Psicóloga
   Lightbox sin dependencias externas
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {
  const items = document.querySelectorAll('[data-gallery]');
  if (!items.length) return;

  const overlay = document.createElement('div');
  overlay.id = 'lightbox';
  overlay.innerHTML = `
    <div class="lb-backdrop"></div>
    <button class="lb-close" aria-label="Cerrar">✕</button>
    <button class="lb-prev"  aria-label="Anterior">‹</button>
    <button class="lb-next"  aria-label="Siguiente">›</button>
    <div class="lb-content"><img class="lb-img" src="" alt="" /><p class="lb-caption"></p></div>`;
  document.body.appendChild(overlay);

  const style = document.createElement('style');
  style.textContent = `
    #lightbox{position:fixed;inset:0;z-index:9000;display:flex;align-items:center;justify-content:center;opacity:0;pointer-events:none;transition:opacity .3s}
    #lightbox.open{opacity:1;pointer-events:auto}
    .lb-backdrop{position:absolute;inset:0;background:rgba(0,0,0,.9)}
    .lb-content{position:relative;z-index:1;max-width:90vw;max-height:85vh;display:flex;flex-direction:column;align-items:center;gap:12px}
    .lb-img{max-width:100%;max-height:78vh;border-radius:8px;object-fit:contain}
    .lb-caption{color:rgba(255,255,255,.6);font-size:.8rem}
    .lb-close{position:fixed;top:1rem;right:1.25rem;z-index:2;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.15);color:#fff;width:38px;height:38px;border-radius:4px;cursor:pointer;font-size:1rem}
    .lb-prev,.lb-next{position:fixed;top:50%;transform:translateY(-50%);z-index:2;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.15);color:#fff;width:44px;height:44px;border-radius:4px;font-size:1.8rem;cursor:pointer}
    .lb-prev{left:1rem}.lb-next{right:1rem}
    .lb-close:hover,.lb-prev:hover,.lb-next:hover{background:rgba(107,45,94,.6)}`;
  document.head.appendChild(style);

  const img = overlay.querySelector('.lb-img');
  const cap = overlay.querySelector('.lb-caption');
  let cur = 0;
  const arr = Array.from(items);

  const open  = i => { cur=i; img.src=arr[i].dataset.src||arr[i].src||arr[i].href; img.alt=arr[i].dataset.caption||''; cap.textContent=arr[i].dataset.caption||''; overlay.classList.add('open'); document.body.style.overflow='hidden'; };
  const close = () => { overlay.classList.remove('open'); document.body.style.overflow=''; setTimeout(()=>img.src='',300); };
  const prev  = () => open((cur-1+arr.length)%arr.length);
  const next  = () => open((cur+1)%arr.length);

  arr.forEach((el,i) => { el.style.cursor='pointer'; el.addEventListener('click', e=>{e.preventDefault();open(i);}); });
  overlay.querySelector('.lb-close').addEventListener('click', close);
  overlay.querySelector('.lb-prev').addEventListener('click', prev);
  overlay.querySelector('.lb-next').addEventListener('click', next);
  overlay.querySelector('.lb-backdrop').addEventListener('click', close);
  document.addEventListener('keydown', e => {
    if (!overlay.classList.contains('open')) return;
    if (e.key==='Escape') close();
    if (e.key==='ArrowLeft') prev();
    if (e.key==='ArrowRight') next();
  });
});
