// app.js - UI helpers
document.addEventListener('DOMContentLoaded', ()=>{
  const sb = document.getElementById('sidebar');
  const menuBtn = document.getElementById('menuBtn');
  const menuBtn2 = document.getElementById('menuBtn2');
  const sb2 = document.getElementById('sidebar2') || sb;
  const searchRow = document.getElementById('searchRow');
  const searchToggle = document.getElementById('searchToggle');
  if(menuBtn) menuBtn.addEventListener('click', ()=>{ sb.classList.toggle('open'); });
  if(menuBtn2) menuBtn2.addEventListener('click', ()=>{ sb2.classList.toggle('open'); });
  if(searchToggle) searchToggle.addEventListener('click', ()=>{ searchRow.classList.toggle('visible'); });
  // simple product grid placeholder (keeps static)
  const grid = document.getElementById('productGrid');
  if(grid){
    // keeps existing cards; no-op for now
  }
  // close sidebar on outside click
  document.addEventListener('click', (e)=>{
    if(!e.target.closest('.sidebar') && !e.target.closest('.hamburger')){
      if(sb && sb.classList.contains('open')) sb.classList.remove('open');
    }
  });
});
