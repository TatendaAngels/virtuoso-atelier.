// ===== GLOBAL VARIABLES =====
let inquiryCart = JSON.parse(localStorage.getItem('virtuosoInquiryCart')) || [];
let currentLightboxIndex = 0;
let testimonialIndex = 0;

// ===== DATASETS =====
const pencilArtworks = [
    { id: 1, title: "Ethereal Dawn", size: "A0", price: 620, image: "assets/images/pencil-drawings/pencil-drawings1.jpeg", category: "landscape" },
    { id: 2, title: "Silent Symphony", size: "A1", price: 420, image: "assets/images/pencil-drawings/pencil-drawings2.jpeg", category: "abstract" },
    { id: 3, title: "Urban Echoes", size: "A2", price: 260, image: "assets/images/pencil-drawings/pencil-drawings3.jpeg", category: "urban" },
    { id: 4, title: "Whispering Woods", size: "A3", price: 130, image: "assets/images/pencil-drawings/pencil-drawings4.jpeg", category: "nature" },
    { id: 5, title: "Portrait of Serenity", size: "A4", price: 50, image: "assets/images/pencil-drawings/pencil-drawings5.jpeg", category: "portrait" },
    { id: 6, title: "Celestial Dance", size: "A0", price: 620, image: "assets/images/pencil-drawings/pencil-drawings6.jpeg", category: "abstract" },
    { id: 7, title: "Industrial Dreams", size: "A1", price: 420, image: "assets/images/pencil-drawings/pencil-drawings7.jpeg", category: "urban" },
    { id: 8, title: "Ocean's Whisper", size: "A2", price: 260, image: "assets/images/pencil-drawings/pencil-drawings8.jpeg", category: "nature" },
    { id: 9, title: "Timeless Gaze", size: "A3", price: 130, image: "assets/images/pencil-drawings/pencil-drawings9.jpeg", category: "portrait" },
    { id: 10, title: "Mountain Majesty", size: "A4", price: 50, image: "assets/images/pencil-drawings/pencil-drawings10.jpeg", category: "landscape" }
];

const metalArtworks = [
    { id: 11, title: "Metallic Fusion", size: "A0", price: 0, image: "assets/images/metal-prints/metal-prints1.jpeg", comingSoon: true },
    { id: 12, title: "Chrome Dreams", size: "A1", price: 0, image: "assets/images/metal-prints/metal-prints2.jpeg", comingSoon: true },
    { id: 13, title: "Steel Reflections", size: "A2", price: 0, image: "assets/images/metal-prints/metal-prints3.jpeg", comingSoon: true },
    { id: 14, title: "Brilliant Horizon", size: "A3", price: 0, image: "assets/images/metal-prints/metal-prints4.jpeg", comingSoon: true },
    { id: 15, title: "Copper Essence", size: "A4", price: 0, image: "assets/images/metal-prints/metal-prints5.jpeg", comingSoon: true },
    { id: 16, title: "Titanium Flow", size: "A0", price: 0, image: "assets/images/metal-prints/metal-prints6.jpeg", comingSoon: true },
    { id: 17, title: "Aluminum Symphony", size: "A1", price: 0, image: "assets/images/metal-prints/metal-prints7.jpeg", comingSoon: true },
    { id: 18, title: "Silver Mist", size: "A2", price: 0, image: "assets/images/metal-prints/metal-prints8.jpeg", comingSoon: true },
    { id: 19, title: "Gold Veil", size: "A3", price: 0, image: "assets/images/metal-prints/metal-prints9.jpeg", comingSoon: true },
    { id: 20, title: "Platinum Echo", size: "A4", price: 0, image: "assets/images/metal-prints/metal-prints10.jpeg", comingSoon: true }
];

const testimonials = [
    { 
        name: "Sarah Munemo", 
        photo: "assets/images/clients/clients1.jpeg", 
        artwork: "Ethereal Dawn (A0)", 
        quote: "The detail in this pencil drawing is absolutely breathtaking. It has become the centerpiece of my living room." 
    },
    { 
        name: "Michael Shinga", 
        photo: "assets/images/clients/clients2.jpeg", 
        artwork: "Urban Echoes (A2)", 
        quote: "Exceptional quality and professionalism. The artwork arrived perfectly packaged and exceeded my expectations." 
    },
    { 
        name: "Emma Matono", 
        photo: "assets/images/clients/clients3.jpeg", 
        artwork: "Portrait of Serenity (A4)", 
        quote: "A beautiful custom portrait that captured my grandmother's spirit perfectly. Highly recommended!" 
    },
    { 
        name: "David Gundeya", 
        photo: "assets/images/clients/clients4.jpeg", 
        artwork: "Whispering Woods (A3)", 
        quote: "The attention to detail is incredible. Every time I look at it, I discover something new." 
    },
    { 
        name: "Lisa Mapfumo", 
        photo: "assets/images/clients/clients5.jpeg", 
        artwork: "Silent Symphony (A1)", 
        quote: "Working with Virtuoso Atelier was a pleasure from start to finish. The final piece is stunning." 
    }
];

