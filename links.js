// Data files are stored as base64 text; hand them back as the bytes the page expects.
{
  const real = window.fetch.bind(window);
  window.fetch = async (input, init) => {
    const url = String(input?.url ?? input);
    if (!/\.(bin|glb)$/.test(url)) return real(input, init);
    const reply = await real(url + ".txt");
    if (!reply.ok) return reply;
    const text = atob(await reply.text());
    return new Response(Uint8Array.from(text, (c) => c.charCodeAt(0)));
  };
}

// Links to other sites open in a new tab. Links to pages that only exist on the
// real site say so instead of breaking this one.
document.addEventListener("click", (event) => {
  const link = event.target.closest?.("a[href]");
  if (!link) return;
  const href = link.getAttribute("href");
  if (href.startsWith("#")) {
    event.preventDefault();
    document.getElementById(href.slice(1))?.scrollIntoView({ block: "start" });
  } else if (/^https?:/.test(href)) {
    link.target = "_blank";
    link.rel = "noopener";
  } else {
    event.preventDefault();
    document.getElementById("share-note")?.remove();
    const note = document.createElement("p");
    note.id = "share-note";
    note.setAttribute("role", "status");
    note.textContent = "That page isn't part of this preview.";
    note.style.cssText = "position:fixed;left:50%;bottom:20px;transform:translateX(-50%);z-index:999;margin:0;padding:12px 18px;border-radius:8px;background:#161616;color:#fff;font-size:17px;white-space:nowrap";
    document.body.append(note);
    setTimeout(() => note.remove(), 2500);
  }
}, true);
