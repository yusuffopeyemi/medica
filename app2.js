    // ========== PRODUCT DATABASE ==========
        const PRODUCTS = [
            {id:1, name:"Trinocular Microscope", sku:"MIC-101", brand:"Olympus", category:"Microscopes", price:1250, rating:4.8, stock:15, image:"meter.jpeg", description:"Advanced LED microscope"},
            {id:2, name:"Benchtop Centrifuge", sku:"CEN-202", brand:"Eppendorf", category:"Centrifuges", price:3450, rating:4.9, stock:8, image:"sur.jpeg"},
            {id:3, name:"PCR Thermal Cycler", sku:"PCR-303", brand:"Bio-Rad", category:"PCR Equipment", price:5200, rating:4.7, stock:5, image:"dodo.jpeg"},
            {id:4, name:"Analytical Balance", sku:"BAL-404", brand:"Mettler", category:"Analytical", price:1850, rating:4.9, stock:12,   image:"dodo.jpeg"},
            {id:5, name:"pH Meter", sku:"PH-505", brand:"Hanna", category:"Analytical", price:450, rating:4.6, stock:25, image:"wack.jpeg"},
            {id:6, name:"Distilled Water System", sku:"H2O-606", brand:"Millipore", category:"Lab Equipment", price:2150, rating:4.8, stock:7,image:"cook.jpeg"},
            {id:7, name:"Safety Goggles", sku:"SAF-707", brand:"3M", category:"Safety", price:45, rating:4.9, stock:120, image:"bath.jpeg"},
            {id:8, name:"Glass Beaker Set", sku:"GLW-808", brand:"Pyrex", category:"Glassware", price:89, rating:4.7, stock:60, image:"ball.jpeg"},
            {id:9, name:"Cuvettes Pack", sku:"CUV-909", brand:"BrandTech", category:"Reagents", price:120, rating:4.5, stock:200, image:"glass.jpeg"},
            {id:10, name:"DNA Ladder", sku:"DNA-010", brand:"NEB", category:"Reagents", price:210, rating:4.9, stock:45, image:"acid.jpeg"},
            {id:11, name:"Hotplate Stirrer", sku:"HOT-111", brand:"Corning", category:"Lab Equipment", price:680, rating:4.6, stock:18, image:"obser.jpeg"},
            {id:12, name:"Ultra-low Freezer", sku:"FRZ-212", brand:"Thermo Fisher", category:"Lab Equipment", price:8750, rating:5.0, stock:3, image:"mass.jpeg"},
            {id:13, name:"Autoclave Sterilizer", sku:"AUT-313", brand:"Tuttnauer", category:"Lab Equipment", price:4950, rating:4.8, stock:6, image:"stand.jpeg"},
            {id:14, name:"Fume Hood", sku:"FUM-414", brand:"Labconco", category:"Safety", price:12500, rating:4.9, stock:2, image:"hot.jpeg"},
            {id:15, name:"Pipette Set", sku:"PIP-515", brand:"Gilson", category:"Lab Equipment", price:520, rating:4.9, stock:35, image:"mix.jpeg"},
            {id:16, name:"Agar Powder", sku:"AGR-616", brand:"BD", category:"Reagents", price:95, rating:4.5, stock:90, image:"acid.jpeg"},
            {id:17, name:"Petri Dishes", sku:"PET-717", brand:"Corning", category:"Glassware", price:45, rating:4.4, stock:250, image:"work.jpeg"},
            {id:18, name:"Vortex Mixer", sku:"VOR-818", brand:"Scientific Industries", category:"Lab Equipment", price:210, rating:4.7, stock:28, image:"salt.jpeg"},
            {id:19, name:"Incubator Shaker", sku:"INC-919", brand:"Thermo Fisher", category:"Lab Equipment", price:2850, rating:4.8, stock:9, image:"oo.jpeg"},
            {id:20, name:"Microcentrifuge", sku:"MIC-020", brand:"Eppendorf", category:"Centrifuges", price:1250, rating:4.6, stock:14, image:"print.jpeg"},
            {id:21, name:"UV-Vis Spectrophotometer", sku:"UVS-121", brand:"Agilent", category:"Analytical", price:8900, rating:4.9, stock:4, image:"lab.jpeg"},
            {id:22, name:"Water Bath", sku:"WAB-222", brand:"Thermo Fisher", category:"Lab Equipment", price:680, rating:4.5, stock:22, image:"chemical.jpeg"},
            {id:23, name:"Cleanroom Suit", sku:"CLN-323", brand:"3M", category:"Safety", price:145, rating:4.8, stock:55, image:"bath.jpeg"},
            {id:24, name:"Lab Refrigerator", sku:"REF-424", brand:"Thermo Fisher", category:"Lab Equipment", price:2150, rating:4.7, stock:11, image:"freezer.jpeg"}
        ];


        // Cart & Wishlist Functions
        function getCart() { return JSON.parse(localStorage.getItem('labmart_cart') || '[]'); }
        function saveCart(cart) { localStorage.setItem('labmart_cart', JSON.stringify(cart)); updateCounters(); }
        function getWishlist() { return JSON.parse(localStorage.getItem('labmart_wishlist') || '[]'); }
        function saveWishlist(w) { localStorage.setItem('labmart_wishlist', JSON.stringify(w)); updateCounters(); }
        
        function addToCart(productId) {
            let cart = getCart();
            let existing = cart.find(i => i.id === productId);
            if (existing) existing.qty += 1;
            else cart.push({id: productId, qty: 1});
            saveCart(cart);
            alert('Added to cart!');
        }
        
        function toggleWishlist(productId) {
            let wishlist = getWishlist();
            if (wishlist.includes(productId)) {
                wishlist = wishlist.filter(id => id !== productId);
                alert('Removed from wishlist');
            } else {
                wishlist.push(productId);
                alert('Added to wishlist');
            }
            saveWishlist(wishlist);
            renderProducts(); // Re-render to update heart icon
        }
        
        function updateCounters() {
            const cartCount = getCart().reduce((s,i) => s + i.qty, 0);
            const wishCount = getWishlist().length;
            document.getElementById('cartCount') && (document.getElementById('cartCount').innerText = cartCount);
            document.getElementById('wishlistCount') && (document.getElementById('wishlistCount').innerText = wishCount);
        }
        
        // Filtering State
        let currentPage = 1;
        const itemsPerPage = 12;
        let filteredProducts = [...PRODUCTS];
        
        function getUniqueCategories() { return [...new Set(PRODUCTS.map(p => p.category).filter(Boolean))]; }
        function getUniqueBrands() { return [...new Set(PRODUCTS.map(p => p.brand).filter(Boolean))]; }
        
        function applyFilters() {
            let results = [...PRODUCTS];
            const searchTerm = document.getElementById('filterSearch')?.value.toLowerCase() || '';
            const minPrice = parseFloat(document.getElementById('minPrice')?.value) || 0;
            const maxPrice = parseFloat(document.getElementById('maxPrice')?.value) || 15000;
            const inStockOnly = document.getElementById('inStockOnly')?.checked || false;
            
            const selectedCategories = Array.from(document.querySelectorAll('.cat-filter:checked')).map(cb => cb.value);
            const selectedBrands = Array.from(document.querySelectorAll('.brand-filter:checked')).map(cb => cb.value);
            
            if (searchTerm) {
                results = results.filter(p => p.name.toLowerCase().includes(searchTerm) || p.brand?.toLowerCase().includes(searchTerm));
            }
            if (selectedCategories.length > 0) {
                results = results.filter(p => selectedCategories.includes(p.category));
            }
            if (selectedBrands.length > 0) {
                results = results.filter(p => selectedBrands.includes(p.brand));
            }
            results = results.filter(p => p.price >= minPrice && p.price <= maxPrice);
            if (inStockOnly) {
                results = results.filter(p => p.stock > 0);
            }
            
            const sortValue = document.getElementById('sortSelect')?.value || 'default';
            if (sortValue === 'price_asc') results.sort((a,b) => a.price - b.price);
            else if (sortValue === 'price_desc') results.sort((a,b) => b.price - a.price);
            else if (sortValue === 'rating') results.sort((a,b) => b.rating - a.rating);
            else if (sortValue === 'name_asc') results.sort((a,b) => a.name.localeCompare(b.name));
            
            filteredProducts = results;
            currentPage = 1;
            renderProducts();
            renderPagination();
            updateResultsCount();
        }
        
        function renderProducts() {
            const start = (currentPage - 1) * itemsPerPage;
            const end = start + itemsPerPage;
            const pageProducts = filteredProducts.slice(start, end);
            const wishlist = getWishlist();
            const grid = document.getElementById('productsGrid');
            
            if (pageProducts.length === 0) {
                grid.innerHTML = '<div class="no-results"><i class="fas fa-search" style="font-size:3rem;color:#ccc;"></i><h3>No products found</h3><p>Try adjusting your filters</p></div>';
                return;
            }
            
            grid.innerHTML = pageProducts.map(p => `
                <div class="product-card">
                    <div class="product-img"><img src="${p.image || 'https://via.placeholder.com/150?text=Lab+Product'}" alt="${p.name}"></div>
                    <div class="product-info">
                        <div class="product-name">${p.name}</div>
                        <div class="product-brand">${p.brand || 'LabMart'}</div>
                        <div class="rating">${'★'.repeat(Math.floor(p.rating))}${p.rating % 1 ? '½' : ''} (${p.rating})</div>
                        <div class="price">$${p.price.toLocaleString()}</div>
                        <div class="stock ${p.stock > 10 ? 'in-stock' : (p.stock > 0 ? 'low-stock' : 'out-stock')}">${p.stock > 0 ? `${p.stock} in stock` : 'Out of stock'}</div>
                        <div class="card-buttons">
                            <button class="btn-add" onclick="addToCart(${p.id})"><i class="fas fa-cart-plus"></i> Add</button>
                            <button class="btn-wishlist" onclick="toggleWishlist(${p.id})"><i class="fas ${wishlist.includes(p.id) ? 'fa-heart' : 'fa-heart'}"></i></button>
                        </div>
                    </div>
                </div>
            `).join('');
        }
        
        function renderPagination() {
            const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
            const paginationDiv = document.getElementById('pagination');
            if (totalPages <= 1) { paginationDiv.innerHTML = ''; return; }
            let html = '';
            for (let i = 1; i <= Math.min(totalPages, 5); i++) {
                html += `<button class="page-btn ${i === currentPage ? 'active' : ''}" onclick="goToPage(${i})">${i}</button>`;
            }
            paginationDiv.innerHTML = html;
        }
        
        function goToPage(page) { currentPage = page; renderProducts(); renderPagination(); }
        function updateResultsCount() { document.getElementById('resultsCount').innerText = `Showing ${filteredProducts.length} products`; }
        
        function initFilters() {
            const categories = getUniqueCategories();
            const brands = getUniqueBrands();
            document.getElementById('categoryFilters').innerHTML = categories.map(c => `<label class="filter-checkbox"><input type="checkbox" class="cat-filter" value="${c}"> ${c}</label>`).join('');
            document.getElementById('brandFilters').innerHTML = brands.map(b => `<label class="filter-checkbox"><input type="checkbox" class="brand-filter" value="${b}"> ${b}</label>`).join('');
            
            document.querySelectorAll('.cat-filter, .brand-filter, #filterSearch, #minPrice, #maxPrice, #inStockOnly, #sortSelect').forEach(el => {
                el.addEventListener('input', () => applyFilters());
                el.addEventListener('change', () => applyFilters());
            });
            document.getElementById('clearFilters').addEventListener('click', () => {
                document.querySelectorAll('.cat-filter:checked, .brand-filter:checked').forEach(cb => cb.checked = false);
                document.getElementById('filterSearch').value = '';
                document.getElementById('minPrice').value = 0;
                document.getElementById('maxPrice').value = 15000;
                document.getElementById('inStockOnly').checked = false;
                document.getElementById('sortSelect').value = 'default';
                applyFilters();
            });
        }
        
        // Mobile menu toggle
        document.getElementById('mobileToggle')?.addEventListener('click', () => {
            document.getElementById('navMenu').classList.toggle('active');
        });
        
        const initialSearch = new URLSearchParams(window.location.search).get('search');
        if (initialSearch) document.getElementById('filterSearch').value = initialSearch;
        initFilters();
        applyFilters();
        updateCounters();

        