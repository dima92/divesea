export const initHeroSlider = () => {
  const mainImg = document.querySelector("[data-hero-main]");
  const secondaryImg = document.querySelector("[data-hero-secondary]");
  const prevBtn = document.querySelector("[data-hero-prev]");
  const nextBtn = document.querySelector("[data-hero-next]");

  if (!mainImg || !secondaryImg || !prevBtn || !nextBtn) return;

  const slides = [
    {
      src: mainImg.getAttribute("src"),
      alt: "Sun-Glass NFT",
    },
    {
      src: secondaryImg.getAttribute("src"),
      alt: "NuEvey NFT",
    },
    {
      src: "src/assets/images/hero-1.jpg",
      alt: "Cyber Skull NFT",
    },
    {
      src: "src/assets/images/hero-2.jpg",
      alt: "Neo Wave NFT",
    },
  ];

  slides.forEach((slide) => {
    const img = new Image();
    img.src = slide.src;
  });

  let currentIndex = 0;
  let isAnimating = false;
  const animationDuration = 250;

  function updateSlides(newIndex) {
    if (isAnimating || slides.length < 2) return;
    isAnimating = true;

    currentIndex = (newIndex + slides.length) % slides.length;
    const nextIndex = (currentIndex + 1) % slides.length;

    mainImg.classList.add("is-changing");
    secondaryImg.classList.add("is-changing");

    setTimeout(() => {
      mainImg.src = slides[currentIndex].src;
      mainImg.alt = slides[currentIndex].alt;

      secondaryImg.src = slides[nextIndex].src;
      secondaryImg.alt = slides[nextIndex].alt;

      mainImg.classList.remove("is-changing");
      secondaryImg.classList.remove("is-changing");

      isAnimating = false;
    }, animationDuration);
  }

  nextBtn.addEventListener("click", () => {
    updateSlides(currentIndex + 1);
  });

  prevBtn.addEventListener("click", () => {
    updateSlides(currentIndex - 1);
  });
};
