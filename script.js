function generatePassword() {
    const length = Number(document.getElementById("length").value);

    if (!Number.isInteger(length) || length < 8 || length > 64) {
        alert("Enter a length between 8 and 64.");
        return;
    }

    let characters = "abcdefghijklmnopqrstuvwxyz";

    if (document.getElementById("uppercase").checked)
        characters += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

    if (document.getElementById("numbers").checked)
        characters += "0123456789";

    if (document.getElementById("symbols").checked)
        characters += "!@#$%^&*()";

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
}

async function copyPassword() {
    const password = document.getElementById("password").value;

    if (!password) return;

    try {
        await navigator.clipboard.writeText(password);
        document.getElementById("message").textContent = "Password copied!";
    } catch {
        document.getElementById("password").select();
        document.getElementById("message").textContent = "Press Ctrl+C to copy.";
    }
}

function checkPasswordStrength(password) {

    let score = 0;

    // Check password length
    if (password.length >= 8) {
        score++;
    }

    if (password.length >= 12) {
        score++;
    }

    // Check for lowercase letters
    if (/[a-z]/.test(password)) {
        score++;
    }

    // Check for uppercase letters
    if (/[A-Z]/.test(password)) {
        score++;
    }

    // Check for numbers
    if (/[0-9]/.test(password)) {
        score++;
    }

    // Check for special characters
    if (/[^A-Za-z0-9]/.test(password)) {
        score++;
    }

    let strength = "";
    let color = "";
    let width = "";

    if (score <= 2) {
        strength = "Weak";
        color = "#ef4444";
        width = "25%";
    } 
    else if (score <= 3) {
        strength = "Medium";
        color = "#f59e0b";
        width = "50%";
    } 
    else if (score <= 4) {
        strength = "Strong";
        color = "#22c55e";
        width = "75%";
    } 
    else {
        strength = "Very Strong";
        color = "#16a34a";
        width = "100%";
    }

    // Update strength text
    document.getElementById("strength-text").textContent = strength;

    // Update progress bar
    const progress = document.getElementById("strength-progress");

    progress.style.width = width;
    progress.style.backgroundColor = color;
}