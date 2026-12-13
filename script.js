const CONFIG={brand:"AtlasStream",whatsappNumber:"13433085940",email:"noumanjan5257@gmail.com"};
const yearEl=document.getElementById("year");if(yearEl)yearEl.textContent=new Date().getFullYear();
const header=document.querySelector(".site-header");
const toTopBtn=document.getElementById("toTop");addEventListener("scroll",()=>{if(header)header.classList.toggle("solid",scrollY>40);if(toTopBtn)toTopBtn.classList.toggle("show",scrollY>600)},{passive:true});
if(toTopBtn)toTopBtn.addEventListener("click",()=>scrollTo({top:0,behavior:"smooth"}));
const menuBtn=document.getElementById("menuBtn"),navLinks=document.getElementById("navLinks");
if(menuBtn&&navLinks)menuBtn.addEventListener("click",()=>{const open=navLinks.classList.toggle("open");menuBtn.setAttribute("aria-expanded",open)});
document.querySelectorAll(".faq button").forEach(btn=>btn.addEventListener("click",()=>{const item=btn.closest(".faq");const open=item.classList.toggle("open");btn.setAttribute("aria-expanded",open)}));
function initRowBtn(btn){btn.addEventListener("click",()=>{const sec=btn.closest(".row-sec");const row=sec&&sec.querySelector(".row");if(!row)return;row.dataset.manual="1";row.scrollBy({left:520*Number(btn.dataset.scroll),behavior:"smooth"});clearTimeout(row._manualT);row._manualT=setTimeout(()=>{delete row.dataset.manual;},2500);});}
document.querySelectorAll(".row-btn").forEach(initRowBtn);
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
const rowViewObserver=new IntersectionObserver(entries=>{
  entries.forEach(e=>{e.target._inView=e.isIntersecting;});
},{rootMargin:"100px"});
function initAutoRow(row,idx){
  if(row.children.length<2)return;
  row.insertAdjacentHTML("beforeend",row.innerHTML);
  [...row.children].slice(row.children.length/2).forEach(c=>{c.setAttribute("aria-hidden","true");c.removeAttribute("id");c.querySelectorAll("[id]").forEach(el=>el.removeAttribute("id"));});
  row._inView=false;rowViewObserver.observe(row);
  let paused=true;setTimeout(()=>{paused=false;},3000+idx*350);
  row.addEventListener("mouseenter",()=>paused=true);
  row.addEventListener("mouseleave",()=>paused=false);
  row.addEventListener("focusin",()=>paused=true);
  row.addEventListener("focusout",()=>paused=false);
  row.addEventListener("pointerdown",()=>{paused=true;clearTimeout(row._rt);row._rt=setTimeout(()=>paused=false,4000);});
  setInterval(()=>{
    if(paused||row.dataset.manual||document.hidden||!row._inView)return;
    const half=row.scrollWidth/2;
    if(row.scrollLeft>=half-4){row.scrollTo({left:0,behavior:"auto"});}
    else{row.scrollBy({left:334,behavior:"smooth"});}
  },2600);
}
document.querySelectorAll(".row").forEach(initAutoRow);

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

