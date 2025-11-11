// Toggle answer visibility for drills
function toggleAnswer(id) {
  const answer = document.getElementById(`answer-${id}`);
  if (answer) answer.classList.toggle("show");
}

// Download cheatsheet function


// Initialize page functionality
document.addEventListener("DOMContentLoaded", function () {
  // Add smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });
});