// ===== DOM ELEMENTS =====
const elements = {
    navMenu: document.querySelector('.nav-menu'),
    menuToggle: document.querySelector('.menu-toggle'),
    pencilGrid: document.getElementById('pencil-grid'),
    metalGrid: document.getElementById('metal-grid'),
    filterButtons: document.querySelectorAll('.filter-btn'),
    inquiryModal: document.getElementById('inquiry-modal'),
    inquiryItems: document.getElementById('inquiry-items'),
    inquiryTotal: document.getElementById('inquiry-total'),
    cartCount: document.querySelector('.cart-count'),
    lightbox: document.getElementById('lightbox'),
    lightboxImage: document.getElementById('lightbox-image'),
    lightboxTitle: document.getElementById('lightbox-title'),
    lightboxSize: document.getElementById('lightbox-size'),
    lightboxPrice: document.getElementById('lightbox-price'),
    sliderTrack: document.querySelector('.slider-track'),
    sliderDots: document.querySelector('.slider-dots'),
    prevBtn: document.querySelector('.prev-btn'),
    nextBtn: document.querySelector('.next-btn'),
    contactForm: document.getElementById('contact-form'),
    clearInquiryBtn: document.getElementById('clear-inquiry'),
    sendInquiryBtn: document.getElementById('send-inquiry'),
    currentYear: document.getElementById('current-year')
};

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    initializeWebsite();
    updateCartCount();
    renderArtworks();
    renderTestimonials();
    setupEventListeners();
    setupFormValidation();
});

function initializeWebsite() {
    // Set current year in footer
    if (elements.currentYear) {
        elements.currentYear.textContent = new Date().getFullYear();
    }
    
    // Initialize testimonial slider
    updateSlider();
    
    // Initialize lightbox navigation
    document.querySelectorAll('.lightbox-nav').forEach(btn => {
        btn.addEventListener('click', function() {
            const direction = this.classList.contains('prev') ? -1 : 1;
            navigateLightbox(direction);
        });
    });
}

// ===== ARTWORK RENDERING =====
function renderArtworks() {
    // Render pencil drawings
    elements.pencilGrid.innerHTML = '';
    pencilArtworks.forEach(artwork => {
        const artworkCard = createArtworkCard(artwork, 'pencil');
        elements.pencilGrid.appendChild(artworkCard);
    });
    
    // Render metal prints
    elements.metalGrid.innerHTML = '';
    metalArtworks.forEach(artwork => {
        const artworkCard = createArtworkCard(artwork, 'metal');
        elements.metalGrid.appendChild(artworkCard);
    });
}

function createArtworkCard(artwork, type) {
    const card = document.createElement('div');
    card.className = 'artwork-card';
    card.dataset.id = artwork.id;
    card.dataset.size = artwork.size;
    
    const imageContainer = document.createElement('div');
    imageContainer.className = 'artwork-image-container';
    
    const img = document.createElement('img');
    img.src = artwork.image;
    img.alt = artwork.title;
    img.className = 'artwork-image';
    img.loading = 'lazy';
    img.style.cursor = 'pointer';
    
    // Add error handling for image loading
    img.onerror = function() {
        console.error('Failed to load image:', artwork.image);
        this.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 100 100"><rect width="100" height="100" fill="%23f0f0f0"/><text x="50%" y="50%" font-family="sans-serif" font-size="10" text-anchor="middle" dominant-baseline="middle" fill="%23999">Image not found</text></svg>';
        this.alt = 'Image not available: ' + artwork.title;
    };
    
    img.onload = function() {
        console.log('Successfully loaded:', artwork.image);
    };
    
    img.addEventListener('click', () => openLightbox(artwork, type));
    
    imageContainer.appendChild(img);
    
    if (type === 'metal' || artwork.comingSoon) {
        const comingSoonOverlay = document.createElement('div');
        comingSoonOverlay.className = 'coming-soon-overlay';
        comingSoonOverlay.innerHTML = '<span>COMING SOON</span>';
        imageContainer.appendChild(comingSoonOverlay);
    }
    
    card.appendChild(imageContainer);
    
    return card;
}

