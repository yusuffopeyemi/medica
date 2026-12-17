 const productsDB = [
            {id:1, name:"Trinocular Microscope", brand:"Olympus", price:1250, image:"https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?w=200"},
            {id:2, name:"Benchtop Centrifuge", brand:"Eppendorf", price:3450, image:"https://images.unsplash.com/photo-1581093588401-fbb62a02d120?w=200"},
            {id:3, name:"PCR Thermal Cycler", brand:"Bio-Rad", price:5200},
            {id:4, name:"Analytical Balance", brand:"Mettler", price:1850},
            {id:5, name:"pH Meter", brand:"Hanna", price:450}
        ];
        
        function getWishlist() { return JSON.parse(localStorage.getItem('labmart_wishlist') || '[]'); }
        function saveWishlist(w) { localStorage.setItem('labmart_wishlist', JSON.stringify(w)); updateCounts(); }
        function getCart() { return JSON.parse(localStorage.getItem('labmart_cart') || '[]'); }
        function saveCart(cart) { localStorage.setItem('labmart_cart', JSON.stringify(cart)); updateCounts(); }
        
        function updateCounts() {
            const wishCount = getWishlist().length;
            const cartCount = getCart().reduce((s,i)=>s+i.quantity,0);
            document.getElementById('wishlistCountText') && (document.getElementById('wishlistCountText').innerText = `${wishCount} items saved`);
            document.getElementById('cartCount') && (document.getElementById('cartCount').innerText = cartCount);
        }
        
        function removeFromWishlist(productId) {
            let wishlist = getWishlist();
            wishlist = wishlist.filter(id => id !== productId);
            saveWishlist(wishlist);
            renderWishlist();
        }
        
        function moveToCart(productId) {
            let cart = getCart();
            const existing = cart.find(i => i.id === productId);
            if (existing) existing.quantity += 1;
            else cart.push({id: productId, quantity: 1});
            saveCart(cart);
            removeFromWishlist(productId);
            alert('Moved to cart successfully!');
        }
        
        function renderWishlist() {
            const wishlistIds = getWishlist();
            const container = document.getElementById('wishlistGrid');
            
            if (wishlistIds.length === 0) {
                container.innerHTML = `<div class="empty-wishlist"><i class="far fa-heart"></i><h3>Your wishlist is empty</h3><p>Save items you love to your wishlist</p><a href="index2.html" class="btn-shop">Start Shopping <i class="fas fa-arrow-right"></i></a></div>`;
                return;
            }
            
            const wishlistProducts = wishlistIds.map(id => productsDB.find(p => p.id === id)).filter(p => p);
            
            container.innerHTML = wishlistProducts.map(product => `
                <div class="wishlist-card">
                    <button class="remove-wishlist" onclick="removeFromWishlist(${product.id})"><i class="fas fa-times"></i></button>
                    <div class="card-img"><img src="${product.image || 'https://via.placeholder.com/150?text=Lab+Product'}" alt="${product.name}"></div>
                    <div class="card-info">
                        <div class="product-name">${product.name}</div>
                        <div class="product-brand">${product.brand || 'LabMart'}</div>
                        <div class="product-price">$${product.price.toFixed(2)}</div>
                        <div class="card-actions">
                            <button class="move-to-cart" onclick="moveToCart(${product.id})"><i class="fas fa-shopping-cart"></i> Move to Cart</button>
                        </div>
                    </div>
                </div>
            `).join('');
        }
        
        renderWishlist();
        updateCounts();