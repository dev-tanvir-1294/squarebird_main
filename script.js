gsap.to(".scrollpage .allpage", {
  transform: "translate(-70%)",
  scrollTrigger: {
    trigger: ".scrollpage",
    scroller: "body",
    // markers: true,
    start: "top 0%",
    end: "top -150%",
    scrub: 2,
    pin: true
  }
});
