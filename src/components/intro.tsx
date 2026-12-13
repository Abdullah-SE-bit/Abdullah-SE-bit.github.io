import { Brand } from "./brand";

const beginIntro = `(() => {
  try {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    if (location.pathname !== "/" || location.hash || scrollY > 4 || preference.matches ||
        sessionStorage.getItem("portfolio-motion") === "off" ||
        performance.getEntriesByType("navigation")[0]?.type === "back_forward") return;
    const root = document.documentElement;
    const page = document.querySelector("[data-portfolio]");
    root.dataset.journey = "opening";
    setTimeout(() => {
      if (!page?.dataset.journeyReady) delete root.dataset.journey;
    }, 5200);
    const layer = document.getElementById("portfolio-intro");
    const skip = layer.querySelector("button");
    const controller = new AbortController();
    const options = { signal: controller.signal };
    root.dataset.intro = "playing";
    const timeout = setTimeout(finish, 3300);
    function finish(event) {
      const restoreFocus = document.activeElement === skip;
      controller.abort();
      clearTimeout(timeout);
      delete root.dataset.intro;
      if (root.dataset.journey) root.dataset.journey = event ? "instant" : "active";
      if (restoreFocus) document.getElementById("hero-name")?.focus({ preventScroll: true });
    }
    layer.addEventListener("animationend", (event) => {
      if (event.animationName === "intro-exit") finish();
    }, options);
    skip.addEventListener("click", finish, options);
    window.addEventListener("hashchange", finish, options);
    window.addEventListener("scroll", () => { if (scrollY > 4) finish(); }, { ...options, passive: true });
    document.addEventListener("focusin", (event) => { if (event.target !== skip) finish(event); }, options);
    window.addEventListener("keydown", (event) => {
      if (["Escape", "PageDown", "ArrowDown"].includes(event.key)) finish();
    }, options);
    preference.addEventListener("change", finish, options);
  } catch {}
})();`;

export function Intro() {
  return (
    <>
      <div id="portfolio-intro" className="intro-layer">
        <div className="intro-lockup" aria-hidden="true">
          <div className="intro-orbit"><i /><i /><i /></div>
          <div className="intro-word">
            <Brand className="intro-mark" intro />
            <span data-intro-letters>bdullah</span>
          </div>
          <svg className="intro-edge" viewBox="0 0 460 46" fill="none">
            <path data-intro-edge d="M8 2c0 23 14 34 39 34h413" pathLength="1" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        </div>
        <button className="intro-skip text-link" type="button">Skip intro</button>
      </div>
      <script dangerouslySetInnerHTML={{ __html: beginIntro }} />
    </>
  );
}
