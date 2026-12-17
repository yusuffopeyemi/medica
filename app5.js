    let savedProfile = null;
    try {
        savedProfile = JSON.parse(localStorage.getItem('labmart_profile') || 'null');
    } catch (error) {
        console.error('Unable to read the saved demo profile:', error);
    }
    const signedInEmail = localStorage.getItem('labmart_user');
    let currentUser = savedProfile && savedProfile.email === signedInEmail
        ? savedProfile
        : { name: signedInEmail ? signedInEmail.split('@')[0].replace(/[._-]+/g, ' ') : 'Guest', email: signedInEmail || '', phone: '' };
    document.getElementById('userName').innerText = currentUser.name;
    
    function getCart() { return JSON.parse(localStorage.getItem('labmart_cart') || '[]'); }
    function getWishlist() { return JSON.parse(localStorage.getItem('labmart_wishlist') || '[]'); }
    
    const orders = [
        { id: "LM-1001", date: "2024-01-15", total: 1250, status: "Delivered", items: 2 },
        { id: "LM-1002", date: "2024-01-20", total: 3450, status: "Processing", items: 1 },
        { id: "LM-1003", date: "2024-01-25", total: 520, status: "Delivered", items: 3 }
    ];
    
    function renderOverview() {
        const cartCount = getCart().reduce((s,i)=>s+i.qty,0);
        const wishCount = getWishlist().length;
        const totalOrders = orders.length;
        const totalSpent = orders.reduce((s,o)=>s+o.total,0);
        
        document.getElementById('dashboardContent').innerHTML = `
            <div class="widgets-grid">
                <div class="widget"><div class="widget-info"><h4>Total Orders</h4><div class="widget-number">${totalOrders}</div></div><div class="widget-icon"><i class="fas fa-shopping-bag"></i></div></div>
                <div class="widget"><div class="widget-info"><h4>Total Spent</h4><div class="widget-number">$${totalSpent.toLocaleString()}</div></div><div class="widget-icon"><i class="fas fa-dollar-sign"></i></div></div>
                <div class="widget"><div class="widget-info"><h4>Cart Items</h4><div class="widget-number">${cartCount}</div></div><div class="widget-icon"><i class="fas fa-cart-plus"></i></div></div>
                <div class="widget"><div class="widget-info"><h4>Wishlist</h4><div class="widget-number">${wishCount}</div></div><div class="widget-icon"><i class="fas fa-heart"></i></div></div>
            </div>
            <div class="recent-section"><h3>Recent Orders</h3><table class="order-table"><thead><tr><th>Order ID</th><th>Date</th><th>Total</th><th>Status</th><th>Items</th></tr></thead><tbody>${orders.map(o=>`<tr><td>${o.id}</td><td>${o.date}</td><td>$${o.total}</td><td><span class="status ${o.status==='Delivered'?'status-delivered':'status-processing'}">${o.status}</span></td><td>${o.items}</td></tr>`).join('')}</tbody></table></div>
            <div class="recent-section"><h3>Recommended for You</h3><p>Based on your purchases: Centrifuge Tubes, PCR Plates, Pipette Tips</p></div>
        `;
    }
    
    function renderOrders() {
        document.getElementById('dashboardContent').innerHTML = `<div class="recent-section"><h3>All Orders</h3><table class="order-table"><thead><tr><th>Order ID</th><th>Date</th><th>Total</th><th>Status</th><th>Tracking</th></tr></thead><tbody>${orders.map(o=>`<tr><td>${o.id}</td><td>${o.date}</td><td>$${o.total}</td><td><span class="status ${o.status==='Delivered'?'status-delivered':'status-processing'}">${o.status}</span></td><td><button onclick="alert('Tracking: ${o.id}')" style="background:#0057D9;color:white;border:none;padding:4px 12px;border-radius:20px;">Track</button></td></tr>`).join('')}</tbody></table></div>`;
    }
    
    function renderWishlist() {
        const wishIds = getWishlist();
        document.getElementById('dashboardContent').innerHTML = `<div class="recent-section"><h3>My Wishlist (${wishIds.length} items)</h3>${wishIds.length===0?'<p>Your wishlist is empty.</p>':`<div style="display:flex;flex-wrap:wrap;gap:16px;">${wishIds.map(id=>`<div style="background:#f8f9fa;padding:16px;border-radius:12px;width:200px;"><p>Product #${id}</p><button onclick="alert('Added to cart')" class="status-delivered" style="border:none;padding:8px;border-radius:8px;">Move to Cart</button></div>`).join('')}</div>`}</div>`;
    }
    
    function renderAddresses() {
        document.getElementById('dashboardContent').innerHTML = `<div class="address-card"><h3>Saved Addresses</h3><p><strong>Lab Address:</strong> 123 Science Park, Boston, MA 02114</p><p><strong>Shipping Address:</strong> 45 Research Drive, Cambridge, MA 02142</p><button onclick="alert('Add new address')" class="status-delivered" style="border:none;padding:10px 20px;border-radius:25px;margin-top:16px;">+ Add New Address</button></div>`;
    }
    
    function escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, character => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        })[character]);
    }

    function renderSettings() {
        document.getElementById('dashboardContent').innerHTML = `<div class="address-card"><h3>Account Settings</h3><form id="settingsForm"><div style="margin-bottom:16px;"><label for="profileName">Full Name</label><input id="profileName" type="text" value="${escapeHTML(currentUser.name)}" required style="width:100%;padding:10px;border-radius:8px;border:1px solid #ddd;margin-top:5px;"></div><div style="margin-bottom:16px;"><label for="profileEmail">Email</label><input id="profileEmail" type="email" value="${escapeHTML(currentUser.email)}" required style="width:100%;padding:10px;border-radius:8px;border:1px solid #ddd;margin-top:5px;"></div><div style="margin-bottom:16px;"><label for="profilePhone">Phone</label><input id="profilePhone" type="tel" value="${escapeHTML(currentUser.phone || '')}" style="width:100%;padding:10px;border-radius:8px;border:1px solid #ddd;margin-top:5px;"></div><button type="submit" style="background:#0057D9;color:white;border:none;padding:12px 28px;border-radius:40px;cursor:pointer;">Save Changes</button><p id="settingsMessage" role="status" aria-live="polite"></p></form></div>`;
        document.getElementById('settingsForm').onsubmit = (e) => {
            e.preventDefault();
            const updatedProfile = {
                name: document.getElementById('profileName').value.trim(),
                email: document.getElementById('profileEmail').value.trim().toLowerCase(),
                phone: document.getElementById('profilePhone').value.trim()
            };
            try {
                localStorage.setItem('labmart_profile', JSON.stringify(updatedProfile));
                localStorage.setItem('labmart_user', updatedProfile.email);
                currentUser = updatedProfile;
                document.getElementById('userName').innerText = currentUser.name;
                document.getElementById('settingsMessage').textContent = 'Demo profile saved in this browser.';
            } catch (error) {
                console.error('Unable to save the demo profile:', error);
                document.getElementById('settingsMessage').textContent = 'Could not save your profile. Please enable local storage and try again.';
            }
        };
    }
    
    function logout() {
        localStorage.removeItem('labmart_user');
        window.location.href = 'index8.html';
    }
    
    const sections = { overview: renderOverview, orders: renderOrders, wishlist: renderWishlist, addresses: renderAddresses, settings: renderSettings };
    
    document.querySelectorAll('.user-menu-item').forEach(item => {
        if(item.hasAttribute('data-tab')) {
            item.addEventListener('click', function() {
                document.querySelectorAll('.user-menu-item').forEach(nav=>nav.classList.remove('active'));
                this.classList.add('active');
                const tab = this.getAttribute('data-tab');
                if(sections[tab]) sections[tab]();
            });
        }
    });
    
    renderOverview();