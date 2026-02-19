// Basic client-side validation and friendly error display

function attachRegisterHandler() {
  const form = document.getElementById('registerForm');
  if (!form) return;

  const errorEl = document.getElementById('registerError');

  form.addEventListener('submit', (e) => {
    // Simple validation: ensure all required fields have values
    const userId = document.getElementById('userId').value.trim();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const password = document.getElementById('password').value.trim();

    if (!userId || !name || !email || !phone || !password) {
      e.preventDefault();
      if (errorEl) {
        errorEl.textContent = 'Please fill in all required fields.';
        errorEl.classList.add('visible');
      }
      return;
    }

    if (errorEl) {
      errorEl.textContent = '';
      errorEl.classList.remove('visible');
    }
    // Let the browser submit the form normally to the backend
  });
}

function attachLoginHandler() {
  const form = document.getElementById('loginForm');
  if (!form) return;

  const errorEl = document.getElementById('loginError');

  form.addEventListener('submit', (e) => {
    const userId = document.getElementById('loginUserId').value.trim();
    const password = document.getElementById('loginPassword').value.trim();

    if (!userId || !password) {
      e.preventDefault();
      if (errorEl) {
        errorEl.textContent = 'Please provide both username and password.';
        errorEl.classList.add('visible');
      }
      return;
    }

    if (errorEl) {
      errorEl.textContent = '';
      errorEl.classList.remove('visible');
    }
    // Let the browser submit the form normally; backend will redirect on success or send error text
  });
}

document.addEventListener('DOMContentLoaded', () => {
  attachRegisterHandler();
  attachLoginHandler();
});

