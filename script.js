const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const emailMsg = document.getElementById("emailMsg");
const passwordMsg = document.getElementById("passwordMsg");
const form = document.getElementById("signupForm");

// Helper functions for validation
function validateEmail(email) {
  return email.length > 3 && email.includes("@") && email.includes(".");
}

function validatePassword(password) {
  return password.length > 8;
}

// Email validation
emailInput.addEventListener("input", () => {
  const email = emailInput.value.trim();
  emailMsg.classList.remove("hidden");

  if (validateEmail(email)) {
    emailMsg.textContent = "All good to go!";
    emailMsg.className = "success";
  } else {
    emailMsg.textContent =
      "Make sure email is more than 3 characters and has @ and a .";
    emailMsg.className = "error";
  }
});

// Password validation
passwordInput.addEventListener("input", () => {
  const password = passwordInput.value.trim();
  passwordMsg.classList.remove("hidden");

  if (validatePassword(password)) {
    passwordMsg.textContent = "All good to go!";
    passwordMsg.className = "success";
  } else {
    passwordMsg.textContent =
      "Make sure password is more than 8 characters.";
    passwordMsg.className = "error";
  }
});

// Form submission
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();

  // Show validation messages if inputs are empty or invalid
  if (!validateEmail(email)) {
    emailMsg.textContent =
      "Make sure email is more than 3 characters and has @ and a .";
    emailMsg.className = "error";
    emailMsg.classList.remove("hidden");
  }

  if (!validatePassword(password)) {
    passwordMsg.textContent =
      "Make sure password is more than 8 characters.";
    passwordMsg.className = "error";
    passwordMsg.classList.remove("hidden");
  }

  // Proceed if valid
  if (validateEmail(email) && validatePassword(password)) {
    const confirmSubmit = confirm("Do you want to submit the form?");
    if (confirmSubmit) {
      alert("Successful signup!");
    } else {
      form.reset();
      emailMsg.classList.add("hidden");
      passwordMsg.classList.add("hidden");
    }
  }
});
