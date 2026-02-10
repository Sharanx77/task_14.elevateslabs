// DOM Elements
const loginForm = document.getElementById('loginForm');
const regForm = document.getElementById('regForm');
const protectedPage = document.getElementById('protectedPage');
const messageBox = document.getElementById('message');

// Toggle Password Visibility
function toggleVisibility(id) {
    const field = document.getElementById(id);
    field.type = field.type === "password" ? "text" : "password";
}

// Toggle between Login and Registration
function toggleForms() {
    loginForm.classList.toggle('hidden');
    regForm.classList.toggle('hidden');
    messageBox.className = 'message'; // Reset messages
}

// Show Message Function
function displayMessage(text, type) {
    messageBox.textContent = text;
    messageBox.className = `message ${type}`;
    setTimeout(() => { messageBox.className = 'message'; }, 4000);
}

// Email Format Validation Helper
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Registration Logic
document.getElementById('authRegForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const pass = document.getElementById('regPass').value;

    // Email Authentication Check
    if (!validateEmail(email)) {
        displayMessage("Please enter a valid email address.", "error");
        return;
    }

    // Password Rules (Minimum 8 characters)
    if (pass.length < 8) {
        displayMessage("Password must be at least 8 characters long.", "error");
        return;
    }

    const userData = { name, email, pass };
    localStorage.setItem(email, JSON.stringify(userData)); 
    
    displayMessage("Registration successful! Please login.", "success");
    
    // Clear details after registration
    e.target.reset(); 
    toggleForms();
});

// Login Logic
document.getElementById('authLoginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const pass = document.getElementById('loginPass').value;

    const storedData = localStorage.getItem(email);
    
    if (storedData) {
        const user = JSON.parse(storedData);
        if (user.pass === pass) {
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('currentUser', user.name);
            
            // Clear details after successful login
            e.target.reset(); 
            checkAuthStatus();
        } else {
            displayMessage("Invalid password.", "error");
        }
    } else {
        displayMessage("Account not found. Please register.", "error");
    }
});

// Logout Logic
function handleLogout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('currentUser');
    
    // Once logged out, the details in the forms are cleared
    document.getElementById('authLoginForm').reset();
    document.getElementById('authRegForm').reset();
    
    checkAuthStatus();
}

// Authentication Check / Protected Page Access
function checkAuthStatus() {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const currentUser = localStorage.getItem('currentUser');

    if (isLoggedIn === 'true') {
        loginForm.classList.add('hidden');
        regForm.classList.add('hidden');
        protectedPage.classList.remove('hidden');
        document.getElementById('userNameDisplay').textContent = currentUser;
    } else {
        protectedPage.classList.add('hidden');
        loginForm.classList.remove('hidden');
    }
}

// Run on page load
window.onload = checkAuthStatus;