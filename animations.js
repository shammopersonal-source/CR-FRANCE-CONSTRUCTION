
gsap.registerPlugin(ScrollTrigger);


const tlHero = gsap.timeline();

tlHero.to(".hero-title", {
    y: 0,
    opacity: 1,
    duration: 1,
    ease: "power3.out",
    delay: 0.5
})
.to(".hero-subtitle", {
    y: 0,
    opacity: 1,
    duration: 1,
    ease: "power3.out"
}, "-=0.6")
.to(".hero-cta", {
    y: 0,
    opacity: 1,
    duration: 1,
    ease: "power3.out"
}, "-=0.6");



const sectionHeaders = document.querySelectorAll(".section-header");
sectionHeaders.forEach(header => {
    gsap.to(header, {
        scrollTrigger: {
            trigger: header,
            start: "top 80%",
            toggleActions: "play none none reverse"
        },
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power2.out"
    });
});


gsap.to(".about-image-container", {
    scrollTrigger: {
        trigger: "#about",
        start: "top 70%",
    },
    opacity: 1,
    duration: 1.2,
    ease: "power2.out"
});

gsap.to(".about-content", {
    scrollTrigger: {
        trigger: "#about",
        start: "top 70%",
    },
    x: 0,
    opacity: 1,
    duration: 1,
    delay: 0.3,
    ease: "power2.out"
});


gsap.utils.toArray(".project-item").forEach((item, i) => {
    gsap.from(item, {
        scrollTrigger: {
            trigger: item,
            start: "top 85%",
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        delay: i * 0.1, // Stagger effect based on index (imperfect but simple)
        ease: "power2.out"
    });
});


gsap.to(".feature-block", {
    scrollTrigger: {
        trigger: ".feature-block", // triggers on the first one found, usually okay for grid
        start: "top 80%",
    },
    y: 0,
    opacity: 1,
    duration: 0.6,
    stagger: 0.15,
    ease: "power2.out"
});
