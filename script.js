document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('contactForm');
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const messageInput = document.getElementById('message');
  const successDiv = document.getElementById('success');

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function showError(input, message) {
    const field = input.parentElement;
    const small = field.querySelector('.error');
    small.textContent = message;
    input.classList.remove('valid');
    input.classList.add('invalid');
  }

  function showSuccess(input) {
    const field = input.parentElement;
    const small = field.querySelector('.error');
    small.textContent = '';
    input.classList.remove('invalid');
    input.classList.add('valid');
  }

  function clearValidation() {
    [nameInput, emailInput, messageInput].forEach((el) => {
      el.classList.remove('valid', 'invalid');
      const small = el.parentElement.querySelector('.error');
      if (small) small.textContent = '';
    });
    successDiv.textContent = '';
  }

  function validateAll() {
    let valid = true;

    // Name required
    const name = nameInput.value.trim();
    if (!name) {
      showError(nameInput, 'Name is required');
      valid = false;
    } else {
      showSuccess(nameInput);
    }

    // Email required + regex
    const email = emailInput.value.trim();
    if (!email) {
      showError(emailInput, 'Email is required');
      valid = false;
    } else if (!emailRegex.test(email)) {
      showError(emailInput, 'Please enter a valid email address');
      valid = false;
    } else {
      showSuccess(emailInput);
    }

    // Message required
    const message = messageInput.value.trim();
    if (!message) {
      showError(messageInput, 'Message is required');
      valid = false;
    } else {
      showSuccess(messageInput);
    }

    return valid;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault(); // always prevent and control submission
    successDiv.textContent = '';

    const ok = validateAll();

    if (!ok) {
      // focus first invalid field
      const firstInvalid = form.querySelector('.invalid');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    // If we reach here, form is valid
    successDiv.textContent = 'Your message was submitted successfully!';

    // Clear the form and validation states
    form.reset();
    setTimeout(() => {
      clearValidation();
    }, 200);
  });

  // Optional: realtime validation on blur
  [nameInput, emailInput, messageInput].forEach((el) => {
    el.addEventListener('blur', () => {
      validateAll();
    });
  });
});
