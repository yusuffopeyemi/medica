 // Cart functions
        function getCart() { return JSON.parse(localStorage.getItem('labmart_cart') || '[]'); }
        function saveCart(cart) { localStorage.setItem('labmart_cart', JSON.stringify(cart)); }
        
        const productsDB = [
            {id:1, name:"Trinocular Microscope", price:1250},
            {id:2, name:"Benchtop Centrifuge", price:3450},
            {id:3, name:"PCR Thermal Cycler", price:5200},
            {id:4, name:"Analytical Balance", price:1850},
            {id:5, name:"pH Meter", price:450}
        ];
        
        function getProductDetails(id) { return productsDB.find(p => p.id === id); }
        
        function renderOrderSummary() {
            const cart = getCart();
            const itemsContainer = document.getElementById('orderItemsList');
            const totalsContainer = document.getElementById('orderTotals');
            
            if (cart.length === 0) {
                itemsContainer.innerHTML = '<p>Your cart is empty. <a href="index2.html">Continue shopping</a></p>';
                return;
            }
            
            let subtotal = 0;
            let itemsHTML = '';
            cart.forEach(item => {
                const product = getProductDetails(item.id);
                if (product) {
                    const quantity = Number(item.quantity || item.qty || 1);
                    const itemTotal = product.price * quantity;
                    subtotal += itemTotal;
                    itemsHTML += `<div class="order-item"><span>${product.name} x ${quantity}</span><span>$${itemTotal.toFixed(2)}</span></div>`;
                }
            });
            
            const vat = subtotal * 0.10;
            const shipping = subtotal > 1000 ? 0 : 50;
            const grandTotal = subtotal + vat + shipping;
            
            itemsContainer.innerHTML = itemsHTML;
            totalsContainer.innerHTML = `
                <div class="order-total">
                    <div class="total-row"><span>Subtotal:</span><span>$${subtotal.toFixed(2)}</span></div>
                    <div class="total-row"><span>VAT (10%):</span><span>$${vat.toFixed(2)}</span></div>
                    <div class="total-row"><span>Shipping:</span><span>${shipping === 0 ? 'Free' : '$' + shipping.toFixed(2)}</span></div>
                    <div class="grand-total"><span>Grand Total:</span><span>$${grandTotal.toFixed(2)}</span></div>
                </div>
            `;
            return grandTotal;
        }
        
        // Payment method switching
        document.querySelectorAll('.payment-option').forEach(opt => {
            opt.addEventListener('click', function() {
                document.querySelectorAll('.payment-option').forEach(o => o.classList.remove('selected'));
                this.classList.add('selected');
                const method = this.getAttribute('data-method');
                document.getElementById('cardDetails').classList.remove('active');
                document.getElementById('bankDetails').classList.remove('active');
                document.getElementById('paypalDetails').classList.remove('active');
                if (method === 'card') document.getElementById('cardDetails').classList.add('active');
                if (method === 'bank') document.getElementById('bankDetails').classList.add('active');
                if (method === 'paypal') document.getElementById('paypalDetails').classList.add('active');
            });
        });
        
        // Form submission
        document.getElementById('checkoutForm').addEventListener('submit', function(e) {
            e.preventDefault();
            document.getElementById('checkoutStatus').textContent =
                'Online checkout is not configured. No order was placed and your cart has not been changed. Contact info@covenantmedical.com to order.';
        });
        
        renderOrderSummary();