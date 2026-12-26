function setupDemo(demo) {
  const copy = typeof messages === "undefined"
    ? {flip:"めくってみる", reset:"表に戻す", front:"表　bookshelf", back:"裏　本棚"} : messages;
  const hint = demo.querySelector(".hint span");
  const word = document.getElementById("word");
  demo.disabled = false;
  demo.addEventListener("click", () => {
    const flipped = demo.classList.toggle("flipped");
    hint.textContent = flipped ? copy.reset : copy.flip;
    word.textContent = flipped ? copy.back : copy.front;
  });
}

function setupGuide(guide) {
  const screen = guide.querySelector(".screen");
  const buttons = guide.querySelectorAll("[data-screen]");
  const cover = screen.querySelector("#shelf");
  const steps = guide.querySelector(".steps");
  const images = Array.from(buttons, button => screen.querySelector("#" + button.dataset.screen));
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const interval = 5000;

  let visible = !("IntersectionObserver" in window);
  let timer;
  let nextIndex = 0;
  let requested = cover;

  function canPlay() {
    return visible && !document.hidden && !motion.matches && !steps.querySelector("button:focus-visible");
  }

  function schedule(delay = interval) {
    clearTimeout(timer);
    if (canPlay()) timer = setTimeout(() => select(images[nextIndex], false), delay);
  }

  async function select(image, manual) {
    clearTimeout(timer);
    // The shelf is the cover. Cycle through the three numbered steps in order.
    nextIndex = (images.indexOf(image) + 1) % images.length;
    requested = image;
    // Keep the current preview visible until the next one is ready.
    image.loading = "eager";
    if (image.decode) {
      try {
        await image.decode();
      } catch {
        if (requested === image) {
          requested = screen.querySelector("img:not([aria-hidden])");
          schedule();
        }
        return;
      }
    }
    if (requested !== image) return;
    if (!manual && !canPlay()) {
      requested = screen.querySelector("img:not([aria-hidden])");
      return;
    }

    screen.setAttribute("aria-live", manual ? "polite" : "off");

    for (const frame of screen.children) {
      if (frame === image) frame.removeAttribute("aria-hidden");
      else frame.setAttribute("aria-hidden", "true");
    }
    for (const button of buttons) {
      const active = button.dataset.screen === image.id;
      button.setAttribute("aria-pressed", String(active));
      button.closest("li").classList.toggle("selected", active);
    }

    // On short phones keep the preview and the chosen instructions together.
    if (manual && image !== cover && matchMedia("(max-width: 700px)").matches) {
      const top = screen.getBoundingClientRect().top;
      const bottom = steps.getBoundingClientRect().bottom;
      const overflow = bottom - window.innerHeight;
      if (top < 0) window.scrollBy({ top: top - 14 });
      else if (overflow > 0 && top > 14) window.scrollBy({ top: Math.min(top - 14, overflow + 14) });
    }
    schedule(manual ? interval * 2 : interval);
  }

  buttons.forEach((button, index) => {
    const image = images[index];
    button.disabled = false;
    button.addEventListener("click", () => select(requested === image ? cover : image, true));
  });
  steps.addEventListener("focusin", () => schedule());
  steps.addEventListener("focusout", () => schedule());
  motion.addEventListener("change", () => schedule());
  document.addEventListener("visibilitychange", () => schedule());
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= 0.4;
      schedule();
    }, { threshold: 0.4 });
    observer.observe(screen);
  }
  guide.classList.add("interactive");
  schedule();
}

function setupEntrances() {
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("arrive");
      observer.unobserve(entry.target);
    }
  }, { rootMargin: "0px 0px 24px" });
  document.querySelectorAll(
    ".guide-title, .screen, .steps, .conditions, .support section, .contact .wrap, .reading nav, .policy > p, .policy section"
  ).forEach(section => observer.observe(section));
}

document.querySelectorAll(".demo").forEach(setupDemo);
document.querySelectorAll(".guide").forEach(setupGuide);
setupEntrances();
