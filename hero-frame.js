// The first screen runs in its own frame. Give it the height it asks for, so only the page scrolls.
{
  const frame = document.getElementById("hero");
  let width = 0;
  const fit = () => {
    const doc = frame.contentDocument, hero = doc?.querySelector("main, .hero");
    if (!hero || innerWidth === width) return;
    width = innerWidth;
    frame.style.height = "";
    doc.documentElement.style.setProperty("--screen", frame.clientHeight + "px");
    frame.style.height = hero.offsetHeight + "px";
    doc.documentElement.style.overflow = "hidden";
  };
  frame.addEventListener("load", () => { width = 0; fit(); });
  if (frame.contentDocument?.readyState === "complete") fit();
  addEventListener("resize", fit);
}
