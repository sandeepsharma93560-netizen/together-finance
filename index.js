// ================================
// Mobile Menu Toggle
// ================================
const navToggle = document.getElementById("navToggle");
const mainNav = document.getElementById("mainNav");

navToggle.addEventListener("click", () => {
  mainNav.classList.toggle("open");
});


// ================================
// Enroll Modal
// ================================
const enrollModal = document.getElementById("enrollModal");
const modalClose = document.getElementById("modalClose");
const modalCourse = document.getElementById("modalCourse");

// Open modal when clicking course enroll button
function openEnroll(courseName) {
  modalCourse.textContent = `Enroll — ${courseName}`;
  enrollModal.style.display = "flex";
  document.body.style.overflow = "hidden"; // prevent scroll
}

// Close modal
modalClose.addEventListener("click", () => {
  enrollModal.style.display = "none";
  document.body.style.overflow = "auto";
});

// Close modal when clicking outside content
window.addEventListener("click", (e) => {
  if (e.target === enrollModal) {
    enrollModal.style.display = "none";
    document.body.style.overflow = "auto";
  }
});


// ================================
// Dynamic Year in Footer
// ================================
document.getElementById("year").textContent = new Date().getFullYear();


// ================================
// Lead Form Submit (Hero Card)
// ================================
document.getElementById("leadForm")?.addEventListener("submit", function (e) {
  e.preventDefault();

  alert("Thank you! Your demo seat is reserved.");
  this.reset();
});


// ================================
// Enroll Form Submit (Modal)
// ================================
document.getElementById("enrollForm")?.addEventListener("submit", function (e) {
  e.preventDefault();

  alert("Thank you! Our team will contact you shortly.");
  enrollModal.style.display = "none";
  document.body.style.overflow = "auto";
  this.reset();
});


// ================================
// Contact Form
// ================================
document.querySelector(".contact-form")?.addEventListener("submit", function (e) {
  e.preventDefault();

  alert("Message sent! We will get back soon.");
  this.reset();
});
