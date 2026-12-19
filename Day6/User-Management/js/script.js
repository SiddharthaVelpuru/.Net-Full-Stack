// ---------- Settings ----------
const API_URL = "https://dummyjson.com/users";
const PAGE_SIZE = 10;

// ---------- DOM elements ----------
const userContainer = document.querySelector("#userContainer");
const message = document.querySelector("#message");
const resultInfo = document.querySelector("#resultInfo");

const searchInput = document.querySelector("#searchInput");
const genderFilter = document.querySelector("#genderFilter");
const ageFilter = document.querySelector("#ageFilter");
const departmentFilter = document.querySelector("#departmentFilter");
const sortSelect = document.querySelector("#sortSelect");
const resetBtn = document.querySelector("#resetBtn");
const refreshBtn = document.querySelector("#refreshBtn");

const prevBtn = document.querySelector("#prevBtn");
const nextBtn = document.querySelector("#nextBtn");
const pageInfo = document.querySelector("#pageInfo");

const userModal = document.querySelector("#userModal");
const modalBody = document.querySelector("#modalBody");
const closeModal = document.querySelector("#closeModal");

// ---------- State ----------
let currentPage = 1;
let totalPages = 1;
let allUsersRequest = null; // saved so that all users are downloaded only once
let latestRender = 0;       // used to ignore replies from older requests

// ---------- API ----------
async function fetchData(url) {
  // Give up after 10 seconds if the server does not reply
  const response = await fetch(url, { signal: AbortSignal.timeout(10000) });

  // fetch() does not throw on 404 or 500, so check it ourselves
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return response.json();
}

// limit=0 returns every user. Needed for search, filters, sorting and counts.
function getAllUsers() {
  if (!allUsersRequest) {
    allUsersRequest = fetchData(`${API_URL}?limit=0`)
      .then((data) => data.users)
      .catch((error) => {
        allUsersRequest = null; // allow a retry
        throw error;
      });
  }
  return allUsersRequest;
}

// ---------- Search, filter and sort ----------
function hasActiveQuery() {
  return Boolean(
    searchInput.value.trim() ||
    genderFilter.value ||
    ageFilter.value ||
    departmentFilter.value ||
    sortSelect.value
  );
}

function applyQuery(users) {
  const term = searchInput.value.trim().toLowerCase();
  const gender = genderFilter.value;
  const age = ageFilter.value;
  const department = departmentFilter.value;

  const matches = users.filter((user) => {
    const fullName = `${user.firstName} ${user.lastName}`.toLowerCase();

    return (
      fullName.includes(term) &&
      (!gender || user.gender === gender) &&
      (!age || (age === "above" ? user.age > 30 : user.age <= 30)) &&
      (!department || user.company.department === department)
    );
  });

  const byName = (a, b) => a.firstName.localeCompare(b.firstName);
  const sorters = {
    "name-asc": byName,
    "name-desc": (a, b) => byName(b, a),
    "age-asc": (a, b) => a.age - b.age,
    "age-desc": (a, b) => b.age - a.age,
  };

  const sorter = sorters[sortSelect.value];
  return sorter ? matches.sort(sorter) : matches;
}

// ---------- Main render function ----------
async function showUsers() {
  const renderId = ++latestRender;
  showLoading();

  try {
    let users;
    let total;

    if (hasActiveQuery()) {
      // Filter the full list first, then cut out the current page
      const matches = applyQuery(await getAllUsers());
      const start = (currentPage - 1) * PAGE_SIZE;
      users = matches.slice(start, start + PAGE_SIZE);
      total = matches.length;
    } else {
      // Normal browsing: let the API do the pagination
      const skip = (currentPage - 1) * PAGE_SIZE;
      const data = await fetchData(`${API_URL}?limit=${PAGE_SIZE}&skip=${skip}`);
      users = data.users;
      total = data.total;
    }

    // The user has typed or clicked again since this request started
    if (renderId !== latestRender) return;

    renderUsers(users, total);
  } catch (error) {
    if (renderId !== latestRender) return;
    console.error(error);
    showError();
  }
}

function renderUsers(users, total) {
  userContainer.textContent = ""; // clear old results
  totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  if (users.length === 0) {
    showMessage("No users found. Try a different name or reset the filters.");
    resultInfo.textContent = "0 users";
  } else {
    message.hidden = true;
    users.forEach((user) => userContainer.appendChild(createUserCard(user)));

    const first = (currentPage - 1) * PAGE_SIZE + 1;
    const last = first + users.length - 1;
    resultInfo.textContent = `Showing ${first}–${last} of ${total} users`;
  }

  pageInfo.textContent = `Page ${currentPage} of ${totalPages}`;
  prevBtn.disabled = currentPage <= 1;
  nextBtn.disabled = currentPage >= totalPages;
}

// ---------- Building elements ----------
// Small helper: create an element with optional class and text.
// textContent is used for API data so it is never treated as HTML.
function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function createDetails(rows) {
  const list = createElement("dl", "details");
  rows.forEach(([label, value]) => {
    list.append(createElement("dt", "", label), createElement("dd", "", value));
  });
  return list;
}

function createHeader(user, headingId) {
  const head = createElement("div", "card-head");

  const image = createElement("img", "avatar");
  image.src = user.image;
  image.alt = `${user.firstName} ${user.lastName}`;

  const info = createElement("div");
  const name = createElement("h2", "", `${user.firstName} ${user.lastName}`);
  if (headingId) name.id = headingId;
  const meta = createElement(
    "p",
    "meta",
    `ID ${user.id} · ${user.age} years · ${capitalize(user.gender)}`
  );

  info.append(name, meta);
  head.append(image, info);
  return head;
}

