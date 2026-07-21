import gsap from "gsap";

export function initialFX() {
  document.body.style.overflowY = "auto";
  const main = document.getElementsByTagName("main")[0];
  if (main) {
    main.classList.add("main-active");
  }

  gsap.fromTo(
    [".hero-headline", ".hero-subtitle", ".hero-badges"],
    { opacity: 0, y: 30 },
    {
      opacity: 1,
      duration: 0.8,
      ease: "power2.out",
      y: 0,
      stagger: 0.1,
      delay: 0.1,
    }
  );

  gsap.fromTo(
    [".header", ".icons-section", ".nav-fade"],
    { opacity: 0 },
    {
      opacity: 1,
      duration: 0.8,
      ease: "power1.inOut",
      delay: 0.1,
    }
  );
}
