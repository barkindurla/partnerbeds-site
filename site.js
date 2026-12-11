(function(){
var chart=document.querySelector('.chart');
if(chart){
var arcs=[].slice.call(chart.querySelectorAll('.arc'));
var dests=[].slice.call(chart.querySelectorAll('.dest'));
var pills=[].slice.call(document.querySelectorAll('.pill'));
var pinned=null;
function show(id){
chart.classList.add('has-active');
arcs.forEach(function(a){a.classList.toggle('on',a.getAttribute('data-dest')===id)});
dests.forEach(function(d){d.classList.toggle('on',d.getAttribute('data-dest')===id)});
pills.forEach(function(p){p.classList.toggle('on',p.getAttribute('data-dest')===id)});
}
function clear(){
if(pinned){show(pinned);return}
chart.classList.remove('has-active');
arcs.concat(dests,pills).forEach(function(n){n.classList.remove('on')});
}
function toggle(id){
pinned=(pinned===id)?null:id;
pills.forEach(function(p){p.setAttribute('aria-pressed',String(p.getAttribute('data-dest')===pinned))});
clear();
if(pinned) show(pinned);
}
pills.forEach(function(p){
var id=p.getAttribute('data-dest');
p.addEventListener('mouseenter',function(){show(id)});
p.addEventListener('mouseleave',clear);
p.addEventListener('focus',function(){show(id)});
p.addEventListener('blur',clear);
p.addEventListener('click',function(){toggle(id)});
});
dests.forEach(function(d){
var id=d.getAttribute('data-dest');
d.addEventListener('mouseenter',function(){show(id)});
d.addEventListener('mouseleave',clear);
d.addEventListener('click',function(){toggle(id)});
});
}
try{
var p=new URLSearchParams(location.search).get('dest');
if(p){var el=document.querySelector('.chip input[data-dest="'+p+'"]'); if(el){el.checked=true;}}
}catch(e){}
var ENDPOINT='https://formsubmit.co/ajax/barkin@partnerbeds.com';
[].slice.call(document.querySelectorAll('form[data-form]')).forEach(function(form){
var status=form.parentNode.querySelector('.form-status');
var btn=form.querySelector('button[type=submit]');
form.addEventListener('submit',function(ev){
ev.preventDefault();
if(!form.reportValidity()) return;
var hp=form.querySelector('[name="_honey"]');
if(hp && hp.value) return;
var data={};
var fd=new FormData(form);
fd.forEach(function(v,k){
if(k==='_honey') return;
if(data[k]!==undefined){data[k]=data[k]+', '+v;} else {data[k]=v;}
});
data['_subject']=form.getAttribute('data-subject');
data['_template']='table';
data['_captcha']='false';
var label=btn.textContent; btn.disabled=true; btn.textContent='Sending...';
status.className='form-status'; status.innerHTML='';
fetch(ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(data)})
.then(function(r){return r.json().catch(function(){return {};}).then(function(j){if(!r.ok||j.success==='false'||j.success===false){throw new Error('x');}return j;});})
.then(function(){
form.style.display='none';
status.className='form-status ok';
status.innerHTML='<strong>Thank you, we have your details.</strong>'+form.getAttribute('data-thanks');
status.scrollIntoView({behavior:'smooth',block:'center'});
})
.catch(function(){
btn.disabled=false; btn.textContent=label;
status.className='form-status err';
status.innerHTML='<strong>The form could not be sent.</strong>Please try again, or email us directly at <a href="mailto:sales@partnerbeds.com">sales@partnerbeds.com</a>.';
});
});
});
})();
