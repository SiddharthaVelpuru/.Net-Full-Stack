/* =====================================================================
   register.js - Registration page logic

   Concepts demonstrated:
   - DOM selectors, reading input values, validation
   - innerHTML / textContent, dynamic CSS, creating & removing elements
   - Events: attribute way, property way, addEventListener way
   - localStorage: setItem, getItem, removeItem
   NOTE: Storing passwords in localStorage is NOT secure. This is a
   frontend learning exercise only. Real apps need a backend.
   ===================================================================== */

/* ---------- DOM SELECTORS ---------- */
const form = document.querySelector("#registerForm");              // CSS selector (first match)
const fullNameInput = document.getElementById("fullName");           // by id
const usernameInput = document.getElementById("username");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmInput = document.getElementById("confirmPassword");
const alertArea = document.getElementById("alertArea");
const registerBtn = document.getElementById("registerBtn");
const strengthBar = document.getElementById("strengthBar");
const strengthText = document.getElementById("strengthText");
const allInputs = document.querySelectorAll(".form-group input");     // all matches (NodeList)
const errorTexts = document.getElementsByClassName("error-text");     // by class name (live list)
const allButtons = document.getElementsByTagName("button");           // by tag name (live list)

// If someone is already logged in, send them straight to the home page.
if (sessionStorage.getItem("loggedInUser")) {
  window.location.replace("home.html");
}

/* ---------- STORAGE HELPERS ---------- */

// Read all registered users from localStorage (stored as a JSON string).
function getUsers() {
  try {
    const raw = localStorage.getItem("users");                       // localStorage.getItem()
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    return [];                                                       // corrupted data -> start fresh
  }
}

/* ---------- VALIDATION HELPERS (DOM manipulation) ---------- */

// Show an error under a field and colour its border red.
function setError(input, message) {
  const group = input.closest(".form-group");
  group.querySelector(".error-text").textContent = message;          // textContent: safe plain text
  input.classList.add("invalid");
  input.classList.remove("valid");
  return false;
}

// Clear the error and colour the border green.
function setSuccess(input) {
  const group = input.closest(".form-group");
  group.querySelector(".error-text").textContent = "";
  input.classList.remove("invalid");
  input.classList.add("valid");
  return true;
}

function validateFullName() {
  const value = fullNameInput.value.trim();                          // reading an input value
  if (value === "") return setError(fullNameInput, "Full name is required.");
  if (value.length < 3) return setError(fullNameInput, "Full name must be at least 3 characters.");
  if (!/^[A-Za-z ]+$/.test(value)) return setError(fullNameInput, "Full name can contain only letters and spaces.");
  return setSuccess(fullNameInput);
}

function validateUsername() {
  const value = usernameInput.value.trim();
  if (value === "") return setError(usernameInput, "Username is required.");
  if (value.length < 4 || value.length > 15) return setError(usernameInput, "Username must be 4 to 15 characters.");
  if (!/^[A-Za-z0-9_]+$/.test(value)) return setError(usernameInput, "Only letters, numbers and underscore allowed.");
  const taken = getUsers().some(function (u) { return u.username.toLowerCase() === value.toLowerCase(); });
  if (taken) return setError(usernameInput, "This username is already taken.");
  return setSuccess(usernameInput);
}

