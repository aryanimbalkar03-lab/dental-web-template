document.addEventListener('DOMContentLoaded', function() {
    
    // Initialize Smooth Scroll (Lenis)
    const lenis = new Lenis({ duration: 1.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), direction: 'vertical', smooth: true });
    function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);

    // Navigation Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.pageYOffset > 100);
        updateActiveNavLink();
    });

    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollY = window.pageYOffset;
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 150;
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${section.getAttribute('id')}`) link.classList.add('active');
                });
            }
        });
    }

    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Floating Particles
    const particlesContainer = document.getElementById('particles');
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
        particle.style.width = (Math.random() * 10 + 5) + 'px';
        particle.style.height = particle.style.width;
        particlesContainer.appendChild(particle);
    }

    // Scroll Animations
    const animateElements = document.querySelectorAll('.animate-on-scroll');
    const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                const statNumber = entry.target.querySelector('.stat-number');
                if (statNumber) animateCounter(statNumber);
            }
        });
    }, observerOptions);
    animateElements.forEach(el => observer.observe(el));

    function animateCounter(element) {
        const target = parseInt(element.getAttribute('data-count'));
        let current = 0;
        const step = target / 125;
        const counter = setInterval(() => {
            current += step;
            if (current >= target) { element.textContent = target.toLocaleString(); clearInterval(counter); }
            else { element.textContent = Math.floor(current).toLocaleString(); }
        }, 16);
    }

    // AI Stylist Section
    const optionBtns = document.querySelectorAll('.option-btn');
    const startCameraBtn = document.getElementById('start-camera');
    const analyzeFaceBtn = document.getElementById('analyze-face');
    const webcam = document.getElementById('webcam');
    const scanningAnimation = document.getElementById('scanning-animation');
    const resultsArea = document.getElementById('results-area');
    const closeResultsBtn = document.getElementById('close-results');
    const tryAgainBtn = document.getElementById('try-again');
    const bookThisLookBtn = document.getElementById('book-this-look');
    const bookingForm = document.getElementById('booking-form');
    let currentOption = 'haircolor';
    let stream = null;

    optionBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            optionBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentOption = btn.getAttribute('data-option');
            resultsArea.style.display = 'none';
        });
    });

    startCameraBtn.addEventListener('click', async () => {
        try {
            stream = await navigator.mediaDevices.getUserMedia({ video: { width: { ideal: 1280 }, height: { ideal: 720 }, facingMode: 'user' } });
            webcam.srcObject = stream;
            startCameraBtn.innerHTML = '<span class="btn-icon">✓</span><span class="btn-text">Camera Active</span>';
            startCameraBtn.disabled = true;
            analyzeFaceBtn.disabled = false;
            startCameraBtn.style.background = 'var(--gradient-pink)';
            startCameraBtn.style.color = 'white';
            startCameraBtn.style.borderColor = 'transparent';
        } catch (error) {
            alert('Please allow camera access to use the AI stylist feature.');
        }
    });

    analyzeFaceBtn.addEventListener('click', () => {
        if (!stream) return;
        scanningAnimation.classList.add('active');
        setTimeout(() => {
            scanningAnimation.classList.remove('active');
            showResults();
        }, 3000);
    });

    function showResults() {
        const recommendations = {
            haircolor: { titles: ['Warm Caramel Highlights', 'Soft Rose Gold', 'Classic Brunette'], descs: ['Perfect for your skin tone.', 'Complements your features.', 'Timeless elegance.'], scores: [92, 87, 85], images: ['https://images.unsplash.com/photo-1595476108010-b4d1f102b1b5?w=300&h=300&fit=crop', 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=300&h=300&fit=crop', 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?w=300&h=300&fit=crop'] },
            haircut: { titles: ['Layered Bob Cut', 'Long Beach Waves', 'Pixie Cut'], descs: ['Modern and versatile.', 'Effortless style.', 'Bold and chic.'], scores: [94, 89, 86], images: ['https://images.unsplash.com/photo-1562322140-8baeececf3df?w=300&h=300&fit=crop', 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=300&h=300&fit=crop', 'https://images.unsplash.com/photo-1595959183082-7bce70848dd8?w=300&h=300&fit=crop'] },
            makeup: { titles: ['Natural Glow Look', 'Smokey Eye Glam', 'Fresh Daytime Makeup'], descs: ['Enhances natural beauty.', 'Dramatic and elegant.', 'Light and fresh.'], scores: [91, 88, 90], images: ['https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=300&h=300&fit=crop', 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=300&h=300&fit=crop', 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=300&h=300&fit=crop'] }
        };
        const data = recommendations[currentOption];
        for (let i = 1; i <= 3; i++) {
            document.getElementById(`rec-img-${i}`).src = data.images[i-1];
            document.getElementById(`rec-title-${i}`).textContent = data.titles[i-1];
            document.getElementById(`rec-desc-${i}`).textContent = data.descs[i-1];
            const scoreFill = document.querySelector(`.recommendation-item:nth-child(${i}) .score-fill`);
            const scoreValue = document.querySelector(`.recommendation-item:nth-child(${i}) .score-value`);
            if (scoreFill && scoreValue) {
                scoreFill.style.width = '0%';
                setTimeout(() => { scoreFill.style.width = data.scores[i-1] + '%'; scoreValue.textContent = data.scores[i-1] + '%'; }, 100);
            }
        }
        resultsArea.style.display = 'block';
        resultsArea.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    closeResultsBtn.addEventListener('click', () => { resultsArea.style.display = 'none'; });
    tryAgainBtn.addEventListener('click', () => { resultsArea.style.display = 'none'; analyzeFaceBtn.disabled = false; });
    bookThisLookBtn.addEventListener('click', () => {
        const serviceSelect = document.getElementById('service');
        if (currentOption === 'haircolor' || currentOption === 'haircut') serviceSelect.value = 'haircut';
        else if (currentOption === 'makeup') serviceSelect.value = 'makeup';
        document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
    });

    // Booking Form
    const dateInput = document.getElementById('date');
    dateInput.setAttribute('min', new Date().toISOString().split('T')[0]);

    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const submitBtn = bookingForm.querySelector('.submit-btn');
        const btnText = submitBtn.querySelector('.btn-text');
        const btnLoader = submitBtn.querySelector('.btn-loader');
        btnText.style.display = 'none';
        btnLoader.style.display = 'block';
        submitBtn.disabled = true;

        const formData = new FormData(bookingForm);
        const bookingData = Object.fromEntries(formData.entries());

        setTimeout(() => {
            const modal = document.getElementById('success-modal');
            const bookingDetails = document.getElementById('booking-details');
            const serviceName = bookingData.service.charAt(0).toUpperCase() + bookingData.service.slice(1);
            const dateObj = new Date(bookingData.date);
            const formattedDate = dateObj.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
            const timeObj = new Date(`2000-01-01T${bookingData.time}`);
            const formattedTime = timeObj.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
            bookingDetails.innerHTML = `<strong>${serviceName}</strong><br>📅 ${formattedDate}<br>🕐 ${formattedTime}<br>👤 ${bookingData.name}`;
            modal.classList.add('active');
            bookingForm.reset();
            btnText.style.display = 'block';
            btnLoader.style.display = 'none';
            submitBtn.disabled = false;
        }, 2000);
    });

    const modal = document.getElementById('success-modal');
    document.getElementById('modal-close').addEventListener('click', () => { modal.classList.remove('active'); });
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('active'); });

    // Smooth Scroll for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });

    // Cart Functionality
    let cart = [];
    const cartBtn = document.getElementById('cartBtn');
    const cartModal = document.getElementById('cartModal');
    const closeCart = document.getElementById('closeCart');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    const cartCount = document.getElementById('cartCount');
    const clearCartBtn = document.getElementById('clearCart');
    const checkoutBtn = document.getElementById('checkoutBtn');
    const serviceLocation = document.getElementById('serviceLocation');

    // Open Cart
    if (cartBtn) {
        cartBtn.addEventListener('click', () => {
            cartModal.classList.add('active');
            renderCart();
        });
    }

    // Close Cart
    if (closeCart) {
        closeCart.addEventListener('click', () => {
            cartModal.classList.remove('active');
        });
    }

    // Close on overlay click
    cartModal.addEventListener('click', (e) => {
        if (e.target.classList.contains('cart-overlay')) {
            cartModal.classList.remove('active');
        }
    });

    // Add to Cart Buttons
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const serviceName = this.dataset.service;
            const price = parseInt(this.dataset.price);
            
            // Check if already in cart
            const existingItem = cart.find(item => item.name === serviceName);
            if (existingItem) {
                alert('This service is already in your cart!');
                return;
            }
            
            cart.push({ name: serviceName, price: price });
            updateCartCount();
            
            // Visual feedback
            this.textContent = '✓ Added';
            this.classList.add('added');
            setTimeout(() => {
                this.textContent = 'Add to Cart';
                this.classList.remove('added');
            }, 1500);
        });
    });

    // Update Cart Count
    function updateCartCount() {
        cartCount.textContent = cart.length;
        if (cart.length > 0) {
            cartBtn.style.background = 'rgba(255, 105, 180, 0.3)';
        } else {
            cartBtn.style.background = 'rgba(255,255,255,0.1)';
        }
    }

    // Render Cart
    function renderCart() {
        if (cart.length === 0) {
            cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
            cartTotal.textContent = '$0';
            return;
        }

        let total = 0;
        cartItems.innerHTML = '';
        
        cart.forEach((item, index) => {
            total += item.price;
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>$${item.price}</p>
                </div>
                <button class="remove-item" data-index="${index}">×</button>
            `;
            cartItems.appendChild(cartItem);
        });

        // Add home service fee if selected
        if (serviceLocation.value === 'home') {
            total += 50;
            const homeFeeItem = document.createElement('div');
            homeFeeItem.className = 'cart-item';
            homeFeeItem.innerHTML = `
                <div class="cart-item-info">
                    <h4>🏠 Home Service Fee</h4>
                    <p>$50</p>
                </div>
            `;
            cartItems.appendChild(homeFeeItem);
        }

        cartTotal.textContent = `$${total}`;

        // Remove item functionality
        document.querySelectorAll('.remove-item').forEach(btn => {
            btn.addEventListener('click', function() {
                const index = parseInt(this.dataset.index);
                cart.splice(index, 1);
                updateCartCount();
                renderCart();
            });
        });
    }

    // Clear Cart
    if (clearCartBtn) {
        clearCartBtn.addEventListener('click', () => {
            cart = [];
            updateCartCount();
            renderCart();
        });
    }

    // Service Location Change
    if (serviceLocation) {
        serviceLocation.addEventListener('change', renderCart);
    }

    // Checkout - Proceed to Book
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                alert('Your cart is empty! Please add services first.');
                return;
            }
            
            cartModal.classList.remove('active');
            
            // Scroll to booking section
            document.querySelector('#booking').scrollIntoView({ behavior: 'smooth' });
            
            // Pre-fill services in booking form
            const serviceSelect = document.getElementById('service');
            const serviceNames = cart.map(item => item.name);
            
            if (serviceNames.length > 1) {
                serviceSelect.value = 'multiple';
            } else if (serviceNames.length === 1) {
                // Try to match with existing options
                const serviceName = serviceNames[0].toLowerCase();
                if (serviceName.includes('makeup')) serviceSelect.value = 'makeup';
                else if (serviceName.includes('haircut') || serviceName.includes('color')) serviceSelect.value = 'haircut';
                else if (serviceName.includes('facial') || serviceName.includes('scrub') || serviceName.includes('manicure')) serviceSelect.value = 'bodycare';
                else if (serviceName.includes('massage')) serviceSelect.value = 'massage';
                else serviceSelect.value = 'multiple';
            }
            
            // Set notes with cart items
            const notesField = document.getElementById('notes');
            if (notesField) {
                notesField.value = 'Selected Services:\n' + serviceNames.map(s => `- ${s}`).join('\n') + 
                    '\n\nService Type: ' + (serviceLocation.value === 'home' ? 'Home Service' : 'In-Store');
            }
        });
    }

    // Service Type Tabs Filter
    document.querySelectorAll('.type-tab').forEach(tab => {
        tab.addEventListener('click', function() {
            // Update active state
            document.querySelectorAll('.type-tab').forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            const type = this.dataset.type;
            
            // Filter services
            document.querySelectorAll('.service-item').forEach(item => {
                if (type === 'all' || item.dataset.category === type) {
                    item.style.display = 'block';
                    setTimeout(() => item.classList.add('visible'), 50);
                } else {
                    item.style.display = 'none';
                    item.classList.remove('visible');
                }
            });
        });
    });

    console.log('%c🌸 ALORA BEAUTY SALON 🌸', 'font-size: 24px; font-weight: bold; color: #FF69B4;');
});
