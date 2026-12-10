const header = document.querySelector(".site-header");

if (header) {
  // Keep anchor targets and the sticky table of contents below wrapped navigation.
  const updateHeight = () => {
    document.documentElement.style.setProperty("--site-header-height", `${header.offsetHeight}px`);
  };
  updateHeight();
  new ResizeObserver(updateHeight).observe(header);
}
