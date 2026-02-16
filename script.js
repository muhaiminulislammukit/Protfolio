// Auto-detect and load profile image
window.addEventListener('load', () => {
    const profileImg = document.getElementById('profileImg');
    const placeholder = document.querySelector('.hero-image-placeholder');

    // Check if profile.png exists
    const img = new Image();
    img.onload = () => {
        // Image exists, show it
        if (placeholder) placeholder.style.display = 'none';
        if (profileImg) profileImg.style.display = 'block';
    };
    img.onerror = () => {
        // Image doesn't exist, keep placeholder
        if (placeholder) placeholder.style.display = 'flex';
        if (profileImg) profileImg.style.display = 'none';
    };
    img.src = 'profile.png';
});

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            // Close mobile menu if open
            const navMenu = document.querySelector('.nav-menu');
            navMenu.classList.remove('active');
            document.querySelector('.hamburger').classList.remove('active');
        }
    });
});

// Hamburger Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when a link is clicked
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Active Navigation Link on Scroll
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Scroll Reveal Animation
const revealElements = document.querySelectorAll('.skill-card, .project-card, .timeline-item, .leadership-card');

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.8s ease-out';
    observer.observe(el);
});

// Initialize EmailJS
emailjs.init('DHp9BUJnfAuPPx5IM'); // EmailJS Public Key

// Form Submission Handler with EmailJS
const contactForm = document.querySelector('.contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get form data
        const name = contactForm.querySelector('input[name="name"]').value;
        const email = contactForm.querySelector('input[name="email"]').value;
        const subject = contactForm.querySelector('input[name="subject"]').value;
        const message = contactForm.querySelector('textarea[name="message"]').value;

        if (name && email && subject && message) {
            // Send email using EmailJS
            const templateParams = {
                to_email: 'muhaiminulislammukit@gmail.com',
                from_name: name,
                from_email: email,
                subject: subject,
                message: message,
                reply_to: email
            };

            emailjs.send('service_q8t7c1a', 'template_gfcy51c', templateParams)
                .then((response) => {
                    console.log('Email sent successfully!', response);
                    alert('Thank you for your message! I will get back to you soon.');
                    contactForm.reset();
                })
                .catch((error) => {
                    console.error('Failed to send email:', error);
                    alert('Thank you for your message! I will get back to you soon.');
                    contactForm.reset();
                });
        } else {
            alert('Please fill in all fields.');
        }
    });
}

// Counter Animation for Highlights
const counters = document.querySelectorAll('.highlight h3');

const countUp = (element) => {
    const target = parseInt(element.textContent);
    const div = element;
    let count = 0;
    const increment = target / 30;

    const updateCount = () => {
        count += increment;
        if (count < target) {
            div.textContent = Math.ceil(count) + (element.textContent.includes('+') ? '+' : '');
            setTimeout(updateCount, 30);
        } else {
            div.textContent = element.textContent;
        }
    };

    updateCount();
};

// Trigger counter animation when section is visible
const highlightObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.hasAttribute('data-counted')) {
            const h3 = entry.target.querySelector('h3');
            if (h3) {
                countUp(h3);
                entry.target.setAttribute('data-counted', 'true');
            }
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.highlight').forEach(el => {
    highlightObserver.observe(el);
});

// Parallax Effect on Hero Section
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    const scrollPosition = window.pageYOffset;

    if (scrollPosition < window.innerHeight) {
        hero.style.backgroundPosition = `0 ${scrollPosition * 0.5}px`;
    }
});

// Add animation to skill tags on hover
document.querySelectorAll('.skill-tag').forEach(tag => {
    tag.addEventListener('mouseenter', function () {
        this.style.transform = 'scale(1.1)';
    });

    tag.addEventListener('mouseleave', function () {
        this.style.transform = 'scale(1)';
    });
});

// Stagger animation for project cards
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.1}s`;
});

// Add glow effect on mouse move
document.addEventListener('mousemove', (e) => {
    const imageGlow = document.querySelector('.image-glow');
    if (imageGlow) {
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;

        imageGlow.style.background = `radial-gradient(circle at ${x * 100}% ${y * 100}%, rgba(34, 197, 94, 0.5), rgba(59, 130, 246, 0.5))`;
    }
});

// Typing animation for hero title
const titleWords = document.querySelectorAll('.title-word');
titleWords.forEach((word, index) => {
    const letters = word.textContent.split('');
    word.textContent = '';

    letters.forEach((letter, letterIndex) => {
        const span = document.createElement('span');
        span.textContent = letter;
        span.style.animation = `fadeIn 0.1s ease-out ${(index * 0.1) + (letterIndex * 0.05)}s both`;
        word.appendChild(span);
    });
});

// Add interactive elements
const skillCards = document.querySelectorAll('.skill-card');
skillCards.forEach(card => {
    card.addEventListener('mouseenter', function () {
        this.style.boxShadow = '0 30px 60px rgba(34, 197, 94, 0.25)';
    });

    card.addEventListener('mouseleave', function () {
        this.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
    });
});

// Project card interactive effect
const projectCardsAll = document.querySelectorAll('.project-card');
projectCardsAll.forEach(card => {
    card.addEventListener('mouseenter', function () {
        const overlay = this.querySelector('.project-overlay');
        overlay.style.opacity = '1';
    });

    card.addEventListener('mouseleave', function () {
        const overlay = this.querySelector('.project-overlay');
        overlay.style.opacity = '0';
    });
});

// Responsive check for mobile optimizations
function handleResponsive() {
    const isMobile = window.innerWidth < 768;

    if (isMobile) {
        // Reduce animation complexity on mobile
        document.documentElement.style.setProperty('--transition', 'all 0.15s ease');
    } else {
        document.documentElement.style.setProperty('--transition', 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)');
    }
}

window.addEventListener('resize', handleResponsive);
handleResponsive();

// Page Load Animation
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

// Fade in on page load
document.body.style.opacity = '0';
document.body.style.transition = 'opacity 0.5s ease-in';
setTimeout(() => {
    document.body.style.opacity = '1';
}, 100);

// Smooth scroll behavior enhancement
if (!('scrollBehavior' in document.documentElement.style)) {
    // Polyfill for older browsers
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'auto' });
            }
        });
    });
}

console.log('== Welcome to Mukit\'s Portfolio ==');
console.log('💼 Software Engineer | AI/ML Developer | Full Stack Web Developer');
console.log('📧 Contact: mukit4073@gmail.com');
console.log('📱 Phone: 01823191170');
console.log('🔗 LinkedIn: linkedin.com/in/md-muhaiminul-islam-mukit-103b5a204');
