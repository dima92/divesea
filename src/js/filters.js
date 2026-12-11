export const initFilter = () => {
  const filterBtns = document.querySelectorAll(".filters__btn");
  const cards = document.querySelectorAll("#exploreGrid .nft-card");

  if (!filterBtns.length || !cards.length) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((item) => item.classList.remove("is-active"));
      btn.classList.add("is-active");

      const selectedFilter = btn.dataset.filter;

      cards.forEach((card) => {
        const categories = card.dataset.category || "";

        if (selectedFilter === "all" || categories.includes(selectedFilter)) {
          card.classList.remove("is-hidden");
        } else {
          card.classList.add("is-hidden");
        }
      });
    });
  });
};
