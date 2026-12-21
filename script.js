// ----- Products (edit names, prices and images here) -----
const products = [
  { id: 1, name: 'Burgundy Oversized Hoodie',   price: 59, category: 'hoodies', image: 'images/hoodie1.png' },
  { id: 2, name: 'Navy & Cream Zipper Hoodie',  price: 69, category: 'zipper',  image: 'images/hoodie2.png' },
  { id: 3, name: 'Chenille Embroidered Hoodie', price: 75, category: 'hoodies', image: 'images/hoodie3.png' },
  { id: 4, name: 'Red Hoodie for Men',          price: 55, category: 'hoodies', image: 'images/hoodie4.png' }
];

// ----- Page switching (5 pages in one file) -----
const pageIds = ['home', 'shop', 'guide', 'about', 'contact'];

function showPage() {
  let id = location.hash.replace('#', '');
  if (!pageIds.includes(id)) id = 'home';
  document.querySelectorAll('.page').forEach(p => p.classList.toggle('active', p.id === id));
  document.querySelectorAll('nav ul a').forEach(a => a.classList.toggle('active', a.dataset.page === id));
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', showPage);
showPage();

// ----- Cart (saved in the browser) -----
function getCart() {
  try { return JSON.parse(localStorage.getItem('cart')) || []; } catch { return []; }
}
function updateCartCount() {
  document.getElementById('cartCount').textContent = getCart().length;
}
function addToCart(product) {
  const cart = getCart();
  cart.push(product);
  try { localStorage.setItem('cart', JSON.stringify(cart)); } catch {}
  updateCartCount();
}
updateCartCount();

// ----- Product cards -----
function card(p) {
  const el = document.createElement('article');
  el.className = 'product';
  el.innerHTML = `
    <img src="${p.image}" alt="${p.name}" loading="lazy">
    <div class="info">
      <h3>${p.name}</h3>
      <span class="price">$${p.price}</span>
      <button class="btn">Add to cart</button>
    </div>`;
  el.querySelector('button').addEventListener('click', e => {
    addToCart(p);
    e.target.textContent = 'Added';
    setTimeout(() => (e.target.textContent = 'Add to cart'), 1200);
  });
  return el;
}

function showProducts(target, category = 'all', limit) {
  const box = document.getElementById(target);
  let list = category === 'all' ? products : products.filter(p => p.category === category);
  if (limit) list = list.slice(0, limit);
  box.innerHTML = '';
  list.forEach(p => box.appendChild(card(p)));
}

showProducts('featured', 'all', 3);
showProducts('shopGrid', 'all');

document.querySelectorAll('.filters button').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filters button').forEach(b => b.classList.remove('on'));
    btn.classList.add('on');
    showProducts('shopGrid', btn.dataset.cat);
  });
});

// ----- Contact form -----
const form = document.getElementById('contactForm');
form.addEventListener('submit', e => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  let saved = [];
  try { saved = JSON.parse(localStorage.getItem('messages')) || []; } catch {}
  saved.push({ ...data, date: new Date().toISOString() });
  try { localStorage.setItem('messages', JSON.stringify(saved)); } catch {}
  document.getElementById('formMsg').textContent = 'Thank you! Your message was sent.';
  form.reset();
});