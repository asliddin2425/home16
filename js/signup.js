const firstNameEl = document.querySelector("#firstName");
const lastNameEl = document.querySelector("#lastName");
const emailEl = document.querySelector("#email");
const signupFormEl = document.querySelector("#signupForm");
const passwordEl = document.querySelector("#password");
const confirmPasswordEl = document.querySelector("#confirmPassword");
const emailErrorDiv = document.getElementById("emailError");

firstNameEl.addEventListener("input", function (e) {
  const firstName = firstNameEl.value;
  const errorDiv = document.getElementById("firstNameError");

  if (!validateName(firstName)) {
    console.log({ length: firstName.length });
    firstNameEl.classList.add("error");
    errorDiv.textContent = "Ism kamida 3 ta harf bo'lishi kerak!.";
    errorDiv.style.display = "block";
  } else {
    firstNameEl.classList.remove("error");
    errorDiv.style.display = "none";
  }
});

lastNameEl.addEventListener("input", function (e) {
  const lastName = lastNameEl.value;
  const errorDiv = document.getElementById("lastNameError");

  if (!validateName(lastName)) {
    console.log({ length: lastName.length });
    lastNameEl.classList.add("error");
    errorDiv.textContent = "Familiya kamida 4 ta harf bo'lishi kerak!.";
    errorDiv.style.display = "block";
  } else {
    lastNameEl.classList.remove("error");
    errorDiv.style.display = "none";
  }
});

emailEl.addEventListener("input", function (e) {
  const email = emailEl.value;
  const errorDiv = document.getElementById("emailError");

  if (!validateEmail(email)) {
    console.log({ length: email.length });
    emailEl.classList.add("error");
    errorDiv.textContent =
      "Emailda kamida bitta @, bitta . orasida harf bo'lishi lozim!.";
    errorDiv.style.display = "block";
  } else {
    emailEl.classList.remove("error");
    errorDiv.style.display = "none";
  }
});

emailEl.addEventListener("input", function (e) {
  const email = emailEl.value;
  const errorDiv = document.getElementById("emailError");

  if (!validateEmail(email)) {
    console.log({ length: email.length });
    emailEl.classList.add("error");
    errorDiv.textContent =
      "Emailda kamida bitta @, bitta . orasida harf bo'lishi lozim!.";
    errorDiv.style.display = "block";
  } else {
    emailEl.classList.remove("error");
    errorDiv.style.display = "none";
  }
});

confirmPasswordEl.addEventListener("input", function (e) {
  const password = passwordEl.value;
  const confirmPassword = confirmPasswordEl.value;
  const errorDiv = document.getElementById("confirmPasswordError");

  if (!validatePassword(confirmPassword) || password !== confirmPassword) {
    confirmPasswordEl.classList.add("error");
    errorDiv.textContent =
      "confirmPassword kamida bitta 6ta belgidan iborat bo'lishi lozim va password bilan bir xil bo'lsin!.";
    errorDiv.style.display = "block";
  } else {
    confirmPasswordEl.classList.remove("error");
    errorDiv.style.display = "none";
  }
});

signupFormEl.addEventListener("submit", (e) => {
  e.preventDefault();
  const firstName = firstNameEl.value;
  const lastName = lastNameEl.value;
  const email = emailEl.value;
  const password = passwordEl.value;
  const confirmPassword = confirmPasswordEl.value;

  const newUser = {
    firstName,
    lastName,
    email,
    password,
  };

  const userExists = users.findIndex((user) => user.email == email);

  if (userExists !== -1) {
    emailEl.classList.add("error");
    emailErrorDiv.textContent = "Bu email avval ro'yxatdan o'tgan.";
    emailErrorDiv.style.display = "block";
  }
});