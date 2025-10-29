// vendor-script.js - connects to Firestore when firebase.js has config
import { db } from './firebase.js';
import { collection, addDoc, query, where, getDocs, deleteDoc, doc } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';

const form = document.getElementById('prodForm');
const list = document.getElementById('vendorList');

async function fetchProducts(uid){
  list.innerHTML = '<p class="muted">Loading…</p>';
  try {
    const q = query(collection(db, 'products'), where('vendorId', '==', uid));
    const snap = await getDocs(q);
    if (snap.empty) { list.innerHTML = '<p class="muted">No products yet.</p>'; return; }
    const nodes = [];
    snap.forEach(s=>{ const p = { id:s.id, ...s.data() }; nodes.push(`<div class="vendor-item"><strong>${escapeHtml(p.title)}</strong><div>₹${p.price}</div><div>${p.description||''}</div><button data-id="${p.id}" class="delBtn">Delete</button></div>`); });
    list.innerHTML = nodes.join('');
    document.querySelectorAll('.delBtn').forEach(b=>b.addEventListener('click', async e=>{ const id=e.target.dataset.id; if(!confirm('Delete?')) return; await deleteDoc(doc(db,'products',id)); fetchProducts(localStorage.getItem('vyana_uid')); }));
  } catch(err){ list.innerHTML = '<p class="muted">Failed to load.</p>'; console.error(err); }
}

function escapeHtml(s){ return String(s||'').replace(/[&<>"']/g, m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m])); }

if(document.getElementById('prodForm')){
  document.getElementById('prodForm').addEventListener('submit', async (e)=>{
    e.preventDefault();
    const uid = localStorage.getItem('vyana_uid');
    if(!uid){ alert('Set localStorage.setItem("vyana_uid","test-vendor-1") for quick test'); return; }
    const title = document.getElementById('p_title').value.trim();
    const price = parseFloat(document.getElementById('p_price').value) || 0;
    const image = document.getElementById('p_image').value.trim();
    const description = document.getElementById('p_desc').value.trim();
    try {
      await addDoc(collection(db,'products'), { title, price, image, description, vendorId: uid, createdAt: new Date().toISOString() });
      document.getElementById('prodForm').reset();
      fetchProducts(uid);
      alert('Product added');
    } catch(err){ alert('Add failed'); console.error(err); }
  });
  const uid = localStorage.getItem('vyana_uid');
  if(uid) fetchProducts(uid);
}
