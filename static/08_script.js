function togglePass() {
    const input = document.getElementById('password');
    if (!input) return;
    input.type = input.type === 'password' ? 'text' : 'password';
}

function toggleRegPass() {
    const input = document.getElementById('reg-password');
    if (!input) return;
    input.type = input.type === 'password' ? 'text' : 'password';
}

function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('email')?.value?.trim().toLowerCase();
    const password = document.getElementById('password')?.value || '';
    const errorEl = document.getElementById('loginError');

    const users = [
        { email: 'student@example.com', password: 'student123', type: 'student', name: 'Student User' },
        { email: 'centre@example.com', password: 'centre123', type: 'centre', name: 'Centre Owner' },
        { email: 'admin@example.com', password: 'admin123', type: 'admin', name: 'Admin User' }
    ];

    const user = users.find(u => u.email === email && u.password === password);
    if (!user) {
        if (errorEl) {
            errorEl.textContent = 'Invalid email or password. Use the demo credentials shown below.';
        }
        return false;
    }

    localStorage.setItem('tutorfindUser', JSON.stringify(user));
    window.location.href = '01_index.html';
    return false;
}
