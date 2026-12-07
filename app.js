const authContent = document.querySelector("#auth-content");

const icons = {
  mail: '<svg class="input-icon" viewBox="0 0 20 20" fill="none" aria-hidden="true"><rect x="2.5" y="4" width="15" height="12" rx="2" stroke="currentColor" stroke-width="1.4"/><path d="m3.5 5.2 6.5 5.2 6.5-5.2" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  lock: '<svg class="input-icon" viewBox="0 0 20 20" fill="none" aria-hidden="true"><rect x="3.5" y="8.5" width="13" height="9" rx="2" stroke="currentColor" stroke-width="1.4"/><path d="M6.5 8.5V6a3.5 3.5 0 0 1 7 0v2.5M10 12v2" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',
  user: '<svg class="input-icon" viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="10" cy="6.1" r="3" stroke="currentColor" stroke-width="1.4"/><path d="M3.8 16.8a6.2 6.2 0 0 1 12.4 0" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',
  eye: '<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M2.4 10s2.7-5 7.6-5 7.6 5 7.6 5-2.7 5-7.6 5-7.6-5-7.6-5Z" stroke="currentColor" stroke-width="1.4"/><circle cx="10" cy="10" r="2.2" stroke="currentColor" stroke-width="1.4"/></svg>',
  eyeOff: '<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="m3 3 14 14M8.6 5.2A7.6 7.6 0 0 1 10 5c4.9 0 7.6 5 7.6 5a13.6 13.6 0 0 1-2.1 2.7M6.2 6.3C3.8 7.6 2.4 10 2.4 10s2.7 5 7.6 5a7.5 7.5 0 0 0 2.2-.3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M8.6 8.6a2 2 0 0 0 2.8 2.8" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',
  google: '<svg viewBox="0 0 18 18" aria-hidden="true"><path fill="#4285F4" d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.27h2.91c1.7-1.57 2.69-3.88 2.69-6.63Z"/><path fill="#34A853" d="M9 18c2.43 0 4.46-.81 5.95-2.17l-2.91-2.27c-.81.54-1.84.86-3.04.86-2.34 0-4.32-1.58-5.03-3.71H.96v2.34A9 9 0 0 0 9 18Z"/><path fill="#FBBC05" d="M3.97 10.71a5.4 5.4 0 0 1 0-3.42V4.95H.96a9 9 0 0 0 0 8.1l3.01-2.34Z"/><path fill="#EA4335" d="M9 3.58c1.32 0 2.5.45 3.43 1.35L15 2.36C13.46.92 11.43 0 9 0A9 9 0 0 0 .96 4.95l3.01 2.34C4.68 5.16 6.66 3.58 9 3.58Z"/></svg>',
  recovery: '<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><rect x="3" y="5" width="14" height="10" rx="2" stroke="currentColor" stroke-width="1.4"/><path d="m4 6 6 4.5L16 6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M13.5 2.8v3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>'
};

function field({ id, label, type = "text", placeholder = "", icon = "", autocomplete = "", toggle = false, hint = "" }) {
  const describedBy = `${id}-error${hint ? ` ${id}-hint` : ""}`;
  return `<div class="field">
    <label class="field-label" for="${id}">${label}</label>
    <div class="input-wrap">
      ${icon ? icons[icon] : ""}
      <input class="text-input${toggle ? " password-input" : ""}" id="${id}" name="${id}" type="${type}" placeholder="${placeholder}" autocomplete="${autocomplete}" aria-describedby="${describedBy}" required>
      ${toggle ? `<button class="password-toggle" type="button" aria-label="Show ${label.toLowerCase()}" aria-pressed="false" data-toggle="${id}">${icons.eye}</button>` : ""}
    </div>
    ${hint ? `<span class="strength" id="${id}-hint" aria-live="polite" data-level="0"><span class="strength-bars" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="strength-label">Use 8+ characters for a stronger password</span></span>` : ""}
    <span class="field-error" id="${id}-error" aria-live="polite"></span>
  </div>`;
}

function formStart(name) {
  return `<form class="auth-form" id="${name}-form" novalidate>`;
}

function demoNote() {
  return `<p class="demo-note" role="note"><span aria-hidden="true"></span>Frontend portfolio demo · nothing is saved or sent.</p>`;
}

