(() => {
  const desiredTitle = ["Голосование", "началось"];
  const desiredText = "Выбери своих номинантов в каждой номинации, ведь именно здесь аудитория решит кто же станет победителем на этот раз.";

  const applyCopy = () => {
    const section = document.querySelector("[data-nominate-cta]");
    if (!(section instanceof HTMLElement)) return;

    const title = section.querySelector("[data-nominate-cta-title]");
    if (title) {
      const lines = title.querySelectorAll(".nominate__title-line");
      if (lines.length === desiredTitle.length) {
        lines.forEach((line, index) => {
          if (line.textContent !== desiredTitle[index]) line.textContent = desiredTitle[index];
        });
      } else if (title.textContent.trim() !== desiredTitle.join(" ")) {
        title.replaceChildren(...desiredTitle.map((text) => {
          const line = document.createElement("span");
          line.className = "nominate__title-line";
          line.textContent = text;
          return line;
        }));
      }
    }

    const paragraph = section.querySelector("[data-nominate-cta-text]");
    if (paragraph && paragraph.textContent.trim() !== desiredText) paragraph.textContent = desiredText;

    const buttonText = section.querySelector("[data-nominate-cta-button] .button-gem__text");
    if (buttonText && buttonText.textContent.trim() !== "Голосовать") buttonText.textContent = "Голосовать";
  };

  applyCopy();
  new MutationObserver(applyCopy).observe(document.documentElement, {
    childList: true,
    characterData: true,
    subtree: true,
  });
})();
