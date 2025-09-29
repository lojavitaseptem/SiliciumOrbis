/* ===== SILICIUM ORBIS - FORMULÁRIOS ===== */

// ===== INICIALIZAÇÃO =====
document.addEventListener('DOMContentLoaded', function() {
    initForms();
    initNewsletterForm();
    initContactForm();
});

// ===== FORMULÁRIOS GERAIS =====
function initForms() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        // Adicionar validação em tempo real
        const inputs = form.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });
            
            input.addEventListener('input', function() {
                clearFieldError(this);
            });
        });
        
        // Prevenir envio se houver erros
        form.addEventListener('submit', function(e) {
            if (!validateForm(this)) {
                e.preventDefault();
            }
        });
    });
}

// ===== NEWSLETTER FORM =====
function initNewsletterForm() {
    const newsletterForm = document.getElementById('newsletterForm');
    
    if (!newsletterForm) return;
    
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const emailInput = this.querySelector('input[type="email"]');
        const submitBtn = this.querySelector('button[type="submit"]');
        
        if (!validateEmail(emailInput.value)) {
            showFieldError(emailInput, 'Por favor, insira um e-mail válido.');
            return;
        }
        
        // Mostrar loading
        const hideLoading = showLoading(submitBtn);
        
        // Simular envio (substituir por integração real)
        setTimeout(() => {
            hideLoading();
            showNotification('Obrigado! Você foi inscrito em nossa newsletter.', 'success');
            emailInput.value = '';
        }, 2000);
    });
}

// ===== CONTACT FORM =====
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (!contactForm) return;
    
    // Formatação de telefone
    const phoneInput = contactForm.querySelector('input[type="tel"]');
    if (phoneInput) {
        phoneInput.addEventListener('input', function() {
            formatPhoneNumber(this);
        });
    }
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (!validateForm(this)) {
            return;
        }
        
        const submitBtn = this.querySelector('button[type="submit"]');
        const hideLoading = showLoading(submitBtn);
        
        // Coletar dados do formulário
        const formData = new FormData(this);
        const data = Object.fromEntries(formData);
        
        // Simular envio (substituir por integração real)
        setTimeout(() => {
            hideLoading();
            showNotification('Mensagem enviada com sucesso! Entraremos em contato em breve.', 'success');
            this.reset();
        }, 2000);
    });
}

// ===== VALIDAÇÃO DE FORMULÁRIOS =====
function validateForm(form) {
    const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!validateField(input)) {
            isValid = false;
        }
    });
    
    return isValid;
}

function validateField(field) {
    const value = field.value.trim();
    const type = field.type;
    const required = field.hasAttribute('required');
    
    // Limpar erros anteriores
    clearFieldError(field);
    
    // Validar campo obrigatório
    if (required && !value) {
        showFieldError(field, 'Este campo é obrigatório.');
        return false;
    }
    
    // Validações específicas por tipo
    switch (type) {
        case 'email':
            if (value && !isValidEmail(value)) {
                showFieldError(field, 'Por favor, insira um e-mail válido.');
                return false;
            }
            break;
            
        case 'tel':
            if (value && !isValidPhone(value)) {
                showFieldError(field, 'Por favor, insira um telefone válido.');
                return false;
            }
            break;
            
        case 'url':
            if (value && !isValidURL(value)) {
                showFieldError(field, 'Por favor, insira uma URL válida.');
                return false;
            }
            break;
    }
    
    // Validações customizadas
    const minLength = field.getAttribute('minlength');
    if (minLength && value.length < parseInt(minLength)) {
        showFieldError(field, `Este campo deve ter pelo menos ${minLength} caracteres.`);
        return false;
    }
    
    const maxLength = field.getAttribute('maxlength');
    if (maxLength && value.length > parseInt(maxLength)) {
        showFieldError(field, `Este campo deve ter no máximo ${maxLength} caracteres.`);
        return false;
    }
    
    return true;
}

// ===== VALIDAÇÕES ESPECÍFICAS =====
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidPhone(phone) {
    const phoneRegex = /^\(\d{2}\)\s\d{4,5}-\d{4}$/;
    return phoneRegex.test(phone);
}

function isValidURL(url) {
    try {
        new URL(url);
        return true;
    } catch {
        return false;
    }
}

// ===== EXIBIÇÃO DE ERROS =====
function showFieldError(field, message) {
    field.classList.add('error');
    
    // Remover mensagem de erro anterior
    const existingError = field.parentNode.querySelector('.field-error');
    if (existingError) {
        existingError.remove();
    }
    
    // Adicionar nova mensagem de erro
    const errorElement = document.createElement('div');
    errorElement.className = 'field-error';
    errorElement.textContent = message;
    errorElement.style.color = 'var(--accent-color)';
    errorElement.style.fontSize = '0.875rem';
    errorElement.style.marginTop = '0.25rem';
    
    field.parentNode.appendChild(errorElement);
    
    // Focar no campo com erro
    field.focus();
}

function clearFieldError(field) {
    field.classList.remove('error');
    
    const errorElement = field.parentNode.querySelector('.field-error');
    if (errorElement) {
        errorElement.remove();
    }
}

// ===== FORMATAÇÃO DE CAMPOS =====
function formatPhoneNumber(input) {
    let value = input.value.replace(/\D/g, '');
    
    if (value.length <= 11) {
        if (value.length <= 2) {
            value = value;
        } else if (value.length <= 6) {
            value = `(${value.slice(0, 2)}) ${value.slice(2)}`;
        } else if (value.length <= 10) {
            value = `(${value.slice(0, 2)}) ${value.slice(2, 6)}-${value.slice(6)}`;
        } else {
            value = `(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7)}`;
        }
    }
    
    input.value = value;
}

