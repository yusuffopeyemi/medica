  // ========== ANIMATED NUMBER COUNTERS ==========
        // This is the JavaScript code that makes numbers count up from 0 to target values
        
        // Target values (the numbers you want to count up to)
        const counters = [
            { id: 'counterProducts', target: 10000, suffix: '+', isPercentage: false },
            { id: 'counterPartners', target: 500, suffix: '+', isPercentage: false },
            { id: 'counterSupport', target: 24, suffix: '/7', isPercentage: false },
            { id: 'counterSatisfaction', target: 99.8, suffix: '%', isPercentage: true }
        ];

        // Store animation status to prevent multiple triggers
        let animationsStarted = false;
        let animatedCounters = {};

        // Function to animate a single counter
        function animateCounter(counterId, targetValue, suffix, isPercentage) {
            const element = document.getElementById(counterId);
            if (!element) return;
            
            let currentValue = 0;
            const duration = 2000; // 2 seconds animation
            const stepTime = 20; // Update every 20ms
            const steps = duration / stepTime;
            const increment = targetValue / steps;
            
            const interval = setInterval(() => {
                currentValue += increment;
                if (currentValue >= targetValue) {
                    currentValue = targetValue;
                    if (isPercentage) {
                        element.textContent = currentValue.toFixed(1) + suffix;
                    } else {
                        element.textContent = Math.floor(currentValue).toLocaleString() + suffix;
                    }
                    clearInterval(interval);
                    animatedCounters[counterId] = true;
                } else {
                    if (isPercentage) {
                        element.textContent = currentValue.toFixed(1) + suffix;
                    } else {
                        element.textContent = Math.floor(currentValue).toLocaleString() + suffix;
                    }
                }
            }, stepTime);
        }

        // Function to start all counters
        function startCounters() {
            if (animationsStarted) return;
            animationsStarted = true;
            
            counters.forEach(counter => {
                animateCounter(counter.id, counter.target, counter.suffix, counter.isPercentage);
            });
        }

        // Intersection Observer to detect when stats section is visible
        // This ensures counters only start when user scrolls to them
        const observerOptions = {
            threshold: 0.3, // Trigger when 30% of the section is visible
            rootMargin: "0px 0px -50px 0px"
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    startCounters();
                    // Once started, we can disconnect the observer
                    observer.disconnect();
                }
            });
        }, observerOptions);

        // Observe the stats section
        const statsSection = document.querySelector('.stats-section');
        if (statsSection) {
            observer.observe(statsSection);
        } else {
            // Fallback: start counters after a short delay if section not found
            setTimeout(startCounters, 500);
        }

        // ========== CART AND WISHLIST FUNCTIONS ==========
        function getCart() {
            return JSON.parse(localStorage.getItem('labmart_cart') || '[]');
        }

        function getWishlist() {
            return JSON.parse(localStorage.getItem('labmart_wishlist') || '[]');
        }

        function updateCounters() {
            const cartCount = getCart().reduce((sum, item) => sum + (item.qty || 1), 0);
            const wishCount = getWishlist().length;
            
            const cartBadge = document.getElementById('cartCount');
            const wishBadge = document.getElementById('wishlistCount');
            
            if (cartBadge) cartBadge.innerText = cartCount;
            if (wishBadge) wishBadge.innerText = wishCount;
        }

        // Mobile menu toggle
        const mobileToggle = document.getElementById('mobileToggle');
        const navMenu = document.getElementById('navMenu');
        
        if (mobileToggle) {
            mobileToggle.addEventListener('click', () => {
                navMenu.classList.toggle('active');
            });
        }

        // Initialize counters on page load
        updateCounters();

        // For browsers that might not support Intersection Observer,
        // add a fallback timeout
        setTimeout(() => {
            if (!animationsStarted) {
                startCounters();
            }
        }, 1000);

        