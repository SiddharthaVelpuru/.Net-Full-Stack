/* =====================================================================
   login.js - Login page logic

   Concepts demonstrated:
   - Retrieving users from localStorage and validating credentials
   - Storing the login session in sessionStorage
   - DOM selectors, innerHTML / textContent, creating & removing elements
   - Events: attribute, property and addEventListener ways
   - localStorage.clear()
   ===================================================================== */

/* ---------- DOM SELECTORS ---------- */
const loginForm = document.getElementById("loginForm");
const loginCard = document.querySelector("#loginCard");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const loginBtn = document.getElementById("loginBtn");
const alertArea = document.getElementById("alertArea");
const capsWarning = document.getElementById("capsWarning");
const allInputs = document.querySelectorAll(".form-group input");

// If a login session already exists, skip the login page.
if (sessionStorage.getItem("loggedInUser")) {                        // sessionStorage.getItem()
  window.location.replace("home.html");
}

/* ---------- HELPERS ---------- */
function getUsers() {
  try {
    const raw = localStorage.getItem("users");                       // localStorage.getItem()
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    return [];
  }
}

function setError(input, message) {
  input.closest(".form-group").querySelector(".error-text").textContent = message;
  input.classList.add("invalid");
  return false;
}

function setSuccess(input) {
  input.closest(".form-group").querySelector(".error-text").textContent = "";
  input.classList.remove("invalid");
  return true;
}

function clearAlert() {
  while (alertArea.firstChild) {
    alertArea.removeChild(alertArea.firstChild);                     // removing elements
  }
}

function showAlert(type, title, text) {
  clearAlert();
  const box = document.createElement("div");                         // creating an element
  box.className = "alert alert-" + type;
  box.innerHTML = "<strong>" + title + "</strong> ";                 // innerHTML: static trusted text
  const span = document.createElement("span");
  span.textContent = text;                                           // textContent
  box.appendChild(span);
  alertArea.appendChild(box);
}

/* ---------- MESSAGES COMING FROM OTHER PAGES (URL query string) ---------- */
(function showRedirectMessages() {
  const params = new URLSearchParams(window.location.search);
  if (params.get("registered") === "1") {
    showAlert("success", "Registration complete!", "Please login with your new account.");
  } else if (params.get("deleted") === "1") {
    showAlert("info", "Account deleted.", "You can register again at any time.");
  }
})();

/* =====================================================================
   EVENT WAY 1 - ATTRIBUTE (inline: onclick="clearAllData()" in login.html)
   ===================================================================== */
function clearAllData() {
  const sure = window.confirm("This removes ALL registered users from this browser. Continue?");
  if (!sure) return;
  localStorage.clear();                                              // localStorage.clear()
  sessionStorage.clear();                                            // sessionStorage.clear()
  showAlert("info", "All data cleared.", "Registered users have been removed from this browser.");
}

/* =====================================================================
   EVENT WAY 2 - PROPERTY (onclick / onmouseover / onmouseout)
   ===================================================================== */
document.getElementById("togglePassword").onclick = function () {   // click event
  const hidden = passwordInput.type === "password";
  passwordInput.type = hidden ? "text" : "password";
  this.textContent = hidden ? "Hide" : "Show";
};

loginBtn.onmouseover = function () {                                 // mouse events
  loginBtn.style.transform = "translateY(-2px)";
};
loginBtn.onmouseout = function () {
  loginBtn.style.transform = "";
};

/* =====================================================================
   EVENT WAY 3 - addEventListener
   ===================================================================== */

// Keyboard events: warn the user when Caps Lock is on
["keydown", "keyup"].forEach(function (eventName) {
  passwordInput.addEventListener(eventName, function (event) {
    capsWarning.hidden = !event.getModifierState("CapsLock");        // toggles visibility
  });
});

// Form events: clear the error as soon as the user types again
allInputs.forEach(function (input) {
  input.addEventListener("input", function () {
    setSuccess(input);
    clearAlert();
  });
});

// Mouse event: the card gets a stronger shadow when hovered
loginCard.addEventListener("mouseenter", function () {
  loginCard.style.boxShadow = "0 24px 48px rgba(0, 0, 0, 0.35)";
});
loginCard.addEventListener("mouseleave", function () {
  loginCard.style.boxShadow = "";
});

// Form event: submit = authenticate the user
loginForm.addEventListener("submit", function (event) {
  event.preventDefault();
  clearAlert();

  const username = usernameInput.value.trim();
  const password = passwordInput.value;

  // 1) Basic validation of empty fields
  const userOk = username !== "" ? setSuccess(usernameInput) : setError(usernameInput, "Username is required.");
  const passOk = password !== "" ? setSuccess(passwordInput) : setError(passwordInput, "Password is required.");
  if (!userOk || !passOk) {
    showAlert("error", "Login failed!", "Please fill in all fields.");
    return;
  }

  // 2) Retrieve registered users from localStorage
  const users = getUsers();
  if (users.length === 0) {
    showAlert("error", "No users found!", "Please register first.");
    return;
  }

  // 3) Validate the entered username and password
  const matchedUser = users.find(function (u) {
    return u.username.toLowerCase() === username.toLowerCase() && u.password === password;
  });

  if (!matchedUser) {
    showAlert("error", "Invalid credentials!", "The username or password is incorrect.");
    loginForm.classList.remove("shake");
    void loginForm.offsetWidth;                                      // restart the CSS animation
    loginForm.classList.add("shake");
    return;
  }

  // 4) Valid: store the login session in sessionStorage (cleared when the tab closes)
  sessionStorage.setItem("loggedInUser", matchedUser.username);      // sessionStorage.setItem()
  sessionStorage.setItem("loginTime", new Date().toLocaleString());

  showAlert("success", "Login successful!", "Redirecting to your home page...");
  loginBtn.disabled = true;

  setTimeout(function () {
    window.location.href = "home.html";
  }, 800);
});