function loginView() {
  return `<p class="eyebrow">WELCOME BACK</p>
    <h1>Good to see you<br>again.</h1>
    <p class="intro">Pick up right where you left off. Your space is waiting.</p>
    ${demoNote()}
    ${formStart("login")}
      ${field({ id: "email", label: "Email address", type: "email", placeholder: "you@example.com", icon: "mail", autocomplete: "email" })}
      ${field({ id: "password", label: "Password", type: "password", placeholder: "Enter your password", icon: "lock", autocomplete: "current-password", toggle: true })}
      <div class="form-options">
        <label class="check-label"><input type="checkbox" name="remember"> Remember me</label>
        <a class="text-link" href="#forgot">Forgot password?</a>
      </div>
      <p class="form-feedback" id="form-feedback" role="status" aria-live="polite"></p>
      <button class="primary-button" type="submit">Sign in</button>
      <div class="divider" aria-hidden="true">or continue with</div>
      <button class="google-button" type="button" data-demo="google">${icons.google} Continue with Google · demo only</button>
    </form>
    <p class="switch-copy">New to Velora? <a href="#signup">Create an account</a></p>`;
}

function signupView() {
  return `<p class="eyebrow">A FRESH START</p>
    <h1>Your space<br>starts here.</h1>
    <p class="intro">Create an account and make room for your best work.</p>
    ${demoNote()}
    ${formStart("signup")}
      ${field({ id: "name", label: "Full name", placeholder: "How should we call you?", icon: "user", autocomplete: "name" })}
      ${field({ id: "email", label: "Email address", type: "email", placeholder: "you@example.com", icon: "mail", autocomplete: "email" })}
      ${field({ id: "password", label: "Create password", type: "password", placeholder: "At least 8 characters", icon: "lock", autocomplete: "new-password", toggle: true, hint: true })}
      ${field({ id: "confirm-password", label: "Confirm password", type: "password", placeholder: "Enter your password again", icon: "lock", autocomplete: "new-password", toggle: true })}
      <label class="check-label"><input type="checkbox" name="terms" required aria-describedby="terms-error"> <span class="terms-copy">I agree to the <a href="#terms" data-demo="terms">Terms of Service</a> and <a href="#privacy" data-demo="privacy">Privacy Policy</a>.</span></label>
      <span class="field-error" id="terms-error" aria-live="polite"></span>
      <p class="form-feedback" id="form-feedback" role="status" aria-live="polite"></p>
      <button class="primary-button" type="submit">Create account</button>
      <div class="divider" aria-hidden="true">or</div>
      <button class="google-button" type="button" data-demo="google">${icons.google} Sign up with Google · demo only</button>
    </form>
    <p class="switch-copy">Already have an account? <a href="#login">Sign in</a></p>`;
}

function forgotView() {
  return `<div class="recovery-icon">${icons.recovery}</div>
    <p class="eyebrow">ACCOUNT RECOVERY</p>
    <h1>Forgot your<br>password?</h1>
    <p class="intro">No worries. Enter the email address linked to your account and we’ll show you what happens next.</p>
    ${demoNote()}
    <div id="recovery-content">
      ${formStart("forgot")}
        ${field({ id: "email", label: "Email address", type: "email", placeholder: "you@example.com", icon: "mail", autocomplete: "email" })}
        <p class="form-feedback" id="form-feedback" role="status" aria-live="polite"></p>
        <button class="primary-button" type="submit">Send reset link</button>
      </form>
    </div>
    <p class="switch-copy"><a href="#login">← Back to sign in</a></p>`;
}

