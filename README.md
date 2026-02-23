# Contact Form (HTML, CSS, JavaScript)

This small project implements a client-side contact form with validation using plain HTML, CSS and vanilla JavaScript.

Files
- `index.html` — form markup
- `style.css` — centered layout and validation styles
- `script.js` — DOM-driven client-side validation

How to run
1. Open `index.html` in your browser (double-click or serve from a local static server).

Validation behavior (client-side)
- All fields (`Name`, `Email`, `Message`) are required; empty inputs are rejected.
- Email is validated using a JavaScript REGEX: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` (this is used in `script.js`, not the HTML5 `type=email`).
- Errors are shown in the `<small class="error">` element beneath each field.
- Invalid fields receive the `.invalid` class (red border); valid fields receive `.valid` (green border).
- Submission is prevented using `event.preventDefault()`; when the form is valid a success message is shown and the form is cleared (no email is sent).

Testing
- Try submitting with empty fields — error messages and red borders should appear.
- Enter an invalid email (e.g. `user@`) — the email error should show.
- Enter valid values for all fields — a success message appears and the form resets.

Notes
- No backend or libraries are used.
- Validation is performed via DOM manipulation in `script.js`.
