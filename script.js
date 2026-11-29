let form = document.getElementById("registrationForm");
let userNameInput = document.getElementById("username");
let emailInput = document.getElementById("email");
let passwordInput = document.getElementById("password");
let confirmPasswordInput = document.getElementById("confirmPassword");
let userNameErrorMessage = document.getElementById("usernameError");
let emailErrorMessage = document.getElementById("emailError");
let submitBtn = document.getElementById("submit");
let passwordErrorMessage = document.getElementById("passwordError");
let confirmPasswordMessage = document.getElementById("confirmPasswordError");

userNameInput.addEventListener("blur", () => {
  if (userNameInput.validity.valueMissing) {
    userNameErrorMessage.textContent = "UserName is required";
  } else if (userNameInput.validity.tooShort) {
    userNameErrorMessage.textContent = "UserName is too short";
  } else {
    userNameErrorMessage.textContent = "";
  }
});

emailInput.addEventListener("blur", () => {
  if (emailInput.validity.typeMismatch) {
    emailErrorMessage.textContent =
      "Please enter a valid email address, for example, name@example.com";
  } else if (emailInput.validity.valueMissing) {
    emailErrorMessage.textContent =
      "We need your email address to contact you!";
  } else {
    emailErrorMessage.textContent = "";
  }
});

passwordInput.addEventListener("blur", () => {
  if (passwordInput.validity.valueMissing) {
    passwordErrorMessage.textContent = "Enter the password";
  } else if (passwordInput.validity.tooShort) {
    passwordErrorMessage.textContent = "Password must be 8 character long";
  } else if (passwordInput.validity.patternMismatch) {
    passwordErrorMessage.textContent =
      "Password must include an uppercase letter,a lowercase letter,a number and at least 1 character";
  } else {
    passwordErrorMessage.textContent = "";
  }
});

confirmPasswordInput.addEventListener("blur", () => {
  if (confirmPasswordInput.validity.valueMissing) {
    confirmPasswordMessage.textContent = "Please confirm a password";
  } else if (confirmPasswordInput.value !== passwordInput.value) {
    confirmPasswordMessage.textContent = "Passwords do not match";
  } else {
    confirmPasswordMessage.textContent = "";
  }
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  userNameInput.dispatchEvent(new Event("blur"));
  emailInput.dispatchEvent(new Event("blur"));
  passwordInput.dispatchEvent(new Event("blur"));
  confirmPasswordInput.dispatchEvent(new Event("blur"));

  if (
    form.checkValidity() &&
    passwordInput.value === confirmPasswordInput.value &&
    userNameInput.value.trim() !== ""
  ) {
    localStorage.setItem("username", userNameInput.value.trim());
    alert("Form is submitted successfully");
  } else {
    alert("Please correct the errors in the form");
  }
});

window.addEventListener("DOMContentLoaded", () => {
  const savedUsername = localStorage.getItem("username");

  if (savedUsername) {
    userNameInput.value = savedUsername;
  }
});
