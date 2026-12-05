const btn=document.getElementById('lang');
btn.addEventListener('click',()=>{
  const toEn=document.documentElement.lang==='ar';
  document.documentElement.lang=toEn?'en':'ar';
  document.documentElement.dir=toEn?'ltr':'rtl';
  document.querySelectorAll('[data-ar]').forEach(e=>{e.innerHTML=e.dataset[toEn?'en':'ar']});
  btn.textContent=toEn?'عربي':'EN';
});
