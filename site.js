(() => {
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".site-nav");

  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isExpanded));
      navigation.classList.toggle("is-open", !isExpanded);
    });
  }

  const messageForm = document.querySelector("#contact-message-form");
  if (messageForm instanceof HTMLFormElement) {
    messageForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const recipient = messageForm.dataset.recipient;
      const status = document.querySelector("#contact-message-status");
      if (!(status instanceof HTMLElement)) {
        console.error("Contact message status element is missing.");
        return;
      }
      if (!recipient) {
        status.textContent = "The message form is unavailable. Please email dadhichmohit16@gmail.com directly.";
        return;
      }

      const formData = new FormData(messageForm);
      const name = String(formData.get("name") || "").trim();
      const email = String(formData.get("email") || "").trim();
      const phone = String(formData.get("phone") || "").trim();
      const message = String(formData.get("message") || "").trim();
      const subject = `Website inquiry from ${name}`;
      const body = `Name: ${name}\nEmail: ${email}\nPhone: ${phone || "Not provided"}\n\nMessage:\n${message}`;
      const mailto = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      const fallbackLink = document.createElement("a");
      fallbackLink.href = mailto;
      fallbackLink.textContent = "If your email app did not open, click here to draft the message.";
      status.replaceChildren(fallbackLink);
      window.location.href = mailto;
    });
  }

})();
