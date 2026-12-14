// Front-end demo only. Real authentication must be checked on a server.
const DEMO_USER = { id: "2201001", password: "Student@123", name: "Student" };

const form = document.getElementById("loginForm");
const dashboard = document.getElementById("dashboard");
const idInput = document.getElementById("studentId");
const pwInput = document.getElementById("password");
const idError = document.getElementById("idError");
const pwError = document.getElementById("pwError");
const formError = document.getElementById("formError");
const remember = document.getElementById("remember");
const togglePw = document.getElementById("togglePw");

// Restore remembered ID (wrapped in try/catch in case storage is blocked)
try {
  const saved = localStorage.getItem("rememberedId");
  if (saved) { idInput.value = saved; remember.checked = true; }
} catch (e) {}

// Show / hide password
togglePw.addEventListener("click", () => {
  const show = pwInput.type === "password";
  pwInput.type = show ? "text" : "password";
  togglePw.textContent = show ? "Hide" : "Show";
  togglePw.setAttribute("aria-label", show ? "Hide password" : "Show password");
});

document.getElementById("forgot").addEventListener("click", (e) => {
  e.preventDefault();
  alert("Password reset is not connected yet. Contact your college office.");
});

function setError(input, el, message) {
  el.textContent = message;
  input.classList.toggle("invalid", Boolean(message));
  return !message;
}

function validate() {
  const id = idInput.value.trim();
  const pw = pwInput.value;

  const idOk = setError(
    idInput, idError,
    !id ? "Enter your student ID."
      : !/^[A-Za-z0-9]{6,12}$/.test(id) ? "Student ID should be 6 to 12 letters or digits."
      : ""
  );
  const pwOk = setError(
    pwInput, pwError,
    !pw ? "Enter your password."
      : pw.length < 8 ? "Password must be at least 8 characters."
      : ""
  );
  return idOk && pwOk;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  formError.textContent = "";
  if (!validate()) return;

  const button = form.querySelector("button[type='submit']");
  button.disabled = true;
  button.textContent = "Signing in...";

  // Fake network delay. Replace this with a fetch() call to your backend.
  setTimeout(() => {
    const ok = idInput.value.trim() === DEMO_USER.id && pwInput.value === DEMO_USER.password;
    button.disabled = false;
    button.textContent = "Sign in";

    if (!ok) {
      formError.textContent = "Student ID or password is incorrect. Check both and try again.";
      return;
    }

    try {
      sessionStorage.setItem("loggedInUser", DEMO_USER.id);
      if (remember.checked) localStorage.setItem("rememberedId", DEMO_USER.id);
      else localStorage.removeItem("rememberedId");
    } catch (err) {}

    showDashboard(DEMO_USER.name);
  }, 600);
});

function showDashboard(name) {
  document.getElementById("welcomeName").textContent = name;
  form.hidden = true;
  dashboard.hidden = false;
}

document.getElementById("logout").addEventListener("click", () => {
  try { sessionStorage.removeItem("loggedInUser"); } catch (e) {}
  pwInput.value = "";
  dashboard.hidden = true;
  form.hidden = false;
  idInput.focus();
});

// Keep the user signed in on refresh within the same tab
try {
  if (sessionStorage.getItem("loggedInUser")) showDashboard(DEMO_USER.name);
} catch (e) {}