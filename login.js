const loginForm = document.querySelector('#loginForm');
loginForm.addEventListener('submit', (event) => {
    event.preventDefault();
    document.querySelector('#loginMessage').textContent = 'Demo only: connect an authentication service to sign in.';
});

