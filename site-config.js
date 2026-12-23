// Put your actual, monitored support email inside the quotes once it exists.
// Leave this empty while the site is a draft. Never add any password or secret here.
const TARNI_SITE = Object.freeze({
  supportEmail: ""
});

document.addEventListener("DOMContentLoaded", () => {
  const email = TARNI_SITE.supportEmail.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || /[?&#\r\n]/.test(email)) return;
  for (const node of document.querySelectorAll("[data-support-email]")) {
    const link = document.createElement("a");
    link.href = "mailto:" + email;
    link.textContent = email;
    node.replaceChildren(link);
  }
});
