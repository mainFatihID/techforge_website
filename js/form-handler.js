document.addEventListener('DOMContentLoaded', () => {
    const inputs = document.querySelectorAll('.auth-container form input');
    const passwordInput = inputs[2];
    const confirmInput = inputs[3];
    const registerBtn = document.querySelector('.auth-btn');
    const toggleIcons = document.querySelectorAll('.toggle-password');

    toggleIcons.forEach(icon => {
        icon.addEventListener('click', () => {

            const input = icon.parentElement.querySelector('input');

            if (input.type === 'password') {
                input.type = 'text';
                icon.textContent = 'visibility';
            } else {
                input.type = 'password';
                icon.textContent = 'visibility_off';
            }
        });
    });
    const updateButtonStatus = () => {
        const allFilled = Array.from(inputs).every(input => input.value.trim().length > 0);
        const hasErrors = Array.from(inputs).some(input => input.classList.contains('error'));
        registerBtn.disabled = !(allFilled && !hasErrors);
    };

    inputs.forEach(input => {
        input.addEventListener('input', () => {
            if (input.value.trim().length > 0) {
                input.classList.add('has-content');
            } else {
                input.classList.remove('has-content');
                input.classList.remove('error');
            }

            if (input.type === 'email' && input.value.length > 0) {
                if (!input.value.includes('@')) {
                    input.classList.add('error');
                } else {
                    input.classList.remove('error');
                }
            }

            if (input === confirmInput || input === passwordInput) {
                if (confirmInput.value.length > 0 && confirmInput.value !== passwordInput.value) {
                    confirmInput.classList.add('error');
                } else if (confirmInput.value.length > 0) {
                    confirmInput.classList.remove('error');
                }
            }

            if (input === passwordInput) {
                if (input.value.length > 0 && input.value.length < 8) {
                    input.classList.add('error');
                } else {
                    input.classList.remove('error');
                }
            }
            
            updateButtonStatus();
        });
   });

   updateButtonStatus();
});