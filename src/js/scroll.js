export const initScroll = () => {
  const slider = document.getElementById("weeklySlider");
  const prevBtn = document.getElementById("weeklyPrev");
  const nextBtn = document.getElementById("weeklyNext");

  if (!slider || !prevBtn || !nextBtn) return;

  const scrollStep = 312;

  nextBtn.addEventListener("click", () => {
    slider.scrollBy({ left: scrollStep, behavior: "smooth" });
  });

  prevBtn.addEventListener("click", () => {
    slider.scrollBy({ left: -scrollStep, behavior: "smooth" });
  });
};