// ===== FILTER FUNCTIONALITY =====
elements.filterButtons.forEach(button => {
    button.addEventListener('click', function() {
        // Remove active class from all buttons
        elements.filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        this.classList.add('active');
        
        const filterValue = this.dataset.filter;
        filterArtworks(filterValue);
    });
});

function filterArtworks(filter) {
    const allCards = document.querySelectorAll('#pencil-grid .artwork-card');
    
    allCards.forEach(card => {
        if (filter === 'all' || card.dataset.size === filter) {
            card.style.display = 'block';
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 10);
        } else {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            setTimeout(() => {
                card.style.display = 'none';
            }, 300);
        }
    });
}

// ===== INQUIRY CART FUNCTIONALITY =====
function addToInquiry(artwork, type) {
    // Check if already in cart
    const existingIndex = inquiryCart.findIndex(item => item.id === artwork.id);
    
    if (existingIndex > -1) {
        alert('This item is already in your inquiry cart.');
        return;
    }
    
    // Add to cart
    const cartItem = {
        ...artwork,
        type: type,
        dateAdded: new Date().toISOString()
    };
    
    inquiryCart.push(cartItem);
    saveCartToStorage();
    updateCartCount();
    
    // Show confirmation
    showNotification(`${artwork.title} added to inquiry cart`);
}

function removeFromInquiry(itemId) {
    inquiryCart = inquiryCart.filter(item => item.id !== itemId);
    saveCartToStorage();
    updateCartCount();
    updateInquiryModal();
}

function clearInquiryCart() {
    if (inquiryCart.length === 0) return;
    
    if (confirm('Are you sure you want to clear your inquiry cart?')) {
        inquiryCart = [];
        saveCartToStorage();
        updateCartCount();
        updateInquiryModal();
        showNotification('Inquiry cart cleared');
    }
}

function saveCartToStorage() {
    localStorage.setItem('virtuosoInquiryCart', JSON.stringify(inquiryCart));
}

function updateCartCount() {
    if (elements.cartCount) {
        elements.cartCount.textContent = inquiryCart.length;
    }
}

function updateInquiryModal() {
    if (!elements.inquiryItems) return;
    
    elements.inquiryItems.innerHTML = '';
    
    if (inquiryCart.length === 0) {
        const emptyMsg = document.createElement('p');
        emptyMsg.className = 'empty-cart-message';
        emptyMsg.textContent = 'Your inquiry cart is empty';
        elements.inquiryItems.appendChild(emptyMsg);
        elements.inquiryTotal.textContent = '0';
        return;
    }
    
    let total = 0;
    
    inquiryCart.forEach(item => {
        const itemElement = document.createElement('div');
        itemElement.className = 'inquiry-item';
        
        const itemInfo = document.createElement('div');
        itemInfo.innerHTML = `
            <strong>${item.title}</strong><br>
            <small>${item.size} | ${item.type === 'pencil' ? 'Pencil Drawing' : 'Metal Print'}</small>
        `;
        
        const itemActions = document.createElement('div');
        itemActions.innerHTML = `
            <span class="item-price">${item.price > 0 ? `$${item.price}` : 'Price TBA'}</span>
            <button class="remove-item" data-id="${item.id}">&times;</button>
        `;
        
        itemElement.appendChild(itemInfo);
        itemElement.appendChild(itemActions);
        elements.inquiryItems.appendChild(itemElement);
        
        if (item.price > 0) {
            total += item.price;
        }
        
        // Add event listener to remove button
        itemActions.querySelector('.remove-item').addEventListener('click', function() {
            removeFromInquiry(item.id);
        });
    });
    
    elements.inquiryTotal.textContent = total;
}

