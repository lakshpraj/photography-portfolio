/* ============ JavaScript ============ */

/* 1. Photo data. To add a photo: put it in the images/ folder and add a line here. */
const photos = [
  {t:"Birds at sunset", c:"Sunsets", src:"images/birds-sunset.jpg"},
  {t:"Rooftop sunset", c:"Sunsets", src:"images/rooftop-sunset.jpg"},
  {t:"Lantern wall", c:"Urban", src:"images/lantern-wall.jpg"},
  {t:"Yellow bloom", c:"Nature", src:"images/yellow-bloom.jpg"},
  {t:"Light through the branch", c:"Nature", src:"images/sun-branch-1.jpg"},
  {t:"Sun in the branches", c:"Sunsets", src:"images/sun-branches.jpg"},
  {t:"Court at dusk", c:"Urban", src:"images/court-dusk.jpg"},
  {t:"Peach chrysanthemums", c:"Nature", src:"images/chrysanthemums.jpg"},
  {t:"Golden hedges", c:"Sunsets", src:"images/golden-hedges.jpg"},
  {t:"Crescent dusk", c:"Sunsets", src:"images/crescent-dusk.jpg"}
];
const cats = ["All", ...new Set(photos.map(p => p.c))];
const $ = id => document.getElementById(id);
let visible = photos.slice(), current = 0;

/* 2. Draw a picture (real image if src exists, else gradient placeholder) */
function pic(p, cls){
  const el = document.createElement(p.src ? "img" : "div");
  el.className = cls;
  if(p.src){ el.src = p.src; el.alt = p.t; el.loading = "lazy"; }
  else { el.style.background = p.g; el.setAttribute("role","img"); el.setAttribute("aria-label", p.t); }
  return el;
}

/* 3. Film strip in hero (list is doubled so the loop looks endless) */
(function(){
  let html = "";
  for(let r = 0; r < 2; r++) photos.forEach((p,i) => {
    html += `<div class="frame" style="background:${p.src ? `url('${p.src}') center/cover` : p.g}"><i>${i+1}A</i></div>`;
  });
  $("track").innerHTML = html;
})();

/* 4. Gallery + filters */
function renderGrid(){
  const grid = $("grid"); grid.innerHTML = "";
  if(!visible.length){ grid.innerHTML = '<p class="empty">No photos in this category yet.</p>'; return; }
  visible.forEach((p,i) => {
    const b = document.createElement("button");
    b.className = "shot"; b.setAttribute("aria-label","Open " + p.t);
    const holder = pic(p,"pic"); if(!p.src) holder.style.height = (p.h || 260) + "px";
    b.append(holder);
    b.insertAdjacentHTML("beforeend", `<figcaption>${p.t}<span>${p.c}</span></figcaption>`);
    b.onclick = () => openLb(i);
    grid.append(b);
  });
}
cats.forEach((c,i) => {
  const b = document.createElement("button");
  b.className = "chip"; b.textContent = c; b.setAttribute("aria-pressed", i === 0);
  b.onclick = () => {
    document.querySelectorAll(".chip").forEach(x => x.setAttribute("aria-pressed", x === b));
    visible = c === "All" ? photos.slice() : photos.filter(p => p.c === c);
    renderGrid();
  };
  $("filters").append(b);
});
renderGrid();

/* 5. Lightbox */
function openLb(i){ current = i; showLb(); $("lb").classList.add("show"); $("lbClose").focus(); }
function showLb(){
  const p = visible[current];
  const big = pic(p,"big"); big.id = "lbBig"; big.style.height = "min(70vh,640px)"; big.style.background = p.src ? "none" : p.g;
  $("lbBig").replaceWith(big);
  $("lbCap").textContent = p.t + " · " + p.c;
}
function step(d){ current = (current + d + visible.length) % visible.length; showLb(); }
const closeLb = () => $("lb").classList.remove("show");
$("lbClose").onclick = closeLb;
$("lbPrev").onclick = () => step(-1);
$("lbNext").onclick = () => step(1);
$("lb").onclick = e => { if(e.target === $("lb")) closeLb(); };
document.addEventListener("keydown", e => {
  if(!$("lb").classList.contains("show")) return;
  if(e.key === "Escape") closeLb();
  if(e.key === "ArrowLeft") step(-1);
  if(e.key === "ArrowRight") step(1);
});

/* 6. Mobile menu */
$("menuBtn").onclick = () => {
  const open = $("menu").classList.toggle("open");
  $("menuBtn").setAttribute("aria-expanded", open);
};
$("menu").onclick = e => { if(e.target.tagName === "A") $("menu").classList.remove("open"); };

/* 7. Count-up numbers when About section appears */
const counters = document.querySelectorAll("[data-count]");
counters.forEach(c => {
  const io = new IntersectionObserver((es, o) => es.forEach(en => {
    if(!en.isIntersecting) return;
    const end = +c.dataset.count; let n = 0;
    const t = setInterval(() => { n += Math.ceil(end/40); if(n >= end){ n = end; clearInterval(t); } c.textContent = n + "+"; }, 30);
    o.disconnect();
  }));
  io.observe(c);
});

/* 8. Contact form validation (message shown on the page, no alert) */
$("form").addEventListener("submit", e => {
  e.preventDefault();
  const msg = $("msg"), name = $("name").value.trim(), mail = $("email").value.trim(), note = $("note").value.trim();
  if(!name || !note){ msg.className = "msg err"; msg.textContent = "Please fill in your name and message."; return; }
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)){ msg.className = "msg err"; msg.textContent = "Enter a valid email, like name@example.com."; return; }
  msg.className = "msg ok";
  msg.textContent = "Thanks " + name + "! Your request is sent. I'll reply within 24 hours.";
  e.target.reset();
});

$("yr").textContent = new Date().getFullYear();
