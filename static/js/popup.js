// Open photos (links with data-photo-alt) and YouTube videos in a dialog.
// Without JavaScript the links still lead to the image or to YouTube.
const closeLabel = document.documentElement.lang.startsWith("en") ? "Close" : "Fechar";
const youtubeId = /(?:youtube\.com\/watch\?(?:.*&)?v=|youtu\.be\/)([\w-]+)/;

const createPhoto = (link) => {
  const image = document.createElement("img");
  image.src = link.href;
  image.alt = link.dataset.photoAlt;
  return image;
};

const createVideo = (link) => {
  const player = document.createElement("iframe");
  player.src = `https://www.youtube-nocookie.com/embed/${link.href.match(youtubeId)[1]}?autoplay=1`;
  player.title = link.textContent;
  player.allow = "autoplay; encrypted-media; fullscreen; picture-in-picture";
  // YouTube refuses to play embeds that do not send a referrer.
  player.referrerPolicy = "strict-origin-when-cross-origin";
  return player;
};

const openPopup = (link, content) => {
  const dialog = document.createElement("dialog");
  dialog.className = "popup";
  dialog.setAttribute("aria-label", link.textContent);

  const closeButton = document.createElement("button");
  closeButton.type = "button";
  closeButton.setAttribute("aria-label", closeLabel);
  closeButton.textContent = "×";

  dialog.append(closeButton, content);
  // The button, the photo and the backdrop all close it; Escape is handled by the browser.
  dialog.addEventListener("click", () => dialog.close());
  // Removing the dialog also stops the video.
  dialog.addEventListener("close", () => dialog.remove());
  document.body.append(dialog);
  dialog.showModal();
};

const enablePopup = (link, createContent) => {
  link.addEventListener("click", (event) => {
    // Keep the browser shortcuts for opening a link in a new tab or window.
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    openPopup(link, createContent(link));
  });
};

document.querySelectorAll(".prose a").forEach((link) => {
  if (link.dataset.photoAlt !== undefined) enablePopup(link, createPhoto);
  else if (youtubeId.test(link.href)) enablePopup(link, createVideo);
});
