/* Polli Broaster y Arroz · app.js
   Datos e imágenes: js/config.js (SITE, SITE_IMAGES). Aquí solo está la lógica. */
const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
const money=n=>'$'+String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const ST=SITE.settings,II=SITE_IMAGES,TM=(SITE.testimonials||[]).filter(t=>t.published);
const CATS=SITE.categories.filter(c=>c.visible!==false).sort((a,b)=>a.order-b.order);
const P=[],PM={};
SITE.products.forEach(x=>{if(!CATS.some(c=>c.id===x.category))return;const v=x.variants&&x.variants.length?x.variants.map(a=>[a.label,a.price]):null,p=Object.assign({},x,{vars:v,price:v?v[0][1]:x.price});P.push(p);PM[p.id]=p});
const CN=id=>(CATS.find(c=>c.id===id)||{}).name||'';
/* Imagen con placeholder: si la ruta falla se queda el recuadro con el nombre de la categoría */
const im=(s,alt,cls,l)=>'<span class="im '+cls+'" data-l="'+esc(l||'Foto pendiente')+'">'+(s?'<img src="'+esc(s)+'" alt="'+esc(alt)+'" loading="lazy" decoding="async">':'')+'</span>';
addEventListener('load',e=>{if(e.target.tagName==='IMG'&&e.target.parentNode)e.target.parentNode.classList.add('ok')},true);
addEventListener('error',e=>{if(e.target.tagName==='IMG')e.target.remove()},true);
$('#hd').srcset=II.hero.desktop;$('#hi').src=II.hero.mobile;$('#lm').src=II.mark;$('#lf').src=II.logo;

