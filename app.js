document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------
    // Theme Management (Default: Dark, matches screenshot)
    // ----------------------------------------------------
    const themeToggleBtn = document.getElementById('themeToggleBtn');
    const htmlElement = document.documentElement;
    
    // Check saved theme or default to dark
    const savedTheme = localStorage.getItem('theme') || 'dark';
    htmlElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
        
        // Re-render charts to adapt to the new theme's color rules
        if (revenueChart && categoryChart) {
            updateChartsTheme(newTheme);
        }
    });

    function updateThemeIcon(theme) {
        const icon = themeToggleBtn.querySelector('i');
        if (theme === 'dark') {
            icon.className = 'bi bi-sun';
            themeToggleBtn.setAttribute('title', 'Switch to Light Mode');
        } else {
            icon.className = 'bi bi-moon-stars';
            themeToggleBtn.setAttribute('title', 'Switch to Dark Mode');
        }
    }

    // ----------------------------------------------------
    // Sidebar Navigation & Off-canvas Responsive Control
    // ----------------------------------------------------
    const sidebar = document.getElementById('sidebar');
    const sidebarToggle = document.getElementById('sidebarToggle');
    const mobileSidebarToggle = document.getElementById('mobileSidebarToggle');
    const sidebarOverlay = document.getElementById('sidebarOverlay');

    // Desktop Collapse Toggle
    sidebarToggle.addEventListener('click', () => {
        sidebar.classList.toggle('collapsed');
    });

    // Mobile Overlay Toggle
    mobileSidebarToggle.addEventListener('click', () => {
        sidebar.classList.add('open');
        sidebarOverlay.classList.add('show');
    });

    sidebarOverlay.addEventListener('click', () => {
        sidebar.classList.remove('open');
        sidebarOverlay.classList.remove('show');
    });

    // Close mobile menu on screen resize if layout transitions to desktop
    window.addEventListener('resize', () => {
        if (window.innerWidth > 991) {
            sidebar.classList.remove('open');
            sidebarOverlay.classList.remove('show');
        }
    });

    // Active Sidebar item navigation simulation
    const menuLinks = document.querySelectorAll('.sidebar-menu-link');
    menuLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            menuLinks.forEach(item => item.classList.remove('active'));
            link.classList.add('active');
            
            // Simulating page context switch
            const pageTitle = link.querySelector('span').innerText;
            document.querySelector('.navbar-title').innerText = pageTitle;
        });
    });

    // ----------------------------------------------------
    // Mock Data Sets
    // ----------------------------------------------------
    const mockOrders = [
        { id: '#ORD-9582', customer: 'Sarah Connor', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=100&auto=format&fit=crop', product: 'MacBook Pro M3', amount: '$1,899.00', status: 'Success', date: 'Jun 25, 2026' },
        { id: '#ORD-8429', customer: 'Bruce Wayne', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop', product: 'iPad Pro OLED', amount: '$1,299.00', status: 'Pending', date: 'Jun 24, 2026' },
        { id: '#ORD-7319', customer: 'Clark Kent', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=100&auto=format&fit=crop', product: 'Sony WH-1000XM5', amount: '$349.00', status: 'Success', date: 'Jun 23, 2026' },
        { id: '#ORD-6401', customer: 'Diana Prince', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop', product: 'Apple Watch Ultra 2', amount: '$799.00', status: 'Cancelled', date: 'Jun 22, 2026' },
        { id: '#ORD-5328', customer: 'Peter Parker', avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=100&auto=format&fit=crop', product: 'iPhone 15 Pro Max', amount: '$1,199.00', status: 'Success', date: 'Jun 21, 2026' }
    ];

    const mockActivities = [
        { icon: 'green', text: 'New user registered: <strong>Sarah Connor</strong>', time: '5 mins ago' },
        { icon: 'purple', text: 'Order status updated to <strong>Pending</strong> for <strong>#ORD-8429</strong>', time: '12 mins ago' },
        { icon: 'orange', text: 'High CPU alert resolved on Server-02 Node', time: '1 hour ago' },
        { icon: 'blue', text: 'New item: <strong>MacBook Pro M3</strong> inventory restocked (+25 units)', time: '2 hours ago' },
        { icon: 'green', text: 'Hourly backup completed successfully', time: '4 hours ago' }
    ];

    // ----------------------------------------------------
    // Loading Skeleton Screen Simulation
    // ----------------------------------------------------
    const skeletonScreen = document.getElementById('skeletonScreen');
    
    // Simulate API fetch delay (1.2 seconds)
    setTimeout(() => {
        // Transition skeleton fade out
        skeletonScreen.classList.add('fade-out');
        
        // Remove skeleton layout from DOM once transition finishes
        skeletonScreen.addEventListener('transitionend', () => {
            skeletonScreen.style.display = 'none';
        });

        // Populate table & activities
        renderOrders(mockOrders);
        renderActivities(mockActivities);

        // Initialize Charts
        initializeCharts();
    }, 1200);

    // ----------------------------------------------------
    // Rendering Helpers
    // ----------------------------------------------------
    function renderOrders(orders) {
        const tbody = document.querySelector('#ordersTable tbody');
        tbody.innerHTML = '';

        if (orders.length === 0) {
            tbody.innerHTML = `<tr><td colspan="7" class="text-center text-muted py-4">No matching orders found</td></tr>`;
            return;
        }

        orders.forEach(order => {
            const statusClass = order.status.toLowerCase();
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${order.id}</td>
                <td>
                    <div class="order-customer">
                        <img src="${order.avatar}" alt="${order.customer}" class="order-customer-avatar">
                        <span>${order.customer}</span>
                    </div>
                </td>
                <td>${order.product}</td>
                <td>${order.amount}</td>
                <td>
                    <span class="order-status-badge ${statusClass}">
                        <i class="bi bi-dot" style="font-size: 1.25rem; line-height: 0;"></i>
                        ${order.status}
                    </span>
                </td>
                <td>${order.date}</td>
                <td>
                    <div class="table-actions">
                        <button class="table-action-btn view-btn" title="View details" data-id="${order.id}">
                            <i class="bi bi-eye"></i>
                        </button>
                        <button class="table-action-btn delete-btn" title="Cancel order" data-id="${order.id}">
                            <i class="bi bi-trash"></i>
                        </button>
                    </div>
                </td>
            `;
            tbody.appendChild(row);
        });

        // Re-attach listeners for order actions
        attachOrderActionListeners();
    }

    function renderActivities(activities) {
        const list = document.getElementById('activityFeedList');
        list.innerHTML = '';
        activities.forEach(act => {
            const li = document.createElement('li');
            li.className = 'activity-item';
            li.innerHTML = `
                <span class="activity-marker ${act.icon}"></span>
                <span class="activity-content">${act.text}</span>
                <span class="activity-time">${act.time}</span>
            `;
            list.appendChild(li);
        });
    }

    // ----------------------------------------------------
    // Action Simulations
    // ----------------------------------------------------
    function attachOrderActionListeners() {
        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const orderId = btn.getAttribute('data-id');
                const order = mockOrders.find(o => o.id === orderId);
                alert(`Order Details:\nID: ${order.id}\nCustomer: ${order.customer}\nProduct: ${order.product}\nAmount: ${order.amount}\nStatus: ${order.status}\nDate: ${order.date}`);
            });
        });

        document.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const orderId = btn.getAttribute('data-id');
                const orderIndex = mockOrders.findIndex(o => o.id === orderId);
                if (orderIndex > -1) {
                    if (confirm(`Are you sure you want to delete order ${orderId}?`)) {
                        mockOrders.splice(orderIndex, 1);
                        renderOrders(mockOrders);
                        
                        // Push log to activity feed
                        addSystemActivity('orange', `Order <strong>${orderId}</strong> was removed from the queue`, 'Just now');
                    }
                }
            });
        });
    }

    function addSystemActivity(icon, text, time) {
        mockActivities.unshift({ icon, text, time });
        if (mockActivities.length > 5) {
            mockActivities.pop(); // Keep to last 5 logs
        }
        renderActivities(mockActivities);
    }

    // New action button event simulation
    document.getElementById('newActionButton').addEventListener('click', () => {
        const orderId = `#ORD-${Math.floor(1000 + Math.random() * 9000)}`;
        const productsList = ['MacBook Pro M3', 'iPhone 15 Pro Max', 'iPad Pro OLED', 'Sony WH-1000XM5', 'Apple Watch Ultra 2'];
        const customersList = ['Tony Stark', 'Steve Rogers', 'Natasha Romanoff', 'Bruce Banner', 'Wanda Maximoff'];
        const avatarsList = [
            'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=100&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=100&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=100&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop'
        ];
        
        const randProduct = productsList[Math.floor(Math.random() * productsList.length)];
        const randCustomerIndex = Math.floor(Math.random() * customersList.length);
        const randCustomer = customersList[randCustomerIndex];
        const randAvatar = avatarsList[randCustomerIndex];
        const randAmount = `$${(150 + Math.random() * 1800).toFixed(2)}`;
        
        const newOrder = {
            id: orderId,
            customer: randCustomer,
            avatar: randAvatar,
            product: randProduct,
            amount: randAmount,
            status: 'Success',
            date: 'Jun 25, 2026'
        };

        mockOrders.unshift(newOrder);
        renderOrders(mockOrders);

        // Update metrics counter totals slightly as visual confirmation
        const currentRevenue = parseInt(document.getElementById('valRevenue').innerText.replace(/[$,]/g, ''));
        const newRevenueVal = currentRevenue + parseFloat(randAmount.replace('$', ''));
        document.getElementById('valRevenue').innerText = `$${newRevenueVal.toLocaleString('en-US', {maximumFractionDigits: 0})}`;

        const currentOrders = parseInt(document.getElementById('valOrders').innerText.replace(/,/g, ''));
        document.getElementById('valOrders').innerText = (currentOrders + 1).toLocaleString();

        addSystemActivity('green', `New transaction recorded <strong>${orderId}</strong> by <strong>${randCustomer}</strong>`, 'Just now');
    });

    // View All Orders alert simulation
    document.getElementById('btnViewAllOrders').addEventListener('click', () => {
        alert('Table shows all current live transactions. Integration with full paginated database API is available for production.');
    });

    // ----------------------------------------------------
    // Search Filtering
    // ----------------------------------------------------
    const dashboardSearch = document.getElementById('dashboardSearch');
    dashboardSearch.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        const filtered = mockOrders.filter(order => {
            return order.customer.toLowerCase().includes(query) ||
                   order.product.toLowerCase().includes(query) ||
                   order.id.toLowerCase().includes(query);
        });
        renderOrders(filtered);
    });

    // ----------------------------------------------------
    // Back to Top Button
    // ----------------------------------------------------
    const backToTopBtn = document.getElementById('backToTopBtn');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // ----------------------------------------------------
    // ChartJS Chart Instantiations
    // ----------------------------------------------------
    let revenueChart = null;
    let categoryChart = null;

    function initializeCharts() {
        const theme = htmlElement.getAttribute('data-theme');
        const gridColor = theme === 'dark' ? '#222533' : '#e2e8f0';
        const labelColor = theme === 'dark' ? '#808191' : '#64748b';

        // 1. Revenue Chart Context
        const revCtx = document.getElementById('revenueChart').getContext('2d');
        
        // Generate beautiful gradients
        const revGradient = revCtx.createLinearGradient(0, 0, 0, 300);
        revGradient.addColorStop(0, 'rgba(108, 93, 211, 0.85)');
        revGradient.addColorStop(1, 'rgba(108, 93, 211, 0.05)');

        const expGradient = revCtx.createLinearGradient(0, 0, 0, 300);
        expGradient.addColorStop(0, 'rgba(59, 130, 246, 0.85)');
        expGradient.addColorStop(1, 'rgba(59, 130, 246, 0.05)');

        revenueChart = new Chart(revCtx, {
            type: 'bar',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                datasets: [
                    {
                        label: 'Revenue',
                        data: [65000, 78000, 72000, 85000, 92000, 80000, 88000, 95000, 102000, 96000, 110000, 124563],
                        backgroundColor: revGradient,
                        borderRadius: 8,
                        hoverBackgroundColor: '#8a7cf0',
                        borderWidth: 0,
                        barPercentage: 0.5,
                        categoryPercentage: 0.7
                    },
                    {
                        label: 'Expenses',
                        data: [42000, 48000, 41000, 52000, 56000, 49000, 51000, 60000, 68000, 61000, 72000, 81000],
                        backgroundColor: expGradient,
                        borderRadius: 8,
                        hoverBackgroundColor: '#3b82f6',
                        borderWidth: 0,
                        barPercentage: 0.5,
                        categoryPercentage: 0.7
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false // Using custom legends in index.html for maximum styling
                    },
                    tooltip: {
                        backgroundColor: theme === 'dark' ? '#161824' : '#ffffff',
                        titleColor: theme === 'dark' ? '#ffffff' : '#0f172a',
                        bodyColor: theme === 'dark' ? '#e2e8f0' : '#334155',
                        borderColor: theme === 'dark' ? '#222533' : '#e2e8f0',
                        borderWidth: 1,
                        padding: 12,
                        cornerRadius: 10,
                        callbacks: {
                            label: function(context) {
                                let label = context.dataset.label || '';
                                if (label) {
                                    label += ': ';
                                }
                                if (context.parsed.y !== null) {
                                    label += new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(context.parsed.y);
                                }
                                return label;
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            color: labelColor,
                            font: {
                                family: 'Outfit',
                                size: 11
                            }
                        }
                    },
                    y: {
                        grid: {
                            color: gridColor,
                            drawTicks: false
                        },
                        border: {
                            dash: [5, 5] // Dotted grid lines
                        },
                        ticks: {
                            color: labelColor,
                            font: {
                                family: 'Outfit',
                                size: 11
                            },
                            callback: function(value) {
                                return '$' + (value / 1000) + 'k';
                            }
                        }
                    }
                }
            }
        });

        // 2. Category Sales Chart (Doughnut)
        const catCtx = document.getElementById('categoryChart').getContext('2d');
        const themeColors = theme === 'dark' 
            ? ['#00f2fe', '#6c5dd3', '#3de082', '#ff754c'] 
            : ['#3b82f6', '#8a7cf0', '#10b981', '#f59e0b'];

        categoryChart = new Chart(catCtx, {
            type: 'doughnut',
            data: {
                labels: ['Electronics', 'Clothing', 'Books', 'Other'],
                datasets: [{
                    data: [45, 30, 15, 10],
                    backgroundColor: themeColors,
                    borderWidth: theme === 'dark' ? 3 : 2,
                    borderColor: theme === 'dark' ? '#161824' : '#ffffff',
                    hoverOffset: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '72%',
                plugins: {
                    legend: {
                        display: false // Using custom legends in index.html
                    },
                    tooltip: {
                        backgroundColor: theme === 'dark' ? '#161824' : '#ffffff',
                        titleColor: theme === 'dark' ? '#ffffff' : '#0f172a',
                        bodyColor: theme === 'dark' ? '#e2e8f0' : '#334155',
                        borderColor: theme === 'dark' ? '#222533' : '#e2e8f0',
                        borderWidth: 1,
                        padding: 10,
                        cornerRadius: 10,
                        callbacks: {
                            label: function(context) {
                                return ` ${context.label}: ${context.parsed}%`;
                            }
                        }
                    }
                }
            }
        });

        // Chart Filter event listeners
        document.querySelectorAll('.chart-filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.chart-filter-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const range = btn.getAttribute('data-range');
                if (range === 'weekly') {
                    // Update dataset for weekly view simulation
                    revenueChart.data.labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
                    revenueChart.data.datasets[0].data = [12000, 15000, 11000, 18000, 14000, 20000, 22000];
                    revenueChart.data.datasets[1].data = [8000, 9500, 7800, 11000, 10500, 13000, 14500];
                } else {
                    // Reset to monthly simulation
                    revenueChart.data.labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
                    revenueChart.data.datasets[0].data = [65000, 78000, 72000, 85000, 92000, 80000, 88000, 95000, 102000, 96000, 110000, 124563];
                    revenueChart.data.datasets[1].data = [42000, 48000, 41000, 52000, 56000, 49000, 51000, 60000, 68000, 61000, 72000, 81000];
                }
                revenueChart.update();
            });
        });
    }

    function updateChartsTheme(theme) {
        const gridColor = theme === 'dark' ? '#222533' : '#e2e8f0';
        const labelColor = theme === 'dark' ? '#808191' : '#64748b';
        
        // Update scales colors
        revenueChart.options.scales.x.ticks.color = labelColor;
        revenueChart.options.scales.y.ticks.color = labelColor;
        revenueChart.options.scales.y.grid.color = gridColor;

        // Update tooltips style
        const tooltipBg = theme === 'dark' ? '#161824' : '#ffffff';
        const tooltipBorder = theme === 'dark' ? '#222533' : '#e2e8f0';
        const tooltipText = theme === 'dark' ? '#e2e8f0' : '#334155';
        const titleText = theme === 'dark' ? '#ffffff' : '#0f172a';

        [revenueChart, categoryChart].forEach(chart => {
            chart.options.plugins.tooltip.backgroundColor = tooltipBg;
            chart.options.plugins.tooltip.borderColor = tooltipBorder;
            chart.options.plugins.tooltip.titleColor = titleText;
            chart.options.plugins.tooltip.bodyColor = tooltipText;
        });

        // Update Category Chart colors
        const themeColors = theme === 'dark' 
            ? ['#00f2fe', '#6c5dd3', '#3de082', '#ff754c'] 
            : ['#3b82f6', '#8a7cf0', '#10b981', '#f59e0b'];
        
        categoryChart.data.datasets[0].backgroundColor = themeColors;
        categoryChart.data.datasets[0].borderColor = theme === 'dark' ? '#161824' : '#ffffff';
        categoryChart.data.datasets[0].borderWidth = theme === 'dark' ? 3 : 2;

        revenueChart.update();
        categoryChart.update();
    }

    // ----------------------------------------------------
    // Dynamic Design: Periodically add logs to simulate live feed
    // ----------------------------------------------------
    const logSentences = [
        { icon: 'blue', text: 'Daily summary reports generated successfully' },
        { icon: 'green', text: 'User <strong>Thomas Miller</strong> updated profile' },
        { icon: 'purple', text: 'Payment invoice cleared for <strong>#ORD-7319</strong>' },
        { icon: 'orange', text: 'Inventory low: <strong>iPad Pro OLED</strong> (< 5 items left)' },
        { icon: 'red', text: 'Suspicious login warning resolved for region: IP-88.192.x' }
    ];

    setInterval(() => {
        // Only run after skeleton is dismissed
        if (skeletonScreen.style.display === 'none') {
            const randomLog = logSentences[Math.floor(Math.random() * logSentences.length)];
            addSystemActivity(randomLog.icon, randomLog.text, 'Just now');
        }
    }, 20000); // Trigger every 20 seconds
});