function capitalize(word) {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

function formatAddress({ address, city, state, postalCode, country }) {
  return `${address}, ${city}, ${state} ${postalCode}, ${country}`;
}

function createUserCard(user) {
  const card = createElement("article", "card");

  const details = createDetails([
    ["First name", user.firstName],
    ["Last name", user.lastName],
    ["Email", user.email],
    ["Phone", user.phone],
    ["Address", formatAddress(user.address)],
    ["Company", user.company.name],
  ]);

  const button = createElement("button", "btn", "View Details");
  button.type = "button";
  button.addEventListener("click", () => openModal(user));

  card.append(createHeader(user), details, button);
  return card;
}

// ---------- Modal ----------
function openModal(user) {
  modalBody.textContent = "";

  // Password, bank, SSN and similar fields are deliberately not displayed
  const sections = {
    Personal: [
      ["Username", user.username],
      ["Birth date", user.birthDate],
      ["Blood group", user.bloodGroup],
      ["Height", `${user.height} cm`],
      ["Weight", `${user.weight} kg`],
      ["Eye color", user.eyeColor],
      ["Hair", `${user.hair.color}, ${user.hair.type}`],
      ["University", user.university],
      ["Role", user.role],
    ],
    Contact: [
      ["Email", user.email],
      ["Phone", user.phone],
      ["Address", formatAddress(user.address)],
    ],
    Company: [
      ["Name", user.company.name],
      ["Department", user.company.department],
      ["Job title", user.company.title],
      ["Office", formatAddress(user.company.address)],
    ],
  };

  modalBody.append(createHeader(user, "modalName"));

  Object.entries(sections).forEach(([title, rows]) => {
    modalBody.append(createElement("h3", "", title), createDetails(rows));
  });

  userModal.showModal();
}

// ---------- Messages ----------
function showMessage(text, type = "") {
  message.textContent = text;
  message.className = `message ${type}`;
  message.hidden = false;
}

function showLoading() {
  userContainer.textContent = "";
  resultInfo.textContent = "";
  prevBtn.disabled = true;
  nextBtn.disabled = true;

  showMessage("");
  message.append(createElement("div", "spinner"), createElement("p", "", "Loading users..."));
}

function showError() {
  userContainer.textContent = "";
  resultInfo.textContent = "";
  showMessage("", "error");

  const retry = createElement("button", "btn", "Try again");
  retry.type = "button";
  retry.addEventListener("click", loadDashboard);

  message.append(
    createElement("p", "", "Could not load users. The API may be unavailable. Check your internet connection and try again."),
    retry
  );
}

// ---------- Counts and department list ----------
function countBy(users, getKey) {
  return users.reduce((counts, user) => {
    const key = getKey(user);
    counts[key] = (counts[key] || 0) + 1;
    return counts;
  }, {});
}

async function loadSummary() {
  const totalCount = document.querySelector("#totalCount");
  const maleCount = document.querySelector("#maleCount");
  const femaleCount = document.querySelector("#femaleCount");
  const departmentList = document.querySelector("#departmentCounts");

  try {
    const users = await getAllUsers();
    const genders = countBy(users, (user) => user.gender);
    const departments = countBy(users, (user) => user.company.department);
    const names = Object.keys(departments).sort();

    totalCount.textContent = users.length;
    maleCount.textContent = genders.male || 0;
    femaleCount.textContent = genders.female || 0;

    departmentList.textContent = "";
    const selected = departmentFilter.value;
    departmentFilter.length = 1; // keep only the "All" option

    names.forEach((name) => {
      departmentList.appendChild(createElement("li", "", `${name}: ${departments[name]}`));
      departmentFilter.add(new Option(name, name));
    });

    departmentFilter.value = names.includes(selected) ? selected : "";
  } catch (error) {
    console.error(error);
    [totalCount, maleCount, femaleCount].forEach((el) => (el.textContent = "–"));
    departmentList.textContent = "";
    departmentList.appendChild(createElement("li", "", "Unavailable"));
  }
}

function loadDashboard() {
  loadSummary();
  showUsers();
}

// ---------- Events ----------
function showFirstPage() {
  currentPage = 1;
  showUsers();
}

searchInput.addEventListener("input", showFirstPage);
[genderFilter, ageFilter, departmentFilter, sortSelect].forEach((select) => {
  select.addEventListener("change", showFirstPage);
});

resetBtn.addEventListener("click", () => {
  searchInput.value = "";
  genderFilter.value = "";
  ageFilter.value = "";
  departmentFilter.value = "";
  sortSelect.value = "";
  showFirstPage();
});

refreshBtn.addEventListener("click", () => {
  allUsersRequest = null; // throw away saved data and fetch again
  loadDashboard();
});

prevBtn.addEventListener("click", () => {
  if (currentPage > 1) {
    currentPage--;
    showUsers();
  }
});

nextBtn.addEventListener("click", () => {
  if (currentPage < totalPages) {
    currentPage++;
    showUsers();
  }
});

closeModal.addEventListener("click", () => userModal.close());

// Clicking the dark area outside the box closes the modal
userModal.addEventListener("click", (event) => {
  if (event.target === userModal) userModal.close();
});

// ---------- Start ----------
loadDashboard();
