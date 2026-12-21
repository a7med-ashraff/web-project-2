
window.addEventListener("load", () => {
    const registerForm = document.getElementById("registerForm");
    const loginForm = document.getElementById("loginForm");
    const loginFeedback = document.getElementById("loginFeedback");
    const username = document.getElementById("nameInput");
    const password = document.getElementById("passInput");
    const confirmPassword = document.getElementById("confirmPassInput");
    const requirements = document.getElementById("passwordRequirements");
    const feedback = document.getElementById("confirmPasswordFeedback");
    const wishlistEditor = document.getElementById("wishlistEditor");

    if (wishlistEditor) {
        const gameInput = document.getElementById("gameWishlistInput");
        const genreInput = document.getElementById("genreWishlistInput");
        const list = document.getElementById("wishlistItems");
        const template = document.getElementById("wishlistItemTemplate");
        const addButton = document.getElementById("wishlistAddButton");
        const updateButton = document.getElementById("wishlistUpdateButton");
        const cancelButton = document.getElementById("wishlistCancelButton");
        let editingEntry = null;

        function resetForm() {
            editingEntry = null;
            gameInput.value = "";
            genreInput.value = "";
            updateButton.classList.add("d-none");
            cancelButton.classList.add("d-none");
        }

        function editEntry(entry) {
            editingEntry = entry;
            gameInput.value = entry.querySelector("[data-game]").textContent;
            genreInput.value = entry.querySelector("[data-genre]").textContent;
            updateButton.classList.remove("d-none");
            cancelButton.classList.remove("d-none");
            gameInput.focus();
        }

        function removeEntry(entry) {
            if (editingEntry === entry) {
                resetForm();
            }
            entry.remove();
        }

        cancelButton.addEventListener("click", resetForm);
        addButton.addEventListener("click", () => {
            const game = gameInput.value.trim();
            const genre = genreInput.value.trim();

            if (!game) {
                gameInput.focus();
                return;
            }

            if (!genre) {
                genreInput.focus();
                return;
            }

            const entry = template.content.firstElementChild.cloneNode(true);
            entry.querySelector("[data-game]").textContent = game;
            entry.querySelector("[data-genre]").textContent = genre;

            entry.querySelector("[data-edit]").addEventListener("click", () => {
                editEntry(entry);
            });

            entry.querySelector("[data-remove]").addEventListener("click", () => {
                removeEntry(entry);
            });

            list.appendChild(entry);
            resetForm();
        });

        updateButton.addEventListener("click", () => {
            if (!editingEntry) {
                return;
            }

            const game = gameInput.value.trim();
            const genre = genreInput.value.trim();

            if (!game) {
                gameInput.focus();
                return;
            }

            if (!genre) {
                genreInput.focus();
                return;
            }

            editingEntry.querySelector("[data-game]").textContent = game;
            editingEntry.querySelector("[data-genre]").textContent = genre;
            resetForm();
        });
    }

    if (loginForm && loginFeedback && username && password) {
        loginForm.addEventListener("submit", (event) => {
            event.preventDefault();
            const usernameIsEmpty = username.value.trim() === "";
            const passwordIsEmpty = password.value.trim() === "";

            if (usernameIsEmpty && passwordIsEmpty) {
                loginFeedback.textContent = "Enter your username and password.";
            } else if (usernameIsEmpty) {
                loginFeedback.textContent = "Enter a username.";
            } else if (passwordIsEmpty) {
                loginFeedback.textContent = "Enter a password.";
            } else {
                window.location.href = loginForm.action;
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
