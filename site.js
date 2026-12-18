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

  const reveals = document.querySelectorAll("[data-reveal]");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduceMotion && "IntersectionObserver" in window && window.gsap && reveals.length) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          window.gsap.fromTo(entry.target, { autoAlpha: 0, y: 18 }, {
            autoAlpha: 1, y: 0, duration: 0.55, ease: "power2.out", clearProps: "all"
          });
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach((element) => observer.observe(element));
  }
})();
