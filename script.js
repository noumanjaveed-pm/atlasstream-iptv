const CONFIG={brand:"AtlasStream",whatsappNumber:"13433085940",email:"noumanjan5257@gmail.com"};
const yearEl=document.getElementById("year");if(yearEl)yearEl.textContent=new Date().getFullYear();
const header=document.querySelector(".site-header");
const toTopBtn=document.getElementById("toTop");addEventListener("scroll",()=>{if(header)header.classList.toggle("solid",scrollY>40);if(toTopBtn)toTopBtn.classList.toggle("show",scrollY>600)},{passive:true});
if(toTopBtn)toTopBtn.addEventListener("click",()=>scrollTo({top:0,behavior:"smooth"}));
const menuBtn=document.getElementById("menuBtn"),navLinks=document.getElementById("navLinks");
if(menuBtn&&navLinks)menuBtn.addEventListener("click",()=>{const open=navLinks.classList.toggle("open");menuBtn.setAttribute("aria-expanded",open)});
document.querySelectorAll(".faq button").forEach(btn=>btn.addEventListener("click",()=>{const item=btn.closest(".faq");const open=item.classList.toggle("open");btn.setAttribute("aria-expanded",open)}));
document.querySelectorAll(".row-btn").forEach(btn=>btn.addEventListener("click",()=>{const sec=btn.closest(".row-sec");const row=sec&&sec.querySelector(".row");if(!row)return;row.dataset.manual="1";row.scrollBy({left:520*Number(btn.dataset.scroll),behavior:"smooth"});clearTimeout(row._manualT);row._manualT=setTimeout(()=>{delete row.dataset.manual;},2500);}));
document.querySelectorAll(".device-tab").forEach(tab=>tab.addEventListener("click",()=>{
  document.querySelectorAll(".device-tab").forEach(t=>t.classList.remove("active"));tab.classList.add("active");
  const copy=document.getElementById("deviceCopy");if(copy){copy.querySelector("h3").textContent=tab.dataset.title;copy.querySelector("p").textContent=tab.dataset.copy;}
  const img=document.getElementById("deviceImg");if(img&&tab.dataset.img){img.src=tab.dataset.img;img.alt=tab.dataset.alt||tab.dataset.title;}
}));
const search=document.getElementById("searchTitles");
if(search){search.addEventListener("input",()=>{const q=search.value.trim().toLowerCase();let shown=0;
  document.querySelectorAll(".row .card").forEach(c=>{const hit=!q||c.dataset.title.includes(q);const wrap=c.closest(".top10")||c;wrap.style.display=hit?"":"none";if(hit)shown++;});
  const empty=document.getElementById("noResults");if(empty)empty.style.display=shown?"none":"block";});}
function formMessage(form){const d=new FormData(form);return `Hi AtlasStream, I would like IPTV information. Country: ${d.get("country")||""}. Device: ${d.get("device")||""}. Name: ${d.get("name")||""}. Details: ${d.get("message")||""}`.trim()}
document.querySelectorAll("form[data-whatsapp-form]").forEach(form=>form.addEventListener("submit",e=>{e.preventDefault();window.open(`https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(formMessage(form))}`,"_blank","noopener")}));
document.querySelectorAll("[data-email-form]").forEach(btn=>btn.addEventListener("click",()=>{const form=btn.closest("form");const subject=encodeURIComponent("AtlasStream IPTV enquiry");const body=encodeURIComponent(formMessage(form));location.href=`mailto:${CONFIG.email}?subject=${subject}&body=${body}`;}));

