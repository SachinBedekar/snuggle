(function(){
  var P=null;try{P=JSON.parse(localStorage.getItem('snugglePet')||'null')}catch(e){}
  var st=document.getElementById('petStart');
  if(st){var inp=document.getElementById('ps-name');
    if(P&&P.name){inp.value=String(P.name).slice(0,24);st.querySelector('button').textContent='Open the groom plan';st.querySelector('small').textContent='Welcome back. The plan you built is saved on this device.'}
    st.addEventListener('submit',function(e){e.preventDefault();var n=inp.value.trim().slice(0,24);try{if(!(P&&P.name&&P.name===n))localStorage.setItem('snuggleDraft',JSON.stringify({name:n}))}catch(x){}location.href='my-pet.html'})}
  if(P&&P.name&&!document.getElementById('planApp')){var h=document.querySelector('header.nav');if(h){var r=document.createElement('a');r.className='petrib';r.href='my-pet.html';r.textContent=String(P.name).slice(0,24)+"'s groom plan is saved. Open it";h.parentNode.insertBefore(r,h.nextSibling)}}
  var f=document.getElementById('bookForm'),g=function(i){return document.getElementById(i)};
  if(f){try{var qn=new URLSearchParams(location.search).get('name');if(qn)g('f-pet').value=qn.slice(0,24);var qp=new URLSearchParams(location.search).get('pet');if(qp==='Rabbit')g('pet-rabbit').checked=true;if(qp==='Other')g('pet-other').checked=true}catch(e){}
    if(P&&!location.search){try{if(P.name)g('f-pet').value=String(P.name).slice(0,24);var sp={Dog:'pet-dog',Cat:'pet-cat',Rabbit:'pet-rabbit',Other:'pet-other'}[P.species];if(sp)g(sp).checked=true;
      if(P.species==='Dog'&&/^[SML]$/.test(P.size||''))g('size-'+P.size.toLowerCase()).checked=true;if(P.breed&&String(P.breed).indexOf('Other')!==0&&(P.species==='Dog'||P.species==='Cat'))g('f-breed').value=String(P.breed).slice(0,40);
      if(P.ids&&P.ids.length){Array.prototype.forEach.call(f.querySelectorAll('input[name=svc]'),function(c){c.checked=false});P.ids.forEach(function(id){var c=/^svc-[a-z]+$/.test(id)&&g(id);if(c)c.checked=true})}}catch(e){}}
    f.dispatchEvent(new Event('change',{bubbles:true}))}
})();
