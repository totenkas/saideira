(() => {
  const portaConta = document.querySelector(".receipt-stage");
  const receipt = document.querySelector(".receipt");
  const modal = document.getElementById("receipt-modal");
  const modalContent = document.getElementById("receipt-modal-content");
  const receiptTemplate = document.getElementById("receipt-template");
  const closeTargets = document.querySelectorAll("[data-receipt-close]");

  if (!receipt || !modal || !modalContent || !receiptTemplate) {
    return;
  }

  // The bibliography lives only in the <template>; the small preview inside
  // the porta-conta is a decorative copy, so keep it out of tab order.
  receipt.innerHTML = receiptTemplate.innerHTML;
  receipt.inert = true;

  // Phones and tablets have no hover: the porta-conta scrolls in closed and
  // opens once it reaches the middle of the screen; it closes again when it
  // leaves the screen, so it can open again next time.
  const book = document.querySelector(".porta-conta-book");
  const smallScreen = window.matchMedia("(max-width: 960px)");

  function updateBook() {
    if (!smallScreen.matches) {
      book.classList.remove("is-open");
      return;
    }
    const rect = book.getBoundingClientRect();
    const vh = window.innerHeight;
    const centerOffset = Math.abs(rect.top + rect.height / 2 - vh / 2) / vh;
    if (centerOffset < 0.12) {
      book.classList.add("is-open");
    } else if (rect.bottom < 0 || rect.top > vh) {
      book.classList.remove("is-open");
    }
  }

  if (book) {
    window.addEventListener("scroll", updateBook, { passive: true });
    window.addEventListener("resize", updateBook);
    updateBook();
  }

  function openModal() {
    modalContent.innerHTML = receiptTemplate.innerHTML;
    const title = modalContent.querySelector(".receipt-title");
    if (title) {
      title.id = "receipt-modal-title";
    }
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  portaConta.addEventListener("click", openModal);

  closeTargets.forEach((target) => {
    target.addEventListener("click", closeModal);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });
})();
