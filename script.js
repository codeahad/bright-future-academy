// Smooth scroll code (keep this)

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});


// NEW COUNTER ON SCROLL CODE

const counters = document.querySelectorAll('.counter');
const statsSection = document.querySelector('.stats');

let started = false;

const startCounter = () => {
    counters.forEach(counter => {
        counter.innerText = '0';

        const updateCounter = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;
            const increment = target / 100;

            if (count < target) {
                counter.innerText = `${Math.ceil(count + increment)}`;
                setTimeout(updateCounter, 20);
            } else {
                counter.innerText = target;
            }
        };

        updateCounter();
    });
};

const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !started) {
        startCounter();
        started = true;
    }
}, { threshold: 0.5 });

observer.observe(statsSection);

// TESTIMONIAL SLIDER
const testimonials = document.querySelectorAll('.testimonial');
let index = 0;

function showTestimonial() {
    testimonials.forEach(t => t.classList.remove('active'));
    testimonials[index].classList.add('active');

    index++;
    if (index >= testimonials.length) {
        index = 0;
    }
}

setInterval(showTestimonial, 4000);
// MOBILE MENU
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});