/* ---- Title catalogue (48 movies, series & documentaries) ---- */
/* AtlasStream title catalogue: used by title pages, card previews and the trailer modal. */
const ATLAS_TITLES={"dune part two": {"slug": "dune-part-two", "title": "Dune: Part Two", "tag": "Sci-Fi · 2024", "poster": "https://upload.wikimedia.org/wikipedia/en/5/52/Dune_Part_Two_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "syn": "Paul Atreides unites with the Fremen and walks the path of revenge against the conspirators who destroyed his family, torn between the love of his life and the fate of the known universe.", "dir": "Denis Villeneuve", "cast": "Timothée Chalamet, Zendaya, Rebecca Ferguson", "run": "2h 46m", "tr": "Way9Dexny3w"}, "interstellar": {"slug": "interstellar", "title": "Interstellar", "tag": "Sci-Fi · 2014", "poster": "https://upload.wikimedia.org/wikipedia/en/b/bc/Interstellar_film_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "syn": "A team of explorers travels through a wormhole in space in an attempt to ensure humanity's survival as Earth becomes uninhabitable.", "dir": "Christopher Nolan", "cast": "Matthew McConaughey, Anne Hathaway, Jessica Chastain", "run": "2h 49m", "tr": "zSWdZVtXT7E"}, "the matrix": {"slug": "the-matrix", "title": "The Matrix", "tag": "Sci-Fi · 1999", "poster": "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg", "syn": "A hacker learns the shocking truth: the world he knows is a simulated reality created by machines, and he may be the one to free humankind.", "dir": "The Wachowskis", "cast": "Keanu Reeves, Laurence Fishburne, Carrie-Anne Moss", "run": "2h 16m", "tr": "vKQi3bBA1y8"}, "the batman": {"slug": "the-batman", "title": "The Batman", "tag": "Action · 2022", "poster": "https://upload.wikimedia.org/wikipedia/en/f/ff/The_Batman_%28film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "syn": "In his second year of fighting crime, Batman ventures into Gotham City's underworld when the Riddler begins a sadistic killing spree.", "dir": "Matt Reeves", "cast": "Robert Pattinson, Zoë Kravitz, Jeffrey Wright", "run": "2h 56m", "tr": "mqqft2x_Aa4"}, "avatar the way of water": {"slug": "avatar-the-way-of-water", "title": "Avatar: The Way of Water", "tag": "Adventure · 2022", "poster": "https://upload.wikimedia.org/wikipedia/en/5/54/Avatar_The_Way_of_Water_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "syn": "Jake Sully and Neytiri have formed a family on Pandora. When an ancient threat resurfaces, they must fight a difficult war against the humans.", "dir": "James Cameron", "cast": "Sam Worthington, Zoe Saldaña, Sigourney Weaver", "run": "3h 12m", "tr": "d9MyW72ELq0"}, "oppenheimer": {"slug": "oppenheimer", "title": "Oppenheimer", "tag": "Drama · 2023", "poster": "https://upload.wikimedia.org/wikipedia/en/4/4a/Oppenheimer_%28film%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "syn": "The story of J. Robert Oppenheimer and his pivotal role in the development of the atomic bomb.", "dir": "Christopher Nolan", "cast": "Cillian Murphy, Emily Blunt, Matt Damon", "run": "3h 0m", "tr": "uYPbbksJxIg"}, "joker": {"slug": "joker", "title": "Joker", "tag": "Thriller · 2019", "poster": "https://upload.wikimedia.org/wikipedia/en/e/e1/Joker_%282019_film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "syn": "A failed comedian, isolated and disregarded by society, begins a slow descent into madness as he transforms into the criminal mastermind known as the Joker.", "dir": "Todd Phillips", "cast": "Joaquin Phoenix, Robert De Niro, Zazie Beetz", "run": "2h 2m", "tr": "zAGVQLHvwOY"}, "barbie": {"slug": "barbie", "title": "Barbie", "tag": "Comedy · 2023", "poster": "https://upload.wikimedia.org/wikipedia/en/0/0b/Barbie_2023_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "syn": "Barbie suffers a crisis that leads her to question her world — and discover the truth about the universe — on a journey to the real world.", "dir": "Greta Gerwig", "cast": "Margot Robbie, Ryan Gosling, America Ferrera", "run": "1h 54m", "tr": "pBk4NYhWNMM"}, "top gun maverick": {"slug": "top-gun-maverick", "title": "Top Gun: Maverick", "tag": "Action · 2022", "poster": "https://upload.wikimedia.org/wikipedia/en/1/13/Top_Gun_Maverick_Poster.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "syn": "After thirty years of service, Pete 'Maverick' Mitchell must train a new squad of graduates for an impossible mission — including the son of his late best friend, Goose.", "dir": "Joseph Kosinski", "cast": "Tom Cruise, Miles Teller, Jennifer Connelly", "run": "2h 10m", "tr": "qSqVVswa420"}, "spider man no way home": {"slug": "spider-man-no-way-home", "title": "Spider-Man: No Way Home", "tag": "Action · 2021", "poster": "https://upload.wikimedia.org/wikipedia/en/0/00/Spider-Man_No_Way_Home_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "syn": "When a spell goes wrong, dangerous foes from other worlds start to appear, forcing Peter Parker to discover what it truly means to be Spider-Man.", "dir": "Jon Watts", "cast": "Tom Holland, Zendaya, Benedict Cumberbatch", "run": "2h 28m", "tr": "JfVOs4VSpmA"}, "john wick chapter 4": {"slug": "john-wick-chapter-4", "title": "John Wick: Chapter 4", "tag": "Action · 2023", "poster": "https://upload.wikimedia.org/wikipedia/en/d/d0/John_Wick_-_Chapter_4_promotional_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "syn": "With the price on his head ever increasing, John Wick uncovers a path to defeating the High Table — but before he can earn his freedom, he must face a new enemy.", "dir": "Chad Stahelski", "cast": "Keanu Reeves, Donnie Yen, Bill Skarsgård", "run": "2h 49m", "tr": "qEVUtrk8_B4"}, "mission impossible dead reckoning": {"slug": "mission-impossible-dead-reckoning", "title": "Mission: Impossible – Dead Reckoning", "tag": "Action · 2023", "poster": "https://upload.wikimedia.org/wikipedia/en/e/ed/Mission-_Impossible_%E2%80%93_Dead_Reckoning_Part_One_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "syn": "Ethan Hunt and the IMF must track down a terrifying new weapon before it falls into the wrong hands, with the fate of the world at stake.", "dir": "Christopher McQuarrie", "cast": "Tom Cruise, Hayley Atwell, Ving Rhames", "run": "2h 43m", "tr": "2m1drlOZSDw"}, "the equalizer 3": {"slug": "the-equalizer-3", "title": "The Equalizer 3", "tag": "Thriller · 2023", "poster": "https://upload.wikimedia.org/wikipedia/en/e/e1/The_Equalizer_3_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "syn": "Robert McCall finds himself at home in Southern Italy, but when his friends come under the control of local crime bosses, events turn deadly.", "dir": "Antoine Fuqua", "cast": "Denzel Washington, Dakota Fanning, Eugenio Mastrandrea", "run": "1h 49m", "tr": null}, "extraction 2": {"slug": "extraction-2", "title": "Extraction 2", "tag": "Action · 2023", "poster": "https://upload.wikimedia.org/wikipedia/en/0/02/Extraction_2_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "syn": "After barely surviving his previous mission, Tyler Rake returns for another high-stakes assignment: extracting the family of a ruthless Georgian gangster from a prison.", "dir": "Sam Hargrave", "cast": "Chris Hemsworth, Golshifteh Farahani, Adam Bessa", "run": "2h 2m", "tr": "Y274jZs5s7s"}, "fast x": {"slug": "fast-x", "title": "Fast X", "tag": "Action · 2023", "poster": "https://upload.wikimedia.org/wikipedia/en/f/f2/Fast_X_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "syn": "Dom Toretto and his family are targeted by the vengeful son of a drug kingpin they took down a decade ago.", "dir": "Louis Leterrier", "cast": "Vin Diesel, Jason Momoa, Michelle Rodriguez", "run": "2h 21m", "tr": null}, "the bourne identity": {"slug": "the-bourne-identity", "title": "The Bourne Identity", "tag": "Action · 2002", "poster": "https://upload.wikimedia.org/wikipedia/en/4/49/The_Bourne_Identity_%282002%29_US_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "syn": "A man is picked up by a fishing boat, bullet-riddled and suffering from amnesia, before racing to elude assassins and regain his memory.", "dir": "Doug Liman", "cast": "Matt Damon, Franka Potente, Chris Cooper", "run": "1h 59m", "tr": null}, "toy story": {"slug": "toy-story", "title": "Toy Story", "tag": "Animation · 1995", "poster": "https://upload.wikimedia.org/wikipedia/en/4/4c/Toy_Story_4_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "syn": "A cowboy doll is profoundly threatened and jealous when a new spaceman action figure supplants him as the top toy in a boy's bedroom.", "dir": "John Lasseter", "cast": "Tom Hanks, Tim Allen, Don Rickles", "run": "1h 21m", "tr": null}, "paddington 2": {"slug": "paddington-2", "title": "Paddington 2", "tag": "Family · 2017", "poster": "https://upload.wikimedia.org/wikipedia/en/b/b6/Paddington_2_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "syn": "Paddington, now happily settled with the Brown family, picks up a series of odd jobs to buy the perfect present for his Aunt Lucy's 100th birthday — only for the gift to be stolen.", "dir": "Paul King", "cast": "Hugh Bonneville, Sally Hawkins, Ben Whishaw", "run": "1h 43m", "tr": null}, "moana 2": {"slug": "moana-2", "title": "Moana 2", "tag": "Animation · 2024", "poster": "https://upload.wikimedia.org/wikipedia/en/7/73/Moana_2_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "syn": "After receiving an unexpected call from her wayfinding ancestors, Moana must journey to the far seas of Oceania for an adventure unlike anything she has ever faced.", "dir": "David G. Derrick Jr.", "cast": "Auli'i Cravalho, Dwayne Johnson, Hualālai Chung", "run": "1h 40m", "tr": "hDZ7y8RP5HE"}, "the lion king": {"slug": "the-lion-king", "title": "The Lion King", "tag": "Animation · 2019", "poster": "https://upload.wikimedia.org/wikipedia/en/3/3d/The_Lion_King_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "syn": "After the murder of his father, a young lion prince flees his kingdom, only to learn the true meaning of responsibility and bravery.", "dir": "Jon Favreau", "cast": "Donald Glover, Beyoncé, James Earl Jones", "run": "1h 58m", "tr": "7TavVZMewpY"}, "inside out 2": {"slug": "inside-out-2", "title": "Inside Out 2", "tag": "Animation · 2024", "poster": "https://upload.wikimedia.org/wikipedia/en/f/f7/Inside_Out_2_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "syn": "Riley's mind headquarters undergoes a sudden demolition to make room for something entirely unexpected: brand-new Emotions.", "dir": "Kelsey Mann", "cast": "Amy Poehler, Maya Hawke, Kensington Tallman", "run": "1h 36m", "tr": "LEjhY15eCx0"}, "finding nemo": {"slug": "finding-nemo", "title": "Finding Nemo", "tag": "Animation · 2003", "poster": "https://upload.wikimedia.org/wikipedia/en/2/29/Finding_Nemo.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "syn": "After his son is captured in the Great Barrier Reef and taken to Sydney, a timid clownfish sets out on a journey to bring him home.", "dir": "Andrew Stanton", "cast": "Albert Brooks, Ellen DeGeneres, Alexander Gould", "run": "1h 40m", "tr": "wZdpNglLbt8"}, "frozen ii": {"slug": "frozen-ii", "title": "Frozen II", "tag": "Animation · 2019", "poster": "https://upload.wikimedia.org/wikipedia/en/8/89/Frozen_II_%282019_animated_film%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "syn": "Anna, Elsa, Kristoff, Olaf and Sven leave Arendelle to travel to an ancient, autumn-bound forest of an enchanted land to find the origin of Elsa's powers.", "dir": "Chris Buck, Jennifer Lee", "cast": "Kristen Bell, Idina Menzel, Josh Gad", "run": "1h 43m", "tr": "bwzLiQZDw2I"}, "coco": {"slug": "coco", "title": "Coco", "tag": "Animation · 2017", "poster": "https://upload.wikimedia.org/wikipedia/en/9/98/Coco_%282017_film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "syn": "Aspiring musician Miguel journeys to the Land of the Dead to unlock the real story behind his family's age-old ban on music.", "dir": "Lee Unkrich", "cast": "Anthony Gonzalez, Gael García Bernal, Benjamin Bratt", "run": "1h 45m", "tr": "Ga6RYejo6Hk"}, "planet earth iii": {"slug": "planet-earth-iii", "title": "Planet Earth III", "tag": "Nature · 2023", "poster": "https://upload.wikimedia.org/wikipedia/en/f/f8/BBC_Planet_Earth_III_graphic.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "syn": "A stunning exploration of the planet's most extreme environments and the animals that call them home.", "dir": "BBC Studios", "cast": "David Attenborough", "run": "1 season", "tr": null}, "blue planet ii": {"slug": "blue-planet-ii", "title": "Blue Planet II", "tag": "Nature · 2017", "poster": "https://upload.wikimedia.org/wikipedia/en/2/21/BBC_Blue_Planet_II_title_card.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "syn": "David Attenborough returns to the world's oceans, revealing new creatures, places and behaviours never filmed before.", "dir": "BBC Studios", "cast": "David Attenborough", "run": "1 season", "tr": null}, "the social dilemma": {"slug": "the-social-dilemma", "title": "The Social Dilemma", "tag": "Documentary · 2020", "poster": "https://upload.wikimedia.org/wikipedia/en/2/27/Social_dilemma_xlg.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "syn": "Tech experts sound the alarm on the dangerous human impact of social networking, and the way it shapes what we see and believe.", "dir": "Jeff Orlowski", "cast": "Tristan Harris, Jaron Lanier, Shoshana Zuboff", "run": "1h 34m", "tr": "uaaC57tcci0"}, "free solo": {"slug": "free-solo", "title": "Free Solo", "tag": "Documentary · 2018", "poster": "https://upload.wikimedia.org/wikipedia/en/9/9c/Free_Solo.png?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "syn": "Alex Honnold attempts to become the first person to free solo climb El Capitan — 3,200 feet of sheer granite — without ropes.", "dir": "Jimmy Chin, Elizabeth Chai Vasarhelyi", "cast": "Alex Honnold", "run": "1h 40m", "tr": null}, "my octopus teacher": {"slug": "my-octopus-teacher", "title": "My Octopus Teacher", "tag": "Documentary · 2020", "poster": "https://upload.wikimedia.org/wikipedia/en/0/06/My_Octopus_Teacher_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "syn": "A filmmaker forges an unusual friendship with an octopus living in a South African kelp forest, learning as the animal shares the mysteries of her world.", "dir": "Pippa Ehrlich, James Reed", "cast": "Craig Foster", "run": "1h 25m", "tr": null}, "our planet": {"slug": "our-planet", "title": "Our Planet", "tag": "Nature · 2019", "poster": "https://thumb.wikimedia.org/wikipedia/en/thumb/f/f8/Our_Planet_%28Netflix%29_-_Series_Cover_Artwork.jpg/500px-Our_Planet_%28Netflix%29_-_Series_Cover_Artwork.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "syn": "Experience our planet's natural beauty and examine how climate change impacts all living creatures in this ambitious documentary of spectacular scope.", "dir": "Alastair Fothergill, Keith Scholey", "cast": "David Attenborough", "run": "1 season", "tr": null}, "a life on our planet": {"slug": "a-life-on-our-planet", "title": "A Life on Our Planet", "tag": "Documentary · 2020", "poster": "https://upload.wikimedia.org/wikipedia/en/0/08/Life_on_Our_Planet.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "syn": "David Attenborough reflects on his life and the evolutionary history of life on Earth, and shares his vision for the future.", "dir": "David Attenborough", "cast": "David Attenborough", "run": "1h 23m", "tr": null}, "chimp empire": {"slug": "chimp-empire", "title": "Chimp Empire", "tag": "Nature · 2023", "poster": "https://upload.wikimedia.org/wikipedia/en/8/84/Chimp_Empire_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "syn": "The largest chimpanzee society ever discovered battles for power in the forest of Uganda.", "dir": "James Reed", "cast": "Mahershala Ali (narrator)", "run": "1 season", "tr": null}, "breaking bad": {"slug": "breaking-bad", "title": "Breaking Bad", "tag": "Drama · 5 seasons", "poster": "https://upload.wikimedia.org/wikipedia/en/1/1d/Breaking_Bad_promo.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "syn": "A chemistry teacher diagnosed with terminal cancer turns to cooking crystal meth to secure his family's future.", "dir": "Vince Gilligan", "cast": "Bryan Cranston, Aaron Paul, Anna Gunn", "run": "5 seasons", "tr": "HhesaQXLuRY"}, "game of thrones": {"slug": "game-of-thrones", "title": "Game of Thrones", "tag": "Fantasy · 8 seasons", "poster": "https://upload.wikimedia.org/wikipedia/en/d/d1/Game_of_Thrones_Season_6.jpeg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "syn": "Nine noble families wage war for control of the Iron Throne as an ancient enemy returns after being dormant for millennia.", "dir": "David Benioff, D. B. Weiss", "cast": "Emilia Clarke, Kit Harington, Peter Dinklage", "run": "8 seasons", "tr": "gcTkNV5Vg1E"}, "sherlock": {"slug": "sherlock", "title": "Sherlock", "tag": "Crime · 4 seasons", "poster": "https://upload.wikimedia.org/wikipedia/en/4/4d/Sherlock_titlecard.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "syn": "A modern update of Conan Doyle's detective, Sherlock Holmes, and his friend Dr. John Watson solving crimes in 21st-century London.", "dir": "Mark Gatiss, Steven Moffat", "cast": "Benedict Cumberbatch, Martin Freeman, Andrew Scott", "run": "4 seasons", "tr": "9UcR9iKArd0"}, "stranger things": {"slug": "stranger-things", "title": "Stranger Things", "tag": "Sci-Fi · 5 seasons", "poster": "https://upload.wikimedia.org/wikipedia/en/1/19/Stranger_Things_Poster.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "syn": "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces and one strange little girl.", "dir": "The Duffer Brothers", "cast": "Millie Bobby Brown, Finn Wolfhard, David Harbour", "run": "5 seasons", "tr": "b9EkMc79ZSU"}, "the crown": {"slug": "the-crown", "title": "The Crown", "tag": "Drama · 6 seasons", "poster": "https://upload.wikimedia.org/wikipedia/en/1/18/The_Crown_Title_Card.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "syn": "The political rivalries and romances of Queen Elizabeth II's reign, and the events that shaped the second half of the twentieth century.", "dir": "Peter Morgan", "cast": "Claire Foy, Olivia Colman, Imelda Staunton", "run": "6 seasons", "tr": "JWtnJjn6ng0"}, "the last of us": {"slug": "the-last-of-us", "title": "The Last of Us", "tag": "Drama · 2 seasons", "poster": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Poster_for_Jules_Massenet%27s_La_Navarraise_with_Emma_Calv%C3%A9_in_the_r%C3%B4le_of_Anita.jpg/500px-Poster_for_Jules_Massenet%27s_La_Navarraise_with_Emma_Calv%C3%A9_in_the_r%C3%B4le_of_Anita.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "syn": "Twenty years after a fungal outbreak destroys civilization, a hardened survivor is hired to smuggle a 14-year-old girl out of an oppressive quarantine zone.", "dir": "Craig Mazin, Neil Druckmann", "cast": "Pedro Pascal, Bella Ramsey, Anna Torv", "run": "2 seasons", "tr": "uLtkt8BonwM"}, "peaky blinders": {"slug": "peaky-blinders", "title": "Peaky Blinders", "tag": "Crime · 6 seasons", "poster": "https://upload.wikimedia.org/wikipedia/en/b/bf/Peaky_Blinders_-_The_Immortal_Man_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "syn": "A notorious gang in 1919 Birmingham, led by the fierce Tommy Shelby, fights to rise in the world, no matter the cost.", "dir": "Steven Knight", "cast": "Cillian Murphy, Tom Hardy, Helen McCrory", "run": "6 seasons", "tr": "oVzVdvGIC7U"}, "wednesday": {"slug": "wednesday", "title": "Wednesday", "tag": "Fantasy · 2 seasons", "poster": "https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=640&h=940&q=80", "syn": "Wednesday Addams investigates a monstrous mystery at Nevermore Academy while mastering her emerging psychic ability.", "dir": "Tim Burton", "cast": "Jenna Ortega, Catherine Zeta-Jones, Luis Guzmán", "run": "2 seasons", "tr": null}, "the last dance": {"slug": "the-last-dance", "title": "The Last Dance", "tag": "Basketball · 2020", "poster": "https://upload.wikimedia.org/wikipedia/en/5/5d/Mao%27s_Last_Dancer_Poster.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "syn": "Michael Jordan and the 1990s Chicago Bulls — the story of a dynasty, and the final championship run that ended it.", "dir": "Jason Hehir", "cast": "Michael Jordan, Scottie Pippen, Dennis Rodman", "run": "1 season", "tr": null}, "drive to survive": {"slug": "drive-to-survive", "title": "Drive to Survive", "tag": "Motorsport · 2018–", "poster": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Formula_1_Drive_to_Survive.jpg/500px-Formula_1_Drive_to_Survive.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "syn": "The high-octane world of Formula 1 — the drivers, the managers, the team owners — and a season lived at full throttle.", "dir": "Netflix", "cast": "Formula 1 drivers and team principals", "run": "7 seasons", "tr": null}, "all or nothing": {"slug": "all-or-nothing", "title": "All or Nothing", "tag": "Football · 2016–", "poster": "https://upload.wikimedia.org/wikipedia/en/a/a9/Nothing_Sacred_%28film%29.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "syn": "An exclusive behind-the-scenes look at a football club through a season of highs and lows.", "dir": "Amazon Studios", "cast": "Club players and staff", "run": "Multiple seasons", "tr": null}, "sunderland til i die": {"slug": "sunderland-til-i-die", "title": "Sunderland 'Til I Die", "tag": "Football · 2018", "poster": "https://upload.wikimedia.org/wikipedia/en/0/06/Sunderland_Till_I_Die_Title.png?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "syn": "A portrait of Sunderland AFC and its fans, as the club fights to return to the Premier League.", "dir": "Ben Turner", "cast": "Sunderland AFC", "run": "3 seasons", "tr": null}, "welcome to wrexham": {"slug": "welcome-to-wrexham", "title": "Welcome to Wrexham", "tag": "Football · 2022", "poster": "https://upload.wikimedia.org/wikipedia/en/3/36/Welcome_to_Wrexham_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "syn": "Hollywood stars Ryan Reynolds and Rob McElhenney buy one of the world's oldest football clubs — and try to turn it around.", "dir": "Bryan Rowlands", "cast": "Ryan Reynolds, Rob McElhenney", "run": "4 seasons", "tr": null}, "beckham": {"slug": "beckham", "title": "Beckham", "tag": "Football · 2023", "poster": "https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=640&h=940&q=80", "syn": "The definitive story of David Beckham's life and career, from his working-class beginnings to global superstardom.", "dir": "Fisher Stevens", "cast": "David Beckham, Victoria Beckham", "run": "1 season", "tr": null}, "senna": {"slug": "senna", "title": "Senna", "tag": "Motorsport · 2010", "poster": "https://upload.wikimedia.org/wikipedia/en/8/89/Senna_film_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "syn": "The life of Ayrton Senna, one of Formula 1's greatest drivers, from his karting days in Brazil to his tragic death at Imola.", "dir": "Asif Kapadia", "cast": "Ayrton Senna, Alain Prost", "run": "1h 46m", "tr": null}, "14 peaks": {"slug": "14-peaks", "title": "14 Peaks", "tag": "Mountaineering · 2021", "poster": "https://upload.wikimedia.org/wikipedia/en/e/ed/14_Peaks-_Nothing_Is_Impossible.jpg?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "syn": "Nepalese mountaineer Nims Purja attempts to summit all 14 of the world's 8,000-metre peaks in just seven months.", "dir": "Torquil Jones", "cast": "Nirmal Purja", "run": "1h 41m", "tr": null}};

/* ---- Netflix-style card previews + trailer modal ---- */
const YT_NOCOOKIE="https://www.youtube-nocookie.com/embed/";
function ytFrame(id,opts){
  const f=document.createElement("iframe");
  f.src=YT_NOCOOKIE+id+"?"+opts;
  f.title="Trailer";f.allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";f.allowFullscreen=true;f.setAttribute("frameborder","0");
  return f;
}
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");}
/* Trailer modal (shared by cards and the title page) */
let modalEl=null;
function openTrailer(id,title,tag){
  closeTrailer();
  modalEl=document.createElement("div");
  modalEl.className="trailer-modal open";modalEl.setAttribute("role","dialog");modalEl.setAttribute("aria-label",(title||"Trailer")+" trailer");
  modalEl.innerHTML='<div class="modal-box"><button class="modal-close" type="button" aria-label="Close">✕</button><div class="modal-video"></div><div class="modal-info"><h3>'+esc(title||"Trailer")+'</h3>'+(tag?'<p class="modal-tag">'+esc(tag)+'</p>':'')+'<div class="modal-actions"><a class="btn btn-red" href="https://wa.me/13433085940?text=Hi%20AtlasStream%2C%20I%20want%20to%20buy%20a%20subscription." target="_blank" rel="noopener">Buy subscription</a><a class="btn btn-whatsapp" href="https://wa.me/13433085940?text=Hi%20AtlasStream%2C%20I%20want%20to%20watch%20'+encodeURIComponent(title||"")+'.">WhatsApp us</a></div></div></div>';
  modalEl.querySelector(".modal-video").appendChild(ytFrame(id,"autoplay=1&rel=0"));
  modalEl.addEventListener("click",e=>{if(e.target===modalEl||e.target.closest(".modal-close"))closeTrailer();});
  document.body.appendChild(modalEl);document.body.style.overflow="hidden";
}
function closeTrailer(){if(modalEl){modalEl.remove();modalEl=null;document.body.style.overflow="";}}
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeTrailer();});
/* Card hover previews (desktop) + play buttons */
const FINE_POINTER=window.matchMedia("(hover:hover) and (pointer:fine)").matches;
const PLAY_SVG='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M8 5.5v13l11-6.5z"/></svg>';
function initCardPreview(card){
  const key=(card.dataset.title||"").toLowerCase();
  const t=ATLAS_TITLES[key];if(!t||!t.tr)return;
  const link=card.querySelector(".card-link");
  const pv=document.createElement("div");pv.className="card-preview";pv.setAttribute("aria-hidden","true");
  card.appendChild(pv);
  const btn=document.createElement("button");btn.className="card-play";btn.type="button";btn.setAttribute("aria-label","Play "+t.title+" trailer");btn.innerHTML=PLAY_SVG;
  btn.addEventListener("click",e=>{e.preventDefault();e.stopPropagation();openTrailer(t.tr,t.title,t.tag);});
  card.appendChild(btn);
  if(!FINE_POINTER)return;
  let timer=null;
  card.addEventListener("mouseenter",()=>{timer=setTimeout(()=>{if(!pv.querySelector("iframe"))pv.appendChild(ytFrame(t.tr,"autoplay=1&mute=1&loop=1&playlist="+t.tr+"&controls=0&rel=0&playsinline=1"));card.classList.add("previewing");},450);});
  card.addEventListener("mouseleave",()=>{clearTimeout(timer);card.classList.remove("previewing");pv.innerHTML="";});
  pv.addEventListener("click",()=>openTrailer(t.tr,t.title,t.tag));
}
document.querySelectorAll("article.card").forEach(initCardPreview);
/* ---- Title details page ---- */
(function(){
  const root=document.getElementById("titleDetail");if(!root)return;
  const params=new URLSearchParams(location.search);
  const slug=params.get("t");
  const all=Object.values(ATLAS_TITLES);
  const bySlug={};all.forEach(t=>bySlug[t.slug]=t);
  const h1=document.getElementById("titleH1");
  if(!slug){
    if(h1)h1.textContent="Browse all titles";
    document.title="Browse Movies & Series | AtlasStream";
    const grid=Object.entries(ATLAS_TITLES).sort((a,b)=>a[1].title.localeCompare(b[1].title)).map(([k,t])=>'<article class="card" data-title="'+k+'"><a class="card-link" href="/title?t='+t.slug+'"><img src="'+esc(t.poster)+'" alt="'+esc(t.title)+' poster" loading="lazy"><div class="card-body"><span class="card-tag">'+esc(t.tag)+'</span><h3>'+esc(t.title)+'</h3></div></a></article>').join("");
    root.innerHTML='<div class="row" style="flex-wrap:wrap;overflow:visible">'+grid+'</div>';
    return;
  }
  const t=bySlug[slug];
  if(!t){
    if(h1)h1.textContent="Title not found";
    root.innerHTML='<p class="lead">Sorry, we could not find that title. <a href="/movies">Browse movies</a> or <a href="/">go home</a>.</p>';
    return;
  }
  if(h1)h1.textContent=t.title;
  document.title=t.title+" | AtlasStream";
  const genre=(t.tag.split("·")[0]||"").trim();
  const similar=Object.entries(ATLAS_TITLES).filter(([k,x])=>x.slug!==t.slug&&x.tag.indexOf(genre)>-1).slice(0,8);
  const simHtml=similar.length?'<section class="row-sec"><div class="row-head"><h2>More like this</h2><div class="row-btns"><button type="button" class="row-btn" data-scroll="-1" aria-label="Scroll left">‹</button><button type="button" class="row-btn" data-scroll="1" aria-label="Scroll right">›</button></div></div><div class="row">'+similar.map(([k,x])=>'<article class="card" data-title="'+k+'"><a class="card-link" href="/title?t='+x.slug+'"><img src="'+esc(x.poster)+'" alt="'+esc(x.title)+' poster" loading="lazy"><div class="card-body"><span class="card-tag">'+esc(x.tag)+'</span><h3>'+esc(x.title)+'</h3></div></a></article>').join("")+'</div></section>':"";
  root.innerHTML=
   '<div class="title-hero">'
   +'<div class="title-poster"><img src="'+esc(t.poster)+'" alt="'+esc(t.title)+' poster"></div>'
   +'<div class="title-info"><span class="eyebrow">'+esc(genre)+'</span>'
   +'<p class="title-meta">'+esc(t.tag)+' &nbsp;·&nbsp; '+esc(t.run)+' &nbsp;·&nbsp; <span class="quality-badge" style="position:static">4K</span> <span class="quality-badge" style="position:static">HD</span></p>'
   +'<p class="lead">'+esc(t.syn)+'</p>'
   +'<p class="title-credits"><strong>Director:</strong> '+esc(t.dir)+'<br><strong>Starring:</strong> '+esc(t.cast)+'</p>'
   +'<div class="hero-actions">'
   +(t.tr?'<button class="btn btn-red" type="button" id="titlePlayBtn">Watch trailer</button>':'')
   +'<a class="btn btn-gold" href="https://wa.me/13433085940?text=Hi%20AtlasStream%2C%20I%20want%20to%20buy%20a%20subscription." target="_blank" rel="noopener">Buy subscription</a>'
   +'<a class="btn btn-whatsapp" href="https://wa.me/13433085940?text=Hi%20AtlasStream%2C%20I%20want%20to%20watch%20'+encodeURIComponent(t.title)+'.">WhatsApp us</a>'
   +'</div>'
   +'<p class="quality-note">Included with every AtlasStream plan — live TV, movies, series and sports in HD, 4K &amp; 8K where available.</p>'
   +'</div></div>'
   +(t.tr?'<section class="title-trailer-sec"><div class="row-head"><h2>Watch the trailer</h2></div><div class="trailer-player" id="titlePlayer"><button class="trailer-play" id="titleTrailerBtn" type="button" aria-label="Play '+esc(t.title)+' trailer"><img src="'+esc(t.poster)+'" alt="'+esc(t.title)+' poster" loading="lazy"><span class="play-btn" aria-hidden="true">'+PLAY_SVG+'</span><span class="trailer-title">'+esc(t.title)+'</span></button></div></section>':'')
   +simHtml;
  const simRow=root.querySelector(".row-sec .row");
  if(simRow){initAutoRow(simRow);}
  root.querySelectorAll("article.card").forEach(initCardPreview);
  root.querySelectorAll(".row-btn").forEach(initRowBtn);
  const playTrailer=()=>{const p=document.getElementById("titlePlayer");if(p){p.innerHTML="";p.appendChild(ytFrame(t.tr,"autoplay=1&rel=0"));}};
  const b1=document.getElementById("titlePlayBtn");if(b1)b1.addEventListener("click",()=>{const p=document.getElementById("titlePlayer");if(p){p.scrollIntoView({behavior:"smooth",block:"center"});playTrailer();}else openTrailer(t.tr,t.title,t.tag);});
  const b2=document.getElementById("titleTrailerBtn");if(b2)b2.addEventListener("click",playTrailer);
})();

