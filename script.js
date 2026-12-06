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
