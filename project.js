for (const panel of document.querySelectorAll(".compare")) {
  const slider = panel.querySelector("input");
  function updateSplit() {
    panel.style.setProperty("--split", slider.value + "%");
    slider.setAttribute("aria-valuetext", slider.value + " percent original view");
  }
  slider.addEventListener("input", updateSplit);
  updateSplit();
  slider.hidden = false;
}

for (const gallery of document.querySelectorAll(".screening")) {
  const video = gallery.querySelector("video");
  const caption = gallery.querySelector("[data-caption]");
  const original = gallery.querySelector("[data-source]");
  const choices = gallery.querySelectorAll(".reel a");
  for (const choice of choices) {
    choice.addEventListener("click", event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (video.getAttribute("src") !== choice.getAttribute("href")) {
        video.pause();
        video.poster = choice.querySelector("img").src;
        video.src = choice.getAttribute("href");
        video.setAttribute("aria-label", choice.textContent.trim());
        caption.textContent = choice.dataset.caption;
        original.href = choice.href;
        for (const item of choices) item.removeAttribute("aria-current");
        choice.setAttribute("aria-current", "true");
      }
      // Native controls and the direct video link also work if playback is restricted.
      video.play().catch(() => {});
    });
  }
}

for (const box of document.querySelectorAll(".cite-box")) {
  const button = box.querySelector("button");
  const code = box.querySelector("code");
  let reset;
  button.hidden = false;
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(code.textContent);
      button.textContent = "Copied";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(code);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      button.textContent = "Text selected";
    }
    clearTimeout(reset);
    reset = setTimeout(() => { button.textContent = "Copy BibTeX"; }, 2200);
  });
}
