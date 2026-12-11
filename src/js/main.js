import "../styles/main.scss";

import { initBurger } from "./burger";
import { initHeroSlider } from "./hero-slider";
import { initScroll } from "./scroll";
import { initFilter } from "./filters";
import { initFaq } from "./faq";

document.addEventListener("DOMContentLoaded", () => {
  initBurger();
  initHeroSlider();
  initScroll();
  initFilter();
  initFaq();
});
