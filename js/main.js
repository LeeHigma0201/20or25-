/**
 * Lennox Fields Mental Health Services
 * Main JavaScript File
 */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {

    // ===================================
    // Mobile Menu Toggle
    // ===================================
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mainNav = document.querySelector('.main-nav');

    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            mainNav.classList.toggle('active');

            // Animate hamburger menu
            const spans = this.querySelectorAll('span');
            spans.forEach(span => span.classList.toggle('active'));
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!mainNav.contains(event.target) && !mobileMenuToggle.contains(event.target)) {
                mainNav.classList.remove('active');
            }
        });

        // Close menu when clicking on a link
        const navLinks = document.querySelectorAll('.main-nav a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                mainNav.classList.remove('active');
            });
        });
    }

    // ===================================
    // Smooth Scrolling for Anchor Links
    // ===================================
    const anchorLinks = document.querySelectorAll('a[href^="#"]');

    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');

            // Skip if href is just "#"
            if (href === '#') return;

            const target = document.querySelector(href);

            if (target) {
                e.preventDefault();
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ===================================
    // Form Validation
    // ===================================
    const contactForms = document.querySelectorAll('.contact-form');

    contactForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            // Get form fields
            const name = form.querySelector('input[name="name"]');
            const email = form.querySelector('input[name="email"]');
            const phone = form.querySelector('input[name="phone"]');
            const message = form.querySelector('textarea[name="message"]');

            // Reset previous error states
            clearErrors(form);

            let isValid = true;

            // Validate name
            if (!name.value.trim()) {
                showError(name, 'Please enter your name');
                isValid = false;
            }

            // Validate email
            if (!email.value.trim()) {
                showError(email, 'Please enter your email');
                isValid = false;
            } else if (!isValidEmail(email.value)) {
                showError(email, 'Please enter a valid email address');
                isValid = false;
            }

            // Validate phone (optional but if provided, should be valid)
            if (phone && phone.value.trim() && !isValidPhone(phone.value)) {
                showError(phone, 'Please enter a valid phone number');
                isValid = false;
            }

            // Validate message
            if (message && !message.value.trim()) {
                showError(message, 'Please enter a message');
                isValid = false;
            }

            if (isValid) {
                // Show success message
                showSuccessMessage(form);
                // In a real implementation, this would submit to a server
                // For now, we'll just reset the form after a delay
                setTimeout(() => {
                    form.reset();
                }, 2000);
            }
        });
    });

    // ===================================
    // Helper Functions
    // ===================================

    function showError(input, message) {
        const formGroup = input.closest('.form-group');
        const error = document.createElement('div');
        error.className = 'error-message';
        error.style.color = '#E57373';
        error.style.fontSize = '0.9rem';
        error.style.marginTop = '0.25rem';
        error.textContent = message;

        input.style.borderColor = '#E57373';
        formGroup.appendChild(error);
    }

    function clearErrors(form) {
        const errorMessages = form.querySelectorAll('.error-message');
        errorMessages.forEach(msg => msg.remove());

        const inputs = form.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
            input.style.borderColor = '';
        });
    }

    function isValidEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    function isValidPhone(phone) {
        // Remove all non-digit characters
        const cleaned = phone.replace(/\D/g, '');
        // Check if it's a valid length (10 or 11 digits)
        return cleaned.length === 10 || cleaned.length === 11;
    }

    function showSuccessMessage(form) {
        // Remove any existing success messages
        const existingSuccess = form.querySelector('.success-message');
        if (existingSuccess) existingSuccess.remove();

        const success = document.createElement('div');
        success.className = 'success-message';
        success.style.cssText = `
            background: #68B684;
            color: white;
            padding: 1rem;
            border-radius: 8px;
            margin-top: 1rem;
            text-align: center;
            font-weight: 600;
        `;
        success.textContent = 'Thank you! We\'ll be in touch soon.';

        form.appendChild(success);

        // Remove success message after 3 seconds
        setTimeout(() => {
            success.remove();
        }, 3000);
    }

    // ===================================
    // Scroll-based Header Shadow
    // ===================================
    const header = document.querySelector('.main-header');

    if (header) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 10) {
                header.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
            } else {
                header.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.05)';
            }
        });
    }

    // ===================================
    // Intersection Observer for Animations
    // ===================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for fade-in animation
    const animatedElements = document.querySelectorAll('.service-card, .testimonial-card, .faq-item, .step');

    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // ===================================
    // FAQ Accordion (if needed)
    // ===================================
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('h3');
        if (question) {
            question.style.cursor = 'pointer';
            question.addEventListener('click', function() {
                item.classList.toggle('expanded');
            });
        }
    });

    // ===================================
    // Click-to-Call Analytics (placeholder)
    // ===================================
    const phoneLinks = document.querySelectorAll('a[href^="tel:"]');

    phoneLinks.forEach(link => {
        link.addEventListener('click', function() {
            // In a real implementation, this would track the event
            console.log('Phone link clicked');
            // Example: gtag('event', 'phone_click', { 'event_category': 'engagement' });
        });
    });

    // ===================================
    // CTA Button Analytics (placeholder)
    // ===================================
    const ctaButtons = document.querySelectorAll('.cta-button');

    ctaButtons.forEach(button => {
        button.addEventListener('click', function() {
            const buttonText = this.textContent.trim();
            console.log('CTA clicked:', buttonText);
            // Example: gtag('event', 'cta_click', { 'button_text': buttonText });
        });
    });

    // ===================================
    // Self-Assessment Tool (if on resources page)
    // ===================================
    const assessmentForm = document.querySelector('#self-assessment-form');

    if (assessmentForm) {
        assessmentForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Calculate score from checkboxes or radio buttons
            const responses = this.querySelectorAll('input:checked');
            let score = 0;

            responses.forEach(response => {
                score += parseInt(response.value) || 0;
            });

            // Show results
            const resultsDiv = document.querySelector('#assessment-results');
            if (resultsDiv) {
                let resultMessage = '';

                if (score < 5) {
                    resultMessage = 'Your responses suggest you may be experiencing mild symptoms. Consider reaching out for support.';
                } else if (score < 10) {
                    resultMessage = 'Your responses suggest you may be experiencing moderate symptoms. We recommend scheduling a consultation.';
                } else {
                    resultMessage = 'Your responses suggest you may be experiencing significant symptoms. Please reach out for professional support soon.';
                }

                resultMessage += '<br><br><strong>Note:</strong> This is not a diagnostic tool. For a proper assessment, please schedule a consultation with a licensed mental health professional.';

                resultsDiv.innerHTML = resultMessage;
                resultsDiv.style.cssText = `
                    background: #F5F5F5;
                    padding: 1.5rem;
                    border-radius: 8px;
                    border-left: 4px solid #4A90A4;
                    margin-top: 1.5rem;
                `;
            }
        });
    }

    // ===================================
    // Emergency Resources Banner
    // ===================================
    function createEmergencyBanner() {
        const banner = document.createElement('div');
        banner.className = 'emergency-banner';
        banner.style.cssText = `
            background: #F6AD55;
            color: #2D3748;
            padding: 0.75rem;
            text-align: center;
            position: sticky;
            top: 0;
            z-index: 999;
            font-weight: 600;
            font-size: 0.95rem;
        `;
        banner.innerHTML = `
            <span>In crisis? Call 988 (Suicide & Crisis Lifeline) or go to your nearest emergency room.</span>
            <button onclick="this.parentElement.remove()" style="background: none; border: none; color: #2D3748; font-weight: bold; margin-left: 1rem; cursor: pointer;">✕</button>
        `;

        // Only show if user seems to be in distress (e.g., visited crisis page)
        // For now, we'll comment this out
        // document.body.insertBefore(banner, document.body.firstChild);
    }

    // ===================================
    // Console Info (development)
    // ===================================
    console.log('%cLennox Fields Mental Health Services', 'color: #4A90A4; font-size: 16px; font-weight: bold;');
    console.log('%cWebsite loaded successfully', 'color: #68B684; font-size: 12px;');
});

// ===================================
// Service Worker Registration (for PWA - future enhancement)
// ===================================
if ('serviceWorker' in navigator) {
    // Uncomment when ready to implement PWA
    // navigator.serviceWorker.register('/sw.js')
    //     .then(reg => console.log('Service Worker registered'))
    //     .catch(err => console.log('Service Worker registration failed'));
}