function currentRoute() {
  return location.hash.replace(/^#/, "") || "login";
}

function navigate() {
  const route = currentRoute();
  const views = { login: loginView, signup: signupView, forgot: forgotView };
  if (!views[route]) {
    location.hash = "#login";
    return;
  }
  const headerLink = document.querySelector(".header-link");
  headerLink.hidden = route === "forgot";
  headerLink.href = route === "signup" ? "#login" : "#signup";
  headerLink.innerHTML = route === "signup"
    ? 'Already have an account? <span>Sign in</span>'
    : 'New to Velora? <span>Create account</span>';
  authContent.innerHTML = views[route]();
  wireView(route);
  window.scrollTo(0, 0);
}

function emailIsValid(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

function showError(input, message) {
  const error = document.getElementById(`${input.id}-error`);
  input.setAttribute("aria-invalid", message ? "true" : "false");
  if (error) error.textContent = message;
}

function clearFieldError(input) {
  if (input.getAttribute("aria-invalid") === "true") showError(input, "");
}

function updateStrength(input) {
  const strength = document.getElementById("password-hint");
  if (!strength) return;
  const password = input.value;
  let score = 0;
  if (password.length >= 8) score++;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
  if (/\d/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  const labels = ["Use 8+ characters for a stronger password", "Weak", "Fair", "Good", "Strong"];
  strength.dataset.level = String(password.length ? Math.max(score, 1) : 0);
  strength.querySelector(".strength-label").textContent = password ? labels[Math.max(score, 1)] : labels[0];
}

function validateEmail(input) {
  const value = input.value.trim();
  if (!value) {
    showError(input, "Enter your email address.");
    return false;
  }
  if (!emailIsValid(value)) {
    showError(input, "Enter a valid email address, like name@example.com.");
    return false;
  }
  showError(input, "");
  return true;
}

function setFeedback(message, type = "") {
  const feedback = document.getElementById("form-feedback");
  if (!feedback) return;
  feedback.className = `form-feedback${type ? ` ${type}` : ""}`;
  feedback.textContent = message;
}

function wireView(route) {
  const form = authContent.querySelector("form");
  if (!form) return;

  form.querySelectorAll(".text-input").forEach((input) => {
    input.addEventListener("input", () => {
      clearFieldError(input);
      if (input.type === "password" && input.id === "password") {
        updateStrength(input);
        const confirm = document.getElementById("confirm-password");
        if (confirm && confirm.value) validatePasswordMatch(confirm);
      }
    });
    input.addEventListener("blur", () => {
      if (input.type === "email" && input.value) validateEmail(input);
    });
  });

  form.querySelectorAll("[data-toggle]").forEach((button) => {
    button.addEventListener("click", () => {
      const input = document.getElementById(button.dataset.toggle);
      const showing = input.type === "password";
      input.type = showing ? "text" : "password";
      button.innerHTML = showing ? icons.eyeOff : icons.eye;
      button.setAttribute("aria-pressed", String(showing));
      button.setAttribute("aria-label", `${showing ? "Hide" : "Show"} ${button.dataset.toggle === "password" && route === "signup" ? "password" : button.dataset.toggle.replace("-", " ")}`);
    });
  });

  form.querySelectorAll("[data-demo]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      const messages = {
        google: "Google sign-in is a visual demo only. No account connection was made.",
        terms: "Terms of Service are not enabled in this frontend demo.",
        privacy: "This demo does not collect or store personal information."
      };
      setFeedback(messages[button.dataset.demo], "info");
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    submitForm(route, form);
  });
}

function validatePasswordMatch(input) {
  const password = document.getElementById("password");
  if (!input.value) {
    showError(input, "Confirm your password.");
    return false;
  }
  if (input.value !== password.value) {
    showError(input, "Those passwords don’t match yet.");
    return false;
  }
  showError(input, "");
  return true;
}

function validateForm(route, form) {
  let valid = true;
  let firstInvalid = null;
  const check = (input, result) => {
    if (!result) {
      valid = false;
      firstInvalid = firstInvalid || input;
    }
  };
  const email = form.querySelector("#email");
  check(email, validateEmail(email));

  if (route === "login") {
    const password = form.querySelector("#password");
    if (!password.value) {
      showError(password, "Enter your password.");
      check(password, false);
    } else showError(password, "");
  }

  if (route === "signup") {
    const name = form.querySelector("#name");
    if (!name.value.trim()) {
      showError(name, "Enter your full name.");
      check(name, false);
    } else if (name.value.trim().length < 2) {
      showError(name, "Your name must be at least 2 characters.");
      check(name, false);
    } else showError(name, "");

    const password = form.querySelector("#password");
    if (password.value.length < 8) {
      showError(password, "Use at least 8 characters.");
      check(password, false);
    } else showError(password, "");

    const confirm = form.querySelector("#confirm-password");
    check(confirm, validatePasswordMatch(confirm));
    const terms = form.querySelector('[name="terms"]');
    const termsError = document.getElementById("terms-error");
    if (!terms.checked) {
      termsError.textContent = "Please agree to the terms to continue.";
      terms.setAttribute("aria-invalid", "true");
      check(terms, false);
    } else {
      termsError.textContent = "";
      terms.setAttribute("aria-invalid", "false");
    }
  }
  if (!valid && firstInvalid) firstInvalid.focus();
  return valid;
}

function submitForm(route, form) {
  setFeedback("");
  if (!validateForm(route, form)) {
    setFeedback("Please check the highlighted fields.", "error");
    return;
  }
  const button = form.querySelector(".primary-button");
  const originalText = button.textContent;
  button.disabled = true;
  button.textContent = route === "forgot" ? "Preparing demo…" : "Checking…";
  window.setTimeout(() => {
    if (!form.isConnected) return;
    button.disabled = false;
    button.textContent = originalText;
    if (route === "forgot") {
      const email = form.querySelector("#email").value.trim();
      document.getElementById("recovery-content").innerHTML = `<div class="success-panel" role="status" aria-live="polite"><strong>Reset link ready (demo)</strong>No email was sent. In a real app, a reset link would be sent to <b>${escapeHtml(email)}</b>.</div>`;
      return;
    }
    if (route === "login") {
      setFeedback("This is a demo — no account was authenticated and your password was not saved.", "info");
    } else {
      setFeedback("This is a demo — no account was created and your details were not saved.", "info");
    }
  }, 650);
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

window.addEventListener("hashchange", navigate);
if (!location.hash) history.replaceState(null, "", `${location.pathname}${location.search}#login`);
navigate();
