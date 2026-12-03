(() => {
 'use strict';
 let initialized=false;
 window.initBartender=()=>{
  if(initialized||!document.querySelector('.hero'))return;
  initialized=true;
   const c=window.BARTENDER_CONFIG||{};
  const safeUrl=value=>{try{const u=new URL(value);return u.protocol==='https:'&&!u.username&&!u.password?u.href:'';}catch{return '';}};
  document.querySelectorAll('[data-checkout]').forEach(a=>{a.href=safeUrl(c.checkoutUrl)||'#configuracao-pendente';});
  document.querySelectorAll('[data-downsell]').forEach(a=>{a.href=safeUrl(c.downsellUrl)||'#configuracao-pendente';});
  document.addEventListener('click',e=>{
   const a=e.target.closest('[data-checkout],[data-downsell]');
   if(!a||a.getAttribute('href')!=='#configuracao-pendente')return;
   e.preventDefault();
   const isBuy=a.hasAttribute('data-checkout');
   document.getElementById('dialog-message').textContent=isBuy?'O link de compra do Bartender Rentável ainda não foi configurado. Esta pré-visualização não efetua pagamentos.':'O link para o Mapa dos Sabores e Substituições ainda não foi configurado.';
   document.getElementById('configuracao-pendente').showModal();
  });
 };
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',window.initBartender);else window.initBartender();
})();
