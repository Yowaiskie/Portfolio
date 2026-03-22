document.addEventListener('DOMContentLoaded', () => {
    // Initialize AOS inside DOMContentLoaded to ensure the library is ready
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            once: true,
            offset: 100,
        });
    }

    // Mobile menu toggle logic
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileMenuIcon = document.getElementById('mobile-menu-icon');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
    const desktopNavLinks = document.querySelectorAll('.nav-link');

    function toggleMenu() {
        const isHidden = mobileMenu.classList.contains('hidden');
        if (isHidden) {
            mobileMenu.classList.remove('hidden');
            mobileMenuIcon.textContent = 'close';
        } else {
            mobileMenu.classList.add('hidden');
            mobileMenuIcon.textContent = 'menu';
        }
    }

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', toggleMenu);
    }

    // Close mobile menu when clicking a link
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
            mobileMenuIcon.textContent = 'menu';
        });
    });

    // Handle Active Link States
    function setActiveLink(clickedLink, linkNodes) {
        linkNodes.forEach(link => {
            link.classList.remove('text-primary', 'border-b-2', 'border-primary', 'pb-1');
            link.classList.add('text-slate-400');
            if (link.classList.contains('text-white')) {
                link.classList.remove('text-white');
            }
        });
        
        clickedLink.classList.remove('text-slate-400', 'text-white');
        clickedLink.classList.add('text-primary');
        if (clickedLink.classList.contains('nav-link')) {
            clickedLink.classList.add('border-b-2', 'border-primary', 'pb-1');
        }
    }

    desktopNavLinks.forEach(link => {
        link.addEventListener('click', function() {
            setActiveLink(this, desktopNavLinks);
        });
    });
    
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', function() {
            setActiveLink(this, mobileNavLinks);
        });
    });

    // Scroll to Top Logic
    const scrollToTopBtn = document.getElementById('scrollToTopBtn');
    
    window.addEventListener('scroll', () => {
        if (scrollToTopBtn) {
            if (window.scrollY > 300) {
                scrollToTopBtn.classList.remove('opacity-0', 'translate-y-10', 'pointer-events-none');
            } else {
                scrollToTopBtn.classList.add('opacity-0', 'translate-y-10', 'pointer-events-none');
            }
        }
    });

    if (scrollToTopBtn) {
        scrollToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});
