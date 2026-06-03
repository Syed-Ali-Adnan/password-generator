const generateBtn = document.getElementById("generateBtn");
        const passwordInput = document.getElementById("password");

        generateBtn.addEventListener("click", generatePassword);

        function generatePassword() {
            const chars =
                "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";

            let password = "";

            for (let i = 0; i < 8; i++) {
                const randomIndex = Math.floor(Math.random() * chars.length);
                password += chars[randomIndex];
            }

            passwordInput.value = password;
        }