/* ---- Upcoming matches & events banner ---- */
const rotator=document.getElementById("eventRotator");
if(rotator){
  const slides=[...rotator.querySelectorAll(".event-slide")];
  let current=0;
  function fmtCountdown(ms){
    if(ms<=0)return "Starting now";
    const s=Math.floor(ms/1000),d=Math.floor(s/86400),h=Math.floor(s%86400/3600),m=Math.floor(s%3600/60);
    return d>0?`Starts in ${d}d ${h}h ${m}m`:h>0?`Starts in ${h}h ${m}m`:`Starts in ${m}m`;
  }
  function tick(){
    const now=Date.now();
    slides.forEach(sl=>{
      const start=new Date(sl.dataset.start).getTime(),end=new Date(sl.dataset.end).getTime();
      const cd=sl.querySelector("[data-countdown]"),live=sl.querySelector("[data-live]");
      if(now>=start&&now<=end){if(cd)cd.textContent="Happening now";if(live)live.hidden=false;}
      else if(now<start){if(cd)cd.textContent=fmtCountdown(start-now);if(live)live.hidden=true;}
      else{if(cd)cd.textContent="Finished";if(live)live.hidden=true;}
    });
  }
  function prune(){
    const now=Date.now();
    slides.forEach(sl=>{if(new Date(sl.dataset.end).getTime()<now)sl.remove();});
    return [...rotator.querySelectorAll(".event-slide")];
  }
  function show(i){
    const live=prune();
    if(!live.length){rotator.innerHTML='<article class="event-slide active"><span class="event-comp">AtlasStream</span><h3>More events coming soon</h3><p class="event-meta">New fixtures and premieres are added regularly. Message us on WhatsApp and we will keep you posted.</p><p class="event-countdown"><a class="btn btn-whatsapp btn-small" href="https://wa.me/13433085940?text=Hi%20AtlasStream%2C%20keep%20me%20posted%20on%20upcoming%20events.">WhatsApp us</a></p></article>';return;}
    live.forEach((sl,idx)=>sl.classList.toggle("active",idx===i%live.length));
    current=i%live.length;
  }
  tick();show(0);
  setInterval(tick,1000);
  setInterval(()=>{const live=[...rotator.querySelectorAll(".event-slide")];if(live.length>1)show(current+1);},5000);
}

/* ---- Auto-scrolling rows: glide one card every 2.6s, pause on hover/drag/arrows ---- */
document.querySelectorAll(".row").forEach(row=>{
  if(row.children.length<2)return;
  row.insertAdjacentHTML("beforeend",row.innerHTML);
  [...row.children].slice(row.children.length/2).forEach(c=>{c.setAttribute("aria-hidden","true");c.removeAttribute("id");c.querySelectorAll("[id]").forEach(el=>el.removeAttribute("id"));});
  let paused=true;setTimeout(()=>{paused=false;},3000);
  row.addEventListener("mouseenter",()=>paused=true);
  row.addEventListener("mouseleave",()=>paused=false);
  row.addEventListener("focusin",()=>paused=true);
  row.addEventListener("focusout",()=>paused=false);
  row.addEventListener("pointerdown",()=>{paused=true;clearTimeout(row._rt);row._rt=setTimeout(()=>paused=false,4000);});
  setInterval(()=>{
    if(paused||row.dataset.manual||document.hidden)return;
    const half=row.scrollWidth/2;
    if(row.scrollLeft>=half-4){row.scrollTo({left:0,behavior:"auto"});}
    else{row.scrollBy({left:334,behavior:"smooth"});}
  },2600);
});

/* ---- Scroll fade-in ---- */
const revealObserver=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");revealObserver.unobserve(e.target);}});
},{threshold:.12});
document.querySelectorAll("main section:not(.hero):not(.events-banner)").forEach(s=>{s.classList.add("reveal");revealObserver.observe(s);});

/* ---- Trailers: click a poster to load the official YouTube trailer ---- */
document.querySelectorAll(".trailer-play").forEach(btn=>btn.addEventListener("click",()=>{
  const card=btn.closest(".trailer-card");if(!card||card.querySelector("iframe"))return;
  const id=btn.dataset.video,title=btn.getAttribute("aria-label")||"Movie trailer";
  const f=document.createElement("iframe");
  f.src=`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
  f.title=title;f.allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";f.allowFullscreen=true;
  card.replaceChildren(f);
}));
