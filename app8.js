        const togglePassword = document.getElementById('togglePassword');
        const passwordInput = document.getElementById('password');
        const toggleIcon = togglePassword.querySelector('i');
        togglePassword.addEventListener('click', function() {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            this.setAttribute('aria-pressed', type === 'text' ? 'true' : 'false');
            this.setAttribute('aria-label', type === 'text' ? 'Hide password' : 'Show password');
            toggleIcon.classList.toggle('fa-eye-slash', type === 'password');
            toggleIcon.classList.toggle('fa-eye', type === 'text');
        });
        
        if (localStorage.getItem('rememberedEmail')) {
            document.getElementById('email').value = localStorage.getItem('rememberedEmail');
            document.getElementById('rememberMe').checked = true;
        }

        document.getElementById('loginForm').addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('email').value.trim().toLowerCase();
            const rememberMe = document.getElementById('rememberMe').checked;

            if (!this.reportValidity()) return;

            try {
                if (rememberMe) localStorage.setItem('rememberedEmail', email);
                else localStorage.removeItem('rememberedEmail');

                const profile = JSON.parse(localStorage.getItem('labmart_profile') || 'null');
                const user = profile && profile.email === email
                    ? profile
                    : { name: email.split('@')[0].replace(/[._-]+/g, ' '), email, phone: '' };
                localStorage.setItem('labmart_user', email);
                localStorage.setItem('labmart_profile', JSON.stringify(user));
                window.location.href = 'index5.html';
            } catch (error) {
                console.error('Unable to start the local demo session:', error);
                showMessage('This browser could not save the demo sign-in. Please enable local storage and try again.', 'error');
            }
        });
        
        function showMessage(msg, type) {
            const errorDiv = document.getElementById('errorMsg');
            errorDiv.textContent = msg;
            errorDiv.className = `error-message ${type}`;
        }