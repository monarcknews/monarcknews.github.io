const btns=document.querySelectorAll('.filters button'),cards=document.querySelectorAll('.card[data-cat]');
function filter(cat){btns.forEach(b=>b.classList.toggle('on',b.dataset.f===cat));
 cards.forEach(c=>c.classList.toggle('hidden',cat!=='tudo'&&!c.dataset.cat.split(' ').includes(cat)));}
btns.forEach(b=>b.onclick=()=>filter(b.dataset.f));
const h=decodeURIComponent(location.hash.slice(1)).toLowerCase();
const map={'games':'games','informática':'informatica','informatica':'informatica','carro':'carro','casa':'casa'};
if(map[h])filter(map[h]);
document.getElementById('ano').textContent=new Date().getFullYear();
const zap=document.getElementById('zap');
if(zap)zap.href='https://wa.me/?text='+encodeURIComponent('Monarck Shop — ofertas garimpadas pra galera do canal: '+location.href);
