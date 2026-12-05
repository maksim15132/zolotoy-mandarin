document.addEventListener("DOMContentLoaded", () => {
    const items = Array.from(document.querySelectorAll("[data-faq-item]"));

    function closeItem(item) {
        const button = item.querySelector("[data-faq-trigger]");
        const panel = item.querySelector("[data-faq-panel]");

        if (!button || !panel || !item.classList.contains("is-open")) return;

        panel.style.height = `${panel.scrollHeight}px`;
        panel.getBoundingClientRect();
        item.classList.remove("is-open");
        button.setAttribute("aria-expanded", "false");
        requestAnimationFrame(() => {
            panel.style.height = "0px";
        });
    }

    function openItem(item) {
        const button = item.querySelector("[data-faq-trigger]");
        const panel = item.querySelector("[data-faq-panel]");

        if (!button || !panel) return;

        item.classList.add("is-open");
        button.setAttribute("aria-expanded", "true");
        panel.style.height = `${panel.scrollHeight}px`;
    }

    items.forEach((item) => {
        const button = item.querySelector("[data-faq-trigger]");
        const panel = item.querySelector("[data-faq-panel]");

        if (!button || !panel) return;

        panel.style.height = "0px";
        button.addEventListener("click", () => {
            const wasOpen = item.classList.contains("is-open");
            items.forEach(closeItem);
            if (!wasOpen) openItem(item);
        });

        panel.addEventListener("transitionend", (event) => {
            if (event.propertyName === "height" && item.classList.contains("is-open")) {
                panel.style.height = "auto";
            }
        });
    });
});
