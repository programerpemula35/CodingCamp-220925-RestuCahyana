document.addEventListener("DOMContentLoaded", () => {
  // ===== Hi Name Feature =====
  const btnName = document.getElementById("btnName");
  const nameInput = document.getElementById("nameInput");
  const userName = document.getElementById("userName");

  if (btnName && nameInput && userName) {
    btnName.addEventListener("click", () => {
      const name = nameInput.value.trim();
      if (name) {
        userName.textContent = name;
        nameInput.value = "";
      }
    });
  }

  // ===== Form Validation & Display =====
  const contactForm = document.getElementById("contactForm");
  const formResult = document.getElementById("formResult");

  if (contactForm && formResult) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const formData = new FormData(contactForm);
      let output = `<p><strong>Current time:</strong> ${new Date().toLocaleString()}</p><ul>`;
      formData.forEach((value, key) => {
        output += `<li><strong>${key}:</strong> ${value}</li>`;
      });
      output += "</ul>";
      formResult.innerHTML = output;
      contactForm.reset();
    });
  }

  // ===== Portfolio Slider =====
  const slider = document.querySelector('.portfolio-slider');
  const btnLeft = document.querySelector('.carousel-btn.left');
  const btnRight = document.querySelector('.carousel-btn.right');

  if (btnLeft && btnRight && slider) {
    btnLeft.addEventListener('click', () => {
      slider.scrollBy({ left: -260, behavior: 'smooth' });
    });
    btnRight.addEventListener('click', () => {
      slider.scrollBy({ left: 260, behavior: 'smooth' });
    });
  }
});
