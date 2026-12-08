const CONFIG={brand:"AtlasStream",whatsappNumber:"13433085940",email:"noumanjan5257@gmail.com"};
document.getElementById("year").textContent=new Date().getFullYear();
const header=document.querySelector(".site-header");
addEventListener("scroll",()=>{header.classList.toggle("solid",scrollY>40);document.getElementById("toTop").classList.toggle("show",scrollY>600)},{passive:true});
document.getElementById("toTop").addEventListener("click",()=>scrollTo({top:0,behavior:"smooth"}));
const menuBtn=document.getElementById("menuBtn"),navLinks=document.getElementById("navLinks");
menuBtn.addEventListener("click",()=>{const open=navLinks.classList.toggle("open");menuBtn.setAttribute("aria-expanded",open)});
document.querySelectorAll(".faq button").forEach(btn=>btn.addEventListener("click",()=>{const item=btn.closest(".faq");const open=item.classList.toggle("open");btn.setAttribute("aria-expanded",open)}));
document.querySelectorAll(".row-btn").forEach(btn=>btn.addEventListener("click",()=>{const row=btn.closest(".row-sec").querySelector(".row");row.scrollBy({left:520*Number(btn.dataset.scroll),behavior:"smooth"})}));
document.querySelectorAll(".device-tab").forEach(tab=>tab.addEventListener("click",()=>{
  document.querySelectorAll(".device-tab").forEach(t=>t.classList.remove("active"));tab.classList.add("active");
  const copy=document.getElementById("deviceCopy");if(copy){copy.querySelector("h3").textContent=tab.dataset.title;copy.querySelector("p").textContent=tab.dataset.copy;}
}));
const search=document.getElementById("searchTitles");
if(search){search.addEventListener("input",()=>{const q=search.value.trim().toLowerCase();let shown=0;
  document.querySelectorAll(".row .card").forEach(c=>{const hit=!q||c.dataset.title.includes(q);c.parentElement.style.display=hit?"":"none";if(hit)shown++});
  const empty=document.getElementById("noResults");if(empty)empty.style.display=shown?"none":"block";});}
function formMessage(form){const d=new FormData(form);return `Hi AtlasStream, I would like IPTV information. Country: ${d.get("country")||""}. Device: ${d.get("device")||""}. Name: ${d.get("name")||""}. Details: ${d.get("message")||""}`.trim()}
document.querySelectorAll("form[data-whatsapp-form]").forEach(form=>form.addEventListener("submit",e=>{e.preventDefault();window.open(`https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(formMessage(form))}`,"_blank","noopener")}));
document.querySelectorAll("[data-email-form]").forEach(btn=>btn.addEventListener("click",()=>{const form=btn.closest("form");const subject=encodeURIComponent("AtlasStream IPTV enquiry");const body=encodeURIComponent(formMessage(form));location.href=`mailto:${CONFIG.email}?subject=${subject}&body=${body}`;}));