function validateEmail() {
  const value = emailInput.value.trim();
  if (value === "") return setError(emailInput, "Email is required.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return setError(emailInput, "Enter a valid email address.");
  const used = getUsers().some(function (u) { return u.email.toLowerCase() === value.toLowerCase(); });
  if (used) return setError(emailInput, "This email is already registered.");
  return setSuccess(emailInput);
}

function validatePassword() {
  const value = passwordInput.value;
  if (value === "") return setError(passwordInput, "Password is required.");
  if (value.length < 6) return setError(passwordInput, "Password must be at least 6 characters.");
  if (!/[A-Za-z]/.test(value) || !/[0-9]/.test(value)) return setError(passwordInput, "Password must contain letters and numbers.");
  return setSuccess(passwordInput);
}

function validateConfirm() {
  const value = confirmInput.value;
  if (value === "") return setError(confirmInput, "Please confirm your password.");
  if (value !== passwordInput.value) return setError(confirmInput, "Passwords do not match.");
  return setSuccess(confirmInput);
}

// Map each input id to its validator so one loop can validate on blur.
const validators = {
  fullName: validateFullName,
  username: validateUsername,
  email: validateEmail,
  password: validatePassword,
  confirmPassword: validateConfirm
};

/* ---------- ALERT MESSAGES: creating and removing elements ---------- */

// Remove every message currently inside the alert area.
function clearAlert() {
  while (alertArea.firstChild) {
    alertArea.removeChild(alertArea.firstChild);                     // removing elements
  }
}

// Create a new alert element and add it to the page.
function showAlert(type, title, text) {
  clearAlert();
  const box = document.createElement("div");                         // creating an element
  box.className = "alert alert-" + type;
  box.innerHTML = "<strong>" + title + "</strong> ";                 // innerHTML: static trusted text only
  const span = document.createElement("span");
  span.textContent = text;                                           // textContent for any other text
  box.appendChild(span);
  alertArea.appendChild(box);
}

/* ---------- PASSWORD STRENGTH METER (changing CSS dynamically) ---------- */
function updateStrength() {
  const value = passwordInput.value;
  let score = 0;
  if (value.length >= 6) score++;
  if (value.length >= 10) score++;
  if (/[a-z]/.test(value) && /[A-Z]/.test(value)) score++;
  if (/[0-9]/.test(value)) score++;
  if (/[^A-Za-z0-9]/.test(value)) score++;

  const levels = [
    { width: "0%", color: "#e5e7eb", label: "Password strength" },
    { width: "25%", color: "#dc2626", label: "Weak" },
    { width: "50%", color: "#f59e0b", label: "Fair" },
    { width: "75%", color: "#2563eb", label: "Good" },
    { width: "100%", color: "#16a34a", label: "Strong" }
  ];
  const level = value === "" ? levels[0] : levels[Math.min(Math.max(score - 1, 1), 4)];
  strengthBar.style.width = level.width;                             // dynamic inline styles
  strengthBar.style.backgroundColor = level.color;
  strengthText.textContent = level.label;
  strengthText.style.color = level.color === "#e5e7eb" ? "" : level.color;
}

/* =====================================================================
   EVENT WAY 1 - ATTRIBUTE (inline handlers written in register.html)
   <input onfocus="highlightField(this)" onblur="unhighlightField(this)">
   <button onclick="clearFormFields()">
   These must be global functions so the HTML attribute can call them.
   ===================================================================== */
function highlightField(field) {
  field.style.backgroundColor = "#eff6ff";                           // style change on focus
}

function unhighlightField(field) {
  field.style.backgroundColor = "";
}

function clearFormFields() {
  form.reset();                                                      // triggers the "reset" listener below
}

/* =====================================================================
   EVENT WAY 2 - PROPERTY (onclick, onchange assigned in JavaScript)
   Only one handler per event can be assigned this way.
   ===================================================================== */
function togglePasswordVisibility(input, button) {
  const hidden = input.type === "password";
  input.type = hidden ? "text" : "password";
  button.textContent = hidden ? "Hide" : "Show";
}

document.getElementById("togglePassword").onclick = function () {   // click event (property way)
  togglePasswordVisibility(passwordInput, this);
};

confirmInput.onchange = function () {                                // change event (property way)
  validateConfirm();
};

/* =====================================================================
   EVENT WAY 3 - addEventListener (recommended: many listeners per event)
   ===================================================================== */

// Click event
document.getElementById("toggleConfirm").addEventListener("click", function () {
  togglePasswordVisibility(confirmInput, this);
});

// Keyboard events
passwordInput.addEventListener("keyup", function () {                // keyup: after a key is released
  updateStrength();
  if (confirmInput.value !== "") validateConfirm();
});

usernameInput.addEventListener("keydown", function (event) {         // keydown: before the character appears
  if (event.key === " ") event.preventDefault();                     // block spaces in usernames
});

// Mouse events (loop over every button found with getElementsByTagName)
Array.from(allButtons).forEach(function (button) {
  button.addEventListener("mouseover", function () {
    if (!button.disabled) button.style.transform = "translateY(-2px)";
  });
  button.addEventListener("mouseout", function () {
    button.style.transform = "";
  });
});

// Form events: blur = validate a field when the user leaves it
allInputs.forEach(function (input) {
  input.addEventListener("blur", function () {
    validators[input.id]();
  });
});

// Form event: input = remove the red error as soon as the user starts fixing a field
allInputs.forEach(function (input) {
  input.addEventListener("input", function () {
    input.classList.remove("invalid");
    // Save a draft (never the password) so a page refresh does not lose the typing.
    localStorage.setItem("registrationDraft", JSON.stringify({     // localStorage.setItem()
      fullName: fullNameInput.value,
      username: usernameInput.value,
      email: emailInput.value
    }));
  });
});

// Form event: reset = clear every error, colour and the saved draft
form.addEventListener("reset", function () {
  Array.from(errorTexts).forEach(function (el) { el.textContent = ""; });
  allInputs.forEach(function (input) {
    input.classList.remove("valid", "invalid");
    input.style.backgroundColor = "";
  });
  strengthBar.style.width = "0%";
  strengthText.textContent = "Password strength";
  strengthText.style.color = "";
  clearAlert();
  localStorage.removeItem("registrationDraft");                      // localStorage.removeItem()
});

// Form event: submit = validate everything and register the user
form.addEventListener("submit", function (event) {
  event.preventDefault();                                            // stop the page from reloading
  clearAlert();

  // Run ALL validators (an array is built first, so every field shows its own error)
  const results = [validateFullName(), validateUsername(), validateEmail(), validatePassword(), validateConfirm()];
  const allValid = results.every(Boolean);

  if (!allValid) {
    showAlert("error", "Registration failed!", "Please fix the highlighted fields.");
    return;
  }

  // Build the new user object from the input values
  const newUser = {
    fullName: fullNameInput.value.trim(),
    username: usernameInput.value.trim(),
    email: emailInput.value.trim(),
    password: passwordInput.value          // plain text ONLY because this is a learning exercise
  };

  const users = getUsers();
  users.push(newUser);
  localStorage.setItem("users", JSON.stringify(users));              // localStorage.setItem()
  localStorage.removeItem("registrationDraft");                      // draft no longer needed

  showAlert("success", "Registration successful!", "Redirecting to the login page...");
  registerBtn.disabled = true;

  // Automatically navigate to the login page after a short delay
  setTimeout(function () {
    window.location.href = "login.html?registered=1";
  }, 1500);
});

/* ---------- ON PAGE LOAD: restore the saved draft ---------- */
(function restoreDraft() {
  const saved = localStorage.getItem("registrationDraft");           // localStorage.getItem()
  if (!saved) return;
  try {
    const draft = JSON.parse(saved);
    fullNameInput.value = draft.fullName || "";
    usernameInput.value = draft.username || "";
    emailInput.value = draft.email || "";
  } catch (error) {
    localStorage.removeItem("registrationDraft");
  }
})();
