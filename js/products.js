/* ===== SILICIUM ORBIS - PRODUTOS ===== */

// ===== INICIALIZAÇÃO =====
document.addEventListener('DOMContentLoaded', function() {
    initProductFilters();
    initProductSearch();
    initProductGrid();
    initProductModal();
});

// ===== DADOS DOS PRODUTOS =====
const products = [
    {
        id: 1,
        name: "Notebook Gamer RTX 4060",
        category: "computers",
        price: 4500,
        image: "images/products/notebook-gamer.jpg",
        description: "Notebook gamer com RTX 4060, 16GB RAM, SSD 512GB",
        inStock: true,
        rating: 4.8
    },
    {
        id: 2,
        name: "Teclado Mecânico RGB",
        category: "peripherals",
        price: 350,
        image: "images/products/teclado-mecanico.jpg",
        description: "Teclado mecânico com switches azuis e iluminação RGB",
        inStock: true,
        rating: 4.6
    },
    {
        id: 3,
        name: "Mouse Gamer Wireless",
        category: "peripherals",
        price: 180,
        image: "images/products/mouse-gamer.jpg",
        description: "Mouse gamer sem fio com sensor óptico de alta precisão",
        inStock: true,
        rating: 4.7
    },
    {
        id: 4,
        name: "Roteador Wi-Fi 6",
        category: "networking",
        price: 450,
        image: "images/products/roteador-wifi6.jpg",
        description: "Roteador Wi-Fi 6 com cobertura de até 200m²",
        inStock: true,
        rating: 4.5
    },
    {
        id: 5,
        name: "Cadeira Gamer Ergonômica",
        category: "furniture",
        price: 850,
        image: "images/products/cadeira-gamer.jpg",
        description: "Cadeira gamer ergonômica com apoio lombar e cervical",
        inStock: true,
        rating: 4.9
    },
    {
        id: 6,
        name: "Processador Intel i7-13700K",
        category: "components",
        price: 2200,
        image: "images/products/processador-i7.jpg",
        description: "Processador Intel Core i7-13700K 13ª geração",
        inStock: true,
        rating: 4.8
    },
    {
        id: 7,
        name: "Desktop Completo i5",
        category: "computers",
        price: 3200,
        image: "images/products/desktop-i5.jpg",
        description: "Desktop completo com Intel i5, 8GB RAM, SSD 256GB",
        inStock: true,
        rating: 4.4
    },
    {
        id: 8,
        name: "Headset Gamer 7.1",
        category: "peripherals",
        price: 280,
        image: "images/products/headset-gamer.jpg",
        description: "Headset gamer com som surround 7.1 e microfone",
        inStock: true,
        rating: 4.6
    }
];

// ===== FILTROS DE PRODUTOS =====
function initProductFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const productGrid = document.getElementById('productGrid');
    
    if (!filterButtons.length || !productGrid) return;
    
    let currentFilter = 'all';
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remover classe active de todos os botões
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Adicionar classe active ao botão clicado
            this.classList.add('active');
            
            // Obter categoria do filtro
            currentFilter = this.dataset.filter;
            
            // Filtrar produtos
            filterProducts(currentFilter);
        });
    });
    
    // Filtro inicial
    filterProducts('all');
}

function filterProducts(category) {
    const productGrid = document.getElementById('productGrid');
    if (!productGrid) return;
    
    let filteredProducts = products;
    
    if (category !== 'all') {
        filteredProducts = products.filter(product => product.category === category);
    }
    
    renderProducts(filteredProducts);
}

// ===== BUSCA DE PRODUTOS =====
function initProductSearch() {
    const searchInput = document.getElementById('productSearch');
    
    if (!searchInput) return;
    
    searchInput.addEventListener('input', debounce(function() {
        const searchTerm = this.value.toLowerCase();
        searchProducts(searchTerm);
    }, 300));
}

function searchProducts(searchTerm) {
    const filteredProducts = products.filter(product => 
        product.name.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm)
    );
    
    renderProducts(filteredProducts);
}

// ===== RENDERIZAÇÃO DE PRODUTOS =====
function initProductGrid() {
    renderProducts(products);
}

