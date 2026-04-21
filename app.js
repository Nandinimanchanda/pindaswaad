// Ensure GSAP plugins are registered
gsap.registerPlugin(ScrollTrigger);

// Custom Cursor Logic
const cursor = document.querySelector('.cursor');
const links = document.querySelectorAll('a, button, input, select');

document.addEventListener('mousemove', (e) => {
    gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1,
        ease: "power2.out"
    });
});

links.forEach(link => {
    link.addEventListener('mouseenter', () => cursor.classList.add('hovering'));
    link.addEventListener('mouseleave', () => cursor.classList.remove('hovering'));
});

// Initial Hero Load Animation
const tl = gsap.timeline();

tl.from(".navbar", {
    y: -50,
    opacity: 0,
    duration: 1,
    ease: "power3.out"
})
.from(".hero-title", {
    y: 50,
    opacity: 0,
    duration: 1,
    ease: "power3.out"
}, "-=0.5")
.from(".hero-subtitle", {
    y: 30,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out"
}, "-=0.6")
.from(".hero-cta", {
    y: 30,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out"
}, "-=0.6")
.from(".hero-img", {
    scale: 0.8,
    opacity: 0,
    duration: 1.5,
    ease: "power4.out"
}, "-=1")
.from(".floating-element", {
    scale: 0,
    opacity: 0,
    duration: 1,
    stagger: 0.2,
    ease: "back.out(1.5)"
}, "-=1");

// 3D Parallax Mouse Move on Hero Image
const heroWrapper = document.querySelector('.hero-image-wrapper');
const heroImg = document.querySelector('.hero-img');
const el1 = document.querySelector('.el-1');
const el2 = document.querySelector('.el-2');

document.addEventListener('mousemove', (e) => {
    const x = (window.innerWidth / 2 - e.pageX) / 50;
    const y = (window.innerHeight / 2 - e.pageY) / 50;

    gsap.to(heroImg, { rotationY: -x, rotationX: y, duration: 1, ease: 'power2.out', transformPerspective: 1000 });
    gsap.to(el1, { x: -x * 2, y: -y * 2, duration: 1, ease: 'power2.out' });
    gsap.to(el2, { x: x * 2, y: y * 2, duration: 1, ease: 'power2.out' });
});

// Scroll Parallax Effects
gsap.to(".hero-title", {
    y: 100,
    ease: "none",
    scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true
    }
});

gsap.to(".hero-img", {
    y: -100,
    ease: "none",
    scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true
    }
});

// Process Image Parallax
gsap.fromTo(".process-img", 
    { yPercent: -10 },
    { 
        yPercent: 10,
        ease: "none",
        scrollTrigger: {
            trigger: ".process-image-container",
            start: "top bottom",
            end: "bottom top",
            scrub: true
        }
    }
);

// Benefits Cards Stagger Animation
gsap.to(".benefit-card", {
    y: 0,
    opacity: 1,
    duration: 0.8,
    stagger: 0.2,
    scrollTrigger: {
        trigger: ".benefits",
        start: "top 70%",
        toggleActions: "play none none reverse"
    }
});

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Smooth Scroll for Nav Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop,
                behavior: 'smooth'
            });
        }
    });
});
