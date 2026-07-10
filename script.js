document.addEventListener('DOMContentLoaded', () => {
    // Intersection Observer for scroll animations (blur fade-up)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.fade-up');
    animatedElements.forEach(el => observer.observe(el));

    // Kinetic typography effect & Blur effect
    const heroLetters = document.querySelectorAll('.massive-text span');
    const blurElements = [
        document.querySelector('.massive-text-container'),
        document.querySelector('.tagline'),
        document.querySelector('.cta-container')
    ];

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        
        // 1. Kinetic Parallax
        heroLetters.forEach((letter, index) => {
            let direction = 0;
            let speed = 0;
            
            // Center is index 3 ('A')
            if (index < 3) {
                direction = -1; // Move left
                speed = (3 - index) * 0.15; // Outer letters move faster
            } else if (index > 3) {
                direction = 1; // Move right
                speed = (index - 3) * 0.15; 
            }
            
            letter.style.transform = `translateX(${scrollY * direction * speed}px)`;
        });

        // 2. Scroll Blur
        // Max blur 15px. scrollY * 0.03 means 100px scroll = 3px blur.
        const blurValue = Math.min(scrollY * 0.03, 15); 
        blurElements.forEach(el => {
            if (el) {
                el.style.filter = `blur(${blurValue}px)`;
                // Optional: also fade them out slightly so they dissolve
                el.style.opacity = Math.max(1 - (scrollY * 0.002), 0);
            }
        });
    });
});