const from=p=>(p.vars?'Desde ':'')+money(p.vars?Math.min(...p.vars.map(a=>a[1])):p.price);
const tag=p=>p.available===false?'<span class="tag off">Agotado</span>':p.badge?'<span class="tag">'+esc(p.badge)+'</span>':'';
const card=(p,f)=>'<article class="pc'+(f?' fv':'')+(p.available===false?' off':'')+'" data-p="'+p.id+'" tabindex="0">'+(MENU_IMAGES?im(p.image,p.name,'pi',CN(p.category)):'')+'<div class="pb">'+tag(p)+'<h3 class="pn">'+esc(p.name)+'</h3>'+(p.description?'<p class="pd">'+esc(p.description)+'</p>':'')+'<div class="pr"><b class="pp">'+from(p)+'</b>'+(p.available===false?'':'<button class="ad" data-a="'+p.id+'" aria-label="Agregar '+esc(p.name)+'">+</button>')+'</div></div></article>';
let cat='all',qy='',cur,vi=-1,qn=1;
function menu(){
 $('#tabs').innerHTML=[['all','Todo']].concat(CATS.map(c=>[c.id,c.name])).map(t=>'<button class="tab'+(t[0]===cat?' on':'')+'" data-t="'+t[0]+'" aria-pressed="'+(t[0]===cat)+'">'+esc(t[1])+'</button>').join('');
 const h=CATS.filter(c=>cat==='all'||c.id===cat).map(c=>{const L=P.filter(p=>p.category===c.id&&(!qy||norm(p.name+' '+p.description).includes(norm(qy))));return L.length?'<div class="cg" id="cat-'+c.id+'"><h3>'+esc(c.name)+'</h3>'+(c.description?'<p class="cd">'+esc(c.description)+'</p>':'')+'<div class="pl">'+L.map(p=>card(p)).join('')+'</div></div>':''}).join('');
 $('#plist').innerHTML=h||'<p class="empty">No encontramos productos con esa búsqueda. Prueba con otra palabra.</p>';
}
$('#cats').innerHTML=CATS.map((c,i)=>'<button class="cc'+(i?'':' big')+'" data-c="'+c.id+'">'+im(II.categories[c.id],c.name,'cim',c.name)+'<span class="cl"><b>'+esc(c.name)+'</b>'+(c.description?'<small>'+esc(c.description)+'</small>':'')+'</span></button>').join('');
const F=P.filter(p=>p.featured);$('#feat').innerHTML=F.map(p=>card(p,1)).join('');$('#fs').hidden=!F.length;
$('#ab').textContent=ST.about;$('#fd').textContent=ST.about;$('#yr').textContent=new Date().getFullYear();
const G=II.gallery||[];$('#gal').innerHTML=G.map((g,i)=>'<button class="gi" data-g="'+i+'" aria-label="Ampliar foto: '+esc(g.alt||'')+'">'+im(g.src,g.alt||'','gm',g.alt||'')+'</button>').join('');$('#gs').hidden=!G.length;
$('#tms').hidden=!TM.length;$('#tm').innerHTML=TM.map(t=>'<blockquote class="tq"><p>'+esc(t.text)+'</p><footer>'+'★'.repeat(t.rating||5)+' '+esc(t.name)+'</footer></blockquote>').join('');
const dg=ST.phone.replace(/\D/g,''),mapq=ST.map||'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(ST.address);
const ln=(h,t,x)=>'<a href="'+h+'"'+(x?' target="_blank" rel="noopener"':'')+'>'+t+'</a>';
$('#ci').innerHTML=[['WhatsApp y domicilios',ln('https://wa.me/'+ST.wa,esc(ST.phone),1)],['Teléfono',ln('tel:+57'+dg,esc(ST.phone))],['Dirección',ln(mapq,esc(ST.address),1)],ST.hours&&['Horarios',esc(ST.hours)]].concat(Object.keys(ST.social).map(k=>[k,ln(ST.social[k],esc(ST.social[k]),1)])).filter(Boolean).map(r=>'<li><b>'+r[0]+'</b>'+r[1]+'</li>').join('');
$('#ftx').innerHTML=ln(mapq,esc(ST.address),1)+'<br>'+ln('https://wa.me/'+ST.wa,'WhatsApp '+esc(ST.phone),1)+Object.keys(ST.social).map(k=>'<br>'+ln(ST.social[k],esc(k),1)).join('');
$('#dv').innerHTML=ST.deliv.map((d,i)=>'<label class="op"><input type="radio" name="dl" value="'+d.id+'"'+(i?'':' checked')+'> '+d.label+'</label>').join('');
$('#pay').textContent=ST.pay.length?'Métodos de pago: '+ST.pay.join(', ')+'. ':'Esta página no procesa pagos.';
const go=id=>{const e=document.getElementById(id);if(e)e.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'})};
const ovl=id=>{$(id).hidden=false};
const closeAll=()=>{$$('.ov').forEach(o=>o.hidden=true)};
let toastT;function toast(t){const e=$('#ts');e.textContent=t;e.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove('on'),1800)}
let cart={};try{cart=JSON.parse(localStorage.getItem('pb2_cart')||'{}')||{}}catch(e){}
const save=()=>{try{localStorage.setItem('pb2_cart',JSON.stringify(cart))}catch(e){}};
function line(k){const l=cart[k],p=l&&PM[l.id];if(!p||p.available===false)return null;const v=l.v>=0&&p.vars?p.vars[l.v]:null;return{k:k,p:p,q:l.q,name:p.name+(v?' ('+v[0]+')':''),pr:v?v[1]:p.price}}
const lines=()=>Object.keys(cart).map(line).filter(Boolean);
const total=L=>L.reduce((a,l)=>a+l.q*l.pr,0);
function add(id,v,n){n=n||1;const k=id+'|'+v;cart[k]=cart[k]||{id:id,v:v,q:0};cart[k].q+=n;save();paint();toast('Agregado al carrito');const b=$('#bn');b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump')}
function chg(k,d){cart[k].q+=d;if(cart[k].q<1)delete cart[k];save();paint()}
function paint(){
 Object.keys(cart).forEach(k=>{if(!line(k))delete cart[k]});
 const L=lines(),n=L.reduce((a,l)=>a+l.q,0),t=total(L);
 $('#bn').textContent=n;$('#fc').hidden=!n;$('#fcn').textContent=n+(n==1?' producto':' productos');$('#fct').textContent=money(t);
 $('#cl').innerHTML=L.length?'<div class="tb"><span class="th">Producto</span><span class="th">Cant.</span><span class="th">Precio</span><span class="th">Subtotal</span>'+L.map(l=>'<span>'+l.name+'</span><span class="qt"><button data-m="'+l.k+'" data-d="-1" aria-label="Quitar uno">−</button>'+l.q+'<button data-m="'+l.k+'" data-d="1" aria-label="Agregar uno">+</button><button class="rm" data-m="'+l.k+'" data-d="-99" aria-label="Eliminar '+l.name+'">×</button></span><span>'+money(l.pr)+'</span><b>'+money(l.q*l.pr)+'</b>').join('')+'</div>':'<p class="pd">Tu carrito está vacío. Explora el menú y agrega lo que se te antoje.</p>';
 $('#ctt').textContent=money(t);$('#t1').hidden=$('#vc').hidden=$('#n1').hidden=!L.length;
 if(!L.length&&!$('#s1').hidden===false)step(1);
}
const dl=()=>($('input[name=dl]:checked')||{}).value;
const dsel=()=>ST.deliv.find(x=>x.id===dl())||ST.deliv[0];
function valid(){if(!$('#fn').value.trim()){toast('Escribe tu nombre');return 0}if($('#fp').value.replace(/\D/g,'').length<7){toast('Escribe un teléfono válido');return 0}if(dsel().addr&&!$('#fa').value.trim()){toast('Escribe la dirección de entrega');return 0}return 1}
function step(n){if(n===3&&!valid())return;[1,2,3].forEach(i=>$('#s'+i).hidden=i!==n);$('#cth').textContent=['','Tu pedido','Tus datos','Confirmación'][n];$('#stp').textContent='Paso '+n+' de 3';$('#fw').hidden=!dsel().addr;if(n===3)sum()}
function sum(){
 const L=lines(),d=dsel(),t=total(L),o=$('#fo').value.trim();
 $('#sm').innerHTML='<p class="pd"><b>'+esc($('#fn').value.trim())+'</b><br>'+esc($('#fp').value.trim())+'<br>'+d.label+(d.addr?': '+esc($('#fa').value.trim()):'')+(o?'<br>Observaciones: '+esc(o):'')+'</p>'+L.map(l=>'<div class="ln"><span>'+l.q+' x '+l.name+'</span><b>'+money(l.q*l.pr)+'</b></div>').join('');
 $('#st').textContent=money(t);
 const m=['Hola, quiero hacer un pedido en '+ST.name+':','','*Nombre:* '+$('#fn').value.trim(),'*Teléfono:* '+$('#fp').value.trim(),'*Entrega:* '+d.label+(d.addr?' - '+$('#fa').value.trim():''),'','*Pedido:*'].concat(L.map(l=>'• '+l.q+' x '+l.name+' = '+money(l.q*l.pr)),['','*Observaciones:* '+(o||'Ninguna'),'*Total:* '+money(t)]).join('\n');
 $('#wa').href='https://wa.me/'+ST.wa+'?text='+encodeURIComponent(m);
}
function openCart(){step(1);ovl('#ov-c')}
const mprice=()=>{const e=$('#mp');if(!e)return;const pr=cur.vars?(vi>=0?cur.vars[vi][1]:0):cur.price;e.textContent=pr?money(pr*qn):''};
function openP(id){const p=PM[id];cur=p;vi=-1;qn=1;
 $('#md').innerHTML=(MENU_IMAGES?im(p.image,p.name,'mi',CN(p.category)):'')+'<div class="mb">'+tag(p)+'<h3>'+esc(p.name)+'</h3>'+(p.description?'<p class="pd">'+esc(p.description)+'</p>':'')+(p.vars?'<div class="vs" role="radiogroup" aria-label="Presentación">'+p.vars.map((a,i)=>'<button class="vr" role="radio" aria-checked="false" data-vi="'+i+'">'+esc(a[0])+'<b>'+money(a[1])+'</b></button>').join('')+'</div><p class="hint" id="vh">Elige una presentación para continuar.</p>':'<div class="pp big">'+money(p.price)+'</div>')+(p.available===false?'':'<div class="qr"><div class="qt"><button data-q="-1" aria-label="Menos unidades">−</button><span id="qn">1</span><button data-q="1" aria-label="Más unidades">+</button></div><button class="bp" id="ma"'+(p.vars?' disabled':'')+'>Agregar <span id="mp"></span></button></div>')+'</div>';
 mprice();ovl('#ov-p')}
function openG(i){const g=G[i];$('#md').innerHTML='<img class="mi" alt="'+esc(g.alt||'')+'" src="'+esc(g.src)+'">';ovl('#ov-p')}
document.addEventListener('click',e=>{
 const q=s=>e.target.closest(s);let n;
 if(e.target.classList.contains('ov')||q('[data-x]'))closeAll();
 else if(n=q('[data-go]')){e.preventDefault();closeAll();go(n.dataset.go)}
 else if(n=q('[data-oc]'))openCart();
 else if(n=q('[data-s]'))step(+n.dataset.s);
 else if(n=q('[data-m]'))chg(n.dataset.m,+n.dataset.d);
 else if(n=q('[data-t]')){cat=n.dataset.t;menu()}
 else if(n=q('[data-c]')){cat='all';qy='';$('#sq').value='';menu();go('cat-'+n.dataset.c)}
 else if(n=q('[data-a]')){const p=PM[n.dataset.a];p.vars?openP(p.id):add(p.id,-1)}
 else if(n=q('[data-vi]')){vi=+n.dataset.vi;$$('.vr').forEach((b,i)=>{b.classList.toggle('on',i===vi);b.setAttribute('aria-checked',i===vi)});$('#ma').disabled=false;$('#vh').hidden=true;mprice()}
 else if(n=q('[data-q]')){qn=Math.max(1,Math.min(20,qn+ +n.dataset.q));$('#qn').textContent=qn;mprice()}
 else if(q('#ma')){add(cur.id,cur.vars?vi:-1,qn);closeAll()}
 else if(q('#vc')){cart={};save();paint()}
 else if(n=q('[data-g]'))openG(+n.dataset.g);
 else if(n=q('[data-p]'))openP(n.dataset.p);
});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.dataset&&e.target.dataset.p)openP(e.target.dataset.p);if(e.key==='Escape')closeAll()});
document.addEventListener('change',e=>{if(e.target.name==='dl')$('#fw').hidden=!dsel().addr});
$('#sq').oninput=e=>{qy=e.target.value.trim();menu()};
$('#hp').onclick=()=>lines().length?openCart():go('menu');
['fn','fp','fa'].forEach(i=>{try{$('#'+i).value=localStorage.getItem('pb2_'+i)||''}catch(e){}$('#'+i).oninput=()=>{try{localStorage.setItem('pb2_'+i,$('#'+i).value)}catch(e){}}});
menu();paint();
{e.preventDefault();closeAll();go(n.dataset.go)}
 else if(n=q('[data-oc]'))openCart();
 else if(n=q('[data-s]'))step(+n.dataset.s);
 else if(n=q('[data-m]'))chg(n.dataset.m,+n.dataset.d);
 else if(n=q('[data-t]')){cat=n.dataset.t;menu()}
 else if(n=q('[data-c]')){cat='all';qy='';$('#sq').value='';menu();go('cat-'+n.dataset.c)}
 else if(n=q('[data-a]')){const p=PM[n.dataset.a];p.vars?openP(p.id):add(p.id,-1)}
 else if(n=q('[data-vi]')){vi=+n.dataset.vi;$$('.vr').forEach((b,i)=>{b.classList.toggle('on',i===vi);b.setAttribute('aria-checked',i===vi)});$('#ma').disabled=false;$('#vh').hidden=true;mprice()}
 else if(n=q('[data-q]')){qn=Math.max(1,Math.min(20,qn+ +n.dataset.q));$('#qn').textContent=qn;mprice()}
 else if(q('#ma')){add(cur.id,cur.vars?vi:-1,qn);closeAll()}
 else if(q('#vc')){cart={};save();paint()}
 else if(n=q('[data-g]'))openG(+n.dataset.g);
 else if(n=q('[data-p]'))openP(n.dataset.p);
});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.dataset&&e.target.dataset.p)openP(e.target.dataset.p);if(e.key==='Escape')closeAll()});
document.addEventListener('change',e=>{if(e.target.name==='dl')$('#fw').hidden=!dsel().addr});
$('#sq').oninput=e=>{qy=e.target.value.trim();menu()};
$('#hp').onclick=()=>lines().length?openCart():go('menu');
['fn','fp','fa'].forEach(i=>{try{$('#'+i).value=localStorage.getItem('pb2_'+i)||''}catch(e){}$('#'+i).oninput=()=>{try{localStorage.setItem('pb2_'+i,$('#'+i).value)}catch(e){}}});
menu();paint();
