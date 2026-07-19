// Daftarkan plugin ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Garis masa animasi
const tl = gsap.timeline({
    scrollTrigger: {
        trigger: ".animation-section",
        start: "top top",
        end: "+=300%",
        scrub: 1,
        pin: true,
    }
});

// Animasi masuk dan keluar
tl.to("#unicornHeading", { x: 0, duration: 2 })
  .to("#unicornHeading", { x: "-100%", duration: 2 }, "+=0.5");
