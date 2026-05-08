const menuData = [
  { name: "برجر لحم كلاسيك", desc: "لحم بقري صافي مع الجبنة", price: "120 ج.م", category: "food", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd" },
  { name: "بيتزا مارجريتا", desc: "صلصة طماطم، جبنة موزاريلا، ريحان", price: "90 ج.م", category: "food", image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3" },
  { name: "مكرونة وايت صوص", desc: "مكرونة بيني مع الفراخ والمشروم", price: "100 ج.م", category: "food", image: "https://images.unsplash.com/photo-1589308078055-eb3a3c1e7c9f" },
  { name: "موهيتو فراولة", desc: "نعناع، ليمون، صودا، سيرب فراولة", price: "45 ج.م", category: "cold-drinks", image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd" },
  { name: "آيس كوفي", desc: "قهوة مثلجة مع الحليب", price: "55 ج.م", category: "cold-drinks", image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735" },
  { name: "كابتشينو", desc: "إسبريسو مع حليب مبخر ورغوة", price: "50 ج.م", category: "hot-drinks", image: "https://images.unsplash.com/photo-1511920170033-f8396924c348" },
  { name: "شاي بالنعناع", desc: "شاي أسود مع أوراق النعناع الطازجة", price: "20 ج.م", category: "hot-drinks", image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574" },
  { name: "تشيز كيك", desc: "تشيز كيك نيويورك مع صوص الكراميل", price: "65 ج.م", category: "desserts", image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad" },
  { name: "مولتن كيك", desc: "كيك شوكولاتة مع الآيس كريم", price: "75 ج.م", category: "desserts", image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51" },
  { name: "بطاطس مقلية", desc: "بطاطس كرسبي مع الكاتشب", price: "35 ج.م", category: "addons", image: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5" },
  { name: "صوص جبنة", desc: "صوص جبنة شيدر سايحة", price: "15 ج.م", category: "addons", image: "https://images.unsplash.com/photo-1615486171438-e6b72a6b4b4d" }
];
function showPage(pageId) {
  document.getElementById('landing-page').classList.add('hidden');
  document.getElementById('menu-page').classList.add('hidden');
  document.getElementById(pageId).classList.remove('hidden');
  if (pageId === 'menu-page') {
    renderMenu('all');
    const buttons = document.querySelectorAll('.cat-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    buttons[0].classList.add('active');
  }
}
function renderMenu(category) {
  const container = document.getElementById('menu-container');
  container.innerHTML = ''; 
  const filteredProducts = category === 'all' 
    ? menuData 
    : menuData.filter(item => item.category === category);
  filteredProducts.forEach(product => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <div class="card-content">
        <h3 class="card-title">${product.name}</h3>
        <p class="card-desc">${product.desc}</p>
        <p class="card-price">${product.price}</p>
      </div>
    `;
    container.appendChild(card);
  });
}
function filterCategory(category) {
  const buttons = document.querySelectorAll('.cat-btn');
  buttons.forEach(btn => btn.classList.remove('active'));
  event.currentTarget.classList.add('active');
  renderMenu(category);
}