// Countdown Timer
function updateCountdown() {
    const countdownDate = new Date().getTime() + (2 * 24 * 60 * 60 * 1000) + (12 * 60 * 60 * 1000) + (45 * 60 * 1000) + (30 * 1000);
    
    const timer = setInterval(function() {
        const now = new Date().getTime();
        const distance = countdownDate - now;
        
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        document.getElementById("days").textContent = String(days).padStart(2, '0');
        document.getElementById("hours").textContent = String(hours).padStart(2, '0');
        document.getElementById("minutes").textContent = String(minutes).padStart(2, '0');
        document.getElementById("seconds").textContent = String(seconds).padStart(2, '0');
        
        if (distance < 0) {
            clearInterval(timer);
            document.getElementById("days").textContent = "00";
            document.getElementById("hours").textContent = "00";
            document.getElementById("minutes").textContent = "00";
            document.getElementById("seconds").textContent = "00";
        }
    }, 1000);
}

// Popular Products Slider
function initSlider() {
    const popularContainer = document.querySelector('.popular-container');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    
    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => {
            popularContainer.scrollBy({
                left: -220,
                behavior: 'smooth'
            });
        });
        
        nextBtn.addEventListener('click', () => {
            popularContainer.scrollBy({
                left: 220,
                behavior: 'smooth'
            });
        });
    }
}

// Shopping Cart Functionality
let cart = [];
let wishlist = [];

function updateCartBadge() {
    const cartBadge = document.querySelector('.icon-btn .badge');
    if (cartBadge) {
        cartBadge.textContent = cart.length;
    }
}

function updateWishlistBadge() {
    const wishlistBadge = document.querySelector('.icon-btn:first-child .badge');
    if (wishlistBadge) {
        wishlistBadge.textContent = wishlist.length;
    }
}

// Add to Cart
function addToCart(productName, price) {
    const existingItem = cart.find(item => item.name === productName);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            name: productName,
            price: price,
            quantity: 1
        });
    }
    
    updateCartBadge();
    showNotification(`${productName} added to cart!`);
}

// Wishlist Toggle
function toggleWishlist(productName, button) {
    const index = wishlist.indexOf(productName);
    const icon = button.querySelector('i');
    
    if (index > -1) {
        wishlist.splice(index, 1);
        icon.classList.remove('fas');
        icon.classList.add('far');
        showNotification(`${productName} removed from wishlist`);
    } else {
        wishlist.push(productName);
        icon.classList.remove('far');
        icon.classList.add('fas');
        showNotification(`${productName} added to wishlist!`);
    }
    
    updateWishlistBadge();
}

// Show Notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #667eea, #764ba2);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Smooth Scroll for Navigation
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Search Functionality
function initSearch() {
    const searchInput = document.querySelector('.nav-search input');
    const searchBtn = document.querySelector('.search-btn');
    
    if (searchInput && searchBtn) {
        searchBtn.addEventListener('click', () => {
            const searchTerm = searchInput.value.trim();
            if (searchTerm) {
                showNotification(`Searching for: ${searchTerm}`);
                // Here you would implement actual search functionality
                searchInput.value = '';
            }
        });
        
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                searchBtn.click();
            }
        });
    }
}

// Newsletter Form
function initNewsletter() {
    const newsletterForm = document.querySelector('.newsletter-form');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = e.target.querySelector('input[type="email"]').value;
            
            if (email) {
                showNotification(`Successfully subscribed with: ${email}`);
                e.target.reset();
            }
        });
    }
}

// Category Cards Animation
function initCategoryCards() {
    const categoryCards = document.querySelectorAll('.category-card');
    
    categoryCards.forEach(card => {
        card.addEventListener('click', () => {
            const categoryName = card.querySelector('h3').textContent;
            showNotification(`Browsing ${categoryName} category`);
            // Here you would implement category filtering
        });
    });
}

// Product Cards Animation
function initProductCards() {
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        const addToCartBtn = card.querySelector('.add-to-cart');
        const wishlistBtn = card.querySelector('.wishlist-btn');
        const productName = card.querySelector('h3').textContent;
        const priceText = card.querySelector('.product-price, .deal-price').textContent;
        const price = parseFloat(priceText.replace(/[^0-9.]/g, ''));
        
        if (addToCartBtn) {
            addToCartBtn.addEventListener('click', () => {
                addToCart(productName, price);
            });
        }
        
        if (wishlistBtn) {
            wishlistBtn.addEventListener('click', () => {
                toggleWishlist(productName, wishlistBtn);
            });
        }
    });
}

// Popular Items Click Handler
function initPopularItems() {
    const popularItems = document.querySelectorAll('.popular-item');
    
    popularItems.forEach(item => {
        item.addEventListener('click', () => {
            const productName = item.querySelector('h4').textContent;
            showNotification(`Viewing ${productName} details`);
            // Here you would navigate to product details page
        });
    });
}

// CTA Button Handler
function initCTAButton() {
    const ctaBtn = document.querySelector('.cta-btn');
    
    if (ctaBtn) {
        ctaBtn.addEventListener('click', () => {
            showNotification('Redirecting to shop...');
            // Here you would navigate to shop page
        });
    }
}

// Intersection Observer for Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe sections
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
    
    // Observe product cards
    const productCards = document.querySelectorAll('.product-card, .category-card');
    productCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(card);
    });
}

// Mobile Menu Toggle (if needed)
function initMobileMenu() {
    // This would be implemented if you add a mobile menu toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    updateCountdown();
    initSlider();
    initSmoothScroll();
    initSearch();
    initNewsletter();
    initCategoryCards();
    initProductCards();
    initPopularItems();
    initCTAButton();
    initScrollAnimations();
    initMobileMenu();
    
    // Add loading animation
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Handle page visibility change to pause/resume countdown
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Pause countdown or other animations if needed
    } else {
        // Resume countdown or other animations
    }
});

// Add keyboard navigation for slider
document.addEventListener('keydown', (e) => {
    const popularContainer = document.querySelector('.popular-container');
    if (popularContainer && document.activeElement === popularContainer) {
        if (e.key === 'ArrowLeft') {
            popularContainer.scrollBy({
                left: -220,
                behavior: 'smooth'
            });
        } else if (e.key === 'ArrowRight') {
            popularContainer.scrollBy({
                left: 220,
                behavior: 'smooth'
            });
        }
    }
});

// Add touch swipe support for mobile
function initTouchSwipe() {
    const popularContainer = document.querySelector('.popular-container');
    let startX = 0;
    let scrollLeft = 0;
    
    if (popularContainer) {
        popularContainer.addEventListener('touchstart', (e) => {
            startX = e.touches[0].pageX - popularContainer.offsetLeft;
            scrollLeft = popularContainer.scrollLeft;
        });
        
        popularContainer.addEventListener('touchmove', (e) => {
            if (!startX) return;
            const x = e.touches[0].pageX - popularContainer.offsetLeft;
            const walk = (x - startX) * 2;
            popularContainer.scrollLeft = scrollLeft - walk;
        });
        
        popularContainer.addEventListener('touchend', () => {
            startX = 0;
        });
    }
}

// Initialize touch swipe
document.addEventListener('DOMContentLoaded', initTouchSwipe);
