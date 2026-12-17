    // Embedded Products Database
    const productsDB = [
        {id:1,name:"Trinocular Microscope",sku:"MIC-101",category:"Microscopes",price:1250,stock:15,status:"Active"},
        {id:2,name:"Benchtop Centrifuge",sku:"CEN-202",category:"Centrifuges",price:3450,stock:8,status:"Active"},
        {id:3,name:"PCR Thermal Cycler",sku:"PCR-303",category:"PCR Equipment",price:5200,stock:5,status:"Active"},
        {id:4,name:"Analytical Balance",sku:"BAL-404",category:"Analytical",price:1850,stock:12,status:"Active"},
        {id:5,name:"pH Meter",sku:"PH-505",category:"Analytical",price:450,stock:25,status:"Active"},
        {id:6,name:"Safety Goggles",sku:"SAF-707",category:"Safety",price:45,stock:120,status:"Active"},
        {id:7,name:"Glass Beaker Set",sku:"GLW-808",category:"Glassware",price:89,stock:60,status:"Low Stock"},
        {id:8,name:"Ultra-low Freezer",sku:"FRZ-212",category:"Equipment",price:8750,stock:3,status:"Low Stock"}
    ];
    
    const ordersData = [
        {id:"ORD-001",customer:"MIT Research Lab",date:"2024-01-15",total:1250,status:"Paid"},
        {id:"ORD-002",customer:"Stanford Bio Center",date:"2024-01-18",total:5200,status:"Paid"},
        {id:"ORD-003",customer:"Harvard Medical",date:"2024-01-20",total:3450,status:"Pending"},
        {id:"ORD-004",customer:"UCSF Lab",date:"2024-01-22",total:890,status:"Paid"}
    ];
    
    let salesChart, ordersChart;
    
    function renderDashboard() {
        const totalRevenue = ordersData.filter(o=>o.status==="Paid").reduce((s,o)=>s+o.total,0);
        const totalOrders = ordersData.length;
        const totalProducts = productsDB.length;
        const lowStock = productsDB.filter(p=>p.stock<10).length;
        
        document.getElementById('adminContent').innerHTML = `
            <div class="stats-grid">
                <div class="stat-card"><div class="stat-info"><h3>Total Revenue</h3><div class="value">$${totalRevenue.toLocaleString()}</div></div><div class="stat-icon"><i class="fas fa-dollar-sign"></i></div></div>
                <div class="stat-card"><div class="stat-info"><h3>Total Orders</h3><div class="value">${totalOrders}</div></div><div class="stat-icon"><i class="fas fa-shopping-cart"></i></div></div>
                <div class="stat-card"><div class="stat-info"><h3>Products</h3><div class="value">${totalProducts}</div></div><div class="stat-icon"><i class="fas fa-boxes"></i></div></div>
                <div class="stat-card"><div class="stat-info"><h3>Low Stock Alert</h3><div class="value">${lowStock}</div></div><div class="stat-icon"><i class="fas fa-exclamation-triangle"></i></div></div>
            </div>
            <div class="charts-row">
                <div class="chart-card"><h3><i class="fas fa-chart-line"></i> Monthly Sales ($)</h3><canvas id="salesChartCanvas"></canvas></div>
                <div class="chart-card"><h3><i class="fas fa-chart-bar"></i> Orders by Status</h3><canvas id="ordersChartCanvas"></canvas></div>
            </div>
            <div class="data-table"><h3 style="padding:16px">Recent Orders</h3><table><thead><tr><th>Order ID</th><th>Customer</th><th>Date</th><th>Total</th><th>Status</th></tr></thead><tbody>${ordersData.map(o=>`<tr><td>${o.id}</td><td>${o.customer}</td><td>${o.date}</td><td>$${o.total}</td><td><span class="status-badge ${o.status==='Paid'?'status-paid':'status-pending'}">${o.status}</span></td></tr>`).join('')}</tbody></table></div>
        `;
        
        if(salesChart) salesChart.destroy();
        if(ordersChart) ordersChart.destroy();
        if (typeof Chart === 'undefined') {
            document.querySelectorAll('.charts-row .chart-card').forEach(card => {
                const canvas = card.querySelector('canvas');
                if (canvas) canvas.replaceWith(Object.assign(document.createElement('p'), {
                    className: 'chart-unavailable',
                    textContent: 'Charts are unavailable while the chart service cannot be reached.'
                }));
            });
            return;
        }
        salesChart = new Chart(document.getElementById('salesChartCanvas'), { type:'line', data:{ labels:['Jan','Feb','Mar','Apr','May','Jun'], datasets:[{ label:'Sales', data:[12500,15800,18200,21400,23800,27500], borderColor:'#0057D9', tension:0.4, fill:true, backgroundColor:'rgba(0,87,217,0.05)' }] } });
        ordersChart = new Chart(document.getElementById('ordersChartCanvas'), { type:'doughnut', data:{ labels:['Paid','Pending','Shipped'], datasets:[{ data:[12,4,8], backgroundColor:['#28a745','#ffc107','#17a2b8'] }] } });
    }
    
    function renderProducts() {
        document.getElementById('adminContent').innerHTML = `<div class="data-table"><div style="padding:16px; display:flex; justify-content:space-between;"><h3>Product Management</h3><button class="btn-edit" onclick="alert('Add product form')" style="background:#0057D9; color:white; padding:8px 16px; border-radius:8px;"><i class="fas fa-plus"></i> Add Product</button></div><table><thead><tr><th>ID</th><th>Name</th><th>SKU</th><th>Category</th><th>Price</th><th>Stock</th><th>Status</th><th>Actions</th></tr></thead><tbody>${productsDB.map(p=>`<tr><td>${p.id}</td><td>${p.name}</td><td>${p.sku}</td><td>${p.category}</td><td>$${p.price}</td><td>${p.stock}</td><td><span class="status-badge ${p.stock>10?'status-paid':'status-pending'}">${p.status}</span></td><td><button class="btn-edit" onclick="alert('Edit ${p.name}')"><i class="fas fa-edit"></i></button><button class="btn-delete" onclick="alert('Delete ${p.name}')"><i class="fas fa-trash"></i></button></td></tr>`).join('')}</tbody></table></div>`;
    }
    
    function renderOrders() {
        document.getElementById('adminContent').innerHTML = `<div class="data-table"><h3 style="padding:16px">Order Management</h3><table><thead><tr><th>Order ID</th><th>Customer</th><th>Date</th><th>Total</th><th>Status</th><th>Action</th></tr></thead><tbody>${ordersData.map(o=>`<tr><td>${o.id}</td><td>${o.customer}</td><td>${o.date}</td><td>$${o.total}</td><td><select onchange="alert('Status updated')"><option ${o.status==='Paid'?'selected':''}>Paid</option><option ${o.status==='Pending'?'selected':''}>Pending</option></select></td><td><button class="btn-edit"><i class="fas fa-eye"></i></button></td></tr>`).join('')}</tbody></table></div>`;
    }
    
    function renderCustomers() {
        document.getElementById('adminContent').innerHTML = `<div class="data-table"><h3 style="padding:16px">Customer Management</h3><table><thead><tr><th>Customer</th><th>Email</th><th>Orders</th><th>Total Spent</th><th>Joined</th></tr></thead><tbody><tr><td>MIT Research Lab</td><td>lab@mit.edu</td><td>5</td><td>$12,450</td><td>2023-06-01</td></tr><tr><td>Stanford Bio Center</td><td>bio@stanford.edu</td><td>3</td><td>$8,200</td><td>2023-08-15</td></tr></tbody></table></div>`;
    }
    
    function renderInventory() {
        const lowStock = productsDB.filter(p=>p.stock<10);
        document.getElementById('adminContent').innerHTML = `<div class="data-table"><h3 style="padding:16px">Inventory Status <i class="fas fa-exclamation-triangle" style="color:#ffc107"></i></h3><table><thead><tr><th>Product</th><th>Current Stock</th><th>Reorder Level</th><th>Status</th><th>Action</th></tr></thead><tbody>${lowStock.map(p=>`<tr><td>${p.name}</td><td>${p.stock}</td><td>20</td><td><span class="status-badge status-pending">Low Stock</span></td><td><button class="btn-edit">Reorder</button></td></tr>`).join('')}</tbody></table></div>`;
    }
    
    function renderReports() {
        document.getElementById('adminContent').innerHTML = `<div class="charts-row"><div class="chart-card"><h3>Sales Report</h3><canvas id="reportChart"></canvas></div></div>`;
        if (typeof Chart === 'undefined') {
            document.getElementById('reportChart').replaceWith(Object.assign(document.createElement('p'), {
                className: 'chart-unavailable',
                textContent: 'Charts are unavailable while the chart service cannot be reached.'
            }));
            return;
        }
        new Chart(document.getElementById('reportChart'), { type:'bar', data:{ labels:['Week 1','Week 2','Week 3','Week 4'], datasets:[{ label:'Sales', data:[5200,6800,7400,8900], backgroundColor:'#0057D9' }] } });
    }
    
    function renderSettings() {
        document.getElementById('adminContent').innerHTML = `<div class="chart-card"><h3>Admin Settings</h3><p>Site preferences, shipping rates, tax settings coming soon.</p></div>`;
    }
    
    const tabs = { dashboard:renderDashboard, products:renderProducts, orders:renderOrders, customers:renderCustomers, inventory:renderInventory, reports:renderReports, settings:renderSettings };
    
    document.querySelectorAll('.sidebar-nav-item').forEach(item => {
        item.addEventListener('click', function() {
            document.querySelectorAll('.sidebar-nav-item').forEach(nav=>nav.classList.remove('active'));
            this.classList.add('active');
            const tab = this.getAttribute('data-tab');
            document.getElementById('mainPageTitle').innerText = tab.charAt(0).toUpperCase() + tab.slice(1);
            if(tabs[tab]) tabs[tab]();
        });
    });
    
    renderDashboard();