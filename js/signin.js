const  emailEl = document.querySelector("#email");
const  passwordE1 = document.querySelector("#passsword");

const emailErrorDiv = document.getElementById("emailError");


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
signinFormEl.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = emailEl.value;
  const password = passwordEl.value;
  
  const newUser = {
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

const newUser = { email, password };
  users.push(newUser);

  console.log("Yangi user qoshildi:", newUser);
  console.log(" Hozirgi users royxati:", users);
  alert("Tabriklaymiz! Royxatdan otdingiz.");
;