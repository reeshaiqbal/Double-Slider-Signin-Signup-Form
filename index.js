const signin = document.getElementById("signin-btn");
const signup = document.getElementById("signup-btn");
const signInForm = document.getElementById("signin-form");
const signUpForm = document.getElementById("signup-form");
const overlaycontainer = document.getElementById("overlay-container");
const overlay = document.getElementById("overlay");

signin.addEventListener("click", () => {
  overlaycontainer.style.transform = "translateX(100%)";
  overlay.style.transform = "translateX(-50%)";
  signInForm.classList.add("active");
  signUpForm.classList.remove("active");
});

signup.addEventListener("click", () => {
  overlaycontainer.style.transform = "translateX(0)";
  overlay.style.transform = "translateX(0)";
  signUpForm.classList.add("active");
  signInForm.classList.remove("active");
});
