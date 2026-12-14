(function(){
"use strict";
const D=window.VV_DATA;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const store={get(k,d){try{const v=localStorage.getItem("vv_"+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){localStorage.setItem("vv_"+k,JSON.stringify(v))}};
const params=new URLSearchParams(location.search);
const page=document.body.dataset.page||"home";
if(store.get("theme","light")==="dark")document.documentElement.dataset.theme="dark";
const taka=n=>"৳"+Number(n).toLocaleString("en-IN");
function hash(str){let h=5381;for(let i=0;i<str.length;i++)h=((h<<5)+h+str.charCodeAt(i))>>>0;return "h"+h.toString(36)}
const users=()=>store.get("users",[]);
const currentUser=()=>{const s=store.get("session",null);return s?users().find(u=>u.email===s)||null:null};
const venueById=id=>D.venues.find(v=>v.id===id);
const vendorById=id=>D.vendors.find(v=>v.id===id);
const saved=()=>store.get("saved",[]);
const isSaved=id=>saved().includes(id);
function toast(msg){let t=$(".toast");if(!t){t=document.createElement("div");t.className="toast";document.body.appendChild(t)}t.textContent=msg;t.classList.add("show");clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("show"),3600)}
function modal(html){let m=$(".modal-bg");if(!m){m=document.createElement("div");m.className="modal-bg";m.innerHTML='<div class="modal"></div>';document.body.appendChild(m);m.addEventListener("click",e=>{if(e.target===m)m.classList.remove("open")})}
 m.querySelector(".modal").innerHTML=html;m.classList.add("open");return m}
const closeModal=()=>{const m=$(".modal-bg");if(m)m.classList.remove("open")};
window.VV={closeModal,toast};
function requireLogin(action){if(currentUser())return true;
 modal(`<h3>Sign in to ${esc(action)}</h3><p class="meta">Your Vow &amp; Venue account keeps your saved venues, checklist, budget, guest list and bookings together — on this device, ready whenever you are.</p>
 <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:18px"><a class="btn" href="signup.html">Create account</a><a class="btn ghost" href="login.html">Sign in</a></div>`);return false}
function toggleSave(id,btn){let s=saved();const on=s.includes(id);
 s=on?s.filter(x=>x!==id):[...s,id];store.set("saved",s);
 if(btn){btn.classList.toggle("on",!on);btn.textContent=!on?"♥":"♡"}
 toast(on?"Removed from your saved list.":"Saved to your list — find it in your dashboard.");
 const c=$("#savedCount");if(c)c.textContent=s.length}
window.VV.toggleSave=toggleSave;
const heart=id=>`<button class="heart ${isSaved(id)?"on":""}" aria-label="Save" onclick="VV.toggleSave('${id}',this)">${isSaved(id)?"♥":"♡"}</button>`;
const stars=r=>"★ "+r.toFixed(1);
function header(){const u=currentUser();const links=[["index.html","Home","home"],["venues.html","Venues","venues"],["vendors.html","Vendors","vendors"],["packages.html","Packages","packages"],["weddings.html","Real Weddings","weddings"],["gallery.html","Gallery","gallery"],["checklist.html","Planning Tools","checklist"]];
 return `<header class="site"><div class="nav">
 <a class="logo" href="index.html">Vow <span>&amp;</span> Venue<small>Wedding Planners · Bangladesh</small></a>
 <button class="iconbtn burger" onclick="document.querySelector('.nav nav').classList.toggle('open')">☰ Menu</button>
 <nav>${links.map(l=>`<a href="${l[0]}" class="${page===l[2]?"on":""}">${l[1]}</a>`).join("")}
 <a href="dashboard.html" class="${page==="dashboard"?"on":""}">♥ Saved (<span id="savedCount">${saved().length}</span>)</a>
 ${u?`<a href="dashboard.html">${esc(u.name.split(" ")[0])}'s Dashboard</a><a href="#" onclick="VV.logout(event)">Sign out</a>`:`<a href="login.html">Sign in</a><a href="signup.html">Join</a>`}
 <button class="iconbtn" onclick="VV.theme()" aria-label="Toggle theme">${document.documentElement.dataset.theme==="dark"?"☀ Light":"🌙 Dark"}</button>
 <a class="btn small" href="book.html">Book Free Consultation</a></nav></div></header>`}
window.VV.logout=e=>{e.preventDefault();store.set("session",null);toast("Signed out. See you soon!");setTimeout(()=>location.href="index.html",600)};
window.VV.theme=()=>{const d=document.documentElement.dataset.theme==="dark";document.documentElement.dataset.theme=d?"":"dark";store.set("theme",d?"light":"dark");location.reload()};
function footer(){return `<footer class="site"><div class="wrap"><div class="fgrid">
 <div><div class="logo" style="color:#fff">Vow <span>&amp;</span> Venue</div>
 <p>Full-service wedding planning across Bangladesh — Dhaka, Cox's Bazar, Sylhet, Chattogram and beyond. 640+ weddings planned since 2014.</p>
 <p>📞 +880 1700-123456<br>✉️ hello@vowandvenue.com.bd<br>📍 Level 5, Gulshan Avenue, Dhaka 1212</p></div>
 <div><h3 style="color:#fff">Plan</h3><p><a href="venues.html">Venues</a><br><a href="vendors.html">Vendors</a><br><a href="packages.html">Packages &amp; pricing</a><br><a href="book.html">Free consultation</a></p></div>
 <div><h3 style="color:#fff">Tools</h3><p><a href="checklist.html">Wedding checklist</a><br><a href="budget.html">Budget tracker</a><br><a href="guests.html">Guest list &amp; RSVP</a><br><a href="dashboard.html">My dashboard</a></p></div>
 <div><h3 style="color:#fff">Wedding ideas, monthly</h3><p>Real weddings, honest budgets and venue openings — once a month, no spam.</p>
 <form id="newsForm"><input type="email" required placeholder="Your email address" aria-label="Email"><button class="btn small" style="margin-top:10px">Subscribe</button></form></div>
 </div><div class="footbar"><span>© 2026 Vow &amp; Venue. All celebrations planned with love in Bangladesh.</span>
 <span><a href="about.html">About</a> · <a href="contact.html">Contact</a> · <a href="faq.html">FAQ</a></span></div></div></footer>`}
function shell(main){$("#app").innerHTML=header()+main+footer();
 const nf=$("#newsForm");if(nf)nf.addEventListener("submit",e=>{e.preventDefault();const em=nf.querySelector("input").value.trim();
  const list=store.get("newsletter",[]);if(!list.includes(em))list.push(em);store.set("newsletter",list);
  toast("Subscribed! Your first issue of wedding ideas arrives this month.");nf.reset()})}
function venueCard(v){return `<article class="card">${heart(v.id)}<a href="venue.html?id=${v.id}"><img class="ph" src="${v.img}" alt="${esc(v.name)}"></a>
 <div class="pad"><span class="chip">${esc(v.type)}</span><span class="chip">${esc(v.style)}</span>
 <h3><a href="venue.html?id=${v.id}" style="color:inherit">${esc(v.name)}</a></h3>
 <p class="meta">📍 ${esc(v.area)}, ${esc(v.city)} · 👥 up to ${v.capacity} guests</p>
 <p><span class="stars">${stars(v.rating)}</span> <span class="meta">(${v.reviews} reviews)</span></p>
 <p><span class="price">${taka(v.price)}</span> <span class="meta">venue hire from</span></p>
 <a class="btn small ghost" href="venue.html?id=${v.id}">View venue</a></div></article>`}
function vendorCard(v){return `<article class="card">${heart(v.id)}<div class="pad center" style="padding-top:26px">
 <img class="avatar" src="${v.img}" alt="${esc(v.name)}">
 <h3 style="margin-top:12px">${esc(v.business)}</h3>
 <p class="meta">${esc(v.cat)} · ${esc(v.city)} · ${v.exp} yrs experience</p>
 <p><span class="stars">${stars(v.rating)}</span> <span class="meta">(${v.reviews} reviews)</span></p>
 <p>${v.tags.map(t=>`<span class="chip">${esc(t)}</span>`).join("")}</p>
 <p><span class="price">${taka(v.price)}</span> <span class="meta">${esc(v.unit)}</span></p>
 <a class="btn small" href="vendor.html?id=${v.id}">View &amp; enquire</a></div></article>`}

/* ---------- HOME ---------- */
function home(){const top=[...D.venues].sort((a,b)=>b.rating-a.rating||b.reviews-a.reviews).slice(0,3);
 shell(`
 <div class="hero"><img src="images/hero-beach.jpg" alt="Couple at sunset on the beach at Cox's Bazar">
 <div class="shade"><div class="inner"><p class="eyebrow">Wedding planners · Dhaka · Cox's Bazar · Sylhet</p>
 <h1>Your wedding, planned<br>down to the last marigold.</h1>
 <p>Venues, vendors, budgets and guest lists — one team carries your whole celebration, from the first venue visit to the last dance. 640+ weddings planned since 2014.</p>
 <p style="margin-top:22px"><a class="btn" href="book.html">Book a free consultation</a> <a class="btn ghost" style="color:#fff!important;border-color:#fff" href="venues.html">Browse venues</a></p>
 </div></div></div>
 <div class="wrap"><form class="searchbar" id="heroSearch">
 <div><label>Search venues</label><input name="q" placeholder="Beach, garden, ballroom…"></div>
 <div><label>City</label><select name="city"><option value="">Anywhere</option>${[...new Set(D.venues.map(v=>v.city))].map(c=>`<option>${c}</option>`).join("")}</select></div>
 <div><label>Guests</label><select name="guests"><option value="0">Any size</option><option value="150">Up to 150</option><option value="400">150–400</option><option value="800">400–800</option><option value="1200">800+</option></select></div>
 <div style="align-self:end"><button class="btn" style="width:100%">Search</button></div></form>
 <section><div class="stats">
 <div><b>640+</b><span class="meta">weddings planned</span></div>
 <div><b>12</b><span class="meta">partner venues</span></div>
 <div><b>4.9 ★</b><span class="meta">average couple rating</span></div>
 <div><b>14</b><span class="meta">planners &amp; producers</span></div></div></section>
 <section><p class="eyebrow">Loved by couples</p><h2>Top-rated venues</h2>
 <div class="grid g3">${top.map(venueCard).join("")}</div>
 <p style="margin-top:20px"><a class="btn ghost" href="venues.html">See all 12 venues →</a></p></section>
 <section><div class="split"><div><p class="eyebrow">How it works</p><h2>From first call to final dance</h2>
 ${[["1 · Free consultation","Tell us your date, guest count and dreams. We reply within one working day with venues and an honest budget range."],
 ["2 · Venue & vendor booking","We negotiate and book your venue, caterer, photographer and every vendor — you approve each one."],
 ["3 · Design & planning","Palette, stage, flowers, menu and timeline, tracked in your personal dashboard with budget and guest list."],
 ["4 · The celebration","Our team runs the day minute by minute. You and your family simply celebrate."]]
 .map(s=>`<div class="panel" style="margin-bottom:14px"><h3>${s[0]}</h3><p class="meta" style="margin:0">${s[1]}</p></div>`).join("")}</div>
 <div><img src="images/garden-table.jpg" alt="Garden reception table with pink florals" style="border-radius:22px;width:100%;height:100%;min-height:420px;object-fit:cover"></div></div></section>
 <section><p class="eyebrow">Planning packages</p><h2>Transparent pricing, no surprises</h2>
 <div class="grid g4">${D.packages.map(p=>`<article class="card pkg ${p.popular?"pop":""}"><div class="pad">
 ${p.popular?'<span class="badge info">Most popular</span>':""}<h3>${p.name}</h3><p class="meta">${p.tag}</p>
 <p><span class="price" style="font-size:1.5rem">${taka(p.price)}</span><br><span class="meta">${p.guests}</span></p>
 <ul>${p.features.slice(0,4).map(f=>`<li>${f}</li>`).join("")}</ul>
 <a class="btn small ${p.popular?"":"ghost"}" href="packages.html">Compare packages</a></div></article>`).join("")}</div></section>
 <section><p class="eyebrow">Real weddings</p><h2>Celebrations we have planned</h2>
 <div class="grid g3">${D.stories.slice(0,3).map(s=>`<article class="card"><a href="wedding.html?id=${s.id}"><img class="ph" src="${s.img}" alt="${esc(s.couple)} wedding"></a>
 <div class="pad"><h3><a href="wedding.html?id=${s.id}" style="color:inherit">${esc(s.couple)}</a></h3>
 <p class="meta">📍 ${esc(s.venue)} · ${s.guests} guests</p><p class="quote" style="font-size:1.05rem">“${esc(s.quote)}”</p></div></article>`).join("")}</div></section>
 <section><p class="eyebrow">Meet your planners</p><h2>The team behind the day</h2>
 <div class="grid g4">${D.planners.map(p=>`<article class="card"><div class="pad center"><img class="avatar" src="${p.img}" alt="${esc(p.name)}">
 <h3 style="margin-top:12px">${esc(p.name)}</h3><p class="meta">${esc(p.role)} · <span class="stars">${stars(p.rating)}</span></p><p class="meta">${esc(p.bio)}</p></div></article>`).join("")}</div></section>
 <section><div class="panel center" style="padding:44px 24px;background:var(--soft)">
 <h2>Your date might already be filling up</h2>
 <p class="meta" style="max-width:560px;margin:0 auto 20px">Winter weekends at our most loved venues book 8–12 months ahead. A free 30-minute consultation tells you exactly what is possible for your date and budget.</p>
 <a class="btn" href="book.html">Book my free consultation</a></div></section>
 </div>`);
 $("#heroSearch").addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.target);
  location.href=`venues.html?q=${encodeURIComponent(f.get("q"))}&city=${encodeURIComponent(f.get("city"))}&guests=${f.get("guests")}`})}

/* ---------- VENUES ---------- */
function venues(){shell(`<div class="wrap"><section>
 <p class="eyebrow">Partner venues</p><h1>Find your venue</h1>
 <p class="meta" style="max-width:680px">Twelve venues we know inside out — capacity, kitchen, rain plan and the exact sunset minute. Every price is the real starting hire fee, negotiated for Vow &amp; Venue couples.</p>
 <form class="filters" id="vf">
 <div style="flex:1.6"><label>Search</label><input name="q" placeholder="Name, style, area…" value="${esc(params.get("q")||"")}"></div>
 <div><label>City</label><select name="city"><option value="">All cities</option>${[...new Set(D.venues.map(v=>v.city))].map(c=>`<option ${params.get("city")===c?"selected":""}>${c}</option>`).join("")}</select></div>
 <div><label>Type</label><select name="type"><option value="">All types</option>${[...new Set(D.venues.map(v=>v.type))].map(c=>`<option>${c}</option>`).join("")}</select></div>
 <div><label>Min. capacity</label><select name="cap"><option value="0">Any</option><option value="200">200+</option><option value="400">400+</option><option value="700">700+</option></select></div>
 <div><label>Sort by</label><select name="sort"><option value="rating">Top rated</option><option value="priceAsc">Price: low to high</option><option value="priceDesc">Price: high to low</option><option value="cap">Capacity</option></select></div>
 </form>
 <p class="meta" id="vcount"></p><div class="grid g3" id="vgrid"></div>
 </section></div>`);
 const render=()=>{const f=new FormData($("#vf"));const q=(f.get("q")||"").toLowerCase();
  let list=D.venues.filter(v=>(!q||(v.name+" "+v.style+" "+v.area+" "+v.type).toLowerCase().includes(q))
   &&(!f.get("city")||v.city===f.get("city"))&&(!f.get("type")||v.type===f.get("type"))&&v.capacity>=+f.get("cap"));
  const s=f.get("sort");list.sort((a,b)=>s==="priceAsc"?a.price-b.price:s==="priceDesc"?b.price-a.price:s==="cap"?b.capacity-a.capacity:b.rating-a.rating||b.reviews-a.reviews);
  $("#vcount").textContent=list.length+" venue"+(list.length===1?"":"s")+" found";
  $("#vgrid").innerHTML=list.length?list.map(venueCard).join(""):`<div class="empty" style="grid-column:1/-1"><h3>No venues match those filters</h3><p>Try a wider capacity or another city — or ask us, we know more spaces than we list.</p><a class="btn" href="book.html">Ask a planner</a></div>`};
 $("#vf").addEventListener("input",render);render()}

function venue(){const v=venueById(params.get("id"))||D.venues[0];
 const reviews=store.get("reviews_"+v.id,[{name:"Nusrat J.",stars:5,text:"The team had everything ready before we arrived. Our guests are still talking about the food and the sunset photos.",date:"February 2026"},{name:"Tanvir A.",stars:5,text:"Booked through Vow & Venue and got a better rate than calling directly. Rain plan was seamless.",date:"January 2026"}]);
 shell(`<div class="wrap"><section>
 <p class="meta"><a href="venues.html">Venues</a> › ${esc(v.city)} › ${esc(v.name)}</p>
 <div class="split"><div>
 <div style="position:relative">${heart(v.id)}<img id="vmain" src="${v.gallery[0]}" alt="${esc(v.name)}" style="border-radius:22px;width:100%;height:440px;object-fit:cover"></div>
 <div style="display:flex;gap:10px;margin-top:10px">${v.gallery.map(g=>`<img src="${g}" alt="" onclick="document.getElementById('vmain').src='${g}'" style="width:110px;height:76px;object-fit:cover;border-radius:12px;cursor:pointer">`).join("")}</div>
 <h1 style="margin-top:24px">${esc(v.name)}</h1>
 <p class="meta">📍 ${esc(v.area)}, ${esc(v.city)} · ${esc(v.type)} · ${esc(v.style)} · <span class="stars">${stars(v.rating)}</span> (${v.reviews} reviews)</p>
 <p>${esc(v.desc)}</p>
 <h2>Capacity &amp; facilities</h2>
 <div class="grid g2"><div class="panel"><b style="font-family:Georgia,serif;font-size:1.6rem;color:var(--brand)">${v.capacity}</b><p class="meta">standing capacity</p></div>
 <div class="panel"><b style="font-family:Georgia,serif;font-size:1.6rem;color:var(--brand)">${v.seated}</b><p class="meta">seated for dinner</p></div></div>
 <p style="margin-top:16px">${v.amenities.map(a=>`<span class="chip">✓ ${esc(a)}</span>`).join("")}</p>
 <h2 style="margin-top:30px">Couple reviews</h2><div id="revList">
 ${reviews.map(r=>`<div class="panel" style="margin-bottom:12px"><p style="margin:0"><span class="stars">${"★".repeat(r.stars)}</span> <b>${esc(r.name)}</b> <span class="meta">· ${esc(r.date)}</span></p><p style="margin:6px 0 0">${esc(r.text)}</p></div>`).join("")}</div>
 <form class="panel" id="revForm"><h3>Married here? Share your review</h3>
 <label>Your name</label><input name="name" required placeholder="e.g. Farhana & Imran">
 <label>Rating</label><select name="stars"><option>5</option><option>4</option><option>3</option><option>2</option><option>1</option></select>
 <label>Review</label><textarea name="text" required rows="3" placeholder="How was your celebration?"></textarea>
 <button class="btn" style="margin-top:14px">Publish review</button></form>
 </div>
 <aside class="panel sticky"><p class="meta" style="margin:0">Venue hire from</p>
 <p><span class="price" style="font-size:1.7rem">${taka(v.price)}</span></p>
 <form id="holdForm"><label>Wedding date</label><input type="date" name="date" required min="2026-12-20">
 <p class="err" id="dateMsg"></p>
 <label>Expected guests</label><input type="number" name="guests" min="20" max="${v.capacity}" value="300" required>
 <label>Your name</label><input name="name" required value="${currentUser()?esc(currentUser().name):""}">
 <label>Phone</label><input name="phone" required placeholder="+880 1XXX-XXXXXX">
 <button class="btn" style="width:100%;margin-top:16px">Check date &amp; hold venue</button>
 <p class="meta" style="font-size:.85rem">Free 7-day courtesy hold. No payment now — your planner confirms within one working day.</p></form>
 <hr style="border-color:var(--line)"><p class="meta">Prefer to talk first?</p>
 <a class="btn ghost" style="width:100%;text-align:center" href="book.html?venue=${v.id}">Book free consultation</a></aside>
 </div></section></div>`);
 $("#holdForm").addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.target);const date=f.get("date");
  if(v.booked.includes(date)){$("#dateMsg").textContent="That date is already booked at "+v.name+". Try a nearby weekend — winter Fridays go fast.";return}
  if(!requireLogin("hold this venue"))return;
  const bookings=store.get("bookings",[]);const code="VV-"+Math.random().toString(36).slice(2,8).toUpperCase();
  bookings.unshift({code,kind:"Venue hold",title:v.name,date,guests:+f.get("guests"),name:f.get("name"),phone:f.get("phone"),status:"Hold requested",created:new Date().toISOString()});
  store.set("bookings",bookings);
  modal(`<div class="center"><p style="font-size:2.4rem;margin:0">💍</p><h3>Date held for you!</h3>
  <p><b>${esc(v.name)}</b> is on a free 7-day courtesy hold for <b>${esc(date)}</b>.</p>
  <p class="meta">Hold reference <b>${code}</b>. Your planner will call ${esc(f.get("phone"))} within one working day to confirm.</p>
  <a class="btn" href="dashboard.html">View in my dashboard</a></div>`)});
 $("#revForm").addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.target);
  const list=store.get("reviews_"+v.id,reviews);
  list.unshift({name:f.get("name"),stars:+f.get("stars"),text:f.get("text"),date:new Date().toLocaleDateString("en-GB",{month:"long",year:"numeric"})});
  store.set("reviews_"+v.id,list);toast("Thank you! Your review is published.");setTimeout(()=>location.reload(),700)})}

/* ---------- VENDORS ---------- */
function vendors(){shell(`<div class="wrap"><section>
 <p class="eyebrow">Vetted vendor directory</p><h1>Photographers, florists &amp; more</h1>
 <p class="meta" style="max-width:680px">Every vendor here has worked at least ten Vow &amp; Venue weddings and is re-booked by couples year after year. Prices are real starting rates.</p>
 <form class="filters" id="df">
 <div style="flex:1.6"><label>Search</label><input name="q" placeholder="Name or specialty…"></div>
 <div><label>Category</label><select name="cat"><option value="">All categories</option>${[...new Set(D.vendors.map(v=>v.cat))].map(c=>`<option>${c}</option>`).join("")}</select></div>
 <div><label>City</label><select name="city"><option value="">All cities</option>${[...new Set(D.vendors.map(v=>v.city))].map(c=>`<option>${c}</option>`).join("")}</select></div>
 <div><label>Sort by</label><select name="sort"><option value="rating">Top rated</option><option value="priceAsc">Price: low to high</option><option value="exp">Most experienced</option></select></div>
 </form><p class="meta" id="dcount"></p><div class="grid g3" id="dgrid"></div>
 </section></div>`);
 const render=()=>{const f=new FormData($("#df"));const q=(f.get("q")||"").toLowerCase();
  let list=D.vendors.filter(v=>(!q||(v.business+" "+v.cat+" "+v.tags.join(" ")).toLowerCase().includes(q))
   &&(!f.get("cat")||v.cat===f.get("cat"))&&(!f.get("city")||v.city===f.get("city")));
  const s=f.get("sort");list.sort((a,b)=>s==="priceAsc"?a.price-b.price:s==="exp"?b.exp-a.exp:b.rating-a.rating||b.reviews-a.reviews);
  $("#dcount").textContent=list.length+" vendor"+(list.length===1?"":"s")+" found";
  $("#dgrid").innerHTML=list.length?list.map(vendorCard).join(""):`<div class="empty" style="grid-column:1/-1"><h3>No vendors match</h3><p>Try another category, or ask your planner — our full roster is larger than this directory.</p><a class="btn" href="book.html">Ask a planner</a></div>`};
 $("#df").addEventListener("input",render);render()}

function vendor(){const v=vendorById(params.get("id"))||D.vendors[0];
 const similar=D.vendors.filter(x=>x.cat===v.cat&&x.id!==v.id).slice(0,3);
 shell(`<div class="wrap"><section>
 <p class="meta"><a href="vendors.html">Vendors</a> › ${esc(v.cat)} › ${esc(v.business)}</p>
 <div class="split"><div><div class="panel"><div style="display:flex;gap:20px;flex-wrap:wrap;align-items:center">
 <img class="avatar" style="margin:0;width:110px;height:110px" src="${v.img}" alt="${esc(v.name)}">
 <div><h1 style="font-size:2rem">${esc(v.business)}</h1>
 <p class="meta" style="margin:0">${esc(v.cat)} · ${esc(v.city)} · ${v.exp} years experience · <span class="stars">${stars(v.rating)}</span> (${v.reviews} reviews)</p>
 <p>${v.tags.map(t=>`<span class="chip">✓ ${esc(t)}</span>`).join("")}</p></div></div>
 <p style="margin-top:18px">${esc(v.desc)}</p>
 <h3>What couples say</h3>
 <div class="panel" style="background:var(--soft)"><p class="quote" style="font-size:1.1rem;margin:0">“Worth every taka. Professional, calm, and the result made our parents cry happy tears.”</p><p class="meta">— Married November 2025, Dhaka</p></div>
 <div class="panel" style="background:var(--soft);margin-top:12px"><p class="quote" style="font-size:1.1rem;margin:0">“Booked through Vow &amp; Venue, everything was coordinated for us. We just enjoyed the day.”</p><p class="meta">— Married January 2026, Cox's Bazar</p></div>
 </div>
 ${similar.length?`<h2 style="margin-top:34px">More ${esc(v.cat.toLowerCase())}</h2><div class="grid g3">${similar.map(vendorCard).join("")}</div>`:""}
 </div>
 <aside class="panel sticky"><p class="meta" style="margin:0">Starting at</p>
 <p><span class="price" style="font-size:1.7rem">${taka(v.price)}</span> <span class="meta">${esc(v.unit)}</span></p>
 <form id="inqForm"><label>Wedding date</label><input type="date" name="date" required min="2026-12-20">
 <label>Venue / city</label><input name="place" placeholder="e.g. Botanica Garden Estate, Dhaka">
 <label>Message</label><textarea name="msg" rows="3" required placeholder="Tell ${esc(v.name.split(" ")[0])} about your celebration…"></textarea>
 <button class="btn" style="width:100%;margin-top:14px">Send enquiry</button>
 <p class="meta" style="font-size:.85rem">Replies within 2 working days. Your planner is copied so everything stays coordinated.</p></form>
 <button class="btn ghost" style="width:100%" onclick="VV.toggleSave('${v.id}',null)">${isSaved(v.id)?"♥ Saved":"♡ Save for later"}</button>
 </aside></div></section></div>`);
 $("#inqForm").addEventListener("submit",e=>{e.preventDefault();if(!requireLogin("send an enquiry"))return;
  const f=new FormData(e.target);const list=store.get("enquiries",[]);
  list.unshift({vendor:v.business,date:f.get("date"),place:f.get("place"),msg:f.get("msg"),status:"Sent",created:new Date().toISOString()});
  store.set("enquiries",list);
  modal(`<div class="center"><p style="font-size:2.4rem;margin:0">✉️</p><h3>Enquiry sent!</h3>
  <p><b>${esc(v.business)}</b> has your date (${esc(f.get("date"))}) and message. Expect a reply within 2 working days — it will also appear in your dashboard.</p>
  <a class="btn" href="dashboard.html">Go to dashboard</a></div>`)})}

/* ---------- PACKAGES ---------- */
function packages(){shell(`<div class="wrap"><section>
 <p class="eyebrow">Planning packages</p><h1>Choose how much help you want</h1>
 <p class="meta" style="max-width:700px">Package fees cover planning, design, coordination and our team on the day. Venue, catering and vendor costs are separate and always itemised — couples typically spend ${taka(650000)}–${taka(2800000)} all-in depending on guest count.</p>
 <div class="grid g4" style="margin-top:26px">${D.packages.map(p=>`<article class="card pkg ${p.popular?"pop":""}"><div class="pad">
 ${p.popular?'<span class="badge info">Most popular</span>':""}<h3>${p.name}</h3><p class="meta">${p.tag}</p>
 <p><span class="price" style="font-size:1.55rem">${taka(p.price)}</span><br><span class="meta">${p.guests}</span></p>
 <ul>${p.features.map(f=>`<li>${f}</li>`).join("")}</ul>
 <a class="btn ${p.popular?"":"ghost"}" style="width:100%;text-align:center" href="book.html?package=${p.id}">Start with ${p.name}</a></div></article>`).join("")}</div>
 <section><div class="split"><div class="panel"><h2>Estimate your all-in budget</h2>
 <p class="meta">Drag the guest count — we estimate venue, catering, decor, photo/film and planning for a Dhaka wedding.</p>
 <label>Guests: <b id="gOut">400</b></label>
 <input type="range" id="gRange" min="80" max="1000" step="20" value="400" style="padding:0">
 <label>Style</label><select id="gStyle"><option value="1">Classic celebration</option><option value="0.72">Intimate &amp; simple</option><option value="1.55">Grand &amp; lavish</option><option value="1.9">Destination resort</option></select>
 <div id="estOut" style="margin-top:18px"></div></div>
 <div><img src="images/reception-hall.jpg" alt="Reception hall with floral centrepieces" style="border-radius:22px;width:100%;height:100%;min-height:380px;object-fit:cover"></div></div></section>
 <section><h2>Every package includes</h2><div class="grid g3">
 ${[["Budget tracker","Every payment, advance and balance in your dashboard — nothing hides."],
 ["Guest management","RSVP page, seating plan and a welcome desk on the day."],
 ["Vendor coordination","Contracts, timings and payments handled by your planner."],
 ["Rain & backup plans","Written Plan B for every outdoor moment."],
 ["Family liaison","One point of contact so parents can enjoy, not organise."],
 ["Day-of team","Coordinators from getting-ready to the final farewell."]]
 .map(x=>`<div class="panel"><h3>${x[0]}</h3><p class="meta" style="margin:0">${x[1]}</p></div>`).join("")}</div></section>
 </section></div>`);
 const calc=()=>{const g=+$("#gRange").value,m=+$("#gStyle").value;$("#gOut").textContent=g;
  const rows=[["Venue hire",Math.round((g>600?310000:g>300?230000:150000)*m)],["Catering",Math.round(g*1450*m)],["Decor & florals",Math.round(g*520*m)],["Photography & film",Math.round(150000*Math.min(m,1.3))],["Attire & beauty",Math.round(240000*Math.min(m,1.2))],["Music & production",Math.round(75000*m)],["Planning package",g>600?685000:g>180?385000:185000]];
  const total=rows.reduce((a,r)=>a+r[1],0);
  $("#estOut").innerHTML=`<table>${rows.map(r=>`<tr><td>${r[0]}</td><td style="text-align:right"><b>${taka(r[1])}</b></td></tr>`).join("")}
  <tr><td><b>Estimated total</b></td><td style="text-align:right"><span class="price" style="font-size:1.3rem">${taka(total)}</span></td></tr></table>
  <p class="meta">Estimate only — your consultation gives an exact, itemised plan. <a href="budget.html">Open the budget tracker →</a></p>`};
 $("#gRange").addEventListener("input",calc);$("#gStyle").addEventListener("change",calc);calc()}

/* ---------- GALLERY & STORIES ---------- */
function gallery(){const cats=["All",...new Set(D.gallery.map(g=>g.cat))];
 shell(`<div class="wrap"><section><p class="eyebrow">Gallery</p><h1>Moments from our weddings</h1>
 <div class="tabs" id="gtabs">${cats.map((c,i)=>`<button data-cat="${c}" class="${i===0?"on":""}">${c}</button>`).join("")}</div>
 <div class="gal" id="ggrid"></div></section></div>`);
 const render=cat=>{const list=D.gallery.filter(g=>cat==="All"||g.cat===cat);
  $("#ggrid").innerHTML=list.map(g=>`<figure onclick="VV.lightbox('${g.img}','${esc(g.cap)}')"><img src="${g.img}" alt="${esc(g.cap)}"><figcaption>${esc(g.cap)} · ${esc(g.cat)}</figcaption></figure>`).join("")};
 $("#gtabs").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
  $$("#gtabs button").forEach(x=>x.classList.toggle("on",x===b));render(b.dataset.cat)});render("All")}
window.VV.lightbox=(src,cap)=>modal(`<img class="big" src="${src}" alt="${esc(cap)}"><p class="center" style="margin:14px 0 4px"><b>${esc(cap)}</b></p><p class="center"><button class="btn small ghost" onclick="VV.closeModal()">Close</button></p>`);

function weddings(){shell(`<div class="wrap"><section><p class="eyebrow">Real weddings</p><h1>Love stories, honestly budgeted</h1>
 <p class="meta" style="max-width:680px">Real couples, real venues, real all-in budgets — so you can plan yours with clear eyes.</p>
 <div class="grid g3" style="margin-top:24px">${D.stories.map(s=>`<article class="card"><a href="wedding.html?id=${s.id}"><img class="ph" src="${s.img}" alt="${esc(s.couple)}"></a>
 <div class="pad"><h3><a href="wedding.html?id=${s.id}" style="color:inherit">${esc(s.couple)}</a></h3>
 <p class="meta">📍 ${esc(s.venue)}<br>🗓 ${esc(s.date)} · 👥 ${s.guests} guests<br>🎨 ${esc(s.palette)} · 💰 ${esc(s.budget)}</p>
 <a class="btn small ghost" href="wedding.html?id=${s.id}">Read their story</a></div></article>`).join("")}</div>
 </section></div>`)}
function wedding(){const s=D.stories.find(x=>x.id===params.get("id"))||D.stories[0];
 shell(`<div class="hero"><img src="${s.img}" alt="${esc(s.couple)} wedding"><div class="shade"><div class="inner">
 <p class="eyebrow">Real wedding</p><h1>${esc(s.couple)}</h1><p>${esc(s.venue)} · ${esc(s.date)}</p></div></div></div>
 <div class="wrap"><section><div class="split"><div>
 <p style="font-size:1.12rem">${esc(s.text)}</p>
 <div class="panel" style="background:var(--soft)"><p class="quote" style="margin:0">“${esc(s.quote)}”</p><p class="meta">— ${esc(s.couple)}</p></div>
 <h2 style="margin-top:28px">Want a celebration like this?</h2>
 <p class="meta">Tell us your date and guest count and we will draft a plan in this style, with an honest itemised budget.</p>
 <a class="btn" href="book.html">Book free consultation</a></div>
 <aside class="panel sticky"><h3>Wedding facts</h3><table>
 <tr><td class="meta">Venue</td><td><b>${esc(s.venue)}</b></td></tr>
 <tr><td class="meta">Date</td><td><b>${esc(s.date)}</b></td></tr>
 <tr><td class="meta">Guests</td><td><b>${s.guests}</b></td></tr>
 <tr><td class="meta">Palette</td><td><b>${esc(s.palette)}</b></td></tr>
 <tr><td class="meta">All-in budget</td><td><b>${esc(s.budget)}</b></td></tr></table></aside>
 </div></section></div>`)}

/* ---------- PLANNING TOOLS ---------- */
function toolsNav(active){return `<div class="tabs">
 <a href="checklist.html"><button class="${active==="checklist"?"on":""}">✓ Checklist</button></a>
 <a href="budget.html"><button class="${active==="budget"?"on":""}">৳ Budget tracker</button></a>
 <a href="guests.html"><button class="${active==="guests"?"on":""}">👥 Guest list &amp; RSVP</button></a>
 <a href="dashboard.html"><button>♥ My dashboard</button></a></div>`}
function getTasks(){let t=store.get("tasks",null);if(!t){t=D.checklist.map((c,i)=>({id:"t"+i,group:c.g,text:c.t,done:false}));store.set("tasks",t)}return t}
function checklist(){shell(`<div class="wrap"><section><p class="eyebrow">Planning tools</p><h1>Wedding checklist</h1>
 ${toolsNav("checklist")}<div id="ckBody"></div></section></div>`);
 const render=()=>{const tasks=getTasks();const done=tasks.filter(t=>t.done).length;
  const groups=[...new Set(tasks.map(t=>t.group))];
  $("#ckBody").innerHTML=`<div class="panel" style="margin-bottom:22px"><div style="display:flex;justify-content:space-between;flex-wrap:wrap"><b>${done} of ${tasks.length} done</b><span class="meta">${Math.round(done/tasks.length*100)}% of the way to married</span></div>
  <div class="bar" style="margin-top:10px"><i style="width:${done/tasks.length*100}%"></i></div></div>
  ${groups.map(g=>`<h3 style="margin-top:24px">${esc(g)}</h3>${tasks.filter(t=>t.group===g).map(t=>`
   <div class="task ${t.done?"done":""}"><input type="checkbox" data-id="${t.id}" ${t.done?"checked":""} aria-label="Done">
   <span style="flex:1">${esc(t.text)}</span><button class="iconbtn" data-del="${t.id}" aria-label="Delete">✕</button></div>`).join("")}`).join("")}
  <form class="panel" id="addTask" style="margin-top:24px"><h3>Add your own task</h3>
  <div class="grid g2"><div><label>Task</label><input name="text" required placeholder="e.g. Book dhol player for holud"></div>
  <div><label>When</label><select name="group">${["12+ months before","9–11 months before","6–8 months before","4–5 months before","2–3 months before","1 month before","1 week before","After the wedding"].map(g=>`<option>${g}</option>`).join("")}</select></div></div>
  <button class="btn" style="margin-top:14px">Add task</button></form>`;
  $$("#ckBody input[type=checkbox]").forEach(cb=>cb.addEventListener("change",()=>{const tasks=getTasks();
   const t=tasks.find(x=>x.id===cb.dataset.id);t.done=cb.checked;store.set("tasks",tasks);
   if(cb.checked)toast("Done! One step closer to the big day.");render()}));
  $$("#ckBody [data-del]").forEach(b=>b.addEventListener("click",()=>{store.set("tasks",getTasks().filter(x=>x.id!==b.dataset.del));toast("Task removed.");render()}));
  $("#addTask").addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.target);const tasks=getTasks();
   tasks.push({id:"t"+Date.now(),group:f.get("group"),text:f.get("text"),done:false});store.set("tasks",tasks);
   toast("Task added to your checklist.");render()})};
 render()}

function getBudget(){let b=store.get("budget",null);if(!b){b=D.budgetSeed.map((x,i)=>({id:"b"+i,...x}));store.set("budget",b)}return b}
function budget(){shell(`<div class="wrap"><section><p class="eyebrow">Planning tools</p><h1>Budget tracker</h1>
 ${toolsNav("budget")}<div id="bgBody"></div></section></div>`);
 const render=()=>{const items=getBudget();const total=store.get("budgetTotal",1850000);
  const est=items.reduce((a,x)=>a+x.est,0),paid=items.reduce((a,x)=>a+x.paid,0);
  const cats=[...new Set(items.map(x=>x.cat))];
  $("#bgBody").innerHTML=`
  <div class="kpi">
   <div class="panel"><span class="meta">Total budget</span><b>${taka(total)}</b></div>
   <div class="panel"><span class="meta">Estimated spend</span><b>${taka(est)}</b></div>
   <div class="panel"><span class="meta">Paid so far</span><b>${taka(paid)}</b></div>
   <div class="panel"><span class="meta">Still to pay</span><b>${taka(est-paid)}</b></div></div>
  <div class="panel" style="margin:20px 0"><div style="display:flex;justify-content:space-between;flex-wrap:wrap"><b>${Math.round(est/total*100)}% of budget allocated</b>
  <span class="${est>total?"err":"meta"}">${est>total?"Over budget by "+taka(est-total):taka(total-est)+" unallocated"}</span></div>
  <div class="bar" style="margin-top:10px"><i style="width:${Math.min(100,est/total*100)}%"></i></div>
  <form id="totalForm" style="display:flex;gap:10px;margin-top:16px;flex-wrap:wrap"><input type="number" name="total" min="100000" step="50000" value="${total}" style="max-width:240px" aria-label="Total budget"><button class="btn small ghost">Update total budget</button></form></div>
  <div class="split"><div class="panel"><h3>Spending by category</h3>
  ${cats.map(c=>{const s=items.filter(x=>x.cat===c).reduce((a,x)=>a+x.est,0);
   return `<p style="margin:12px 0 4px"><b>${esc(c)}</b> <span class="meta">${taka(s)}</span></p><div class="bar"><i style="width:${est?Math.round(s/est*100):0}%"></i></div>`}).join("")}</div>
  <form class="panel" id="addItem"><h3>Add budget item</h3>
  <label>Category</label><select name="cat">${["Venue","Catering","Photography","Decor","Attire","Beauty","Music","Planning","Transport","Gifts","Other"].map(c=>`<option>${c}</option>`).join("")}</select>
  <label>Item</label><input name="item" required placeholder="e.g. Guest shuttle buses">
  <div class="grid g2"><div><label>Estimated (৳)</label><input type="number" name="est" min="0" required placeholder="50000"></div>
  <div><label>Paid so far (৳)</label><input type="number" name="paid" min="0" value="0"></div></div>
  <button class="btn" style="margin-top:14px">Add item</button></form></div>
  <div class="panel" style="margin-top:22px;overflow-x:auto"><h3>All items</h3><table>
  <tr><th>Category</th><th>Item</th><th>Estimated</th><th>Paid</th><th>Balance</th><th></th></tr>
  ${items.map(x=>`<tr><td><span class="chip">${esc(x.cat)}</span></td><td>${esc(x.item)}</td><td>${taka(x.est)}</td>
   <td>${taka(x.paid)}</td><td><b>${taka(x.est-x.paid)}</b></td>
   <td style="white-space:nowrap">${x.paid<x.est?`<button class="iconbtn" data-pay="${x.id}">Mark paid</button>`:'<span class="badge ok">Paid in full</span>'}
   <button class="iconbtn" data-del="${x.id}" aria-label="Delete">✕</button></td></tr>`).join("")}</table></div>`;
  $("#totalForm").addEventListener("submit",e=>{e.preventDefault();store.set("budgetTotal",+new FormData(e.target).get("total"));toast("Total budget updated.");render()});
  $("#addItem").addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.target);const items=getBudget();
   items.push({id:"b"+Date.now(),cat:f.get("cat"),item:f.get("item"),est:+f.get("est"),paid:+f.get("paid")});store.set("budget",items);
   toast("Budget item added.");render()});
  $$("#bgBody [data-pay]").forEach(b=>b.addEventListener("click",()=>{const items=getBudget();const x=items.find(i=>i.id===b.dataset.pay);x.paid=x.est;store.set("budget",items);toast("Marked paid in full: "+x.item);render()}));
  $$("#bgBody [data-del]").forEach(b=>b.addEventListener("click",()=>{store.set("budget",getBudget().filter(i=>i.id!==b.dataset.del));toast("Item removed.");render()}))};
 render()}

function getGuests(){let g=store.get("guests",null);if(!g){g=D.guestSeed.map((x,i)=>({id:"g"+i,...x}));store.set("guests",g)}return g}
function guests(){shell(`<div class="wrap"><section><p class="eyebrow">Planning tools</p><h1>Guest list &amp; RSVP</h1>
 ${toolsNav("guests")}
 <form class="filters" id="gf"><div style="flex:1.6"><label>Search guests</label><input name="q" placeholder="Name…"></div>
 <div><label>Side</label><select name="side"><option value="">Both sides</option><option>Bride</option><option>Groom</option></select></div>
 <div><label>RSVP</label><select name="rsvp"><option value="">All</option><option>Attending</option><option>Pending</option><option>Declined</option></select></div></form>
 <div id="gsBody"></div></section></div>`);
 const render=()=>{const f=new FormData($("#gf"));const q=(f.get("q")||"").toLowerCase();const all=getGuests();
  const attending=all.filter(g=>g.rsvp==="Attending");
  const heads=attending.reduce((a,g)=>a+1+g.plus,0);
  const list=all.filter(g=>(!q||g.name.toLowerCase().includes(q))&&(!f.get("side")||g.side===f.get("side"))&&(!f.get("rsvp")||g.rsvp===f.get("rsvp")));
  $("#gsBody").innerHTML=`<div class="kpi">
   <div class="panel"><span class="meta">Invited</span><b>${all.length}</b></div>
   <div class="panel"><span class="meta">Attending (incl. plus-ones)</span><b>${heads}</b></div>
   <div class="panel"><span class="meta">Awaiting reply</span><b>${all.filter(g=>g.rsvp==="Pending").length}</b></div>
   <div class="panel"><span class="meta">Declined</span><b>${all.filter(g=>g.rsvp==="Declined").length}</b></div></div>
  <div class="panel" style="margin-top:22px;overflow-x:auto"><table>
  <tr><th>Guest</th><th>Side</th><th>Group</th><th>Plus-one</th><th>Meal</th><th>RSVP</th><th></th></tr>
  ${list.length?list.map(g=>`<tr><td><b>${esc(g.name)}</b></td><td>${esc(g.side)}</td><td>${esc(g.group)}</td><td>${g.plus?"Yes":"—"}</td><td>${esc(g.meal)}</td>
   <td><span class="badge ${g.rsvp==="Attending"?"ok":g.rsvp==="Pending"?"warn":"no"}">${g.rsvp}</span></td>
   <td style="white-space:nowrap"><button class="iconbtn" data-cycle="${g.id}">Change RSVP</button> <button class="iconbtn" data-del="${g.id}" aria-label="Remove">✕</button></td></tr>`).join("")
   :`<tr><td colspan="7" class="empty">No guests match. Add your first guest below.</td></tr>`}</table></div>
  <form class="panel" id="addGuest" style="margin-top:22px"><h3>Add a guest</h3>
  <div class="grid g3"><div><label>Name</label><input name="name" required placeholder="Full name"></div>
  <div><label>Side</label><select name="side"><option>Bride</option><option>Groom</option></select></div>
  <div><label>Group</label><select name="group"><option>Family</option><option>Friends</option><option>Colleagues</option><option>Neighbours</option></select></div>
  <div><label>RSVP</label><select name="rsvp"><option>Pending</option><option>Attending</option><option>Declined</option></select></div>
  <div><label>Meal choice</label><select name="meal"><option>—</option><option>Kacchi</option><option>Mezban beef</option><option>Vegetarian</option><option>Kids meal</option></select></div>
  <div><label>Plus-one?</label><select name="plus"><option value="0">No</option><option value="1">Yes</option></select></div></div>
  <button class="btn" style="margin-top:14px">Add guest</button></form>`;
  $$("#gsBody [data-cycle]").forEach(b=>b.addEventListener("click",()=>{const all=getGuests();const g=all.find(x=>x.id===b.dataset.cycle);
   g.rsvp=g.rsvp==="Pending"?"Attending":g.rsvp==="Attending"?"Declined":"Pending";store.set("guests",all);toast(g.name+" is now: "+g.rsvp);render()}));
  $$("#gsBody [data-del]").forEach(b=>b.addEventListener("click",()=>{store.set("guests",getGuests().filter(x=>x.id!==b.dataset.del));toast("Guest removed.");render()}));
  $("#addGuest").addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.target);const all=getGuests();
   all.push({id:"g"+Date.now(),name:f.get("name"),side:f.get("side"),group:f.get("group"),rsvp:f.get("rsvp"),meal:f.get("meal"),plus:+f.get("plus")});
   store.set("guests",all);toast("Guest added to your list.");render()})};
 $("#gf").addEventListener("input",render);render()}

/* ---------- BOOK CONSULTATION ---------- */
function book(){const prePkg=params.get("package")||"p2";const preVenue=params.get("venue")||"";
 shell(`<div class="wrap"><section><div class="split"><div>
 <p class="eyebrow">Free consultation</p><h1>Let's plan your wedding</h1>
 <p class="meta" style="max-width:560px">A free 30-minute call with a senior planner. We will talk dates, venues and honest budgets — and send you a written plan afterwards, whether you book us or not.</p>
 <form class="panel" id="bookForm">
 <div class="grid g2"><div><label>Your name</label><input name="name" required value="${currentUser()?esc(currentUser().name):""}" placeholder="Full name"></div>
 <div><label>Partner's name</label><input name="partner" placeholder="Partner's name"></div>
 <div><label>Phone</label><input name="phone" required placeholder="+880 1XXX-XXXXXX"></div>
 <div><label>Email</label><input type="email" name="email" required value="${currentUser()?esc(currentUser().email):""}" placeholder="you@example.com"></div>
 <div><label>Wedding date (or rough month)</label><input type="date" name="wdate" min="2026-12-20"></div>
 <div><label>Expected guests</label><input type="number" name="guests" min="20" max="2000" value="400"></div>
 <div><label>Package you are eyeing</label><select name="package">${D.packages.map(p=>`<option value="${p.id}" ${p.id===prePkg?"selected":""}>${p.name} — ${taka(p.price)}</option>`).join("")}<option value="">Not sure yet</option></select></div>
 <div><label>Venue you love</label><select name="venue"><option value="">Not decided</option>${D.venues.map(v=>`<option value="${v.id}" ${v.id===preVenue?"selected":""}>${esc(v.name)}, ${esc(v.city)}</option>`).join("")}</select></div></div>
 <label>Preferred planner</label><select name="planner"><option value="">First available</option>${D.planners.map(p=>`<option>${esc(p.name)} — ${esc(p.role)}</option>`).join("")}</select>
 <label>Consultation date</label><input type="date" name="cdate" required min="2026-12-16" id="cdate">
 <label>Time slot</label><div id="slots"></div><p class="err" id="slotErr"></p>
 <label>Anything we should know?</label><textarea name="notes" rows="3" placeholder="Traditions, must-haves, worries — tell us everything."></textarea>
 <button class="btn" style="margin-top:16px;width:100%">Book my free consultation</button></form></div>
 <aside><img src="images/planner-desk.jpg" alt="Planner's desk with notebook and coffee" style="border-radius:22px;width:100%;height:320px;object-fit:cover">
 <div class="panel" style="margin-top:18px"><h3>What happens next?</h3>
 <p class="meta">1. We confirm your slot by phone within one working day.<br>2. A relaxed 30-minute call — bring your partner and your questions.<br>3. You receive a written plan with venues and an itemised budget.<br>4. Book only if it feels right. No pressure, ever.</p>
 <p class="quote" style="font-size:1.05rem">“The consultation alone saved us from booking the wrong venue.”</p><p class="meta">— Sharmin &amp; Daniel, Sreemangal</p></div></aside>
 </div></section></div>`);
 let slot="";
 const renderSlots=()=>{const d=$("#cdate").value;const times=["10:00 AM","11:30 AM","2:00 PM","3:30 PM","5:00 PM","7:00 PM"];
  const taken=d?times.filter((t,i)=>(d.charCodeAt(8)+i)%3===0):[];
  $("#slots").innerHTML=d?times.map(t=>`<button type="button" class="slot ${slot===t?"on":""}" data-slot="${t}" ${taken.includes(t)?"disabled":""}>${t}</button>`).join("")
   :'<span class="meta">Pick a date to see available times.</span>';
  $$("#slots .slot").forEach(b=>b.addEventListener("click",()=>{slot=b.dataset.slot;$("#slotErr").textContent="";renderSlots()}))};
 $("#cdate").addEventListener("change",()=>{slot="";renderSlots()});renderSlots();
 $("#bookForm").addEventListener("submit",e=>{e.preventDefault();
  if(!slot){$("#slotErr").textContent="Please choose a time slot for your consultation.";return}
  if(!requireLogin("book your consultation"))return;
  const f=new FormData(e.target);const pkg=D.packages.find(p=>p.id===f.get("package"));
  const ven=venueById(f.get("venue"));const code="VV-"+Math.random().toString(36).slice(2,8).toUpperCase();
  const bookings=store.get("bookings",[]);
  bookings.unshift({code,kind:"Consultation",title:(pkg?pkg.name+" package":"Wedding consultation")+(ven?" · "+ven.name:""),
   date:f.get("cdate"),time:slot,guests:+f.get("guests")||"",name:f.get("name"),phone:f.get("phone"),
   planner:f.get("planner")||"First available",status:"Booked",created:new Date().toISOString()});
  store.set("bookings",bookings);
  if(f.get("wdate"))store.set("weddingDate",f.get("wdate"));
  modal(`<div class="center"><p style="font-size:2.4rem;margin:0">🎉</p><h3>Consultation booked!</h3>
  <p>See you on <b>${esc(f.get("cdate"))}</b> at <b>${esc(slot)}</b>${f.get("planner")?" with <b>"+esc(f.get("planner"))+"</b>":""}.</p>
  <p class="meta">Booking reference <b>${code}</b>. We will call ${esc(f.get("phone"))} to confirm within one working day.</p>
  <a class="btn" href="dashboard.html">View in my dashboard</a></div>`)})}

/* ---------- AUTH ---------- */
function authShell(title,sub,formHtml,sideImg){shell(`<div class="wrap"><section><div class="split">
 <div class="panel" style="max-width:520px"><p class="eyebrow">Vow &amp; Venue account</p><h1 style="font-size:2rem">${title}</h1>
 <p class="meta">${sub}</p>${formHtml}</div>
 <div><img src="${sideImg}" alt="" style="border-radius:22px;width:100%;height:100%;min-height:420px;object-fit:cover"></div>
 </div></section></div>`)}
function signup(){authShell("Create your account","Keep your saved venues, checklist, budget, guest list and bookings in one place.",
 `<form id="suForm"><label>Full name</label><input name="name" required placeholder="Your name">
 <label>Email</label><input type="email" name="email" required placeholder="you@example.com">
 <label>Wedding date (optional)</label><input type="date" name="wdate" min="2026-12-20">
 <label>Password</label><input type="password" name="pass" required minlength="6" placeholder="At least 6 characters">
 <label>Confirm password</label><input type="password" name="pass2" required>
 <p class="err" id="suErr"></p><button class="btn" style="width:100%">Create account</button>
 <p class="meta center">Already planning with us? <a href="login.html">Sign in</a></p></form>`,"images/bouquet-hands.jpg");
 $("#suForm").addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.target);
  const email=f.get("email").trim().toLowerCase();
  if(f.get("pass")!==f.get("pass2")){$("#suErr").textContent="Passwords do not match.";return}
  const list=users();if(list.some(u=>u.email===email)){$("#suErr").textContent="An account with this email already exists — try signing in.";return}
  const salt=Math.random().toString(36).slice(2,10);
  list.push({id:"u"+Date.now(),name:f.get("name").trim(),email,salt,passHash:hash(salt+f.get("pass")),joined:new Date().toISOString()});
  store.set("users",list);store.set("session",email);
  if(f.get("wdate"))store.set("weddingDate",f.get("wdate"));
  toast("Welcome to Vow & Venue, "+f.get("name").split(" ")[0]+"!");setTimeout(()=>location.href="dashboard.html",700)})}
function login(){authShell("Welcome back","Sign in to your planning dashboard.",
 `<form id="liForm"><label>Email</label><input type="email" name="email" required placeholder="you@example.com">
 <label>Password</label><input type="password" name="pass" required>
 <p class="err" id="liErr"></p><button class="btn" style="width:100%">Sign in</button>
 <p class="meta center"><a href="forgot.html">Forgot password?</a> · New here? <a href="signup.html">Create account</a></p></form>`,"images/veil-couple.jpg");
 $("#liForm").addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.target);
  const email=f.get("email").trim().toLowerCase();const u=users().find(x=>x.email===email);
  if(!u||u.passHash!==hash(u.salt+f.get("pass"))){$("#liErr").textContent="Email or password is incorrect. Please try again.";return}
  store.set("session",email);toast("Welcome back, "+u.name.split(" ")[0]+"!");setTimeout(()=>location.href="dashboard.html",700)})}
function forgot(){authShell("Reset your password","Enter your account email and choose a new password.",
 `<form id="fpForm"><label>Email</label><input type="email" name="email" required placeholder="you@example.com">
 <label>New password</label><input type="password" name="pass" required minlength="6">
 <label>Confirm new password</label><input type="password" name="pass2" required>
 <p class="err" id="fpErr"></p><button class="btn" style="width:100%">Reset password</button>
 <p class="meta center">Remembered it? <a href="login.html">Sign in</a></p></form>`,"images/rose.jpg");
 $("#fpForm").addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.target);
  const email=f.get("email").trim().toLowerCase();
  if(f.get("pass")!==f.get("pass2")){$("#fpErr").textContent="Passwords do not match.";return}
  const list=users();const u=list.find(x=>x.email===email);
  if(!u){$("#fpErr").textContent="No account found with that email.";return}
  u.salt=Math.random().toString(36).slice(2,10);u.passHash=hash(u.salt+f.get("pass"));store.set("users",list);
  toast("Password reset. Please sign in with your new password.");setTimeout(()=>location.href="login.html",800)})}

/* ---------- DASHBOARD ---------- */
function dashboard(){const u=currentUser();
 if(!u){shell(`<div class="wrap"><section><div class="panel center" style="padding:52px 24px">
 <p style="font-size:2.6rem;margin:0">💍</p><h1 style="font-size:2rem">Your planning dashboard</h1>
 <p class="meta" style="max-width:520px;margin:0 auto 22px">Sign in to see your saved venues and vendors, bookings, checklist progress, budget and guest list — all in one place.</p>
 <a class="btn" href="signup.html">Create account</a> <a class="btn ghost" href="login.html">Sign in</a></div></section></div>`);return}
 const tasks=getTasks(),done=tasks.filter(t=>t.done).length;
 const items=getBudget(),est=items.reduce((a,x)=>a+x.est,0),paid=items.reduce((a,x)=>a+x.paid,0);
 const allGuests=getGuests(),heads=allGuests.filter(g=>g.rsvp==="Attending").reduce((a,g)=>a+1+g.plus,0);
 const bookings=store.get("bookings",[]),enquiries=store.get("enquiries",[]);
 const savedItems=saved().map(id=>venueById(id)||vendorById(id)).filter(Boolean);
 const wdate=store.get("weddingDate","");
 let countdown="";
 if(wdate){const diff=new Date(wdate+"T00:00:00")-new Date();const days=Math.max(0,Math.floor(diff/864e5));
  countdown=`<div class="countdown"><div><b>${days}</b><span class="meta">days to go</span></div>
  <div><b>${Math.floor(days/7)}</b><span class="meta">weeks</span></div>
  <div><b>${Math.floor(days/30.4)}</b><span class="meta">months</span></div></div>
  <p class="center meta">Wedding date: <b>${esc(wdate)}</b></p>`}
 shell(`<div class="wrap"><section>
 <p class="eyebrow">My dashboard</p><h1>${esc(u.name.split(" ")[0])}'s wedding plan</h1>
 ${wdate?`<div class="panel" style="margin-bottom:22px">${countdown}</div>`:
 `<form class="panel" id="wdForm" style="margin-bottom:22px"><h3>When is the big day?</h3>
  <div style="display:flex;gap:10px;flex-wrap:wrap"><input type="date" name="wdate" required min="2026-12-20" style="max-width:260px">
  <button class="btn">Start my countdown</button></div></form>`}
 <div class="kpi">
  <div class="panel"><span class="meta">Checklist</span><b>${done}/${tasks.length}</b><a href="checklist.html">Open checklist →</a></div>
  <div class="panel"><span class="meta">Budget paid</span><b>${est?Math.round(paid/est*100):0}%</b><a href="budget.html">${taka(paid)} of ${taka(est)} →</a></div>
  <div class="panel"><span class="meta">Guests attending</span><b>${heads}</b><a href="guests.html">Guest list →</a></div>
  <div class="panel"><span class="meta">Saved venues &amp; vendors</span><b>${savedItems.length}</b><a href="venues.html">Browse more →</a></div></div>
 <h2 style="margin-top:36px">My bookings</h2>
 ${bookings.length?bookings.map((b,i)=>`<div class="panel" style="margin-bottom:12px;display:flex;justify-content:space-between;gap:14px;flex-wrap:wrap">
  <div><span class="badge info">${esc(b.kind)}</span> <b>${esc(b.title)}</b>
  <p class="meta" style="margin:4px 0 0">🗓 ${esc(b.date)}${b.time?" · "+esc(b.time):""}${b.guests?" · 👥 "+b.guests+" guests":""} · Ref ${esc(b.code)} · <span class="badge ${b.status==="Cancelled"?"no":"ok"}">${esc(b.status)}</span></p></div>
  ${b.status!=="Cancelled"?`<button class="iconbtn" data-cancel="${i}">Cancel</button>`:""}</div>`).join("")
  :`<div class="panel empty"><p>No bookings yet.</p><a class="btn" href="book.html">Book a free consultation</a></div>`}
 <h2 style="margin-top:36px">Saved venues &amp; vendors</h2>
 ${savedItems.length?`<div class="grid g3">${savedItems.map(x=>x.capacity?venueCard(x):vendorCard(x)).join("")}</div>`
  :`<div class="panel empty"><p>Tap the ♡ on any venue or vendor to keep it here.</p><a class="btn ghost" href="venues.html">Browse venues</a></div>`}
 <h2 style="margin-top:36px">Vendor enquiries</h2>
 ${enquiries.length?enquiries.map(en=>`<div class="panel" style="margin-bottom:12px"><b>${esc(en.vendor)}</b>
  <p class="meta" style="margin:4px 0">Wedding date ${esc(en.date)}${en.place?" · "+esc(en.place):""} · <span class="badge warn">${esc(en.status)} — awaiting reply</span></p>
  <p style="margin:0">“${esc(en.msg)}”</p></div>`).join("")
  :`<div class="panel empty"><p>No enquiries sent yet.</p><a class="btn ghost" href="vendors.html">Browse vendors</a></div>`}
 <h2 style="margin-top:36px">Profile</h2>
 <form class="panel" id="profileForm" style="max-width:560px">
 <label>Name</label><input name="name" required value="${esc(u.name)}">
 <label>Email</label><input value="${esc(u.email)}" disabled>
 <label>Wedding date</label><input type="date" name="wdate" value="${esc(wdate)}">
 <button class="btn" style="margin-top:14px">Save profile</button></form>
 </section></div>`);
 const wf=$("#wdForm");if(wf)wf.addEventListener("submit",e=>{e.preventDefault();
  store.set("weddingDate",new FormData(e.target).get("wdate"));toast("Countdown started!");setTimeout(()=>location.reload(),600)});
 $$("[data-cancel]").forEach(b=>b.addEventListener("click",()=>{const list=store.get("bookings",[]);
  list[+b.dataset.cancel].status="Cancelled";store.set("bookings",list);toast("Booking cancelled. We hope to plan with you another time.");setTimeout(()=>location.reload(),700)}));
 $("#profileForm").addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.target);
  const list=users();const me=list.find(x=>x.email===u.email);me.name=f.get("name").trim();store.set("users",list);
  if(f.get("wdate"))store.set("weddingDate",f.get("wdate"));toast("Profile saved.");setTimeout(()=>location.reload(),600)})}

/* ---------- ABOUT / CONTACT / FAQ ---------- */
function about(){shell(`<div class="wrap"><section>
 <p class="eyebrow">About Vow &amp; Venue</p><h1>We plan weddings like family</h1>
 <div class="split"><div><p style="font-size:1.1rem">Vow &amp; Venue began in 2014 when Sofia Islam planned her sister's wedding in Old Dhaka and realised Bangladeshi couples deserved planners who knew both the kabin paperwork and the perfect marigold supplier. Twelve years and 640 weddings later, we are a team of 14 planners, designers and producers.</p>
 <p>We plan holud, mehndi, nikah and reception as one celebration — in Dhaka ballrooms, Cox's Bazar beach lawns, Sylhet tea gardens and Sajek cloud decks. Our promise is simple: transparent budgets, vetted vendors, and a team that treats your parents' worries as seriously as your Pinterest board.</p>
 <div class="stats" style="grid-template-columns:repeat(3,1fr);margin-top:26px">
 <div><b>640+</b><span class="meta">weddings</span></div><div><b>12 yrs</b><span class="meta">planning</span></div><div><b>4.9 ★</b><span class="meta">couple rating</span></div></div></div>
 <div><img src="images/friends-hands.jpg" alt="Friends celebrating together" style="border-radius:22px;width:100%;height:100%;min-height:360px;object-fit:cover"></div></div>
 <section><h2>Meet the planners</h2><div class="grid g4">${D.planners.map(p=>`<article class="card"><div class="pad center">
 <img class="avatar" src="${p.img}" alt="${esc(p.name)}"><h3 style="margin-top:12px">${esc(p.name)}</h3>
 <p class="meta">${esc(p.role)} · <span class="stars">${stars(p.rating)}</span></p><p class="meta">${esc(p.bio)}</p></div></article>`).join("")}</div></section>
 <section><div class="panel center" style="padding:40px 24px;background:var(--soft)"><h2>Let's talk about your day</h2>
 <a class="btn" href="book.html">Book a free consultation</a></div></section>
 </section></div>`)}
function contact(){shell(`<div class="wrap"><section><p class="eyebrow">Contact</p><h1>Talk to a planner</h1>
 <div class="split"><form class="panel" id="contactForm">
 <div class="grid g2"><div><label>Your name</label><input name="name" required value="${currentUser()?esc(currentUser().name):""}"></div>
 <div><label>Email</label><input type="email" name="email" required value="${currentUser()?esc(currentUser().email):""}"></div></div>
 <label>Topic</label><select name="topic"><option>Planning my wedding</option><option>Venue availability</option><option>Vendor partnership</option><option>Press &amp; media</option><option>Something else</option></select>
 <label>Message</label><textarea name="msg" rows="5" required placeholder="Tell us about your celebration…"></textarea>
 <button class="btn" style="margin-top:14px">Send message</button>
 <p class="meta">We reply within one working day, Saturday to Thursday.</p></form>
 <aside class="panel sticky"><h3>Visit or call</h3>
 <p>📍 Level 5, Gulshan Avenue<br>Dhaka 1212, Bangladesh</p>
 <p>📞 +880 1700-123456<br>✉️ hello@vowandvenue.com.bd</p>
 <p class="meta">Studio hours: Sat–Thu, 10 AM – 8 PM<br>Friday by appointment</p>
 <img src="images/flowers-flatlay.jpg" alt="Wedding flowers" style="border-radius:16px;width:100%;height:190px;object-fit:cover"></aside>
 </div></section></div>`);
 $("#contactForm").addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.target);
  const list=store.get("messages",[]);list.unshift({name:f.get("name"),email:f.get("email"),topic:f.get("topic"),msg:f.get("msg"),created:new Date().toISOString()});
  store.set("messages",list);e.target.reset();
  modal(`<div class="center"><p style="font-size:2.4rem;margin:0">💌</p><h3>Message sent!</h3>
  <p>Thank you — a planner will reply within one working day.</p><button class="btn" onclick="VV.closeModal()">Done</button></div>`)})}
function faq(){shell(`<div class="wrap"><section style="max-width:820px">
 <p class="eyebrow">FAQ</p><h1>Questions couples ask us</h1>
 <input id="faqSearch" placeholder="🔍 Search questions…" style="margin-bottom:22px">
 <div id="faqList">${D.faqs.map(f=>`<details class="faq"><summary>${esc(f.q)}</summary><p class="meta" style="margin-top:10px">${esc(f.a)}</p></details>`).join("")}</div>
 <div class="panel center" style="margin-top:26px"><h3>Still wondering something?</h3>
 <a class="btn" href="contact.html">Ask us anything</a> <a class="btn ghost" href="book.html">Book free consultation</a></div>
 </section></div>`);
 $("#faqSearch").addEventListener("input",e=>{const q=e.target.value.toLowerCase();
  $$("#faqList details").forEach((d,i)=>{d.style.display=(D.faqs[i].q+" "+D.faqs[i].a).toLowerCase().includes(q)?"":"none"})})}

/* ---------- ROUTER ---------- */
const routes={home,venues,venue,vendors,vendor,packages,gallery,weddings,wedding,checklist,budget,guests,book,signup,login,forgot,dashboard,about,contact,faq};
(routes[page]||home)();
})();
