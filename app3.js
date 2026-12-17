 // Cart functions - fully working
        function getCart() {
            return JSON.parse(localStorage.getItem('labmart_cart') || '[]');
        }

        function saveCart(cart) {
            localStorage.setItem('labmart_cart', JSON.stringify(cart));
        }

        function removeFromCart(productId) {
            let cart = getCart();
            cart = cart.filter(item => item.id !== productId);
            saveCart(cart);
            renderCart();
        }

        function updateQuantity(productId, newQty) {
            if (newQty < 1) {
                removeFromCart(productId);
                return;
            }
            let cart = getCart();
            const item = cart.find(item => item.id === productId);
            if (item) {
                item.quantity = newQty;
                saveCart(cart);
                renderCart();
            }
        }

        // Product database (simplified - in real app, this would be loaded from products.js)
        const productsDB = [
            {id:1, name:"Trinocular Microscope", price:1250},
            {id:2, name:"Benchtop Centrifuge", price:3450},
            {id:3, name:"PCR Thermal Cycler", price:5200}
        ];

        function getProductDetails(productId) {
            return productsDB.find(p => p.id === productId);
        }

        function renderCart() {
            const cart = getCart();
            const container = document.getElementById('cartItemsContainer');
            const summaryContainer = document.getElementById('cartSummaryContainer');
            
            if (cart.length === 0) {
                container.innerHTML = '<div class="empty-state">Your cart is empty</div>';
                summaryContainer.innerHTML = '';
                return;
            }

            // Render cart table
            let subtotal = 0;
            let tableHTML = `
                <table class="cart-table" style="width:100%; border-collapse: collapse; background: white;">
                    <thead>
                        <tr style="background: #f5f5f5;">
                            <th style="padding: 12px; text-align: left;">Product</th>
                            <th style="padding: 12px; text-align: left;">Price</th>
                            <th style="padding: 12px; text-align: left;">Quantity</th>
                            <th style="padding: 12px; text-align: left;">Total</th>
                            <th style="padding: 12px; text-align: left;">Action</th>
                        </tr>
                    </thead>
                    <tbody>
            `;

            cart.forEach(item => {
                const product = getProductDetails(item.id);
                if (!product) return;
                
                const itemTotal = product.price * item.quantity;
                subtotal += itemTotal;
                
                tableHTML += `
                    <tr style="border-bottom: 1px solid #ddd;">
                        <td style="padding: 12px;">${product.name}</td>
                        <td style="padding: 12px;">$${product.price.toFixed(2)}</td>
                        <td style="padding: 12px;">
                            <input type="number" min="1" value="${item.quantity}" 
                                   onchange="updateQuantity(${item.id}, this.value)" 
                                   style="width: 60px; padding: 5px;">
                        </td>
                        <td style="padding: 12px;">$${itemTotal.toFixed(2)}</td>
                        <td style="padding: 12px;">
                            <button onclick="removeFromCart(${item.id})" style="background: #dc3545; color: white; border: none; padding: 5px 12px; border-radius: 5px; cursor: pointer;">
                                Remove
                            </button>
                        </td>
                    </tr>
                `;
            });

            tableHTML += `</tbody></table>`;
            container.innerHTML = tableHTML;

            // Render summary
            const vat = subtotal * 0.10;
            const shipping = 50;
            const grandTotal = subtotal + vat + shipping;

            summaryContainer.innerHTML = `
                <div class="cart-summary" style="margin-top: 30px; padding: 20px; background: white; border-radius: 8px; max-width: 400px; margin-left: auto;">
                    <h3>Order Summary</h3>
                    <p>Subtotal: $${subtotal.toFixed(2)}</p>
                    <p>VAT (10%): $${vat.toFixed(2)}</p>
                    <p>Shipping: $${shipping.toFixed(2)}</p>
                    <hr>
                    <h3>Grand Total: $${grandTotal.toFixed(2)}</h3>
                </div>
            `;
        }

        // Initial render
        renderCart();
        console.log("Node.js is working");