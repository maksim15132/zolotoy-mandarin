(() => {
  const layer = document.querySelector(".winter-decor-layer");
  if (!layer) return;

  const clamp = (min, value, max) => Math.min(max, Math.max(min, value));
  const mobileQuery = window.matchMedia("(max-width: 48rem)");

  const largeFlake = (width) => clamp(32, width * 0.05, 84);
  const smallFlake = (width) => clamp(24, width * 0.032, 52);
  const sectionFlake = (width) => clamp(32, width * 0.045, 72);

  const legends = [
    {
      desktop: { x: "left", xOffset: 0.06, y: "bottom", yOffset: 0.15, size: largeFlake },
      mobile: { x: "left", xOffset: 0.03, y: "bottom", yOffset: 0.14, size: largeFlake },
    },
    {
      desktop: { x: "right", xOffset: 0.07, y: "top", yOffset: 0.46, size: smallFlake },
      mobile: { x: "right", xOffset: 0.04, y: "bottom", yOffset: 0.24, size: smallFlake },
    },
  ];

  const placements = [
    ...legends.map((position) => ({ section: ".legends", position: { responsive: position } })),
    { section: ".nominations", position: { x: "right", xOffset: 0.02, y: "bottom", yOffset: 0.12, size: sectionFlake } },
    { section: ".golden-ticket", position: { x: "left", xOffset: 0.08, y: "top", yOffset: 0.28, size: sectionFlake } },
    ...[
      { x: "left", xOffset: 0.04, y: "bottom", yOffset: 0.13, size: largeFlake },
      { x: "right", xOffset: 0.08, y: "top", yOffset: 0.12, size: smallFlake },
    ].map((position) => ({ section: ".winners", position })),
    { section: ".faq", position: { x: "right", xOffset: 0.02, y: "bottom", yOffset: 0.12, size: sectionFlake } },
  ];

  const flakes = [];
  let animationIndex = 0;

  function addFlake(section, position) {
    const image = document.createElement("img");
    image.src = "images/winter-snowflake.svg";
    image.alt = "";
    image.width = 100;
    image.height = 100;
    image.decoding = "async";
    image.draggable = false;
    image.className = `winter-decor-layer__flake ${animationIndex++ % 2 === 0 ? "winter-decor-layer__flake--left" : "winter-decor-layer__flake--right"}`;
    layer.append(image);
    flakes.push({ section, image, position });
  }

  for (const item of placements) {
    const section = document.querySelector(item.section);
    if (section) addFlake(section, item.position);
  }

  const nominations = document.querySelector(".nominations");
  if (nominations) {
    const nominationFlake = document.createElement("img");
    nominationFlake.src = "images/winter-snowflake.svg";
    nominationFlake.alt = "";
    nominationFlake.width = 100;
    nominationFlake.height = 100;
    nominationFlake.decoding = "async";
    nominationFlake.draggable = false;
    nominationFlake.className = `winter-decor-layer__flake ${animationIndex++ % 2 === 0 ? "winter-decor-layer__flake--left" : "winter-decor-layer__flake--right"}`;
    layer.append(nominationFlake);
    flakes.push({ section: nominations, image: nominationFlake, position: { customNomination: true } });
  }

  function updatePositions() {
    const pageWidth = document.documentElement.clientWidth;
    const pageHeight = window.innerHeight;
    const mobile = mobileQuery.matches;
    const bodyRect = document.body.getBoundingClientRect();
    const bodyTop = bodyRect.top + window.scrollY;
    const bodyLeft = bodyRect.left + window.scrollX;
    const contentBottom = Array.from(document.body.children).reduce((bottom, child) => {
      if (child === layer || getComputedStyle(child).position === "fixed") return bottom;
      return Math.max(bottom, child.getBoundingClientRect().bottom + window.scrollY);
    }, window.innerHeight);
    layer.style.height = `${contentBottom}px`;

    for (const flake of flakes) {
      const bounds = flake.section.getBoundingClientRect();
      const position = flake.position.responsive
        ? mobile ? flake.position.responsive.mobile : flake.position.responsive.desktop
        : flake.position;
      const width = flake.position.customNomination
        ? mobile ? clamp(40, pageWidth * 0.09, 56) : clamp(48, pageWidth * 0.05, 80)
        : position.size(pageWidth);

      let left;
      let top;
      if (flake.position.customNomination) {
        const leftOffset = mobile ? clamp(80, pageWidth * 0.08, 112) : clamp(96, pageWidth * 0.08, 160);
        const centerY = mobile ? pageHeight * 0.72 : clamp(512, pageHeight * 0.76, 768);
        left = bounds.left + window.scrollX + leftOffset;
        top = bounds.top + window.scrollY + centerY - width / 2;
      } else {
        const { x, xOffset, y, yOffset } = position;
        left = x === "right"
          ? bounds.right + window.scrollX - bounds.width * xOffset - width
          : bounds.left + window.scrollX + bounds.width * xOffset;
        top = y === "bottom"
          ? bounds.bottom + window.scrollY - bounds.height * yOffset - width
          : bounds.top + window.scrollY + bounds.height * yOffset;
      }

      flake.image.style.left = `${left - bodyLeft}px`;
      flake.image.style.top = `${top - bodyTop}px`;
      flake.image.style.width = `${width}px`;
    }
  }

  let frame = 0;
  const scheduleUpdate = () => {
    if (frame) return;
    frame = window.requestAnimationFrame(() => {
      frame = 0;
      updatePositions();
    });
  };

  scheduleUpdate();
  window.addEventListener("resize", scheduleUpdate, { passive: true });
  window.addEventListener("load", scheduleUpdate, { once: true });
  document.fonts?.ready.then(scheduleUpdate);

  if ("ResizeObserver" in window) {
    const observer = new ResizeObserver(scheduleUpdate);
    document.querySelectorAll(".main, .footer, .legends, .nominations, .golden-ticket, .winners, .faq").forEach((section) => {
      observer.observe(section);
    });
  }
})();
