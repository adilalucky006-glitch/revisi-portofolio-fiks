/* =========================
   INIT ICON
========================= */
lucide.createIcons();

/* =========================
   MOBILE MENU
========================= */
const menuBtn =
  document.getElementById("menuBtn");

const mobileMenu =
  document.getElementById("mobileMenu");

if (menuBtn && mobileMenu) {

  menuBtn.onclick = () => {

    mobileMenu.classList.toggle(
      "hidden"
    );

    menuBtn.textContent =
      mobileMenu.classList.contains(
        "hidden"
      )
        ? "☰"
        : "✖";

  };

}

/* =========================
   NAVBAR SCROLL EFFECT
========================= */
const navbar =
  document.getElementById("navbar");

if (navbar) {

  window.addEventListener(
    "scroll",
    () => {

      if (window.scrollY > 50) {

        navbar.classList.add(
  "w-full",
  "top-0",
  "left-0",
  "right-0",
  "rounded-none",
  "shadow-lg",
  "translate-x-0"
);

navbar.classList.remove(
  "w-[92%]",
  "md:w-[85%]",
  "lg:w-[78%]",
  "top-4",
  "left-1/2",
  "-translate-x-1/2",
  "rounded-2xl"
);
      } else {

        navbar.classList.remove(
  "w-full",
  "top-0",
  "left-0",
  "right-0",
  "rounded-none",
  "shadow-lg",
  "translate-x-0"
);

navbar.classList.add(
  "w-[92%]",
  "md:w-[85%]",
  "lg:w-[78%]",
  "top-4",
  "left-1/2",
  "-translate-x-1/2",
  "rounded-2xl"
);
      }

    }
  );

}

/* =========================
   READ MORE SIMPLE
========================= */
function toggleText() {

  const fullText =
    document.getElementById(
      "fullText"
    );

  const btn =
    document.getElementById(
      "readBtn"
    );

  if (fullText && btn) {

    fullText.classList.toggle(
      "hidden"
    );

    btn.innerText =
      fullText.classList.contains(
        "hidden"
      )
        ? "Read More"
        : "Read Less";

  }

}

/* =========================
   READ MORE ANIMATION
========================= */
const btnMore =
  document.getElementById(
    "readMoreBtn"
  );

const aboutText =
  document.getElementById(
    "aboutText"
  );

const moreText =
  document.getElementById(
    "moreText"
  );

let open = false;

if (
  btnMore &&
  aboutText &&
  moreText
) {

  btnMore.onclick = () => {

    open = !open;

    if (open) {

      aboutText.classList.replace(
        "max-h-[80px]",
        "max-h-[300px]"
      );

      moreText.classList.replace(
        "opacity-0",
        "opacity-100"
      );

      btnMore.textContent =
        "Read Less";

    } else {

      aboutText.classList.replace(
        "max-h-[300px]",
        "max-h-[80px]"
      );

      moreText.classList.replace(
        "opacity-100",
        "opacity-0"
      );

      btnMore.textContent =
        "Read More";

    }

  };

}

/* =========================
   MODAL
========================= */
const modal =
  document.getElementById(
    "modal"
  );

const modalBox =
  document.getElementById(
    "modalBox"
  );

function openModal(type) {

  const title =
    document.getElementById(
      "modalTitle"
    );

  const text =
    document.getElementById(
      "modalText"
    );

  if (!title || !text) return;

  if (type === "web") {

    title.innerText =
      "School Website";

    text.innerText =
      "Explore how modern and attractive our school website is, complete with informative features and elegant design.";

  }

  if (type === "ui") {

    title.innerText =
      "Website Interface";

    text.innerText =
      "Our school website is designed with a clean, organized, and user-friendly interface for all users.";

  }

  if (type === "dev") {

    title.innerText =
      "Website Performance";

    text.innerText =
      "Our website is fast, responsive, and optimized for all devices.";

  }

  modal.classList.remove(
    "pointer-events-none"
  );

  modal.classList.add(
    "opacity-100"
  );

  setTimeout(() => {

    modalBox.classList.remove(
      "scale-90",
      "opacity-0"
    );

    modalBox.classList.add(
      "scale-100",
      "opacity-100"
    );

  }, 50);

}

