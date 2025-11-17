document.addEventListener("DOMContentLoaded", () => {
  // Find all of the carousels on the page
  const carousels = document.querySelectorAll(".carousel");

  carousels.forEach((carousel, idx) => {
    const track = carousel.querySelector(".carousel-track");
    const prevBtn = carousel.querySelector(".arrow.prev");
    const nextBtn = carousel.querySelector(".arrow.next");

    const slots = Array.from(track.children);
    let activeIndex = slots.findIndex((s) => s.classList.contains("active"));
    if (activeIndex === -1) activeIndex = Math.floor(slots.length / 2);

    // to update the classes
    function updateSlots() {
      slots.forEach((s, i) => {
        s.classList.remove("active", "left", "right");
        if (i === activeIndex) {
          s.classList.add("active");
        } else if (i < activeIndex) {
          s.classList.add("left");
        } else {
          s.classList.add("right");
        }
      });
    }

    updateSlots();

    prevBtn &&
      prevBtn.addEventListener("click", () => {
        activeIndex = Math.max(0, activeIndex - 1);
        updateSlots();
      });

    nextBtn &&
      nextBtn.addEventListener("click", () => {
        activeIndex = Math.min(slots.length - 1, activeIndex + 1);
        updateSlots();
      });

    carousel.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") {
        activeIndex = Math.max(0, activeIndex - 1);
        updateSlots();
      } else if (e.key === "ArrowRight") {
        activeIndex = Math.min(slots.length - 1, activeIndex + 1);
        updateSlots();
      }
    });

    let touchStartX = null;
    track.addEventListener(
      "touchstart",
      (ev) => {
        touchStartX = ev.touches[0].clientX;
      },
      { passive: true }
    );
    track.addEventListener("touchend", (ev) => {
      if (touchStartX === null) return;
      const dx = ev.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 40) {
        if (dx < 0) {
          activeIndex = Math.min(slots.length - 1, activeIndex + 1);
        } else {
          activeIndex = Math.max(0, activeIndex - 1);
        }
        updateSlots();
      }
      touchStartX = null;
    });
  });
});
