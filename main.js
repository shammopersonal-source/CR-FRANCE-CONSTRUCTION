
lucide.createIcons();


const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const closeMenuBtn = document.getElementById('close-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-link');

function toggleMenu() {
    const isHidden = mobileMenu.classList.contains('translate-x-full');
    if (isHidden) {
        mobileMenu.classList.remove('translate-x-full');
        document.body.style.overflow = 'hidden'; // Prevent scrolling
    } else {
        mobileMenu.classList.add('translate-x-full');
        document.body.style.overflow = ''; // Restore scrolling
    }
}

mobileMenuBtn.addEventListener('click', toggleMenu);
closeMenuBtn.addEventListener('click', toggleMenu);

mobileLinks.forEach(link => {
    link.addEventListener('click', toggleMenu);
});


const navbar = document.getElementById('navbar');
const navLogoText = document.getElementById('nav-logo-text');
const navSubText = document.getElementById('nav-sub-text');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('nav-scrolled', 'py-0');
        navbar.classList.remove('py-4');
    } else {
        navbar.classList.remove('nav-scrolled', 'py-0');
        navbar.classList.add('py-4');
    }
});


const contactForm = document.getElementById('contact-form');
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('button');
    const originalText = btn.innerText;
    
    btn.innerText = 'Message Envoyé !';
    btn.classList.add('bg-green-600');
    btn.classList.remove('bg-brand-accent');
    
    setTimeout(() => {
        btn.innerText = originalText;
        btn.classList.remove('bg-green-600');
        btn.classList.add('bg-brand-accent');
        contactForm.reset();
    }, 3000);
});
