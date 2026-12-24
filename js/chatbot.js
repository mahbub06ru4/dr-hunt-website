/* Placeholder chat. No AI, no network, nothing stored: every answer is fixed text.
 * To plug in the real assistant later, replace reply(). It must not diagnose or prescribe. */
(function () {
  const data = window.DOCTOR_DATA;
  const { h, icon } = window.Site;
  const root = document.getElementById("chatbot-root");

  const topics = {
    "Book an appointment": () => ({ text: `Appointments are made by phone: ${data.profile.phone}.`, link: ["#book", "Booking details"] }),
    "Locations": () => ({ text: data.locations.map((l) => `${l.name}: ${l.city}`).join("\n"), link: ["#locations", "See the locations"] }),
    "Specialties": () => ({ text: data.specialties.map((s) => s.name).join("\n"), link: ["#specialties", "Read about them"] })
  };

  /** The one integration point: takes the visitor's words, resolves to { text, link? }. */
  async function reply(message) {
    return topics[message]?.() ?? {
      text: "Our chat assistant is under maintenance and cannot answer questions right now. Please choose a topic below or call a location. In an emergency, call 911."
    };
  }

  const log = h("div", { class: "chat-log", role: "log", "aria-label": "Conversation" });
  const input = h("input", { id: "chatInput", type: "text", maxlength: "200", autocomplete: "off", placeholder: "Type a message" });

  function add(from, text, link) {
    const bubble = h("div", { class: `chat-msg chat-${from}` },
      h("span", { class: "visually-hidden" }, from === "bot" ? "Assistant: " : "You: "),
      text,
      link ? h("a", { href: link[0], onclick: () => setOpen(false, false) }, link[1]) : null);
    log.append(bubble);
    log.scrollTop = log.scrollHeight;
  }

  async function send(message) {
    add("user", message);
    const answer = await reply(message);
    add("bot", answer.text, answer.link);
  }

  const panel = h("section", { class: "chat-panel", id: "chatPanel", "aria-labelledby": "chatTitle", hidden: true },
    h("header", { class: "chat-head" },
      h("div", {}, h("h2", { id: "chatTitle" }, "Chat assistant"), h("p", {}, "Under maintenance")),
      h("button", { type: "button", class: "icon-btn", "aria-label": "Close chat", onclick: () => setOpen(false) }, icon("close"))),
    log,
    h("div", { class: "chat-topics" },
      Object.keys(topics).map((name) => h("button", { type: "button", onclick: () => send(name) }, name))),
    h("form", {
      class: "chat-form",
      onsubmit: (e) => {
        e.preventDefault();
        const message = input.value.trim();
        if (!message) return input.focus();
        input.value = "";
        send(message);
      }
    },
      h("label", { class: "visually-hidden", for: "chatInput" }, "Message"),
      input,
      h("button", { type: "submit", class: "btn btn-primary btn-sm" }, "Send")));

  const launcher = h("button", {
    type: "button", class: "chat-launcher", "aria-controls": "chatPanel", "aria-expanded": "false",
    onclick: () => setOpen(panel.hidden)
  }, icon("chat"), h("span", {}, "Chat"));

  function setOpen(open, returnFocus = true) {
    panel.hidden = !open;
    launcher.setAttribute("aria-expanded", String(open));
    if (open) input.focus();
    else if (returnFocus) launcher.focus();
  }
  panel.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });

  add("bot", `Hello. This chat assistant for ${data.profile.shortName}'s office is under maintenance. For now, choose a topic below. Please do not share medical details here.`);
  root.append(panel, launcher);
  root.hidden = false;
})();
