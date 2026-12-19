/* =====================================================================
   home.js - Home page logic (protected page)

   Concepts demonstrated:
   - Route guard: no active sessionStorage login -> redirect to login
   - sessionStorage: getItem, removeItem, clear
   - localStorage: getItem, setItem, removeItem
   - DOM: creating elements, textContent, dynamic styles
   - Events: attribute, property and addEventListener ways
   ===================================================================== */

/* ---------- DOM SELECTORS ---------- */
const homeContent = document.getElementById("homeContent");
const avatar = document.getElementById("avatar");
const greeting = document.getElementById("greeting");
const welcomeTitle = document.getElementById("welcomeTitle");
const welcomeSub = document.getElementById("welcomeSub");
const infoList = document.getElementById("infoList");
const toggleBtn = document.getElementById("toggleBtn");
const logoutBtn = document.getElementById("logoutBtn");
const deleteBtn = document.getElementById("deleteBtn");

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

function goToLogin(query) {
  // replace() removes this page from history so the Back button cannot return to it
  window.location.replace("login.html" + (query || ""));
}

// Creates <li><span class="info-label">..</span><span class="info-value">..</span></li>
function addInfoRow(label, value) {
  const li = document.createElement("li");                           // creating elements
  const labelSpan = document.createElement("span");
  labelSpan.className = "info-label";
  labelSpan.textContent = label;
  const valueSpan = document.createElement("span");
  valueSpan.className = "info-value";
  valueSpan.textContent = value;                                     // textContent keeps user data safe
  li.appendChild(labelSpan);
  li.appendChild(valueSpan);
  infoList.appendChild(li);
}

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return { text: "Good morning", color: "#d97706" };
  if (hour < 17) return { text: "Good afternoon", color: "#2563eb" };
  return { text: "Good evening", color: "#7c3aed" };
}

/* ---------- ROUTE GUARD + PERSONALISED PAGE ---------- */
function loadHome() {
  const username = sessionStorage.getItem("loggedInUser");           // sessionStorage.getItem()

  // Not logged in -> keep the page hidden and redirect to login
  if (!username) {
    homeContent.hidden = true;
    goToLogin();
    return;
  }

  // Find this user's full details in localStorage
  const user = getUsers().find(function (u) { return u.username === username; });
  if (!user) {
    sessionStorage.clear();                                          // stale session (user was removed)
    homeContent.hidden = true;
    goToLogin();
    return;
  }

  // Build the page
  const part = getGreeting();
  greeting.textContent = part.text;
  greeting.style.color = part.color;                                 // dynamic CSS

  welcomeTitle.textContent = "Welcome, " + user.fullName + "!";
  welcomeSub.innerHTML = "You are <strong>logged in</strong>. Here are your account details:"; // innerHTML (static text)
  avatar.textContent = user.fullName.charAt(0).toUpperCase();

  infoList.innerHTML = "";                                           // clear old rows before rebuilding
  addInfoRow("Full Name", user.fullName);
  addInfoRow("Username", user.username);
  addInfoRow("Email", user.email);
  addInfoRow("Logged in at", sessionStorage.getItem("loginTime") || "-");

  homeContent.hidden = false;                                        // reveal the page
}

loadHome();

// If the browser restores this page from its back/forward cache after logout, check again.
window.addEventListener("pageshow", function (event) {
  if (event.persisted) loadHome();
});

/* =====================================================================
   EVENT WAY 1 - ATTRIBUTE (inline: onclick="toggleDetails()" in home.html)
   ===================================================================== */
function toggleDetails() {
  const nowHidden = !infoList.hidden;
  infoList.hidden = nowHidden;
  toggleBtn.textContent = nowHidden ? "Show Details" : "Hide Details";
}

/* =====================================================================
   EVENT WAY 2 - PROPERTY (onclick assigned in JavaScript)
   ===================================================================== */
deleteBtn.onclick = function () {
  const sure = window.confirm("Delete your account permanently? This cannot be undone.");
  if (!sure) return;

  const username = sessionStorage.getItem("loggedInUser");
  const remaining = getUsers().filter(function (u) { return u.username !== username; });

  if (remaining.length === 0) {
    localStorage.removeItem("users");                                // localStorage.removeItem()
  } else {
    localStorage.setItem("users", JSON.stringify(remaining));        // localStorage.setItem()
  }

  sessionStorage.clear();                                            // end the session too
  goToLogin("?deleted=1");
};

/* =====================================================================
   EVENT WAY 3 - addEventListener
   ===================================================================== */

// Click event: Logout clears the login session and redirects to login
logoutBtn.addEventListener("click", function () {
  sessionStorage.removeItem("loggedInUser");                         // sessionStorage.removeItem()
  sessionStorage.removeItem("loginTime");
  sessionStorage.clear();                                            // sessionStorage.clear()
  goToLogin();
});

// Mouse events on the avatar: colour change on hover
avatar.addEventListener("mouseover", function () {
  avatar.style.backgroundColor = "#7c3aed";
});
avatar.addEventListener("mouseout", function () {
  avatar.style.backgroundColor = "";
});

// Keyboard event: press the "D" key to show/hide the details list
document.addEventListener("keydown", function (event) {
  if (event.key.toLowerCase() === "d" && !homeContent.hidden && !event.ctrlKey && !event.metaKey) {
    toggleDetails();
  }
});
