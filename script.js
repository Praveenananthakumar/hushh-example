// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {
    
    // Animate bars in the chart mockup on load
    const bars = document.querySelectorAll('.bar');
    
    bars.forEach((bar, index) => {
        // Store the original height
        const targetHeight = bar.style.height;
        // Set to 0 initially
        bar.style.height = '0%';
        
        // Animate to target height with a delay
        setTimeout(() => {
            bar.style.transition = 'height 1.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
            bar.style.height = targetHeight;
        }, 500 + (index * 150));
    });
    
    // Add interactive 3D effect to main card on mousemove
    const heroVisual = document.querySelector('.hero-visual');
    const mainCard = document.querySelector('.main-card');
    
    if (heroVisual && mainCard && window.innerWidth > 968) {
        heroVisual.addEventListener('mousemove', (e) => {
            const rect = heroVisual.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            // Calculate rotation based on cursor position
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * -10;
            const rotateY = ((x - centerX) / centerX) * 10;
            
            mainCard.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
            mainCard.style.transition = 'transform 0.1s ease';
        });
        
        // Reset transform on mouse leave
        heroVisual.addEventListener('mouseleave', () => {
            mainCard.style.transform = 'rotateY(-15deg) rotateX(5deg)';
            mainCard.style.transition = 'transform 0.5s ease';
        });
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
