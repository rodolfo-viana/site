const header = document.querySelector(".site-header");

if (header) {
  // Keep anchor targets and the sticky table of contents below wrapped navigation.
  const updateHeight = () => {
    document.documentElement.style.setProperty("--site-header-height", `${header.offsetHeight}px`);
  };
  updateHeight();
  new ResizeObserver(updateHeight).observe(header);
}

const menu = document.querySelector(".site-menu");

if (menu) {
  document.addEventListener("click", (event) => {
    if (!menu.contains(event.target) || event.target.closest(".site-menu-panel a")) menu.open = false;
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !menu.open) return;
    const hadFocus = menu.contains(document.activeElement);
    menu.open = false;
    if (hadFocus) menu.querySelector("summary").focus();
  });
  menu.addEventListener("focusout", (event) => {
    if (event.relatedTarget && !menu.contains(event.relatedTarget)) menu.open = false;
  });
}
