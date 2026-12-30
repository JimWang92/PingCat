(() => {
  const story = document.getElementById("pc-story");
  const zoom = document.getElementById("pc-zoom");
  const close = document.getElementById("pc-close");
  const full = document.getElementById("pc-full");
  const title = document.getElementById("pc-imgtitle");
  const screens = Array.from(story.querySelectorAll("button[data-image]"));
  let source = null;
  let offset = 0;

  function render() {
    const active = screens.find(item => "#" + item.dataset.image === location.hash);
    if (active) {
      if (!source) offset = window.scrollY;
      source = active;
      const img = source.querySelector("img");
      full.src = img.src;
      full.alt = img.alt;
      title.textContent = source.closest("figure").querySelector("figcaption").textContent;
      story.hidden = true;
      zoom.hidden = false;
      window.scrollTo(0, 0);
      close.focus({preventScroll:true});
    } else if (source) {
      zoom.hidden = true;
      story.hidden = false;
      window.scrollTo(0, offset);
      source.focus({preventScroll:true});
      source.scrollIntoView({block:"nearest"});
      source = null;
    }
  }
  function dismiss() {
    if (!source) return;
    if (history.state?.fromPingCat) {
      history.back();
    } else {
      history.replaceState(null, "", location.pathname + location.search);
      render();
    }
  }
  for (const button of screens) {
    button.addEventListener("click", () => {
      history.pushState({fromPingCat:true}, "", "#" + button.dataset.image);
      render();
    });
  }
  close.addEventListener("click", dismiss);
  full.addEventListener("click", dismiss);
  document.addEventListener("keydown", event => {
    if (source && event.key === "Escape") dismiss();
  });
  window.addEventListener("popstate", render);
  window.addEventListener("hashchange", render);
  render();
})();
