const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});




//*===============Cauter Animation *//


const counters = document.querySelectorAll(".counter");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (!entry.isIntersecting) return;

        const counter = entry.target;
        const target = +counter.dataset.target;

        let current = 0;
        const speed = 40;

        const updateCounter = () => {

            const increment = Math.ceil(target / speed);

            if (current < target) {

                current += increment;

                if (current > target) current = target;

                counter.textContent = current;

                requestAnimationFrame(updateCounter);

            } else {

                // Success Rate ke liye %
                if (target === 99) {
                    counter.textContent = target + "%";
                } else {
                    counter.textContent = target + "+";
                }

            }

        };

        updateCounter();

        observer.unobserve(counter);

    });

}, {
    threshold: 0.5
});

counters.forEach(counter => {
    observer.observe(counter);
});





const cards = document.querySelectorAll(".service-card");

cards.forEach(card=>{

card.addEventListener("mousemove",(e)=>{

const rect=card.getBoundingClientRect();

const x=e.clientX-rect.left;

const y=e.clientY-rect.top;

const rotateY=((x/rect.width)-0.5)*18;

const rotateX=((rect.height/2-y)/rect.height)*18;

card.style.transform=
`perspective(1000px)
rotateX(${rotateX}deg)
rotateY(${rotateY}deg)
translateY(-10px)`;

});

card.addEventListener("mouseleave",()=>{

card.style.transform=
"perspective(1000px) rotateX(0) rotateY(0)";

});

});






//*================== testomonil================*//


document.addEventListener("DOMContentLoaded", () => {

    const track = document.querySelector(".testimonial-track");
    const cards = document.querySelectorAll(".testimonial-card");

    let currentIndex = 0;

    function getCardsPerView() {

        if (window.innerWidth <= 768) {
            return 1;
        } else if (window.innerWidth <= 992) {
            return 2;
        } else {
            return 3;
        }

    }

    function slideTestimonials() {

        const cardsPerView = getCardsPerView();

        const gap = window.innerWidth <= 768 ? 20 : 30;

        const cardWidth = cards[0].offsetWidth + gap;

        currentIndex++;

        if (currentIndex > cards.length - cardsPerView) {
            currentIndex = 0;
        }

        track.style.transform =
            `translateX(-${currentIndex * cardWidth}px)`;

    }

    let slider = setInterval(slideTestimonials, 3000);

    /* Pause on Hover */

    track.addEventListener("mouseenter", () => {
        clearInterval(slider);
    });

    track.addEventListener("mouseleave", () => {
        slider = setInterval(slideTestimonials, 3000);
    });

    /* Reset on Resize */

    window.addEventListener("resize", () => {

        currentIndex = 0;

        track.style.transform = "translateX(0)";

    });

});