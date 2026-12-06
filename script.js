const btn=document.getElementById('lang');
function setLang(en){
  document.documentElement.lang=en?'en':'ar';
  document.documentElement.dir=en?'ltr':'rtl';
  document.querySelectorAll('[data-ar]').forEach(e=>{e.innerHTML=e.dataset[en?'en':'ar']});
  btn.textContent=en?'عربي':'EN';
  btn.setAttribute('aria-label',en?'التبديل للعربية':'Switch to English');
  try{localStorage.setItem('lang',en?'en':'ar')}catch(e){}
}
btn.addEventListener('click',()=>setLang(document.documentElement.lang!=='en'));
try{if(localStorage.getItem('lang')==='en')setLang(true)}catch(e){}

// work category filter
(function(){
  var tabs=[].slice.call(document.querySelectorAll('#work .tab'));
  if(!tabs.length) return;
  var tiles=[].slice.call(document.querySelectorAll('#work .tile'));
  tabs.forEach(function(t){
    t.addEventListener('click',function(){
      tabs.forEach(function(x){x.classList.toggle('is-on',x===t)});
      var f=t.getAttribute('data-filter');
      tiles.forEach(function(el){
        var on = (f==='all'||el.getAttribute('data-cat')===f);
        el.classList.toggle('hide',!on);
      });
    });
  });
})();
