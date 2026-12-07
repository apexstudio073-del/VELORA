# VELORA

VELORA is a polished authentication UI built as a frontend portfolio demo. It pairs a calm, modern SaaS-inspired visual style with responsive layouts and interactive form states.

## Screens

- **Login:** Email and password fields, show/hide password, Remember me, forgot-password navigation, and a Google sign-in demo action.
- **Sign Up:** Full name, email, password and confirmation fields, password-strength feedback, and a terms checkbox.
- **Forgot Password:** Email validation and a confirmation state that clearly explains no email was sent.

## Features

- Required-field, email-format, and password-match validation with inline feedback.
- Password visibility controls and live password-strength feedback.
- Loading and clear demo-only success or informational messages.
- Keyboard-accessible controls, visible focus states, and reduced-motion support.
- Responsive layouts tested at **1440, 1024, 768, 390, and 375px**.

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript

## Project Structure

```text
VELORA/
├── index.html
├── styles.css
├── app.js
└── README.md
```

## Run Locally

No package installation or build step is required.

1. Open a terminal in the project directory.
2. Start a local static server:

   ```bash
   python -m http.server 8000
   ```

3. Visit [http://localhost:8000](http://localhost:8000).

Alternatively, open `index.html` directly in a browser.

## Demo Limitations

VELORA is a frontend-only demonstration. Authentication and account creation are not connected to a backend; Google OAuth is not active; and password-reset emails are not sent. Form submissions only display demo feedback. No account data or passwords are stored.
