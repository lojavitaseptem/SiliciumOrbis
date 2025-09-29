/* ===== SILICIUM ORBIS - MENU MOBILE ===== */

// ===== INICIALIZAÇÃO DO MENU MOBILE =====
document.addEventListener('DOMContentLoaded', function() {
    initMobileMenu();
    initActiveNavLinks();
});

// ===== MENU MOBILE =====
function initMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const navLinks = document.querySelectorAll('.mobile-menu-link');
    
    if (!menuToggle || !mobileMenu) return;
    
    // Toggle do menu
    menuToggle.addEventListener('click', function() {
        toggleMobileMenu();
    });
    
    // Fechar menu ao clicar em um link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            closeMobileMenu();
        });
    });
    
    // Fechar menu ao clicar fora dele
    document.addEventListener('click', function(e) {
        if (!menuToggle.contains(e.target) && !mobileMenu.contains(e.target)) {
            closeMobileMenu();
        }
    });
    
    // Fechar menu ao redimensionar a tela
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            closeMobileMenu();
        }
    });
}

function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    const menuToggle = document.getElementById('menuToggle');
    
    if (!mobileMenu || !menuToggle) return;
    
    const isOpen = mobileMenu.classList.contains('active');
    
    if (isOpen) {
        closeMobileMenu();
    } else {
        openMobileMenu();
    }
}

function openMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    const menuToggle = document.getElementById('menuToggle');
    
    if (!mobileMenu || !menuToggle) return;
    
    mobileMenu.classList.add('active');
    menuToggle.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M19 6.41L17.59 5L12 10.59L6.41 5L5 6.41L10.59 12L5 17.59L6.41 19L12 13.41L17.59 19L19 17.59L13.41 12L19 6.41Z"/></svg>';
    menuToggle.style.transform = 'rotate(90deg)';
    
    // Prevenir scroll do body
    document.body.style.overflow = 'hidden';
    
    // Animar itens do menu
    const menuItems = mobileMenu.querySelectorAll('.mobile-menu-item');
    menuItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.1}s`;
        item.classList.add('animate-fadeInLeft');
    });
}

function closeMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    const menuToggle = document.getElementById('menuToggle');
    
    if (!mobileMenu || !menuToggle) return;
    
    mobileMenu.classList.remove('active');
    menuToggle.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M3 18H21V16H3V18ZM3 13H21V11H3V13ZM3 6V8H21V6H3Z"/></svg>';
    menuToggle.style.transform = 'rotate(0deg)';
    
    // Restaurar scroll do body
    document.body.style.overflow = '';
    
    // Remover animações
    const menuItems = mobileMenu.querySelectorAll('.mobile-menu-item');
    menuItems.forEach(item => {
        item.classList.remove('animate-fadeInLeft');
    });
}

// ===== NAVEGAÇÃO ATIVA =====
function initActiveNavLinks() {
    const navLinks = document.querySelectorAll('.nav-link, .mobile-menu-link');
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        
        // Remover classe active de todos os links
        link.classList.remove('active');
        
        // Adicionar classe active ao link correspondente à página atual
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });
}

// ===== SCROLL SUAVE PARA SEÇÕES =====
function initSmoothScroll() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const headerHeight = document.getElementById('header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Fechar menu mobile se estiver aberto
                closeMobileMenu();
            }
        });
    });
}

// ===== DROPDOWN MENU (FUTURO) =====
function initDropdownMenu() {
    const dropdownToggles = document.querySelectorAll('.dropdown-toggle');
    
    dropdownToggles.forEach(toggle => {
        toggle.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const dropdown = this.nextElementSibling;
            const isOpen = dropdown.classList.contains('active');
            
            // Fechar todos os dropdowns
            document.querySelectorAll('.dropdown-menu').forEach(menu => {
                menu.classList.remove('active');
            });
            
            // Abrir/fechar o dropdown atual
            if (!isOpen) {
                dropdown.classList.add('active');
            }
        });
    });
    
    // Fechar dropdowns ao clicar fora
    document.addEventListener('click', function() {
        document.querySelectorAll('.dropdown-menu').forEach(menu => {
            menu.classList.remove('active');
        });
    });
}

// ===== MEGA MENU (FUTURO) =====
function initMegaMenu() {
    const megaMenuToggles = document.querySelectorAll('.mega-menu-toggle');
    
    megaMenuToggles.forEach(toggle => {
        toggle.addEventListener('mouseenter', function() {
            const megaMenu = this.querySelector('.mega-menu');
            if (megaMenu) {
                megaMenu.classList.add('active');
            }
        });
        
        toggle.addEventListener('mouseleave', function() {
            const megaMenu = this.querySelector('.mega-menu');
            if (megaMenu) {
                megaMenu.classList.remove('active');
            }
        });
    });
}

// ===== BREADCRUMBS (FUTURO) =====
function initBreadcrumbs() {
    const breadcrumbContainer = document.querySelector('.breadcrumbs');
    
    if (!breadcrumbContainer) return;
    
    const currentPath = window.location.pathname;
    const pathSegments = currentPath.split('/').filter(segment => segment);
    
    let breadcrumbHTML = '<a href="/">Home</a>';
    
    let currentPath = '';
    pathSegments.forEach((segment, index) => {
        currentPath += '/' + segment;
        const isLast = index === pathSegments.length - 1;
        
        if (isLast) {
            breadcrumbHTML += ` <span class="separator">›</span> <span class="current">${formatBreadcrumbText(segment)}</span>`;
        } else {
            breadcrumbHTML += ` <span class="separator">›</span> <a href="${currentPath}">${formatBreadcrumbText(segment)}</a>`;
        }
    });
    
    breadcrumbContainer.innerHTML = breadcrumbHTML;
}

function formatBreadcrumbText(text) {
    return text
        .replace('.html', '')
        .replace('-', ' ')
        .replace(/\b\w/g, l => l.toUpperCase());
}

// ===== SEARCH TOGGLE (FUTURO) =====
function initSearchToggle() {
    const searchToggle = document.querySelector('.search-toggle');
    const searchForm = document.querySelector('.search-form');
    
    if (!searchToggle || !searchForm) return;
    
    searchToggle.addEventListener('click', function() {
        searchForm.classList.toggle('active');
        
        if (searchForm.classList.contains('active')) {
            const searchInput = searchForm.querySelector('input[type="search"]');
            if (searchInput) {
                searchInput.focus();
            }
        }
    });
    
    // Fechar search ao clicar fora
    document.addEventListener('click', function(e) {
        if (!searchToggle.contains(e.target) && !searchForm.contains(e.target)) {
            searchForm.classList.remove('active');
        }
    });
}

// ===== INICIALIZAR TODAS AS FUNCIONALIDADES =====
document.addEventListener('DOMContentLoaded', function() {
    initSmoothScroll();
    initDropdownMenu();
    initMegaMenu();
    initBreadcrumbs();
    initSearchToggle();
});

// ===== UTILITÁRIOS =====
function isMobile() {
    return window.innerWidth <= 768;
}

function isTablet() {
    return window.innerWidth > 768 && window.innerWidth <= 1024;
}

function isDesktop() {
    return window.innerWidth > 1024;
}

// ===== EVENT LISTENERS PARA RESPONSIVIDADE =====
window.addEventListener('resize', debounce(function() {
    // Recalcular posições se necessário
    if (isMobile()) {
        closeMobileMenu();
    }
}, 250));

// ===== ACESSIBILIDADE =====
function initAccessibility() {
    // Navegação por teclado
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeMobileMenu();
        }
    });
    
    // Focus management
    const focusableElements = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
    
    function trapFocus(element) {
        const focusableContent = element.querySelectorAll(focusableElements);
        const firstFocusableElement = focusableContent[0];
        const lastFocusableElement = focusableContent[focusableContent.length - 1];
        
        element.addEventListener('keydown', function(e) {
            if (e.key === 'Tab') {
                if (e.shiftKey) {
                    if (document.activeElement === firstFocusableElement) {
                        lastFocusableElement.focus();
                        e.preventDefault();
                    }
                } else {
                    if (document.activeElement === lastFocusableElement) {
                        firstFocusableElement.focus();
                        e.preventDefault();
                    }
                }
            }
        });
    }
    
    // Aplicar trap focus ao menu mobile quando aberto
    const mobileMenu = document.getElementById('mobileMenu');
    if (mobileMenu) {
        trapFocus(mobileMenu);
    }
}

// Inicializar acessibilidade
document.addEventListener('DOMContentLoaded', initAccessibility);