function closeModal() {

  modalBox.classList.remove(
    "scale-100",
    "opacity-100"
  );

  modalBox.classList.add(
    "scale-90",
    "opacity-0"
  );

  setTimeout(() => {

    modal.classList.add(
      "pointer-events-none"
    );

    modal.classList.remove(
      "opacity-100"
    );

  }, 200);

}

if (modal) {

  modal.addEventListener(
    "click",
    (e) => {

      if (e.target === modal) {

        closeModal();

      }

    }
  );

}

/* =========================
   DRAGGABLE CUSTOM SCROLLBAR
========================= */
const scrollContainer =
  document.getElementById(
    "scrollContainer"
  );

const customScrollBar =
  document.getElementById(
    "customScrollBar"
  );

if (
  scrollContainer &&
  customScrollBar
) {

  const scrollTrack =
    customScrollBar.parentElement;

  let isDragging = false;
  let startX = 0;
  let startLeft = 0;

  /* MOVE BAR WHEN CONTENT SCROLL */
  scrollContainer.addEventListener(
    "scroll",
    () => {

      const maxScroll =
        scrollContainer.scrollWidth -
        scrollContainer.clientWidth;

      const scrollPercent =
        scrollContainer.scrollLeft /
        maxScroll;

      const maxMove =
        scrollTrack.offsetWidth -
        customScrollBar.offsetWidth;

      const move =
        scrollPercent * maxMove;

      customScrollBar.style.transform =
        `translateX(${move}px)`;

    }
  );

  /* START DRAG */
  customScrollBar.addEventListener(
    "mousedown",
    (e) => {

      isDragging = true;

      startX = e.clientX;

      startLeft =
        customScrollBar.offsetLeft;

      document.body.style.userSelect =
        "none";

    }
  );

  /* DRAGGING */
  window.addEventListener(
    "mousemove",
    (e) => {

      if (!isDragging) return;

      const dx =
        e.clientX - startX;

      const maxMove =
        scrollTrack.offsetWidth -
        customScrollBar.offsetWidth;

      let newLeft =
        startLeft + dx;

      if (newLeft < 0) {
        newLeft = 0;
      }

      if (newLeft > maxMove) {
        newLeft = maxMove;
      }

      customScrollBar.style.transform =
        `translateX(${newLeft}px)`;

      const scrollPercent =
        newLeft / maxMove;

      const maxScroll =
        scrollContainer.scrollWidth -
        scrollContainer.clientWidth;

      scrollContainer.scrollLeft =
        scrollPercent * maxScroll;

    }
  );

  /* END DRAG */
  window.addEventListener(
    "mouseup",
    () => {

      isDragging = false;

      document.body.style.userSelect =
        "auto";

    }
  );

}

/* =========================
   SKILL BAR ANIMATION
========================= */
const bars =
  document.querySelectorAll(
    ".skill-bar"
  );

window.addEventListener(
  "load",
  () => {

    bars.forEach((bar) => {

      let finalWidth = "75%";

      if (
        bar.classList.contains(
          "w-[90%]"
        )
      ) {
        finalWidth = "90%";
      }

      if (
        bar.classList.contains(
          "w-[85%]"
        )
      ) {
        finalWidth = "85%";
      }

      if (
        bar.classList.contains(
          "w-[75%]"
        )
      ) {
        finalWidth = "75%";
      }

      bar.style.width = "0%";

      setTimeout(() => {

        bar.style.transition =
          "width 1.5s ease";

        bar.style.width =
          finalWidth;

      }, 300);

    });

  }
);

