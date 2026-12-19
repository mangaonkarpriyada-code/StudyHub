const resourceGrid = document.getElementById("resourceGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const authModal = document.getElementById("authModal");
const authForm = document.getElementById("authForm");
const formMessage = document.getElementById("formMessage");

let authMode = "register";
let currentUser = JSON.parse(localStorage.getItem("studyhubUser") || "null");
let authToken = localStorage.getItem("studyhubToken");

const icons = {
  "Web Development": "⌘",
  "Programming": "</>",
  "Mathematics": "∑",
  "Science": "⚗",
  "Languages": "文"
};

async function loadResources() {
  const params = new URLSearchParams();
  if (searchInput.value.trim()) params.set("search", searchInput.value.trim());
  if (categoryFilter.value) params.set("category", categoryFilter.value);

  try {
    const response = await fetch(`/api/resources?${params.toString()}`);
    const data = await response.json();
    renderResources(data.resources || []);
  } catch {
    resourceGrid.innerHTML = '<p class="empty-state">Could not load resources. Please refresh the page.</p>';
  }
}

function renderResources(resources) {
  document.getElementById("resourceCount").textContent = `${resources.length} resource${resources.length === 1 ? "" : "s"} found`;
  if (!resources.length) {
    resourceGrid.innerHTML = '<p class="empty-state">No resources found. Try another search.</p>';
    return;
  }
  resourceGrid.innerHTML = resources.map((item) => `
    <article class="resource-card">
      <div class="card-icon">${icons[item.category] || "✦"}</div>
      <div class="card-category">${escapeHtml(item.category)} · ${escapeHtml(item.type)}</div>
      <h3>${escapeHtml(item.title)}</h3>
      <p>${escapeHtml(item.description)}</p>
      <a href="${safeUrl(item.url)}" target="_blank" rel="noopener noreferrer">Open learning resource ↗</a>
    </article>
  `).join("");
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[char]);
}

function safeUrl(value) {
  try {
    const url = new URL(value);
    return ["https:", "http:"].includes(url.protocol) ? url.href : "#";
  } catch {
    return "#";
  }
}

function openModal(mode) {
  authMode = mode;
  authModal.classList.remove("hidden");
  document.getElementById("modalTitle").textContent = mode === "register" ? "Create your account" : "Welcome back";
  document.getElementById("modalDescription").textContent = mode === "register" ? "Join the learning community." : "Log in to your StudyHub account.";
  document.getElementById("nameField").classList.toggle("hidden", mode === "login");
  document.getElementById("nameInput").required = mode === "register";
  document.getElementById("authSubmit").textContent = mode === "register" ? "Create account" : "Login";
  document.getElementById("switchAuth").firstChild.textContent = mode === "register" ? "Already have an account? " : "New to StudyHub? ";
  document.getElementById("switchAuthButton").textContent = mode === "register" ? "Login" : "Sign up";
  formMessage.textContent = "";
}

function updateUserInterface() {
  const loggedIn = Boolean(currentUser && authToken);
  document.getElementById("loginOpen").classList.toggle("hidden", loggedIn);
  document.getElementById("registerOpen").classList.toggle("hidden", loggedIn);
  document.getElementById("logoutButton").classList.toggle("hidden", !loggedIn);
  document.getElementById("dashboardTitle").textContent = loggedIn
    ? `Welcome to StudyHub, ${currentUser.name}!`
    : "Small steps lead to big progress.";
  document.getElementById("dashboardText").textContent = loggedIn
    ? "Your learning journey starts here. Explore the library and choose your next topic."
    : "Create an account to access your student welcome area.";
  document.getElementById("dashboardAction").textContent = loggedIn ? "Explore resources" : "Join StudyHub";
  document.getElementById("dashboardAction").onclick = () => loggedIn
    ? document.getElementById("resources").scrollIntoView({ behavior: "smooth" })
    : openModal("register");
}

document.getElementById("loginOpen").addEventListener("click", () => openModal("login"));
document.getElementById("registerOpen").addEventListener("click", () => openModal("register"));
document.getElementById("heroRegister").addEventListener("click", () => openModal("register"));
document.getElementById("modalClose").addEventListener("click", () => authModal.classList.add("hidden"));
authModal.addEventListener("click", (event) => {
  if (event.target === authModal) authModal.classList.add("hidden");
});
document.getElementById("switchAuthButton").addEventListener("click", () => {
  openModal(authMode === "register" ? "login" : "register");
});
document.getElementById("logoutButton").addEventListener("click", () => {
  localStorage.removeItem("studyhubToken");
  localStorage.removeItem("studyhubUser");
  authToken = null;
  currentUser = null;
  updateUserInterface();
});
searchInput.addEventListener("input", loadResources);
categoryFilter.addEventListener("change", loadResources);

authForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  formMessage.textContent = "Please wait...";
  const payload = {
    name: document.getElementById("nameInput").value.trim(),
    email: document.getElementById("emailInput").value.trim(),
    password: document.getElementById("passwordInput").value
  };

  try {
    const response = await fetch(`/api/auth/${authMode}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "Something went wrong.");

    authToken = data.token;
    currentUser = data.user;
    localStorage.setItem("studyhubToken", authToken);
    localStorage.setItem("studyhubUser", JSON.stringify(currentUser));
    authModal.classList.add("hidden");
    authForm.reset();
    updateUserInterface();
  } catch (error) {
    formMessage.textContent = error.message;
  }
});

loadResources();
updateUserInterface();
