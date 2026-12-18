
window.addEventListener("load", () => {
    const registerForm = document.getElementById("registerForm");
    const loginForm = document.getElementById("loginForm");
    const loginFeedback = document.getElementById("loginFeedback");
    const username = document.getElementById("nameInput");
    const password = document.getElementById("passInput");
    const confirmPassword = document.getElementById("confirmPassInput");
    const requirements = document.getElementById("passwordRequirements");
    const feedback = document.getElementById("confirmPasswordFeedback");

    if (loginForm && loginFeedback && username && password) {
        loginForm.addEventListener("submit", (event) => {
            const usernameIsEmpty = username.value.trim() === "";
            const passwordIsEmpty = password.value.trim() === "";

            if (usernameIsEmpty && passwordIsEmpty) {
                loginFeedback.textContent = "Enter your username and password.";
            } else if (usernameIsEmpty) {
                loginFeedback.textContent = "Enter a username.";
            } else if (passwordIsEmpty) {
                loginFeedback.textContent = "Enter a password.";
            } else {
                window.location.href = "home.html";
            }

            if (usernameIsEmpty || passwordIsEmpty) {
                loginFeedback.classList.add("is-visible");
            }
        });

        function clearFeedback() {
            loginFeedback.textContent = "";
            loginFeedback.classList.remove("is-visible");
        }

        username.addEventListener("input", clearFeedback);
        password.addEventListener("input", clearFeedback);
    }

    if (!registerForm) {
        return;
    }

    if (!password || !confirmPassword || !requirements || !feedback) {
        console.error("Some registration form elements are missing.");
        return;
    }

    function showFeedback(element, message, valid) {
        element.textContent = message;
        element.classList.add("is-visible");
        element.classList.toggle("is-valid", valid);
    }

    function checkPassword() {
        const value = password.value;

        const valid =
            value.length >= 8 &&
            /[A-Z]/.test(value) &&
            /[a-z]/.test(value) &&
            /[^a-zA-Z0-9\s]/.test(value);

        if (valid) {
            showFeedback(requirements, "Password meets the requirements.", true);
        } else {
            showFeedback(requirements, "Use 8+ characters with uppercase, lowercase, and a special character.", false);
        }

        return valid;
    }

    function checkConfirmPassword() {
        const match =
            password.value === confirmPassword.value &&
            confirmPassword.value !== "";

        if (match) {
            showFeedback(feedback, "Passwords match.", true);
        } else {
            showFeedback(feedback, "Passwords do not match.", false);
        }

        return match;
    }
    password.addEventListener("input", () => {
        checkPassword();

        if (confirmPassword.value) {
            checkConfirmPassword();
        }
    });

    confirmPassword.addEventListener("input", () => {
        if (confirmPassword.value) {
            checkConfirmPassword();
        } else {
            feedback.classList.remove("is-visible", "is-valid");
        }
    });
    password.addEventListener("focus", checkPassword);
    registerForm.addEventListener("submit", (event) => {
        if (!checkPassword() || !checkConfirmPassword()) {
            event.preventDefault();
        }
    });
});