function sendInquiryEmail() {
    if (inquiryCart.length === 0) {
        alert('Your inquiry cart is empty. Please add items first.');
        return;
    }
    
    const subject = 'Artwork Inquiry from Virtuoso Atelier Website';
    let body = `Hello Virtuoso Atelier,\n\nI am interested in the following artworks:\n\n`;
    
    inquiryCart.forEach((item, index) => {
        body += `${index + 1}. ${item.title} (${item.size}) - ${item.type === 'pencil' ? 'Pencil Drawing' : 'Metal Print'}\n`;
        if (item.price > 0) {
            body += `   Price: $${item.price}\n`;
        }
        body += '\n';
    });
    
    body += `\nPlease contact me with more information about these pieces.\n\nThank you!`;
    
    // Create mailto link
    const mailtoLink = `mailto:gumbochumatatenda1@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    // Open email client
    window.location.href = mailtoLink;
}

// ===== LIGHTBOX GALLERY =====
function openLightbox(artwork, type) {
    currentLightboxIndex = type === 'pencil' 
        ? pencilArtworks.findIndex(item => item.id === artwork.id) 
        : metalArtworks.findIndex(item => item.id === artwork.id);
    
    elements.lightboxImage.src = artwork.image;
    elements.lightboxImage.alt = artwork.title;
    elements.lightboxTitle.textContent = artwork.title;
    elements.lightboxSize.textContent = `Size: ${artwork.size}`;
    elements.lightboxPrice.textContent = type === 'pencil' ? `Price: $${artwork.price}` : 'Coming Soon';
    
    elements.lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    elements.lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function navigateLightbox(direction) {
    // Determine which array to use based on current artwork
    const currentArtwork = pencilArtworks.concat(metalArtworks).find(art => 
        art.title === elements.lightboxTitle.textContent
    );
    
    let array, index;
    
    if (pencilArtworks.some(art => art.title === currentArtwork.title)) {
        array = pencilArtworks;
        index = pencilArtworks.findIndex(art => art.title === currentArtwork.title);
    } else {
        array = metalArtworks;
        index = metalArtworks.findIndex(art => art.title === currentArtwork.title);
    }
    
    index += direction;
    
    if (index < 0) index = array.length - 1;
    if (index >= array.length) index = 0;
    
    const artwork = array[index];
    const type = array === pencilArtworks ? 'pencil' : 'metal';
    
    openLightbox(artwork, type);
}

// ===== TESTIMONIAL SLIDER =====
function renderTestimonials() {
    if (!elements.sliderTrack || !elements.sliderDots) return;
    
    // Clear existing content
    elements.sliderTrack.innerHTML = '';
    elements.sliderDots.innerHTML = '';
    
    testimonials.forEach((testimonial, index) => {
        // Create slide
        const slide = document.createElement('div');
        slide.className = 'testimonial-slide';
        slide.dataset.index = index;
        
        slide.innerHTML = `
            <img src="${testimonial.photo}" alt="${testimonial.name}" class="client-photo">
            <blockquote class="testimonial-quote">"${testimonial.quote}"</blockquote>
            <div class="client-info">
                <p class="client-name">${testimonial.name}</p>
                <p class="client-artwork">${testimonial.artwork}</p>
            </div>
        `;
        
        elements.sliderTrack.appendChild(slide);
        
        // Create dot
        const dot = document.createElement('button');
        dot.className = `slider-dot ${index === 0 ? 'active' : ''}`;
        dot.dataset.index = index;
        dot.setAttribute('aria-label', `Go to testimonial ${index + 1}`);
        dot.addEventListener('click', () => goToTestimonial(index));
        
        elements.sliderDots.appendChild(dot);
    });
    
    updateSlider();
}

function updateSlider() {
    if (!elements.sliderTrack) return;
    
    const slideWidth = elements.sliderTrack.clientWidth;
    elements.sliderTrack.style.transform = `translateX(-${testimonialIndex * slideWidth}px)`;
    
    // Update dots
    document.querySelectorAll('.slider-dot').forEach((dot, index) => {
        dot.classList.toggle('active', index === testimonialIndex);
    });
}

function goToTestimonial(index) {
    testimonialIndex = index;
    updateSlider();
}

function nextTestimonial() {
    testimonialIndex = (testimonialIndex + 1) % testimonials.length;
    updateSlider();
}

function prevTestimonial() {
    testimonialIndex = (testimonialIndex - 1 + testimonials.length) % testimonials.length;
    updateSlider();
}

// ===== FORM VALIDATION =====
function setupFormValidation() {
    if (!elements.contactForm) return;
    
    elements.contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateForm()) {
            // Form is valid - submit via Formspree or EmailJS
            submitContactForm();
        }
    });
    
    // Real-time validation
    const inputs = elements.contactForm.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        input.addEventListener('input', function() {
            clearFieldError(this);
        });
    });
}

function validateForm() {
    let isValid = true;
    
    const requiredFields = elements.contactForm.querySelectorAll('[required]');
    requiredFields.forEach(field => {
        if (!validateField(field)) {
            isValid = false;
        }
    });
    
    return isValid;
}

function validateField(field) {
    const value = field.value.trim();
    const errorElement = document.getElementById(`${field.id}-error`);
    
    if (!errorElement) return true;
    
    // Clear previous error
    errorElement.textContent = '';
    field.style.borderColor = '';
    
    // Check if required field is empty
    if (field.hasAttribute('required') && !value) {
        errorElement.textContent = 'This field is required';
        field.style.borderColor = '#e74c3c';
        return false;
    }
    
    // Email validation
    if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            errorElement.textContent = 'Please enter a valid email address';
            field.style.borderColor = '#e74c3c';
            return false;
        }
    }
    
    return true;
}

function clearFieldError(field) {
    const errorElement = document.getElementById(`${field.id}-error`);
    if (errorElement) {
        errorElement.textContent = '';
        field.style.borderColor = '';
    }
}

function submitContactForm() {
    const formData = new FormData(elements.contactForm);
    const formMessage = document.getElementById('form-message');
    
    // For Formspree integration (you need to update the action URL)
    // elements.contactForm.action = 'https://formspree.io/f/YOUR_FORM_ID';
    // elements.contactForm.submit();
    
    // For demo purposes - show success message
    formMessage.innerHTML = `
        <div class="success-message">
            <i class="fas fa-check-circle"></i>
            Thank you for your message! We'll get back to you within 24 hours.
        </div>
    `;
    formMessage.style.color = '#2ecc71';
    
    // Reset form
    elements.contactForm.reset();
    
    // Clear message after 5 seconds
    setTimeout(() => {
        formMessage.innerHTML = '';
    }, 5000);
}

// ===== EVENT LISTENERS =====
function setupEventListeners() {
    // Mobile menu toggle
    if (elements.menuToggle) {
        elements.menuToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            elements.navMenu.classList.toggle('active');
        });
    }
    
    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            elements.menuToggle.classList.remove('active');
            elements.navMenu.classList.remove('active');
        });
    });
    
    // Inquiry cart modal
    const inquiryCartLink = document.querySelector('.inquiry-cart a');
    if (inquiryCartLink) {
        inquiryCartLink.addEventListener('click', function(e) {
            e.preventDefault();
            updateInquiryModal();
            elements.inquiryModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }
    
    // Modal close buttons
    document.querySelectorAll('.modal-close, .lightbox-close').forEach(btn => {
        btn.addEventListener('click', function() {
            this.closest('.modal, .lightbox').classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    });
    
    // Close modal when clicking outside
    document.querySelectorAll('.modal, .lightbox').forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                this.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
    });
    
    // Clear inquiry button
    if (elements.clearInquiryBtn) {
        elements.clearInquiryBtn.addEventListener('click', clearInquiryCart);
    }
    
    // Send inquiry button
    if (elements.sendInquiryBtn) {
        elements.sendInquiryBtn.addEventListener('click', sendInquiryEmail);
    }
    
    // Testimonial navigation
    if (elements.prevBtn) {
        elements.prevBtn.addEventListener('click', prevTestimonial);
    }
    
    if (elements.nextBtn) {
        elements.nextBtn.addEventListener('click', nextTestimonial);
    }
    
    // Auto-advance testimonials
    setInterval(nextTestimonial, 5000);
    
    // Size guide hover effects
    document.querySelectorAll('.size-bar').forEach(bar => {
        bar.addEventListener('mouseenter', function() {
            const size = this.dataset.size;
            const dimensions = getDimensionsForSize(size);
            this.title = `${size}: ${dimensions}`;
        });
    });
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href === '#') return;
            
            e.preventDefault();
            const targetElement = document.querySelector(href);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Newsletter form
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = this.querySelector('input[type="email"]');
            const email = emailInput.value.trim();
            
            if (email) {
                showNotification('Thank you for subscribing to our newsletter!');
                emailInput.value = '';
                
                // In a real implementation, you would send this to your email service
                // console.log('Newsletter subscription:', email);
            }
        });
    }
}

// ===== HELPER FUNCTIONS =====
function getDimensionsForSize(size) {
    const dimensions = {
        'A0': '841 × 1189 mm',
        'A1': '594 × 841 mm',
        'A2': '420 × 594 mm',
        'A3': '297 × 420 mm',
        'A4': '210 × 297 mm'
    };
    
    return dimensions[size] || '';
}

function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: var(--primary-accent);
        color: white;
        padding: 12px 20px;
        border-radius: 4px;
        box-shadow: var(--shadow-medium);
        z-index: 3000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 10);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// ===== WINDOW EVENT LISTENERS =====
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    const scrollPosition = window.scrollY;
    
    if (scrollPosition > 100) {
        navbar.style.padding = '10px 0';
        navbar.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.padding = '15px 0';
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
    }
    
    // Fade-in animations on scroll
    const fadeElements = document.querySelectorAll('.section-title, .section-subtitle, .artwork-card');
    fadeElements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.2;
        
        if (elementPosition < screenPosition) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
});

window.addEventListener('resize', updateSlider);