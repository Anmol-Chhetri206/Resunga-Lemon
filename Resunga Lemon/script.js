/* EDIT HERE. Leave unknown values empty. img: a data: URI of your photo. */
const CONFIG={phone:'9742908625',whatsapp:'9779742908625',email:'chhetrianmol582@gmail.com',social:'',delivery:null,heroImg:'images/hero.jpg',orchardImg:'images/farmers.jpg'};
const P=[
['lemons','Fresh Resunga Lemons','🍋','Whole lemons, the heart of the project.','For kitchens, drinks and shops that use fresh lemons.'],
['juice','Lemon Juice','🧃','A proposed bottled juice from lemons.','An idea for using lemons in a ready-to-use liquid form.'],

['dried','Dried Lemon / Lemon Slices','☀️','Proposed dried slices for tea and cooking.','An idea for a lighter product made by drying lemons.'],
].map(a=>({id:a[0],name:a[1],icon:a[2],short:a[3],detail:a[4],img:a[0]=='lemons'?'images/flemon.jpg':a[0]=='dried'?'images/dried.jpg':'',price:a[0]=='lemons'?150:a[0]=='juice'?500:a[0]=='dried'?250:null,size:a[0]=='lemons'?'1 kg':a[0]=='juice'?'1 Ltr':a[0]=='dried'?'100 g':'',status:['lemons','juice','dried'].includes(a[0])?'Available':'Under Development',ingredients:'',storage:'',packaging:''}));
const TEAM=[
['Project Lead / Coordinator','Guides the project and coordinates people and plans.','images/projectlead.jpg'],
['Production & Quality Lead','Looks after processing ideas and quality checks.','images/production.jpg'],
['Marketing & Sales Lead','Handles customers, promotion and orders.','images/sales.jpg'],
['Finance & Administration','Keeps accounts, records and office work.','images/finance.jpg']
];
const $=s=>document.querySelector(s),tba=v=>v||'1 kg',money=v=>v==null?'150 per kg':'NPR '+v;
let cart={};try{cart=JSON.parse(localStorage.getItem('cart'))||{}}catch(e){}
const save=()=>{try{localStorage.setItem('cart',JSON.stringify(cart))}catch(e){}$('#count').textContent=Object.values(cart).reduce((a,b)=>a+b,0)};
const photo=(src,icon,label)=>`<div class="photo">${src?`<img src="${src}" alt="${label}">`:`<span aria-hidden="true">${icon}</span><small>Photo: ${label}</small>`}</div>`;
const sec=(h,body)=>`<section class="w"><h2>${h}</h2>${body}</section>`;
const tiles=a=>`<div class="grid">${a.map(x=>`<div class="card pad"><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join('')}</div>`;
const cards=a=>`<div class="grid">${a.map(p=>`<article class="card">${photo(p.img,p.icon,p.name)}<div class="pad"><span class="tag">${p.status}</span><h3>${p.name}</h3><p>${p.short}</p><p>Size: ${tba(p.size)}<br>Price: ${money(p.price)}</p><a class="btn alt" href="#product-${p.id}">View details</a> <button class="btn" data-add="${p.id}">${p.status=='Available'?'Order now':'Add to enquiry'}</button></div></article>`).join('')}</div>`;
const vm=tiles([['🌱 Our vision','A strong local lemon economy in Resunga that creates value for farmers, the community and customers.'],['🎯 Our mission','To develop lemon cultivation with local participation and explore quality lemon-based products.']]);
const journey=tiles([['🌳 1. Grow','Cultivate lemon trees with care in local gardens.'],['🧺 2. Harvest','Pick and sort the fruit.'],['🫙 3. Add value','Explore juice, pickle, dried slices and more.'],['🤝 4. Reach people','Share products with customers once they are ready.']]);
const pages={
home:()=>`<section class="w split"><div><h1>Growing Local Potential. Creating Value from Lemons.</h1><p>A lemon farming initiative in Resunga Municipality, Gulmi, working to develop cultivation and explore new lemon products.</p><a class="btn" href="#products">Explore our products</a> <a class="btn alt" href="#about">Discover our project</a></div>${photo(CONFIG.heroImg,'🌳🍋🌳','lemon orchard in Resunga')}</section>
${sec('From tree to table',journey)}
<section class="w split">${photo(CONFIG.orchardImg,'👩‍🌾🍋','farmers in a lemon garden')}<div><h2>About the project</h2><p>We are a locally focused agricultural initiative. Our work starts with the lemon tree and looks ahead to products that can add value close to home.</p><a href="#about">Read about the project</a></div></section>
${sec('Featured lemon products',cards(P.slice(0,3)))}${sec('Vision and mission',vm)}
${sec('Why Resunga lemons?',tiles([['📍 Local identity','Rooted in Resunga, Gulmi.'],['✅ Quality focus','Quality is one of our core values.'],['🔎 Open information','We say clearly what is ready and what is still planned.']]))}
${sec('Project highlights and community',tiles([['🍋 Six product ideas','From fresh lemons to peel products.'],['👥 Five team roles','Farm, quality, sales, finance and coordination.'],['🏘️ Community growth','We aim to involve local people and support agricultural development.']]))}
<section class="band"><div class="w"><h2>Interested in Resunga lemons?</h2><p>Tell us which products you would like. An enquiry is not a confirmed order.</p><a class="btn" href="#order">Send an enquiry</a> <a class="btn alt" href="#contact">Contact us</a></div></section>`,
about:()=>sec('About us',`<div class="split"><div><p>Resunga Lemon Project is an agricultural initiative based in <b>Resunga Municipality, Gulmi, Nepal</b>.</p><h3>Background</h3><p>The project looks at the local potential of lemon farming and how lemons could become value-added products. It is at an early stage.</p></div>${photo('images/about.jpg','⛰️🌳','hills and farmland of Gulmi')}</div>`)+sec('Vision and mission',vm)+sec('Our objectives',`<ul><li>Develop lemon cultivation.</li><li>Support agricultural development locally.</li><li>Explore lemon-based value-added products.</li><li>Encourage local participation.</li></ul>`)+sec('Core values',tiles([['Local participation','Local people take part.'],['Quality','Care from farm to product.'],['Transparency','Honest, clear information.'],['Sustainability','Look after land for the long term.'],['Innovation','Try better ways and new products.'],['Customer trust','Promise only what we can deliver.']]))+sec('Responsible farming',`<p>We are committed to caring for soil and water, using farm inputs responsibly and keeping clear records. We do not currently claim any organic or food-safety certification.</p>`),
team:()=>sec('Our team',`<p>Proposed team structure. Names and biographies will be added once confirmed.</p><div class="grid">${TEAM.map(t=>`<article class="card">${photo(t[2],'👤',t[0])}<div class="pad"><h3>${t[0]}</h3><b>[Full name]</b><p>[Short biography]</p><p>Responsibilities: ${t[1]}</p></div></article>`).join('')}</div>`),
products:()=>sec('Our products',`<p>These are product ideas. None is confirmed for sale until marked “Available”.</p><input id="q" type="search" placeholder="Search products" aria-label="Search products"><select id="f" aria-label="Filter by status"><option value="">All statuses</option><option>Under development</option><option>Available</option></select><div id="list">${cards(P)}</div>`),
order:()=>{const rows=P.filter(p=>cart[p.id]),known=rows.every(p=>p.price!=null),sub=rows.reduce((s,p)=>s+(p.price||0)*cart[p.id],0);
return sec('Purchase / order',rows.length?`<div class="scroll"><table><tr><th>Product</th><th>Quantity</th><th>Unit price</th><th>Subtotal</th><th></th></tr>${rows.map(p=>`<tr><td>${p.name}</td><td><input type="number" min="1" max="999" value="${cart[p.id]}" data-qty="${p.id}" aria-label="Quantity of ${p.name}"></td><td>${money(p.price)}</td><td>${p.price==null?'To be confirmed':'NPR '+p.price*cart[p.id]}</td><td><button class="btn alt" data-del="${p.id}">Remove</button></td></tr>`).join('')}</table></div><p>Delivery charge: ${CONFIG.delivery==null?'To be confirmed':'NPR '+CONFIG.delivery}<br><b>Total: ${known&&CONFIG.delivery!=null?'NPR '+(sub+CONFIG.delivery):'To be confirmed'}</b></p><form id="of" novalidate><h3>Your details</h3><label>Name<input name="name"></label><label>Phone number<input name="phone" type="tel"></label><label>Delivery address<textarea name="address"></textarea></label><label>Additional instructions (optional)<textarea name="notes"></textarea></label><p class="err" role="alert"></p><button type="submit" class="btn">Submit order enquiry</button></form><div id="out"></div>`:`<p>Your cart is empty.</p><a class="btn" href="#products">Browse products</a>`)},
contact:()=>sec('Contact us',`<div class="split"><div><p>📞 Phone: ${tba(CONFIG.phone)}<br>💬 WhatsApp: ${tba(CONFIG.whatsapp)}<br>✉️ Email: ${tba(CONFIG.email)}<br>🔗 Social media: ${tba(CONFIG.social)}<br>📍 Resunga Municipality, Gulmi, Nepal</p><a href="https://www.google.com/maps/search/?api=1&query=Resunga+Municipality+Gulmi+Nepal" target="_blank" rel="noopener">View the municipality on Google Maps</a></div><form id="cf" novalidate><label>Name<input name="name"></label><label>Phone or email<input name="phone"></label><label>Message<textarea name="notes"></textarea></label><p class="err" role="alert"></p><button type="submit" class="btn">Send message</button><div id="out"></div></form></div>`)
};
function render(){const h=location.hash.slice(1)||'home',p=P.find(x=>'product-'+x.id==h),key=pages[h]?h:'home';
$('#app').dataset.page=p?'product':key;
$('#app').innerHTML=p?sec(p.name,`<div class="split">${photo(p.img,p.icon,p.name)}<div><span class="tag">${p.status}</span><p>${p.short} ${p.detail}</p><p>Price: ${money(p.price)}<br>Net quantity: ${tba(p.size)}<br>Ingredients: ${tba(p.ingredients)}<br>Packaging: ${tba(p.packaging)}<br>Storage: ${tba(p.storage)}</p><button class="btn" data-add="${p.id}">${p.status=='Available'?'Order now':'Add to enquiry'}</button></div></div>`)+sec('Related products',cards(P.filter(x=>x!=p).slice(0,3))):pages[key]();
document.querySelectorAll('nav a').forEach(a=>a.hash=='#'+(p?'products':key)?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
$('#nav').classList.remove('open');$('#menu').setAttribute('aria-expanded',false);save();scrollTo(0,0)}
document.addEventListener('click',e=>{const t=e.target,d=t.dataset;
const menu=t.closest('#menu');
if(menu){const open=$('#nav').classList.toggle('open');menu.setAttribute('aria-expanded',String(open))}
if(d.add){cart[d.add]=(cart[d.add]||0)+1;save();t.textContent='Added ✓'}
if(d.del){delete cart[d.del];render()}
if(t.closest('#nav a')){$('#nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false')}});
document.addEventListener('keydown',e=>{
if(e.key==='Escape'&&$('#nav').classList.contains('open')){$('#nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false');$('#menu').focus()}
});
document.addEventListener('input',e=>{if(e.target.id=='q'||e.target.id=='f'){const q=$('#q').value.toLowerCase(),f=$('#f').value,r=P.filter(p=>p.name.toLowerCase().includes(q)&&(!f||p.status==f));$('#list').innerHTML=r.length?cards(r):'<p>No products match. Clear the search or choose “All statuses”.</p>'}});
document.addEventListener('change',e=>{const id=e.target.dataset.qty;if(id){cart[id]=Math.min(999,Math.max(1,parseInt(e.target.value)||1));render()}});
document.addEventListener('submit',async e=>{
  e.preventDefault();
  const f=e.target,v=Object.fromEntries(new FormData(f)),order=f.id=='of',err=f.querySelector('.err'),submit=f.querySelector('[type="submit"]');
  const bad=!v.name.trim()?'Enter your name.':(order?!/^\+?[\d\s-]{7,15}$/.test(v.phone.trim()):!v.phone.trim())?'Enter a valid phone number'+(order?'.':' or email.'):order&&!v.address.trim()?'Enter your delivery address.':!order&&!v.notes.trim()?'Write your message.':'';
  err.textContent=bad;
  if(bad)return;

  const msg=`${order?'Order enquiry':'Message'} for Resunga Lemon Project\n${order?P.filter(p=>cart[p.id]).map(p=>`- ${p.name} x ${cart[p.id]}`).join('\n')+'\n':''}Name: ${v.name}\nContact: ${v.phone}${order?'\nAddress: '+v.address:''}\n${v.notes}`;
  const subject=order?'Resunga Lemon order enquiry':'Message for Resunga Lemon Project';
  submit.disabled=true;
  submit.textContent='Sending...';
  err.textContent='';

  const payload=new FormData();
  payload.append('name',v.name);
  payload.append('contact',v.phone);
  payload.append('message',msg);
  if(order)payload.append('address',v.address);
  payload.append('_subject',subject);
  payload.append('_template','table');
  payload.append('_captcha','false');

  try{
    const response=await fetch(`https://formsubmit.co/ajax/${CONFIG.email}`,{method:'POST',body:payload,headers:{'Accept':'application/json'}});
    const result=await response.json();
    if(!response.ok||result.success!==true)throw new Error(result.message||'The email service could not send the form.');
    const whatsappUrl=`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
    $('#out').innerHTML=`<h3>Request sent</h3><p>Thank you, ${v.name}. Your ${order?'order enquiry':'message'} was submitted successfully by email.</p><a class="btn" target="_blank" rel="noopener" href="${whatsappUrl}">Also send on WhatsApp</a>`;
    f.reset();
  }catch(error){
    err.textContent=error.message||'Could not send the request. Please try again.';
  }finally{
    submit.disabled=false;
    submit.textContent=order?'Submit order enquiry':'Send message';
  }
});
addEventListener('hashchange',render);render();
