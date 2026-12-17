
document.addEventListener('DOMContentLoaded', () => {
    loadCategories();
    loadFeaturedProducts();
    loadBrands();
    loadTestimonials();
    updateNavCounters();
    initMobileMenu();
    initGlobalSearch();
    initNewsletter();
});

function loadCategories() {
    const categories = [
        { name: "Microscopes", icon: "fas fa-microscope",count: "24 product",color: "#0057D9"}, { name: "Centrifuges", icon: "fas fa-tachometer-alt",count:"18 products",color:"#007BFF" },
        { name: "Chemicals", icon: "fas fa-flask" }, { name: "Reagents", icon: "fas fa-vial", count:"77 products",color:"#007BFF" },
        { name: "PCR Equipment", icon: "fas fa-dna",count:"156 products", color:"#00AEEF" }, { name: "Glassware", icon: "fas fa-flask",count:"89 product", color:"#00AEEF" },
        { name: "Safety Gear", icon: "fas fa-hard-hat", count:"43 products", color:"#0057D9" }, { name: "Analytical", icon: "fas fa-chart-line",count:"28 product" }
    ];
    const grid = document.getElementById('categoriesGrid');
    if(grid) grid.innerHTML = categories.map(c => `<div class="category-card" data-category="${c.name}"><i class="${c.icon}"></i><h4>${c.name}</h4></div>`).join('');
}

async function loadFeaturedProducts() {
    const featured = [
        { id: 1, name: "Trinocular Microscope", image: "meter.jpeg", rating: 4.8, price: 1250 },
        { id: 2, name: "Benchtop Centrifuge", image: "sur.jpeg", rating: 4.9, price: 3450 },
        { id: 3, name: "PCR Thermal Cycler", image: "dodo.jpeg", rating: 4.7, price: 5200 },
        { id: 4, name: "Analytical Balance", image: "dodo.jpeg", rating: 4.9, price: 1850 },
        { id: 5, name: "pH Meter", image: "wack.jpeg", rating: 4.6, price: 450 },
        { id: 6, name: "Distilled Water System", image: "cook.jpeg", rating: 4.8, price: 2150 },
        { id: 7, name: "Safety Goggles", image: "bath.jpeg", rating: 4.9, price: 45 },
        { id: 8, name: "Glass Beaker Set", image: "ball.jpeg", rating: 4.7, price: 89 }
    ];
    renderProductGrid(featured, 'featuredProductsGrid');
}

function renderProductGrid(products, containerId) {
    const container = document.getElementById(containerId);
    if(!container) return;
    container.innerHTML = products.map(p => `
        <div class="product-card" data-id="${p.id}">
            <div class="product-img"><img src="${p.image || 'https://via.placeholder.com/200'}" alt="${p.name}"></div>
            <div class="product-info">
                <div class="product-title">${p.name}</div>
                <div class="rating">${'★'.repeat(Math.floor(p.rating))}${p.rating % 1 ? '½' : ''}</div>
                <div class="price">$${p.price.toFixed(2)}</div>
                <a class="btn-add" href="index2.html">Shop Now</a>
            </div>
        </div>
    `).join('');
}

function loadBrands() {
    const brands = ["Thermo Fisher", "Sigma-Aldrich", "Bio-Rad", "Merck", "Agilent", "Eppendorf"];
    const grid = document.getElementById('brandsGrid');
    if(grid) grid.innerHTML = brands.map(b => `<div class="brand-item">${b}</div>`).join('');
}

function loadTestimonials() {
    const testimonials = [
        { text: "Excellent quality and fast delivery. LabMart is our go-to supplier.", author: "Dr. Sarah Chen, MIT" },
        { text: "The PCR reagents are top-notch. Highly recommended!", author: "Prof. James Wilson, Stanford" }
    ];
    const grid = document.getElementById('testimonialsGrid');
    if(grid) grid.innerHTML = testimonials.map(t => `<div class="testimonial-card"><i class="fas fa-quote-left"></i><p>${t.text}</p><h4>${t.author}</h4></div>`).join('');
}

function initMobileMenu() {
    const toggle = document.getElementById('mobileToggle');
    const nav = document.getElementById('navMenu');
    if(toggle) toggle.onclick = () => nav.classList.toggle('active');
}

function initGlobalSearch() {
    const searchToggle = document.getElementById('searchToggle');
    const overlay = document.getElementById('searchOverlay');
    if (searchToggle) searchToggle.onclick = (event) => {
        if (overlay) {
            event.preventDefault();
            overlay.style.display = 'flex';
        } else {
            window.location.href = 'index2.html';
        }
    };
    const close = document.getElementById('closeSearch');
    if (close && overlay) close.onclick = () => overlay.style.display = 'none';
    const input = document.getElementById('globalSearchInput');
    if (input) input.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') window.location.href = `index2.html?search=${encodeURIComponent(input.value)}`;
    });
}

function initNewsletter() {
    const form = document.getElementById('newsletterForm');
    if(form) form.onsubmit = (e) => { e.preventDefault(); alert('Thanks for subscribing!'); form.reset(); };
}

function updateNavCounters() {
    const cartCount = document.getElementById('cartCount');
    const wishCount = document.getElementById('wishlistCount');
    const readItems = (key) => {
        try {
            const items = JSON.parse(localStorage.getItem(key) || '[]');
            return Array.isArray(items) ? items : [];
        } catch (error) {
            console.warn(`Unable to read ${key} from local storage.`, error);
            return [];
        }
    };
    if (cartCount) cartCount.innerText = readItems('labmart_cart').reduce((total, item) => total + Number(item.qty || item.quantity || 0), 0);
    if (wishCount) wishCount.innerText = readItems('labmart_wishlist').length;
}