function formatCPF(input) {
    let value = input.value.replace(/\D/g, '');
    
    if (value.length <= 11) {
        if (value.length <= 3) {
            value = value;
        } else if (value.length <= 6) {
            value = `${value.slice(0, 3)}.${value.slice(3)}`;
        } else if (value.length <= 9) {
            value = `${value.slice(0, 3)}.${value.slice(3, 6)}.${value.slice(6)}`;
        } else {
            value = `${value.slice(0, 3)}.${value.slice(3, 6)}.${value.slice(6, 9)}-${value.slice(9)}`;
        }
    }
    
    input.value = value;
}

function formatCEP(input) {
    let value = input.value.replace(/\D/g, '');
    
    if (value.length <= 8) {
        if (value.length <= 5) {
            value = value;
        } else {
            value = `${value.slice(0, 5)}-${value.slice(5)}`;
        }
    }
    
    input.value = value;
}

// ===== AUTOCOMPLETE E SUGESTÕES =====
function initAutocomplete(input, suggestions) {
    const container = document.createElement('div');
    container.className = 'autocomplete-container';
    container.style.position = 'relative';
    
    input.parentNode.insertBefore(container, input.nextSibling);
    input.parentNode.removeChild(input);
    container.appendChild(input);
    
    const dropdown = document.createElement('div');
    dropdown.className = 'autocomplete-dropdown';
    dropdown.style.display = 'none';
    container.appendChild(dropdown);
    
    input.addEventListener('input', function() {
        const value = this.value.toLowerCase();
        const filtered = suggestions.filter(item => 
            item.toLowerCase().includes(value)
        );
        
        if (filtered.length > 0 && value.length > 0) {
            showSuggestions(dropdown, filtered, input);
        } else {
            hideSuggestions(dropdown);
        }
    });
    
    // Fechar dropdown ao clicar fora
    document.addEventListener('click', function(e) {
        if (!container.contains(e.target)) {
            hideSuggestions(dropdown);
        }
    });
}

function showSuggestions(dropdown, suggestions, input) {
    dropdown.innerHTML = '';
    dropdown.style.display = 'block';
    
    suggestions.forEach(suggestion => {
        const item = document.createElement('div');
        item.className = 'autocomplete-item';
        item.textContent = suggestion;
        item.style.padding = '0.5rem';
        item.style.cursor = 'pointer';
        item.style.borderBottom = '1px solid var(--border-color)';
        
        item.addEventListener('click', function() {
            input.value = suggestion;
            hideSuggestions(dropdown);
        });
        
        dropdown.appendChild(item);
    });
}

function hideSuggestions(dropdown) {
    dropdown.style.display = 'none';
}

// ===== UPLOAD DE ARQUIVOS =====
function initFileUpload(input) {
    const preview = document.createElement('div');
    preview.className = 'file-preview';
    input.parentNode.appendChild(preview);
    
    input.addEventListener('change', function() {
        const files = this.files;
        preview.innerHTML = '';
        
        Array.from(files).forEach(file => {
            const fileItem = document.createElement('div');
            fileItem.className = 'file-item';
            fileItem.innerHTML = `
                <span>${file.name}</span>
                <span>(${formatFileSize(file.size)})</span>
            `;
            preview.appendChild(fileItem);
        });
    });
}

function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// ===== CAPTCHA (FUTURO) =====
function initCaptcha() {
    const captchaContainer = document.querySelector('.captcha-container');
    
    if (!captchaContainer) return;
    
    const captchaInput = captchaContainer.querySelector('input');
    const captchaDisplay = captchaContainer.querySelector('.captcha-display');
    
    function generateCaptcha() {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        let result = '';
        
        for (let i = 0; i < 6; i++) {
            result += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        
        captchaDisplay.textContent = result;
        captchaDisplay.dataset.answer = result;
    }
    
    generateCaptcha();
    
    captchaContainer.querySelector('.refresh-captcha').addEventListener('click', generateCaptcha);
}

// ===== AJAX FORMS =====
function submitFormAjax(form, successCallback, errorCallback) {
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    fetch(form.action, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(result => {
        if (result.success) {
            successCallback(result);
        } else {
            errorCallback(result);
        }
    })
    .catch(error => {
        errorCallback({ error: error.message });
    });
}

// ===== UTILITÁRIOS =====
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ===== INICIALIZAR FUNCIONALIDADES ESPECÍFICAS =====
document.addEventListener('DOMContentLoaded', function() {
    // Formatação automática de campos
    const phoneInputs = document.querySelectorAll('input[type="tel"]');
    phoneInputs.forEach(input => {
        input.addEventListener('input', function() {
            formatPhoneNumber(this);
        });
    });
    
    const cpfInputs = document.querySelectorAll('input[data-format="cpf"]');
    cpfInputs.forEach(input => {
        input.addEventListener('input', function() {
            formatCPF(this);
        });
    });
    
    const cepInputs = document.querySelectorAll('input[data-format="cep"]');
    cepInputs.forEach(input => {
        input.addEventListener('input', function() {
            formatCEP(this);
        });
    });
    
    // Upload de arquivos
    const fileInputs = document.querySelectorAll('input[type="file"]');
    fileInputs.forEach(input => {
        initFileUpload(input);
    });
    
    // Captcha
    initCaptcha();
});
