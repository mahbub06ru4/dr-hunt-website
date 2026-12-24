/* Page content (from doctor-data.js) and site interactions. */
(function () {
  const data = window.DOCTOR_DATA;
  const $ = (selector) => document.querySelector(selector);

  /* Builds DOM nodes; text is always set as text, never as HTML. */
  function h(tag, attrs = {}, ...children) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs)) {
      if (value === false || value == null) continue;
      if (key.startsWith("on")) node.addEventListener(key.slice(2), value);
      else node.setAttribute(key, value === true ? "" : value);
    }
    node.append(...children.flat().filter((c) => c != null && c !== false));
    return node;
  }
  function icon(name) {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("class", "icon");
    svg.setAttribute("aria-hidden", "true");
    const use = document.createElementNS(ns, "use");
    use.setAttribute("href", `#i-${name}`);
    svg.append(use);
    return svg;
  }

  const tel = `tel:+1${data.profile.phone.replace(/\D/g, "")}`;
  const mapsUrl = (l) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${l.name}, ${l.address}, ${l.city}`)}`;
  const ticks = (items) => h("ul", { class: "ticks" }, items.map((i) => h("li", {}, i)));

  function render() {
    $("[data-profile=intro]").textContent = data.profile.intro;
    $("#metrics").replaceChildren(
      ...data.facts.map((f) => h("div", { class: "stat" }, h("dt", {}, f.label), h("dd", {}, f.value)))
    );
    $("#heroSpecialties").textContent = data.specialties.map((s) => s.name).join(" · ");
    $("#heroAffiliations").textContent = data.affiliations.join(" · ");
    $("#biography").replaceChildren(...data.profile.biography.map((p) => h("p", {}, p)));
    $("#timeline").replaceChildren(
      ...data.timeline.map((t) =>
        h("li", { "data-reveal": true },
          h("span", { class: "period" }, t.period),
          h("span", { class: "kind" }, t.kind),
          h("h4", {}, t.title),
          h("p", {}, t.place)))
    );
    $("#credentials").replaceChildren(
      ...data.credentials.map((c) =>
        h("article", { class: "card", "data-reveal": true },
          h("span", { class: "badge" }, icon(c.icon)),
          h("h3", {}, c.title),
          h("ul", { class: "plain" }, c.items.map((i) => h("li", {}, i)))))
    );
    $("#specialtyCards").replaceChildren(
      ...data.specialties.map((s) =>
        h("article", { class: "card card-hover", "data-reveal": true },
          h("span", { class: "badge" }, icon(s.icon)),
          h("h3", {}, s.name),
          ticks(s.items)))
    );
    $("#locationCards").replaceChildren(
      ...data.locations.map((l) =>
        h("article", { class: "card card-hover location", "data-reveal": true },
          h("div", { class: "location-top" }, h("span", { class: "location-code", "aria-hidden": "true" }, l.code)),
          h("h3", {}, l.name),
          h("p", { class: "row" }, icon("pin"), h("span", {}, `${l.address}, ${l.city}`)),
          h("p", { class: "row" }, icon("phone"), h("a", { href: tel }, data.profile.phone)),
          h("a", { class: "text-link", href: mapsUrl(l), target: "_blank", rel: "noopener" }, icon("pin"), "Directions"),
          h("a", { class: "btn btn-primary card-action", href: tel }, "Call to Book")))
    );
    $("#patientCards").replaceChildren(
      ...data.patientInfo.map((p) =>
        h("article", { class: "card", "data-reveal": true },
          h("span", { class: "badge" }, icon(p.icon)),
          h("h3", {}, p.title),
          ticks(p.items)))
    );
    $("#faqs").replaceChildren(
      ...data.faqs.map((f) => h("details", { class: "faq" }, h("summary", {}, f.q), h("p", {}, f.a)))
    );
    $("#year").textContent = new Date().getFullYear();
  }

  function navigation() {
    const header = $("#header");
    const toggle = $("#menuToggle");
    const nav = $("#nav");
    const setMenu = (open) => {
      toggle.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("open", open);
      document.body.classList.toggle("menu-open", open);
    };
    toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
    header.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); toggle.focus(); }
    });
    window.matchMedia("(min-width: 1181px)").addEventListener("change", () => setMenu(false));

    const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const links = [...nav.querySelectorAll("a")];
    const spy = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        links.forEach((a) => {
          if (a.hash === `#${entry.target.id}`) a.setAttribute("aria-current", "true");
          else a.removeAttribute("aria-current");
        });
      }
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("main > section").forEach((s) => spy.observe(s));
  }

  function motion() {
    const targets = document.querySelectorAll("[data-reveal]");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      targets.forEach((t) => t.classList.add("visible"));
      return;
    }
    const reveal = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("visible");
        reveal.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px -8% 0px" });
    targets.forEach((t) => reveal.observe(t));
  }

  window.Site = { h, icon };
  render();
  navigation();
  motion();
})();
