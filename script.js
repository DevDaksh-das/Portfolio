//hello curious fellow dev! welcome to my js file :)


// hambuger animation
document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-links li');

    // Hamburger menu toggle
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close menu when clicking on a link
    links.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        }
    });
});

// landing page js

// Optional JS for enhancing the floating effect
document.addEventListener('DOMContentLoaded', function () {
    const imageContainer = document.querySelector('.images-me');
    const profileImage = document.querySelector('.profile-image');
    const bgShapes = document.querySelectorAll('.bg-shape');

    // Mouse movement parallax effect
    imageContainer.addEventListener('mousemove', function (e) {
        const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
        const yAxis = (window.innerHeight / 2 - e.pageY) / 25;

        // Apply subtle rotation based on mouse position
        profileImage.style.transform = `translateZ(30px) rotateY(${xAxis * 0.2}deg) rotateX(${yAxis * -0.2}deg)`;

        // Apply different movement to shapes for parallax effect
        bgShapes[0].style.transform = `rotate(-8deg) translate(${xAxis * 0.4}px, ${yAxis * 0.4}px)`;
        bgShapes[1].style.transform = `rotate(12deg) translate(${xAxis * -0.3}px, ${yAxis * -0.3}px)`;
    });

    // Reset on mouse leave
    imageContainer.addEventListener('mouseleave', function () {
        profileImage.style.transform = 'translateZ(0)';
        bgShapes[0].style.transform = 'rotate(-8deg)';
        bgShapes[1].style.transform = 'rotate(12deg)';
    });
});

// cursor animation

document.addEventListener('DOMContentLoaded', () => {
    const cursor = document.querySelector('.cursor');

    // Track mouse position
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';

        // Check if mouse is over text or interactive elements
        const element = document.elementFromPoint(e.clientX, e.clientY);
        if (element && (element.tagName === 'H1' || element.tagName === 'P' ||
            element.tagName === 'BUTTON' || element.tagName === 'A')) {
            cursor.classList.add('hover');
        } else {
            cursor.classList.remove('hover');
        }
    });

    // Add click effect
    document.addEventListener('mousedown', () => {
        cursor.classList.add('clicked');
    });

    document.addEventListener('mouseup', () => {
        cursor.classList.remove('clicked');
    });

    // Ensure cursor is visible when mouse enters window
    document.addEventListener('mouseenter', () => {
        cursor.style.opacity = 1;
    });

    // Hide cursor when mouse leaves window
    document.addEventListener('mouseleave', () => {
        cursor.style.opacity = 0;
    });
});

document.addEventListener('DOMContentLoaded', function () {
    // Intersection Observer for fade-in effect
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            } else {
                entry.target.classList.remove('active');
            }
        });
    }, {
        threshold: 0.3,  // Trigger when 30% of the element is visible
        rootMargin: "-10% 0px"  // Offset to trigger slightly after the element enters viewport
    });

    // Observe all timeline content elements
    document.querySelectorAll('.timeline-content').forEach(section => {
        observer.observe(section);
    });

    // Scroll snap enhancement
    const sections = document.querySelectorAll('.timeline-section');
    const container = document.querySelector('.timeline-container');
    const centerCircle = document.querySelector('.center-circle');

    let scrolling = false;
    let currentIndex = 0;

    // Determine which section is most visible
    function getCurrentSection() {
        let maxVisibility = 0;
        let maxIndex = 0;

        sections.forEach((section, index) => {
            const rect = section.getBoundingClientRect();
            const height = window.innerHeight;

            // Calculate how much of the section is visible
            const visibleHeight = Math.min(rect.bottom, height) - Math.max(rect.top, 0);
            const visibility = visibleHeight / height;

            if (visibility > maxVisibility) {
                maxVisibility = visibility;
                maxIndex = index;
            }
        });

        return maxIndex;
    }

    // Smooth scroll to section
    function scrollToSection(index) {
        if (index >= 0 && index < sections.length) {
            scrolling = true;
            sections[index].scrollIntoView({ behavior: 'smooth' });
            currentIndex = index;

            // Animate circle when changing sections
            centerCircle.style.transform = 'translate(-50%, -50%) scale(1.5)';
            setTimeout(() => {
                centerCircle.style.transform = 'translate(-50%, -50%) scale(1)';
            }, 300);

            // Reset scrolling flag after animation completes
            setTimeout(() => {
                scrolling = false;
            }, 1000);
        }
    }

    // Wheel event for enhanced snap scrolling
    container.addEventListener('wheel', (e) => {
        if (scrolling) return;

        e.preventDefault();

        // Determine scroll direction
        const direction = e.deltaY > 0 ? 1 : -1;
        currentIndex = getCurrentSection();
        scrollToSection(currentIndex + direction);
    }, { passive: false });

    // Touch events for mobile
    let touchStartY = 0;

    container.addEventListener('touchstart', (e) => {
        touchStartY = e.touches[0].clientY;
    }, { passive: true });

    container.addEventListener('touchend', (e) => {
        if (scrolling) return;

        const touchEndY = e.changedTouches[0].clientY;
        const direction = touchStartY > touchEndY ? 1 : -1;

        // Only trigger if the swipe is significant
        if (Math.abs(touchStartY - touchEndY) > 50) {
            currentIndex = getCurrentSection();
            scrollToSection(currentIndex + direction);
        }
    }, { passive: true });

    // Initialize first element as active on page load
    setTimeout(() => {
        document.querySelector('.timeline-content').classList.add('active');
    }, 300);
});

document.addEventListener("DOMContentLoaded", () => {
    const popup = document.querySelector(".popup");
    const closeBtn = document.querySelector(".popup .close-btn");

    // Show popup with a delay
    setTimeout(() => {
        popup.classList.add("active");
    }, 300);

    // Close popup on button click
    closeBtn.addEventListener("click", () => {
        popup.classList.add("hide");
    });
});

function toggleReadMore() {
    const text = document.getElementById("story-text");
    const btn = document.querySelector(".read-more-btn");
    const section = document.querySelector(".portfolio");

    text.classList.toggle("expanded");
    section.classList.toggle("bigger-section");
    btn.textContent = text.classList.contains("expanded")
        ? "Read Less ▲"
        : "Read More ▼";
}
window.addEventListener("scroll", () => {
    document.querySelectorAll(".parallax-img").forEach(img => {
        const speed = img.getAttribute("data-speed");
        const yPos = window.scrollY * speed;
        img.style.transform = `translateY(${yPos}px)`;
    });
});

document.getElementById("redirect-to-portfolio").addEventListener("click", function () {
    window.location.hash = "portfolio";
});


const cards = document.querySelectorAll('.contact-card');

const observer = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
            }
        });
    },
    { threshold: 0.2 }
);

cards.forEach(card => {
    card.style.opacity = 0;
    card.style.transform = 'translateY(40px)';
    observer.observe(card);
});
const frame = document.querySelector('.photo-frame');
const slider = document.querySelector('.photo-slider');
const slides = slider.children;
let index = 0;

setInterval(() => {
    index = (index + 1) % slides.length;
    slider.style.transform = `translateX(-${index * 100}%)`;
}, 3000);


// PS im very bad at js so please dont judge too hard :) 