function renderProducts(productsToRender) {
    const productGrid = document.getElementById('productGrid');
    if (!productGrid) return;
    
    productGrid.innerHTML = '';
    
    if (productsToRender.length === 0) {
        productGrid.innerHTML = `
            <div class="no-products">
                <h3>Nenhum produto encontrado</h3>
                <p>Tente ajustar os filtros ou termo de busca.</p>
            </div>
        `;
        return;
    }
    
    productsToRender.forEach(product => {
        const productCard = createProductCard(product);
        productGrid.appendChild(productCard);
    });
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card card card-animated';
    card.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.name}" loading="lazy">
            <div class="product-badge ${product.inStock ? 'in-stock' : 'out-of-stock'}">
                ${product.inStock ? 'Em Estoque' : 'Fora de Estoque'}
            </div>
        </div>
        <div class="product-info">
            <h4 class="product-name">${product.name}</h4>
            <p class="product-description">${product.description}</p>
            <div class="product-rating">
                ${generateStars(product.rating)}
                <span class="rating-value">${product.rating}</span>
            </div>
            <div class="product-price">
                <span class="price">R$ ${product.price.toLocaleString('pt-BR')}</span>
            </div>
            <div class="product-actions">
                <button class="btn btn-primary btn-sm" onclick="viewProduct(${product.id})">
                    Ver Detalhes
                </button>
                <button class="btn btn-secondary btn-sm" onclick="addToCart(${product.id})" 
                        ${!product.inStock ? 'disabled' : ''}>
                    ${product.inStock ? 'Adicionar ao Carrinho' : 'Indisponível'}
                </button>
            </div>
        </div>
    `;
    
    return card;
}

function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let starsHTML = '';
    
    for (let i = 0; i < fullStars; i++) {
        starsHTML += '⭐';
    }
    
    if (hasHalfStar) {
        starsHTML += '⭐';
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        starsHTML += '☆';
    }
    
    return starsHTML;
}

// ===== MODAL DE PRODUTO =====
function initProductModal() {
    const modal = document.getElementById('productModal');
    const closeBtn = document.querySelector('.modal-close');
    
    if (!modal || !closeBtn) return;
    
    closeBtn.addEventListener('click', closeProductModal);
    
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeProductModal();
        }
    });
    
    // Fechar modal com ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeProductModal();
        }
    });
}

function viewProduct(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const modal = document.getElementById('productModal');
    const modalContent = modal.querySelector('.modal-content');
    
    modalContent.innerHTML = `
        <button class="modal-close">×</button>
        <div class="product-modal-content">
            <div class="product-modal-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-modal-info">
                <h2>${product.name}</h2>
                <div class="product-rating">
                    ${generateStars(product.rating)}
                    <span class="rating-value">${product.rating} (${Math.floor(Math.random() * 100)} avaliações)</span>
                </div>
                <div class="product-price">
                    <span class="price">R$ ${product.price.toLocaleString('pt-BR')}</span>
                </div>
                <p class="product-description">${product.description}</p>
                <div class="product-specs">
                    <h4>Especificações:</h4>
                    <ul>
                        <li>Marca: Silicium Orbis</li>
                        <li>Categoria: ${getCategoryName(product.category)}</li>
                        <li>Status: ${product.inStock ? 'Em Estoque' : 'Fora de Estoque'}</li>
                        <li>Garantia: 12 meses</li>
                    </ul>
                </div>
                <div class="product-actions">
                    <button class="btn btn-primary" onclick="addToCart(${product.id})" 
                            ${!product.inStock ? 'disabled' : ''}>
                        ${product.inStock ? 'Adicionar ao Carrinho' : 'Indisponível'}
                    </button>
                    <a href="https://siliciumorbis.shop" class="btn btn-secondary" target="_blank" rel="noopener">
                        Ver na Loja
                    </a>
                </div>
            </div>
        </div>
    `;
    
    // Re-adicionar event listener para o botão de fechar
    modal.querySelector('.modal-close').addEventListener('click', closeProductModal);
    
    modal.classList.add('active');
}

function closeProductModal() {
    const modal = document.getElementById('productModal');
    modal.classList.remove('active');
}

function getCategoryName(category) {
    const categories = {
        'computers': 'Computadores & Notebooks',
        'peripherals': 'Periféricos',
        'networking': 'Redes & Conectividade',
        'furniture': 'Cadeiras & Móveis',
        'components': 'Componentes'
    };
    
    return categories[category] || category;
}

// ===== CARRINHO DE COMPRAS =====
let cart = JSON.parse(localStorage.getItem('cart')) || [];

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product || !product.inStock) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartUI();
    showNotification(`${product.name} adicionado ao carrinho!`, 'success');
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartUI();
}

function updateCartQuantity(productId, quantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        if (quantity <= 0) {
            removeFromCart(productId);
        } else {
            item.quantity = quantity;
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartUI();
        }
    }
}

function updateCartUI() {
    const cartCount = document.getElementById('cartCount');
    const cartTotal = document.getElementById('cartTotal');
    
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
        cartCount.style.display = totalItems > 0 ? 'block' : 'none';
    }
    
    if (cartTotal) {
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotal.textContent = `R$ ${total.toLocaleString('pt-BR')}`;
    }
}

// ===== COMPARAÇÃO DE PRODUTOS =====
let compareList = [];

function addToCompare(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    if (compareList.length >= 3) {
        showNotification('Você pode comparar no máximo 3 produtos.', 'error');
        return;
    }
    
    if (compareList.find(item => item.id === productId)) {
        showNotification('Este produto já está na lista de comparação.', 'error');
        return;
    }
    
    compareList.push(product);
    updateCompareUI();
    showNotification(`${product.name} adicionado à comparação!`, 'success');
}

function removeFromCompare(productId) {
    compareList = compareList.filter(item => item.id !== productId);
    updateCompareUI();
}

function updateCompareUI() {
    const compareContainer = document.getElementById('compareContainer');
    if (!compareContainer) return;
    
    if (compareList.length === 0) {
        compareContainer.style.display = 'none';
        return;
    }
    
    compareContainer.style.display = 'block';
    compareContainer.innerHTML = `
        <h4>Produtos para Comparar (${compareList.length}/3)</h4>
        <div class="compare-list">
            ${compareList.map(product => `
                <div class="compare-item">
                    <img src="${product.image}" alt="${product.name}">
                    <span>${product.name}</span>
                    <button onclick="removeFromCompare(${product.id})">×</button>
                </div>
            `).join('')}
        </div>
        <button class="btn btn-primary" onclick="showCompareModal()">
            Comparar Produtos
        </button>
    `;
}

function showCompareModal() {
    if (compareList.length < 2) {
        showNotification('Adicione pelo menos 2 produtos para comparar.', 'error');
        return;
    }
    
    const modal = document.getElementById('compareModal');
    const modalContent = modal.querySelector('.modal-content');
    
    modalContent.innerHTML = `
        <button class="modal-close">×</button>
        <h2>Comparação de Produtos</h2>
        <div class="compare-table">
            <table>
                <thead>
                    <tr>
                        <th>Especificação</th>
                        ${compareList.map(product => `<th>${product.name}</th>`).join('')}
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Preço</td>
                        ${compareList.map(product => `<td>R$ ${product.price.toLocaleString('pt-BR')}</td>`).join('')}
                    </tr>
                    <tr>
                        <td>Avaliação</td>
                        ${compareList.map(product => `<td>${generateStars(product.rating)} ${product.rating}</td>`).join('')}
                    </tr>
                    <tr>
                        <td>Categoria</td>
                        ${compareList.map(product => `<td>${getCategoryName(product.category)}</td>`).join('')}
                    </tr>
                    <tr>
                        <td>Status</td>
                        ${compareList.map(product => `<td>${product.inStock ? 'Em Estoque' : 'Fora de Estoque'}</td>`).join('')}
                    </tr>
                </tbody>
            </table>
        </div>
    `;
    
    modal.querySelector('.modal-close').addEventListener('click', () => {
        modal.classList.remove('active');
    });
    
    modal.classList.add('active');
}

// ===== LISTA DE DESEJOS =====
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

function addToWishlist(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    if (wishlist.find(item => item.id === productId)) {
        showNotification('Este produto já está na sua lista de desejos.', 'error');
        return;
    }
    
    wishlist.push(product);
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    updateWishlistUI();
    showNotification(`${product.name} adicionado à lista de desejos!`, 'success');
}

function removeFromWishlist(productId) {
    wishlist = wishlist.filter(item => item.id !== productId);
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    updateWishlistUI();
}

function updateWishlistUI() {
    const wishlistCount = document.getElementById('wishlistCount');
    if (wishlistCount) {
        wishlistCount.textContent = wishlist.length;
        wishlistCount.style.display = wishlist.length > 0 ? 'block' : 'none';
    }
}

// ===== INICIALIZAR UI =====
document.addEventListener('DOMContentLoaded', function() {
    updateCartUI();
    updateWishlistUI();
    updateCompareUI();
});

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
