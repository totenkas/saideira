(() => {
  const targets = document.querySelectorAll("[data-guardanapo-text]");
  const cursorCard = document.querySelector("[data-guardanapo]");
  const label = document.querySelector("[data-guardanapo-label]");

  if (!targets.length || !cursorCard || !label) {
    return;
  }

  let mode = null; // "mouse" | "touch" | null
  let activeTarget = null;

  function moveWithMouse(event) {
    if (mode !== "mouse") {
      return;
    }

    cursorCard.style.transform = `translate(${event.clientX + 22}px, ${event.clientY + 18}px)`;
  }

  function placeNearTap(event) {
    const margin = 12;
    const width = cursorCard.offsetWidth;
    const height = cursorCard.offsetHeight;
    const x = Math.min(Math.max(event.clientX - width / 2, margin), window.innerWidth - width - margin);
    const below = event.clientY + 24;
    const above = event.clientY - height - 24;
    const y = below + height + margin <= window.innerHeight ? below : Math.max(above, margin);

    cursorCard.style.transform = `translate(${x}px, ${y}px)`;
  }

  function show(target, event, nextMode) {
    mode = nextMode;
    activeTarget = target;
    label.textContent = target.dataset.guardanapoText;
    cursorCard.classList.toggle("is-touch", nextMode === "touch");

    if (nextMode === "touch") {
      placeNearTap(event);
    } else {
      cursorCard.style.transform = `translate(${event.clientX + 22}px, ${event.clientY + 18}px)`;
    }

    cursorCard.classList.add("is-visible");
  }

  function hide() {
    mode = null;
    activeTarget = null;
    cursorCard.classList.remove("is-visible");
  }

  for (const target of targets) {
    target.addEventListener("pointerenter", (event) => {
      if (event.pointerType === "mouse") {
        show(target, event, "mouse");
      }
    });

    target.addEventListener("pointermove", moveWithMouse);

    target.addEventListener("pointerleave", (event) => {
      if (event.pointerType === "mouse") {
        hide();
      }
    });

    // Touch and pen: tap to show the napkin, tap again (or anywhere else) to hide it.
    target.addEventListener("click", (event) => {
      if (mode === "mouse") {
        return;
      }

      event.stopPropagation();

      if (activeTarget === target) {
        hide();
      } else {
        show(target, event, "touch");
      }
    });
  }

  document.addEventListener("click", () => {
    if (mode === "touch") {
      hide();
    }
  });

  window.addEventListener(
    "scroll",
    () => {
      if (mode === "touch") {
        hide();
      }
    },
    { passive: true }
  );

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      hide();
    }
  });
})();
