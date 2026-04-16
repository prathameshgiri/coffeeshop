document.addEventListener('DOMContentLoaded', () => {
    // Intersection Observer for scroll animations
    const observerOptions = { threshold: 0.1 };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Counter animation
                if(entry.target.classList.contains('counter-card')) {
                    const span = entry.target.querySelector('.count-val');
                    const target = parseInt(span.getAttribute('data-target'));
                    let count = 0;
                    const updateCount = () => {
                        const increment = target / 50;
                        if(count < target) {
                            count += increment;
                            span.innerText = Math.ceil(count);
                            requestAnimationFrame(updateCount);
                        } else {
                            span.innerText = target;
                        }
                    };
                    updateCount();
                    entry.target.classList.remove('counter-card'); // run once
                }
            }
        });
    }, observerOptions);

    document.querySelectorAll('.scroll-animate, .counter-card').forEach(el => {
        observer.observe(el);
    });
});
