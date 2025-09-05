function validateEmail(email) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailPattern.test(email);
}

function validateName(name) {
  return name.length >= 3 && /^[a-zA-Z\s]+$/.test(name);
}

function validatePassword(password) {
  return password.length >= 6;
}