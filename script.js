/* =========================================
   PROJECT IMAGE POPUP
========================================= */

const projectCards = document.querySelectorAll(".project-card");

const projectModal = document.getElementById("projectModal");

const modalImage = document.getElementById("modalImage");

const modalClose = document.getElementById("modalClose");

/* =========================================
   OPEN PROJECT
========================================= */

projectCards.forEach((card) => {
  card.addEventListener("click", () => {
    const image = card.querySelector(".project-image img");

    /* Put clicked project image inside modal */

    modalImage.src = image.src;

    modalImage.alt = image.alt;

    /* Show modal */

    projectModal.classList.add("active");

    document.body.classList.add("modal-open");
  });
});

/* =========================================
   CLOSE BUTTON
========================================= */

modalClose.addEventListener("click", () => {
  projectModal.classList.remove("active");

  document.body.classList.remove("modal-open");
});

/* =========================================
   CLOSE WHEN CLICKING BACKGROUND
========================================= */

projectModal.addEventListener("click", (event) => {
  if (event.target === projectModal) {
    projectModal.classList.remove("active");

    document.body.classList.remove("modal-open");
  }
});

/* =========================================
   CLOSE WITH ESC
========================================= */

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    projectModal.classList.remove("active");

    document.body.classList.remove("modal-open");
  }
});
