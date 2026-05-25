const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });
}

document.querySelectorAll(".newsletter form").forEach((form) => {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = form.querySelector("input");
    if (!input.value.trim()) {
      alert("من فضلك أدخل البريد الإلكتروني");
      return;
    }
    alert("تم الاشتراك بنجاح");
    form.reset();
  });
});

const contactForm = document.querySelector(".contact-form form");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("تم إرسال رسالتك بنجاح");
    contactForm.reset();
  });
}