// Recruitment Form Handler
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('recruitmentForm');
    const fileInput = document.getElementById('resume');
    
    // File validation
    fileInput.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            // Check file type
            if (file.type !== 'application/pdf') {
                alert('Por favor, selecione apenas arquivos PDF.');
                e.target.value = '';
                return;
            }
            
            // Check file size (5MB max)
            if (file.size > 5 * 1024 * 1024) {
                alert('O arquivo deve ter no máximo 5MB.');
                e.target.value = '';
                return;
            }
        }
    });
    
    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());
        const file = fileInput.files[0];
        
        // Validate required fields
        if (!validateForm(data)) {
            return;
        }
        
        // Prepare WhatsApp message
        const message = prepareWhatsAppMessage(data);
        
        // Send to WhatsApp
        sendToWhatsApp(message, file);
    });
    
    function validateForm(data) {
        const requiredFields = ['name', 'email', 'phone', 'position', 'experience', 'skills', 'availability'];
        
        for (let field of requiredFields) {
            if (!data[field] || data[field].trim() === '') {
                alert(`Por favor, preencha o campo: ${getFieldLabel(field)}`);
                document.getElementById(field).focus();
                return false;
            }
        }
        
        if (!fileInput.files[0]) {
            alert('Por favor, anexe seu currículo em PDF.');
            fileInput.focus();
            return false;
        }
        
        if (!data.privacy) {
            alert('Por favor, aceite a Política de Privacidade.');
            document.getElementById('privacy').focus();
            return false;
        }
        
        return true;
    }
    
    function getFieldLabel(field) {
        const labels = {
            'name': 'Nome Completo',
            'email': 'E-mail',
            'phone': 'Telefone/WhatsApp',
            'position': 'Vaga de Interesse',
            'experience': 'Experiência Profissional',
            'skills': 'Habilidades e Conhecimentos',
            'availability': 'Disponibilidade'
        };
        return labels[field] || field;
    }
    
    function prepareWhatsAppMessage(data) {
        const positionLabels = {
            'tecnico-informatica': 'Técnico em Informática',
            'consultor-ti': 'Consultor de TI',
            'montador-pcs': 'Montador de PCs',
            'suporte-tecnico': 'Suporte Técnico',
            'outras': 'Outras vagas'
        };
        
        const availabilityLabels = {
            'manha': 'Manhã (8h às 12h)',
            'tarde': 'Tarde (13h às 17h)',
            'noite': 'Noite (18h às 22h)',
            'integral': 'Período Integral',
            'flexivel': 'Horário Flexível'
        };
        
        let message = `🎯 *NOVA CANDIDATURA - SILICIUM ORBIS*\n\n`;
        message += `👤 *DADOS PESSOAIS:*\n`;
        message += `• Nome: ${data.name}\n`;
        message += `• E-mail: ${data.email}\n`;
        message += `• Telefone: ${data.phone}\n\n`;
        
        message += `💼 *INFORMAÇÕES PROFISSIONAIS:*\n`;
        message += `• Vaga de Interesse: ${positionLabels[data.position] || data.position}\n`;
        message += `• Disponibilidade: ${availabilityLabels[data.availability] || data.availability}\n`;
        if (data.salary) {
            message += `• Pretensão Salarial: ${data.salary}\n`;
        }
        message += `\n`;
        
        message += `🔧 *EXPERIÊNCIA PROFISSIONAL:*\n${data.experience}\n\n`;
        
        message += `⚡ *HABILIDADES E CONHECIMENTOS:*\n${data.skills}\n\n`;
        
        if (data.message) {
            message += `💬 *MENSAGEM ADICIONAL:*\n${data.message}\n\n`;
        }
        
        message += `📄 *CURRÍCULO:* Anexado em PDF\n\n`;
        message += `📅 *DATA:* ${new Date().toLocaleDateString('pt-BR')}\n`;
        message += `⏰ *HORA:* ${new Date().toLocaleTimeString('pt-BR')}\n\n`;
        message += `_Candidatura enviada através do site Silicium Orbis_`;
        
        return message;
    }
    
    function sendToWhatsApp(message, file) {
        // WhatsApp Business number (replace with actual number)
        const whatsappNumber = '5512996500827';
        
        // Encode message for URL
        const encodedMessage = encodeURIComponent(message);
        
        // Create WhatsApp URL
        const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
        
        // Show loading message
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = `
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right: 8px;">
                <path d="M21 12a9 9 0 11-6.219-8.56"/>
            </svg>
            Redirecionando...
        `;
        submitBtn.disabled = true;
        
        // Open WhatsApp
        setTimeout(() => {
            window.open(whatsappUrl, '_blank');
            
            // Reset button
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            
            // Show success message
            showSuccessMessage();
            
            // Reset form
            form.reset();
        }, 1000);
    }
    
    function showSuccessMessage() {
        // Create success modal
        const modal = document.createElement('div');
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            animation: fadeIn 0.3s ease;
        `;
        
        modal.innerHTML = `
            <div style="
                background: var(--bg-primary);
                padding: 2rem;
                border-radius: 12px;
                text-align: center;
                max-width: 400px;
                margin: 1rem;
                border: 2px solid var(--primary-color);
                box-shadow: 0 10px 30px rgba(139, 0, 0, 0.3);
            ">
                <div style="
                    width: 60px;
                    height: 60px;
                    background: var(--primary-color);
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin: 0 auto 1rem;
                ">
                    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                        <polyline points="22,4 12,14.01 9,11.01"/>
                    </svg>
                </div>
                <h3 style="color: var(--text-primary); margin-bottom: 1rem; font-family: var(--font-heading);">
                    Candidatura Enviada!
                </h3>
                <p style="color: var(--text-secondary); margin-bottom: 1.5rem; line-height: 1.6;">
                    Sua candidatura foi enviada com sucesso! Você será redirecionado para o WhatsApp para enviar seu currículo em PDF.
                </p>
                <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 1.5rem;">
                    <strong>Importante:</strong> Não esqueça de anexar seu currículo em PDF na conversa do WhatsApp!
                </p>
                <button onclick="this.closest('.modal').remove()" style="
                    background: var(--primary-color);
                    color: white;
                    border: none;
                    padding: 0.75rem 1.5rem;
                    border-radius: 6px;
                    cursor: pointer;
                    font-weight: 600;
                    transition: var(--transition);
                " onmouseover="this.style.background='var(--accent-color)'" onmouseout="this.style.background='var(--primary-color)'">
                    Entendi
                </button>
            </div>
        `;
        
        modal.className = 'modal';
        document.body.appendChild(modal);
        
        // Auto close after 10 seconds
        setTimeout(() => {
            if (modal.parentNode) {
                modal.remove();
            }
        }, 10000);
        
        // Close on click outside
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                modal.remove();
            }
        });
    }
    
    // Add CSS for animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        
        .modal {
            animation: fadeIn 0.3s ease;
        }
        
        .form-container {
            max-width: 800px;
            margin: 0 auto;
        }
        
        .form-row {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 1.5rem;
            margin-bottom: 1.5rem;
        }
        
        @media (max-width: 768px) {
            .form-row {
                grid-template-columns: 1fr;
                gap: 1rem;
            }
        }
        
        .form-group {
            margin-bottom: 1.5rem;
        }
        
        .form-group label {
            display: block;
            margin-bottom: 0.5rem;
            font-weight: 600;
            color: var(--text-primary);
        }
        
        .form-group input,
        .form-group select,
        .form-group textarea {
            width: 100%;
            padding: 0.75rem;
            border: 1px solid var(--border-color);
            border-radius: 6px;
            background: var(--bg-secondary);
            color: var(--text-primary);
            font-size: 1rem;
            transition: var(--transition);
        }
        
        .form-group input:focus,
        .form-group select:focus,
        .form-group textarea:focus {
            outline: none;
            border-color: var(--primary-color);
            box-shadow: 0 0 0 3px rgba(139, 0, 0, 0.1);
        }
        
        .form-group input[type="file"] {
            padding: 0.5rem;
            background: var(--bg-primary);
        }
        
        .checkbox-group {
            display: flex;
            align-items: flex-start;
            gap: 0.75rem;
        }
        
        .checkbox-label {
            display: flex;
            align-items: flex-start;
            gap: 0.75rem;
            cursor: pointer;
            font-size: 0.95rem;
            line-height: 1.5;
        }
        
        .checkbox-label input[type="checkbox"] {
            width: auto;
            margin: 0;
        }
        
        .btn-large {
            padding: 1rem 2rem;
            font-size: 1.1rem;
            width: 100%;
            margin-top: 1rem;
        }
        
        .form-group small {
            display: block;
            margin-top: 0.25rem;
        }
    `;
    document.head.appendChild(style);
});
