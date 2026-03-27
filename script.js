document.addEventListener('DOMContentLoaded', () => {
    // Elements
    const passwordInput = document.getElementById('password-input');
    const togglePasswordBtn = document.getElementById('toggle-password');
    const meterBar = document.getElementById('meter-bar');
    const strengthLabel = document.getElementById('strength-label');
    const lockIconContainer = document.getElementById('lock-icon-container');
    const lockIcon = document.getElementById('lock-icon');
    
    // Criteria Rules
    const criteriaList = [
        { id: 'crit-length', regex: /.{8,}/ },                 // At least 8 characters
        { id: 'crit-uppercase', regex: /[A-Z]/ },              // One uppercase letter
        { id: 'crit-lowercase', regex: /[a-z]/ },              // One lowercase letter
        { id: 'crit-number', regex: /[0-9]/ },                 // One number
        { id: 'crit-special', regex: /[^A-Za-z0-9]/ }          // One special character
    ];
    
    // UI Elements mapped to criteria
    const criteriaElements = criteriaList.map(crit => ({
        ...crit,
        element: document.getElementById(crit.id),
        icon: document.getElementById(crit.id).querySelector('i')
    }));

    // Toggle Password Visibility
    togglePasswordBtn.addEventListener('click', () => {
        const currentType = passwordInput.getAttribute('type');
        const newType = currentType === 'password' ? 'text' : 'password';
        
        passwordInput.setAttribute('type', newType);
        
        // Toggle FontAwesome class
        const icon = togglePasswordBtn.querySelector('i');
        if (newType === 'text') {
            icon.classList.remove('fa-eye');
            icon.classList.add('fa-eye-slash');
        } else {
            icon.classList.remove('fa-eye-slash');
            icon.classList.add('fa-eye');
        }
    });

    // Password Input Handler
    passwordInput.addEventListener('input', (event) => {
        const password = event.target.value;
        let score = 0;

        // Evaluate Criteria
        criteriaElements.forEach(crit => {
            const isMet = crit.regex.test(password);
            
            if (isMet) {
                crit.element.classList.add('met');
                crit.icon.className = 'fa-solid fa-circle-check';
                score++;
            } else {
                crit.element.classList.remove('met');
                crit.icon.className = 'fa-solid fa-circle-xmark';
            }
        });

        updateStrengthUI(score, password.length);
    });

    // Update UI based on score
    function updateStrengthUI(score, length) {
        if (length === 0) {
            // Reset state
            meterBar.style.width = '0%';
            meterBar.style.backgroundColor = 'transparent';
            strengthLabel.textContent = 'None';
            strengthLabel.style.color = 'var(--text-secondary)';
            
            // Lock State Reset
            lockIcon.className = 'fa-solid fa-lock-open';
            lockIcon.style.color = 'var(--strength-weak)';
            lockIconContainer.style.backgroundColor = 'rgba(239, 68, 68, 0.1)';
            lockIconContainer.style.boxShadow = 'none';
            return;
        }

        // Calculate progress percentage (max 5)
        const progress = (score / 5) * 100;
        meterBar.style.width = `${progress}%`;

        // Determine Strength Level and corresponding styles
        let strengthText = '';
        let colorVar = '';
        let bgColor = '';
        let iconClass = 'fa-solid fa-lock-open';
        let lockTransform = 'scale(1)';

        if (score <= 2) {
            strengthText = 'Weak';
            colorVar = 'var(--strength-weak)';
            bgColor = 'rgba(239, 68, 68, 0.1)';
        } else if (score === 3) {
            strengthText = 'Fair';
            colorVar = 'var(--strength-fair)';
            bgColor = 'rgba(249, 115, 22, 0.1)';
        } else if (score === 4) {
            strengthText = 'Good';
            colorVar = 'var(--strength-good)';
            bgColor = 'rgba(234, 179, 8, 0.1)';
        } else if (score === 5) {
            strengthText = 'Strong';
            colorVar = 'var(--strength-strong)';
            bgColor = 'rgba(16, 185, 129, 0.1)';
            iconClass = 'fa-solid fa-lock';
            lockTransform = 'scale(1.1)';
        }

        // Apply Styles
        meterBar.style.backgroundColor = colorVar;
        strengthLabel.textContent = strengthText;
        strengthLabel.style.color = colorVar;

        // Apply Lock Icon Styles
        lockIcon.className = iconClass;
        lockIcon.style.color = colorVar;
        lockIcon.style.transform = lockTransform;
        
        lockIconContainer.style.backgroundColor = bgColor;
        
        if (score === 5) {
            lockIconContainer.style.boxShadow = `0 0 20px ${bgColor}`;
        } else {
            lockIconContainer.style.boxShadow = 'none';
        }
    }
});
