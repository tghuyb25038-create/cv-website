// ===== HAMBURGER MENU ====
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

// Close menu when clicking on a link
const navLinks = document.querySelectorAll('.nav-menu a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger?.classList.remove('active');
        navMenu?.classList.remove('active');
    });
});

// ===== PARTICLE EFFECT ON HERO ====
function createParticles() {
    const container = document.getElementById('particlesContainer');
    if (!container) return;

    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        const size = Math.random() * 5 + 2;
        const x = Math.random() * window.innerWidth;
        const y = Math.random() * window.innerHeight;
        const duration = Math.random() * 3 + 2;
        const delay = Math.random() * 2;
        
        particle.style.cssText = `
            left: ${x}px;
            top: ${y}px;
            width: ${size}px;
            height: ${size}px;
            background: radial-gradient(circle, #00d4ff, #1e90ff);
            border-radius: 50%;
            opacity: ${Math.random() * 0.5 + 0.3};
            animation: float ${duration}s ease-in-out ${delay}s infinite;
            box-shadow: 0 0 ${size * 2}px rgba(0, 212, 255, 0.5);
        `;
        
        container.appendChild(particle);
    }
}

// Initialize particles on page load
window.addEventListener('load', createParticles);

// ===== COUNTER ANIMATION ====
function animateCounter(element, target) {
    let current = 0;
    const increment = target / 50;
    const duration = 2000; // 2 seconds
    const stepTime = duration / 50;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + '+';
        }
    }, stepTime);
}

// Observe stats for animation
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
            const statCard = entry.target;
            const numberElement = statCard.querySelector('.stat-number');
            const target = parseInt(numberElement.textContent);
            
            if (!isNaN(target)) {
                animateCounter(numberElement, target);
                statCard.classList.add('animated');
                statsObserver.unobserve(statCard);
            }
        }
    });
}, { threshold: 0.5 });

// ===== HEADER SCROLL EFFECT ====
const header = document.querySelector('header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header?.classList.add('scrolled');
    } else {
        header?.classList.remove('scrolled');
    }
});

// ===== SET ACTIVE NAVIGATION LINK ====
function setActiveNav() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

setActiveNav();

// ===== FORM VALIDATION ====
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Get form data
        const fullName = document.getElementById('fullName').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const message = document.getElementById('message').value.trim();
        
        // Validation
        let isValid = true;
        const inputs = [fullName, email, phone, message];
        const inputElements = [
            document.getElementById('fullName'),
            document.getElementById('email'),
            document.getElementById('phone'),
            document.getElementById('message')
        ];
        
        // Reset error states
        inputElements.forEach(input => {
            input.classList.remove('input-error');
        });
        
        // Check required fields
        if (!fullName) {
            document.getElementById('fullName').classList.add('input-error');
            isValid = false;
        }
        
        if (!email) {
            document.getElementById('email').classList.add('input-error');
            isValid = false;
        }
        
        if (!isValidEmail(email) && email) {
            document.getElementById('email').classList.add('input-error');
            isValid = false;
        }
        
        if (!phone) {
            document.getElementById('phone').classList.add('input-error');
            isValid = false;
        }
        
        if (!message) {
            document.getElementById('message').classList.add('input-error');
            isValid = false;
        }
        
        // Display message
        const messageDiv = document.getElementById('formMessage');
        
        if (isValid) {
            // Simulate sending (in production, this would send to a server)
            console.log('Form data:', { fullName, email, phone, message });
            
            messageDiv.classList.remove('error');
            messageDiv.classList.add('success');
            messageDiv.textContent = '✓ Cảm ơn! Tin nhắn của bạn đã được gửi thành công.';
            
            // Reset form
            contactForm.reset();
            
            // Hide message after 5 seconds
            setTimeout(() => {
                messageDiv.classList.remove('success');
            }, 5000);
        } else {
            messageDiv.classList.remove('success');
            messageDiv.classList.add('error');
            messageDiv.textContent = '✗ Vui lòng điền đầy đủ và chính xác tất cả các thông tin!';
        }
    });
}

// Email validation helper
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// ===== INTERSECTION OBSERVER FOR ANIMATIONS ====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = getAnimation(entry.target.dataset.animation) || 'fadeInUp 0.8s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all elements with data-animation attribute
document.querySelectorAll('[data-animation]').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});

function getAnimation(animationType) {
    const animations = {
        'fade-in': 'fadeInUp 0.8s ease-out forwards',
        'fade-in-left': 'fadeInLeft 0.8s ease-out forwards',
        'fade-in-right': 'fadeInRight 0.8s ease-out forwards',
    };
    return animations[animationType] || null;
}

// ===== SKILL BAR ANIMATION ====
const skillBars = document.querySelectorAll('.skill-progress');
const skillObserverOptions = {
    threshold: 0.5
};

const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const width = entry.target.style.width;
            entry.target.style.width = '0';
            setTimeout(() => {
                entry.target.style.width = width;
            }, 100);
            skillObserver.unobserve(entry.target);
        }
    });
}, skillObserverOptions);

skillBars.forEach(bar => {
    skillObserver.observe(bar);
});

// ===== SMOOTH SCROLL FOR ANCHOR LINKS ====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// ===== PAGE LOAD ANIMATION ====
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

document.body.style.opacity = '0';
