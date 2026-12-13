/* LifeLink - vanilla JavaScript */
const STORAGE_KEY = "lifelink_donors_v1";

function getDonors() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    return [];
  }
}
function saveDonors(donors) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(donors));
}
function escapeHTML(value) {
  return String(value).replace(
    /[&<>"']/g,
    (char) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;",
      })[char],
  );
}
function showMessage(element, message, isError = false) {
  if (!element) return;
  element.textContent = message;
  element.classList.toggle("error", isError);
}
document.addEventListener("DOMContentLoaded", () => {
  document
    .querySelectorAll("[data-year]")
    .forEach((el) => (el.textContent = new Date().getFullYear()));
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.textContent = open ? "✕" : "☰";
    });
  }
  const stat = document.querySelector('[data-stat="donors"]');
  if (stat) stat.textContent = getDonors().length;

  const donorForm = document.getElementById("donorForm");
  if (donorForm) {
    donorForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const message = document.getElementById("formMessage");
      if (!donorForm.reportValidity()) return;
      const data = new FormData(donorForm);
      const age = Number(data.get("age"));
      if (age < 18 || age > 65) {
        showMessage(
          message,
          "For this demo, please enter an age between 18 and 65.",
          true,
        );
        return;
      }
      const donor = {
        id: Date.now(),
        name: String(data.get("name")).trim(),
        age,
        phone: String(data.get("phone")).trim(),
        email: String(data.get("email")).trim(),
        city: String(data.get("city")).trim(),
        bloodGroup: String(data.get("bloodGroup")),
        createdAt: new Date().toISOString(),
      };
      const donors = getDonors();
      if (donors.some((item) => item.phone === donor.phone)) {
        showMessage(
          message,
          "This phone number is already registered in this browser.",
          true,
        );
        return;
      }
      donors.push(donor);
      try {
        saveDonors(donors);
        showMessage(
          message,
          "Registration saved successfully! Thank you for supporting the LifeLink community.",
        );
        donorForm.reset();
      } catch (error) {
        showMessage(
          message,
          "Could not save the registration. Your browser storage may be full or disabled.",
          true,
        );
      }
    });
  }

  const donorGrid = document.getElementById("donorGrid");
  if (donorGrid) {
    const search = document.getElementById("donorSearch");
    const filter = document.getElementById("bloodFilter");
    const count = document.getElementById("donorCount");
    const empty = document.getElementById("emptyState");
    function renderDonors() {
      const query = search.value.trim().toLowerCase();
      const group = filter.value;
      const matches = getDonors().filter((donor) => {
        const matchesText =
          donor.name.toLowerCase().includes(query) ||
          donor.city.toLowerCase().includes(query);
        return matchesText && (!group || donor.bloodGroup === group);
      });
      count.textContent = `${matches.length} ${matches.length === 1 ? "donor" : "donors"}`;
      donorGrid.innerHTML = matches
        .map(
          (donor) => `
        <article class="donor-card">
          <div class="blood-badge">${escapeHTML(donor.bloodGroup)}</div>
          <div><h3>${escapeHTML(donor.name)}</h3><p>${escapeHTML(donor.city)} · ${escapeHTML(donor.age)} years</p><small>Registered LifeLink donor</small></div>
        </article>`,
        )
        .join("");
      empty.hidden = matches.length > 0;
    }
    search.addEventListener("input", renderDonors);
    filter.addEventListener("change", renderDonors);
    renderDonors();
  }

  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!contactForm.reportValidity()) return;
      showMessage(
        document.getElementById("contactMessage"),
        "Thank you! This demo form has validated your message, but does not send or store it.",
      );
      contactForm.reset();
    });
  }
});