/* ---- Chat helper bot (rule-based quick answers, no backend, not a live agent) ---- */
(function(){
  if(!document.body||document.getElementById("chatbotBtn"))return;
  var WA="https://wa.me/13433085940";
  var ANSWERS={
    trial:"Yes, try AtlasStream free for 24 hours, no card needed. Tap Request a 24-Hour Free Trial, or message us on WhatsApp and we will set it up.",
    pricing:"Basic \u00a319 for 1 month. Standard \u00a349 for 6 months, our most popular. Premium \u00a369 for 1 year, with 2 months free. Ultimate \u00a389 for 1 year. Every plan has live TV, movies and series in HD, 4K and 8K where available.",
    setup:"Pick a plan on WhatsApp and we send your login within minutes. Open it in your IPTV player on Firestick, Smart TV, phone or computer. Setup help is free on WhatsApp.",
    devices:"Firestick, Samsung and LG Smart TVs, Android TV and boxes, phones, tablets, iPhone, iPad, Windows, Mac and MAG, with a suitable IPTV player.",
    contact:"WhatsApp +1 343 308 5940 or email atlasstream74@gmail.com. Tell us your country and device."
  };
  var CHIPS=[["trial","Free trial"],["pricing","Pricing"],["setup","How to set up"],["devices","Which devices"],["contact","Contact us"]];
  var ROBOT='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><rect x="5" y="8" width="14" height="11" rx="3"/><path d="M12 8V4"/><circle cx="12" cy="3" r="1" fill="currentColor" stroke="none"/><circle cx="9.5" cy="13" r="1" fill="currentColor" stroke="none"/><circle cx="14.5" cy="13" r="1" fill="currentColor" stroke="none"/><path d="M9.5 16.5h5"/></svg>';
  var btn=document.createElement("button");
  btn.id="chatbotBtn";btn.className="chatbot-btn";btn.type="button";
  btn.setAttribute("aria-label","Chat with the AtlasStream helper");btn.setAttribute("aria-expanded","false");
  btn.innerHTML=ROBOT+'<span class="online-dot" aria-hidden="true"></span>';
  var panel=document.createElement("div");
  panel.id="chatbotPanel";panel.className="chatbot-panel";panel.setAttribute("role","dialog");panel.setAttribute("aria-label","AtlasStream helper chat");
  panel.innerHTML='<div class="chatbot-head"><div><h3>AtlasStream helper</h3><p>Quick answers, not a live agent</p></div><button class="chatbot-close" type="button" aria-label="Close chat">\u2715</button></div>'
    +'<div class="chatbot-body" id="chatbotBody"></div>'
    +'<div class="chatbot-chips"></div>'
    +'<div class="chatbot-foot"><a class="btn btn-whatsapp" href="'+WA+'?text=Hi%20AtlasStream%2C%20I%20have%20a%20question." target="_blank" rel="noopener">Chat on WhatsApp</a></div>';
  document.body.appendChild(btn);document.body.appendChild(panel);
  var body=panel.querySelector("#chatbotBody");
  function addMsg(text,who){var d=document.createElement("div");d.className="chatbot-msg "+who;d.textContent=text;body.appendChild(d);body.scrollTop=body.scrollHeight;}
  addMsg("Hi, I am the AtlasStream quick helper. Tap a question below for a quick answer.","bot");
  addMsg("I am not a live agent. For a real person, use the WhatsApp button below.","note");
  var chips=panel.querySelector(".chatbot-chips");
  CHIPS.forEach(function(c){var b=document.createElement("button");b.className="chatbot-chip";b.type="button";b.textContent=c[1];b.addEventListener("click",function(){addMsg(c[1],"user");addMsg(ANSWERS[c[0]],"bot");});chips.appendChild(b);});
  function toggle(open){panel.classList.toggle("open",open);btn.setAttribute("aria-expanded",open);}
  btn.addEventListener("click",function(){toggle(!panel.classList.contains("open"));});
  panel.querySelector(".chatbot-close").addEventListener("click",function(){toggle(false);});
  document.addEventListener("keydown",function(e){if(e.key==="Escape")toggle(false);});
})();
