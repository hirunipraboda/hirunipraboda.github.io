// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    initAOS();
    setupNavigation();
    setupScrollToTop();
    setupFormValidation();
    setupSmoothScrolling();
    setupHorizontalScrolling();
});

// ============================================
// AOS (ANIMATE ON SCROLL) INITIALIZATION
// ============================================

function initAOS() {
    AOS.init({
        duration: 1000,
        once: true,
        offset: 100,
        easing: 'ease-out-cubic'
    });
}

// ============================================
// NAVIGATION SETUP
// ============================================

function setupNavigation() {
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    const sections = document.querySelectorAll('section');

    // Set active link on scroll
    window.addEventListener('scroll', function() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // Close mobile menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            const navbarCollapse = document.querySelector('.navbar-collapse');
            if (navbarCollapse.classList.contains('show')) {
                const toggle = document.querySelector('.navbar-toggler');
                toggle.click();
            }
        });
    });

    // Update AOS on scroll
    window.addEventListener('scroll', function() {
        AOS.refresh();
    });
}

// ============================================
// SMOOTH SCROLLING
// ============================================

function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#' && document.querySelector(href)) {
                e.preventDefault();
                
                const targetElement = document.querySelector(href);
                const offsetTop = targetElement.offsetTop - 80;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ============================================
// HORIZONTAL SCROLLING FOR TECH SKILLS
// ============================================

function setupHorizontalScrolling() {
    const scrollContainer = document.querySelector('.tech-skills-scroll');
    
    if (!scrollContainer) return;
    
    // Enable smooth horizontal scrolling with mouse wheel
    scrollContainer.addEventListener('wheel', function(e) {
        if (e.deltaY !== 0) {
            e.preventDefault();
            scrollContainer.scrollLeft += e.deltaY;
        }
    }, { passive: false });
    
    // Optional: Add keyboard navigation
    scrollContainer.addEventListener('keydown', function(e) {
        const scrollAmount = 300;
        if (e.key === 'ArrowRight') {
            e.preventDefault();
            scrollContainer.scrollLeft += scrollAmount;
        } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            scrollContainer.scrollLeft -= scrollAmount;
        }
    });
}

// ============================================
// SCROLL TO TOP BUTTON
// ============================================

function setupScrollToTop() {
    const scrollTopBtn = document.getElementById('scrollTopBtn');

    // Show button when scroll down
    window.addEventListener('scroll', function() {
        if (window.scrollY > 500) {
            scrollTopBtn.classList.add('show');
        } else {
            scrollTopBtn.classList.remove('show');
        }
    });

    // Scroll to top on button click
    scrollTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ============================================
// FORM VALIDATION & SUBMISSION
// ============================================

function setupFormValidation() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const subject = document.getElementById('subject').value.trim();
            const message = document.getElementById('message').value.trim();
            
            // Validate form
            if (!name || !email || !subject || !message) {
                showAlert('Please fill in all fields', 'warning');
                return;
            }
            
            // Validate email
            if (!isValidEmail(email)) {
                showAlert('Please enter a valid email address', 'warning');
                return;
            }
            
            // Submit form using Formspree (GitHub Pages compatible)
            submitForm(name, email, subject, message);
        });
    }
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function submitForm(name, email, subject, message) {
    const submitBtn = document.querySelector('.contact-form .btn-primary');
    const originalText = submitBtn.innerHTML;
    
    // Show loading state
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    
    // Prepare form data
    const formData = new FormData();
    formData.append('name', name);
    formData.append('email', email);
    formData.append('subject', subject);
    formData.append('message', message);
    
    // Submit to Formspree endpoint
    // Note: You need to set up Formspree at https://formspree.io/ and get your form ID
    const formspreeEndpoint = 'https://formspree.io/f/YOUR_FORM_ID'; // Replace with your Formspree ID
    
    fetch(formspreeEndpoint, {
        method: 'POST',
        body: formData,
        headers: {
            'Accept': 'application/json'
        }
    })
    .then(response => {
        if (response.ok) {
            showAlert('Message sent successfully! I\'ll get back to you soon.', 'success');
            document.getElementById('contactForm').reset();
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
        } else {
            throw new Error('Form submission failed');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        // Fallback: Create mailto link
        const mailtoLink = `mailto:hirunipraboda728@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;
        window.location.href = mailtoLink;
        showAlert('Opening email client. If it doesn\'t open, please email me directly.', 'info');
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
    });
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

function showAlert(message, type = 'info') {
    // Create alert element
    const alert = document.createElement('div');
    alert.className = `alert alert-${type} alert-dismissible fade show`;
    alert.style.position = 'fixed';
    alert.style.top = '100px';
    alert.style.right = '20px';
    alert.style.zIndex = '2000';
    alert.style.maxWidth = '400px';
    alert.style.minWidth = '300px';
    alert.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(alert);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        alert.remove();
    }, 5000);
}

// ============================================
// KEYBOARD NAVIGATION
// ============================================

document.addEventListener('keydown', function(e) {
    // Jump to top with Home key
    if (e.key === 'Home') {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
    
    // Jump to bottom with End key
    if (e.key === 'End') {
        e.preventDefault();
        window.scrollTo({
            top: document.body.scrollHeight,
            behavior: 'smooth'
        });
    }
});

// ============================================
// PERFORMANCE OPTIMIZATION
// ============================================

// Lazy load images when they come into view
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ============================================
// ACCESSIBILITY ENHANCEMENTS
// ============================================

// Add focus visible styles to interactive elements
document.addEventListener('keydown', function(e) {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-nav');
    }
});

document.addEventListener('mousedown', function() {
    document.body.classList.remove('keyboard-nav');
});

// ============================================
// ANALYTICS & TRACKING (Optional)
// ============================================

// Track which sections users visit
const sectionViewed = new Set();

function trackSectionView(sectionId) {
    if (!sectionViewed.has(sectionId)) {
        sectionViewed.add(sectionId);
        console.log(`User viewed: ${sectionId}`);
        
        // You can send this to your analytics service here
        // Example: gtag('event', 'section_view', { section: sectionId });
    }
}

window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            trackSectionView(section.id);
        }
    });
});

// ============================================
// CONSOLE WELCOME MESSAGE
// ============================================

console.log('%c🎯 Welcome to Hiruni Praboda\'s Portfolio!', 'color: #0066ff; font-size: 16px; font-weight: bold;');
console.log('%cLooking for opportunities? Let\'s connect!', 'color: #667eea; font-size: 14px;');
console.log('%cEmail: hirunipraboda728@gmail.com', 'color: #764ba2; font-size: 12px;');
