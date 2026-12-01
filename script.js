// Année dans le pied de page
document.getElementById("year").textContent = new Date().getFullYear();

// Copier l'adresse mail
const toast = document.getElementById("toast");
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(showToast.t);
  showToast.t = setTimeout(() => toast.classList.remove("show"), 2200);
}

document.getElementById("copy").addEventListener("click", async () => {
  const mail = "bryanmegherbi@gmail.com";
  try {
    await navigator.clipboard.writeText(mail);
    showToast("Adresse copiée ✓");
  } catch {
    showToast(mail);
  }
});

// Apparition des sections au défilement
const targets = document.querySelectorAll(".section");
if ("IntersectionObserver" in window) {
  targets.forEach((el) => el.classList.add("reveal"));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  targets.forEach((el) => io.observe(el));
}
