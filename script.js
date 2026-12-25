
function generatePassword() {
    const length = Number(document.getElementById("length").value);

    if (!Number.isInteger(length) || length < 8 || length > 64) {
        alert("Enter a length between 8 and 64.");
        return;
    }

    let characters = "abcdefghijklmnopqrstuvwxyz";

    if (document.getElementById("uppercase").checked) {
        characters += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    }

    if (document.getElementById("numbers").checked) {
        characters += "0123456789";
    }

    if (document.getElementById("symbols").checked) {
        characters += "!@#$%^&*()";
    }

    let password = "";

    const random = new Uint32Array(1);
    const limit = Math.floor(2 ** 32 / characters.length) * characters.length;

    while (password.length < length) {
        crypto.getRandomValues(random);

        if (random[0] < limit) {
            password += characters[random[0] % characters.length];
        }
    }

    document.getElementById("password").value = password;
    document.getElementById("message").textContent = "";

    // Update password strength
    checkPasswordStrength(password);
}

function checkPasswordStrength(password) {
    let score = 0;

    // Check password length
    if (password.length >= 8) score++;
    if (password.length >= 12) score++;
    if (password.length >= 16) score++;
    if (password.length >= 20) score++;

    // Check character variety
    if (/[a-z]/.test(password)) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    const strengthText = document.getElementById("strength-text");
    const progress = document.getElementById("strength-progress");

    let strength;
    let color;
    let width;

    if (score <= 3) {
        strength = "Weak";
        color = "#ef4444";
        width = "25%";
    } else if (score <= 5) {
        strength = "Medium";
        color = "#f59e0b";
        width = "50%";
    } else if (score <= 7) {
        strength = "Strong";
        color = "#22c55e";
        width = "75%";
    } else {
        strength = "Very Strong";
        color = "#16a34a";
        width = "100%";
    }

    strengthText.textContent = strength;
    progress.style.width = width;
    progress.style.backgroundColor = color;
}

async function copyPassword() {
    const password = document.getElementById("password").value;

    if (!password) return;

    try {
        await navigator.clipboard.writeText(password);
        document.getElementById("message").textContent = "Password copied!";
    } catch {
        document.getElementById("password").select();
        document.getElementById("message").textContent =
            "Press Ctrl+C to copy.";
    }
}


// Theme Toggle Functionality

const themeToggle = document.getElementById("theme-toggle");

// Check previously saved theme
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {
    document.body.classList.add("light-mode");
    themeToggle.textContent = "🌙 Dark Mode";
} else {
    document.body.classList.remove("light-mode");
    themeToggle.textContent = "☀️ Light Mode";
}

// Switch between themes
themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        themeToggle.textContent = "🌙 Dark Mode";
        localStorage.setItem("theme", "light");
    } else {
        themeToggle.textContent = "☀️ Light Mode";
        localStorage.setItem("theme", "dark");
    }

});