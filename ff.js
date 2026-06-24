/* Flash Force — shared behaviour for both pages.
   Loaded at end of <body>, after each page's own scripts.
   Attaches the info-button accordion and the header brand dropdown. */

// info buttons — accordion: opening one closes the others
document.querySelectorAll('.info-btn').forEach(function(btn){
  btn.addEventListener('click',function(){
    var body=btn.closest('.panel').querySelector('.info-body');
    if(!body) return;
    var willOpen=!body.classList.contains('open');
    document.querySelectorAll('.info-body.open').forEach(function(b){b.classList.remove('open');});
    document.querySelectorAll('.info-btn.active').forEach(function(b){b.classList.remove('active');});
    if(willOpen){ body.classList.add('open'); btn.classList.add('active'); }
  });
});

// header brand dropdown (mode switcher)
(function(){
  var menu=document.getElementById('brandMenu'); if(!menu) return;
  var btn=menu.querySelector('.brand-trigger'), pop=menu.querySelector('.brand-pop');
  function open(o){ pop.classList.toggle('open',o); btn.setAttribute('aria-expanded',o?'true':'false'); }
  btn.addEventListener('click',function(e){ e.stopPropagation(); open(!pop.classList.contains('open')); });
  document.addEventListener('click',function(e){ if(!menu.contains(e.target)) open(false); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape') open(false); });
})();

// unified tap bounce — add .tap to any pressed button so the press animation
// (ff.css @keyframes tap) is identical on every button across both pages.
// Skips the header logo (.brand-trigger) and built-in-program rows (.bp),
// which have their own feedback.
document.addEventListener('pointerdown',function(e){
  if(e.button>0) return;
  var b=e.target.closest('button'); if(!b||b.disabled) return;
  if(b.matches('.brand-trigger,.bp')) return;
  b.classList.remove('tap'); void b.offsetWidth; b.classList.add('tap');
});
document.addEventListener('animationend',function(e){
  if(e.animationName==='tap') e.target.classList.remove('tap');
});
