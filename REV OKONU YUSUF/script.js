/* ============================================
   Rev. Okonu Yusuf - Ministry Website Scripts
   ============================================ */

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    
    // ========================================
    // Mobile Menu Toggle
    // ========================================
    const mobileMenu = document.getElementById('mobile-menu');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileMenu) {
        mobileMenu.addEventListener('click', function() {
            mobileMenu.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }
    
    // Close mobile menu when clicking a nav link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function() {
            mobileMenu.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // ========================================
    // Navbar Scroll Effect
    // ========================================
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // ========================================
    // Smooth Scroll for Anchor Links
    // ========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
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
    
    // ========================================
    // Contact Form Handling
    // ========================================
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const data = Object.fromEntries(formData.entries());
            
            // Simple validation
            if (!data.name || !data.email || !data.message) {
                alert('Please fill in all required fields.');
                return;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(data.email)) {
                alert('Please enter a valid email address.');
                return;
            }
            
            // Simulate form submission (in production, send to server)
            alert('Thank you for your message! We will get back to you soon.');
            this.reset();
        });
    }
    
    // ========================================
    // Newsletter Form
    // ========================================
    const newsletterForms = document.querySelectorAll('.newsletter-form');
    
    newsletterForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = this.querySelector('input[type="email"]');
            const email = emailInput.value;
            
            if (email) {
                alert('Thank you for subscribing to our newsletter!');
                emailInput.value = '';
            }
        });
    });
    
    // ========================================
    // Scroll Animation Observer
    // ========================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe all elements we want to animate on scroll
    const animatedElements = document.querySelectorAll('.ministry-card, .gallery-item, .section-title, .about-content, .contact-content, .footer-content');
    
    animatedElements.forEach((el, index) => {
        el.classList.add('scroll-animate');
        // Add staggered delay for grid items
        if (el.classList.contains('ministry-card') || el.classList.contains('gallery-item')) {
            el.style.transitionDelay = `${(index % 6) * 0.1}s`;
        }
        observer.observe(el);
    });
    
    // Add animate-in class styles dynamically
    const style = document.createElement('style');
    style.textContent = `
        .scroll-animate {
            opacity: 0;
            transform: translateY(40px);
            transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .gallery-item.scroll-animate {
            transform: scale(0.9);
        }
        .scroll-animate.animate-in {
            opacity: 1 !important;
            transform: translateY(0) scale(1) !important;
        }
    `;
    document.head.appendChild(style);
    
    // ========================================
    // Gallery Lightbox
    // ========================================
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const closeLightbox = document.getElementById('close-lightbox');
    
    if (lightbox && lightboxImg && closeLightbox) {
        galleryItems.forEach(item => {
            item.addEventListener('click', function() {
                const img = this.querySelector('img');
                if (img) {
                    lightbox.style.display = 'block';
                    lightboxImg.src = img.src;
                    document.body.style.overflow = 'hidden'; // Prevent scrolling behind lightbox
                }
            });
        });
        
        closeLightbox.addEventListener('click', function() {
            lightbox.style.display = 'none';
            document.body.style.overflow = 'auto'; // Restore scrolling
        });
        
        // Close when clicking outside the image
        lightbox.addEventListener('click', function(e) {
            if (e.target === lightbox) {
                lightbox.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
    }
    
    // ========================================
    // Birthday Banner Logic
    // ========================================
    const currentDate = new Date();
    const currentMonth = currentDate.getMonth();
    const currentDay = currentDate.getDate();
    const banner = document.getElementById('birthday-banner');
    const closeBtn = document.getElementById('close-banner');

    // Display banner if today is June 9th (Month index 5)
    if (currentMonth === 5 && currentDay === 9 && banner) {
        setTimeout(function() {
            banner.classList.remove('hidden');
        }, 1500); // Show banner much faster!
    }

    if (closeBtn && banner) {
        closeBtn.addEventListener('click', function() {
            banner.classList.add('hidden');
        });
    }

    // ========================================
    // Console Welcome Message
    // ========================================
    console.log('%cWelcome to Rev. Okonu Yusuf Ministry Website', 'color: #ffd700; font-size: 20px; font-weight: bold;');
    console.log('%cGod is good all the time!', 'color: #00c853; font-size: 14px;');
    
});

// ========================================
// Preload Images (Performance)
// ========================================
window.addEventListener('load', function() {
    // Add loaded class to body when all resources are ready
    document.body.classList.add('loaded');
});
// Modal functionality
function openModal(productName) {
    document.getElementById('modalTitle').textContent = productName;
    document.getElementById('product').value = productName;
    
    // Show specific items selection for Media Coverage
    const supportItemsContainer = document.getElementById('support-items-container');
    if (supportItemsContainer) {
        if (productName === 'Media Coverage') {
            supportItemsContainer.style.display = 'block';
        } else {
            supportItemsContainer.style.display = 'none';
        }
    }
    
    document.getElementById('supportModal').style.display = 'block';
}

function closeModal() {
    document.getElementById('supportModal').style.display = 'none';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('supportModal');
    if (event.target == modal) {
        modal.style.display = 'none';
    }
}
