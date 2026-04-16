// script.js - simple, focused on data science narrative

// Smooth scrolling for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Handle image fallback
document.addEventListener('DOMContentLoaded', function() {
    const img = document.getElementById('profile-img');
    if (img) {
        img.onerror = function() {
            // Create initials fallback
            const fallback = document.createElement('div');
            fallback.style.width = '320px';
            fallback.style.height = '320px';
            fallback.style.borderRadius = '50%';
            fallback.style.backgroundColor = '#1e3a8a';
            fallback.style.color = 'white';
            fallback.style.display = 'flex';
            fallback.style.alignItems = 'center';
            fallback.style.justifyContent = 'center';
            fallback.style.fontSize = '4rem';
            fallback.style.fontWeight = '600';
            fallback.style.margin = '0 auto';
            fallback.style.border = '4px solid white';
            fallback.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
            fallback.textContent = 'MCR';
            
            img.parentNode.replaceChild(fallback, img);
        };
    }

    // Add active class to nav links on scroll
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-menu a');

    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.style.color = '#1e3a8a';
                link.style.borderBottomColor = '#1e3a8a';
            } else {
                link.style.color = '#4b5563';
                link.style.borderBottomColor = 'transparent';
            }
        });
    });
});

// Simple console message
console.log('Mukundi Ramaano · Aspiring Data Scientist · BSc Computer Science');