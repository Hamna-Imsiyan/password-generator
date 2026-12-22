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