// Datos de productos de ejemplo con información 3D
const products = [
    {
        id: 1,
        name: "Smartphone Galaxy S23 Ultra",
        description: "El smartphone más avanzado con cámara de 200MP, S Pen integrado y procesador Snapdragon 8 Gen 2",
        price: 1299.99,
        originalPrice: 1499.99,
        category: "electronics",
        rating: 4.9,
        image: "📱",
        features: ["200MP Camera", "S Pen", "5G", "8K Video"],
        colors: ["Phantom Black", "Cream", "Green", "Lavender"]
    },
    {
        id: 2,
        name: "MacBook Pro M3 Max",
        description: "Potente laptop para profesionales con chip M3 Max, 32GB RAM y pantalla Liquid Retina XDR",
        price: 3499.99,
        originalPrice: 3999.99,
        category: "electronics",
        rating: 4.9,
        image: "💻",
        features: ["M3 Max Chip", "32GB RAM", "Liquid Retina XDR", "ProMotion"],
        colors: ["Space Gray", "Silver"]
    },
    {
        id: 3,
        name: "Sneakers Air Max 270",
        description: "Zapatillas deportivas con tecnología Air Max y diseño moderno para máximo confort",
        price: 149.99,
        originalPrice: 189.99,
        category: "clothing",
        rating: 4.7,
        image: "👟",
        features: ["Air Max Technology", "Breathable Mesh", "Rubber Outsole"],
        colors: ["White/Black", "Blue/White", "Red/White"]
    },
    {
        id: 4,
        name: "Denim Jacket Vintage",
        description: "Chaqueta de denim vintage con diseño retro y acabados premium",
        price: 89.99,
        originalPrice: 119.99,
        category: "clothing",
        rating: 4.6,
        image: "🧥",
        features: ["100% Cotton", "Vintage Wash", "Brass Hardware"],
        colors: ["Light Blue", "Dark Blue", "Black"]
    },
    {
        id: 5,
        name: "Gaming Chair Pro",
        description: "Silla gaming ergonómica con soporte lumbar y reposabrazos ajustables",
        price: 299.99,
        originalPrice: 399.99,
        category: "home",
        rating: 4.8,
        image: "🪑",
        features: ["Ergonomic Design", "Lumbar Support", "Adjustable Arms"],
        colors: ["Black/Red", "Black/Blue", "White/Gray"]
    },
    {
        id: 6,
        name: "Smart LED TV 65\"",
        description: "TV inteligente 4K con HDR, Android TV y control por voz",
        price: 799.99,
        originalPrice: 999.99,
        category: "electronics",
        rating: 4.7,
        image: "📺",
        features: ["4K HDR", "Android TV", "Voice Control", "Dolby Atmos"],
        colors: ["Black", "Silver"]
    },
    {
        id: 7,
        name: "Wireless Earbuds Pro",
        description: "Auriculares inalámbricos con cancelación de ruido activa y audio espacial",
        price: 249.99,
        originalPrice: 299.99,
        category: "electronics",
        rating: 4.8,
        image: "🎧",
        features: ["Active Noise Cancellation", "Spatial Audio", "Wireless Charging"],
        colors: ["White", "Black", "Blue"]
    },
    {
        id: 8,
        name: "Designer Watch Classic",
        description: "Reloj de diseño clásico con movimiento automático y correa de cuero",
        price: 599.99,
        originalPrice: 799.99,
        category: "clothing",
        rating: 4.9,
        image: "⌚",
        features: ["Automatic Movement", "Leather Strap", "Sapphire Crystal"],
        colors: ["Silver/Black", "Gold/Brown", "Rose Gold/White"]
    },
    {
        id: 9,
        name: "Coffee Machine Premium",
        description: "Cafetera automática con molinillo integrado y espumador de leche profesional",
        price: 449.99,
        originalPrice: 599.99,
        category: "home",
        rating: 4.6,
        image: "☕",
        features: ["Built-in Grinder", "Milk Frother", "Programmable", "PID Control"],
        colors: ["Stainless Steel", "Black", "White"]
    },
    {
        id: 10,
        name: "Gaming Console Next-Gen",
        description: "Consola de videojuegos de nueva generación con gráficos 4K y ray tracing",
        price: 499.99,
        originalPrice: 599.99,
        category: "electronics",
        rating: 4.9,
        image: "🎮",
        features: ["4K Gaming", "Ray Tracing", "SSD Storage", "Backward Compatible"],
        colors: ["White", "Black"]
    },
    {
        id: 11,
        name: "Smart Home Hub",
        description: "Centro de control para hogar inteligente con compatibilidad universal",
        price: 199.99,
        originalPrice: 249.99,
        category: "home",
        rating: 4.5,
        image: "🏠",
        features: ["Universal Compatibility", "Voice Control", "Automation", "Security"],
        colors: ["White", "Black", "Gray"]
    },
    {
        id: 12,
        name: "Fitness Tracker Elite",
        description: "Reloj inteligente para fitness con GPS, monitor cardíaco y resistencia al agua",
        price: 349.99,
        originalPrice: 399.99,
        category: "electronics",
        rating: 4.7,
        image: "⌚",
        features: ["GPS", "Heart Rate Monitor", "Water Resistant", "Sleep Tracking"],
        colors: ["Black", "Silver", "Rose Gold"]
    }
];

// Variables globales
let currentProducts = [...products];
let currentPage = 1;
let productsPerPage = 6;
let currentCategory = 'all';
let currentSearch = '';
let currentSort = 'name';
let currentMaxPrice = 1000;
let currentViewMode = 'grid';
let currentImageRotation = 0;

// Inicializar la aplicación
document.addEventListener('DOMContentLoaded', function() {
    displayProducts();
    updatePriceValue();
    initialize3DEffects();
    animateParticles();
});

// Efectos 3D iniciales
function initialize3DEffects() {
    // Efecto parallax en el scroll
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallax = document.querySelector('.floating-card');
        if (parallax) {
            parallax.style.transform = `translateY(${scrolled * 0.5}px) rotateX(${scrolled * 0.01}deg)`;
        }
    });

    // Efecto hover 3D en las tarjetas
    const cards = document.querySelectorAll('.product-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', function(e) {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(20px)`;
        });
        
        card.addEventListener('mouseleave', function() {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
        });
    });
}

// Animación de partículas
function animateParticles() {
    const particles = document.querySelectorAll('.particle');
    particles.forEach((particle, index) => {
        particle.style.animationDelay = `${index * 0.6}s`;
    });
}

// Mostrar productos
function displayProducts() {
    const productsGrid = document.getElementById('products-grid');
    const startIndex = (currentPage - 1) * productsPerPage;
    const endIndex = startIndex + productsPerPage;
    const productsToShow = currentProducts.slice(startIndex, endIndex);
    
    productsGrid.innerHTML = '';
    productsGrid.className = `products-grid ${currentViewMode}-view`;
    
    productsToShow.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
    
    updatePagination();
    initialize3DEffects();
}

// Crear tarjeta de producto
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.onclick = () => openModal(product);
    
    const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
    
    card.innerHTML = `
        <div class="product-image">
            ${product.image}
            <div class="product-overlay">
                <div class="product-features">
                    ${product.features.slice(0, 3).map(feature => `<span class="feature-tag">${feature}</span>`).join('')}
                </div>
            </div>
        </div>
        <div class="product-info">
            <span class="product-category">${getCategoryName(product.category)}</span>
            <h3 class="product-title">${product.name}</h3>
            <p class="product-description">${product.description}</p>
            <div class="price-info">
                <span class="price">$${product.price.toFixed(2)}</span>
                <span class="original-price">$${product.originalPrice.toFixed(2)}</span>
                <span class="discount-badge">-${discount}%</span>
            </div>
            <div class="rating">
                ${generateStars(product.rating)}
                <span>(${product.rating})</span>
            </div>
            <div class="product-colors">
                ${product.colors.slice(0, 3).map(color => `<span class="color-dot" style="background-color: ${getColorValue(color)}"></span>`).join('')}
            </div>
        </div>
    `;
    
    return card;
}

// Obtener valor de color
function getColorValue(colorName) {
    const colorMap = {
        'Black': '#000000',
        'White': '#ffffff',
        'Silver': '#c0c0c0',
        'Gold': '#ffd700',
        'Rose Gold': '#b76e79',
        'Blue': '#0000ff',
        'Red': '#ff0000',
        'Green': '#008000',
        'Cream': '#fffdd0',
        'Lavender': '#e6e6fa',
        'Phantom Black': '#1a1a1a',
        'Space Gray': '#4a4a4a',
        'Light Blue': '#add8e6',
        'Dark Blue': '#00008b',
        'Brown': '#8b4513',
        'Gray': '#808080',
        'Stainless Steel': '#a8a8a8'
    };
    return colorMap[colorName] || '#cccccc';
}

// Generar estrellas de calificación
function generateStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= rating) {
            stars += '<i class="fas fa-star"></i>';
        } else if (i - 0.5 <= rating) {
            stars += '<i class="fas fa-star-half-alt"></i>';
        } else {
            stars += '<i class="far fa-star"></i>';
        }
    }
    return stars;
}

// Obtener nombre de categoría
function getCategoryName(category) {
    const categories = {
        'electronics': 'Tech',
        'clothing': 'Moda',
        'home': 'Hogar',
        'books': 'Libros'
    };
    return categories[category] || category;
}

// Filtrar por categoría
function filterByCategory(category) {
    currentCategory = category;
    currentPage = 1;
    
    // Actualizar botones activos
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    applyFilters();
}

// Mostrar todos los productos
function showAllProducts() {
    currentCategory = 'all';
    currentPage = 1;
    
    // Actualizar botones activos
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    applyFilters();
}

// Buscar productos
function searchProducts() {
    const searchTerm = document.getElementById('search-input').value.toLowerCase();
    currentSearch = searchTerm;
    currentPage = 1;
    applyFilters();
}

// Ordenar productos
function sortProducts() {
    const sortValue = document.getElementById('sort-select').value;
    currentSort = sortValue;
    applyFilters();
}

// Filtrar por precio
function filterByPrice() {
    const priceValue = document.getElementById('price-range').value;
    currentMaxPrice = parseInt(priceValue);
    updatePriceValue();
    currentPage = 1;
    applyFilters();
}

// Actualizar valor del precio
function updatePriceValue() {
    const priceValue = document.getElementById('price-value');
    const rangeValue = document.getElementById('price-range').value;
    priceValue.textContent = `$${rangeValue}`;
}

// Cambiar modo de vista
function setViewMode(mode) {
    currentViewMode = mode;
    
    // Actualizar botones activos
    document.querySelectorAll('.view-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    displayProducts();
}

// Aplicar filtros
function applyFilters() {
    let filtered = [...products];
    
    // Filtrar por categoría
    if (currentCategory !== 'all') {
        filtered = filtered.filter(product => product.category === currentCategory);
    }
    
    // Filtrar por búsqueda
    if (currentSearch) {
        filtered = filtered.filter(product => 
            product.name.toLowerCase().includes(currentSearch) ||
            product.description.toLowerCase().includes(currentSearch) ||
            product.features.some(feature => feature.toLowerCase().includes(currentSearch))
        );
    }
    
    // Filtrar por precio
    filtered = filtered.filter(product => product.price <= currentMaxPrice);
    
    // Ordenar
    switch (currentSort) {
        case 'name':
            filtered.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'price-low':
            filtered.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filtered.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            filtered.sort((a, b) => b.rating - a.rating);
            break;
    }
    
    currentProducts = filtered;
    displayProducts();
}

// Actualizar paginación
function updatePagination() {
    const totalPages = Math.ceil(currentProducts.length / productsPerPage);
    const pageNumbers = document.getElementById('page-numbers');
    
    pageNumbers.innerHTML = '';
    
    for (let i = 1; i <= totalPages; i++) {
        const pageNumber = document.createElement('button');
        pageNumber.className = `page-number ${i === currentPage ? 'active' : ''}`;
        pageNumber.textContent = i;
        pageNumber.onclick = () => goToPage(i);
        pageNumbers.appendChild(pageNumber);
    }
    
    // Deshabilitar botones si es necesario
    const prevBtn = document.querySelector('.page-btn:first-child');
    const nextBtn = document.querySelector('.page-btn:last-child');
    
    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled = currentPage === totalPages;
}

// Ir a página específica
function goToPage(page) {
    currentPage = page;
    displayProducts();
}

// Página anterior
function previousPage() {
    if (currentPage > 1) {
        currentPage--;
        displayProducts();
    }
}

// Página siguiente
function nextPage() {
    const totalPages = Math.ceil(currentProducts.length / productsPerPage);
    if (currentPage < totalPages) {
        currentPage++;
        displayProducts();
    }
}

// Abrir modal
function openModal(product) {
    const modal = document.getElementById('product-modal');
    const modalImage = document.getElementById('modal-image');
    const modalTitle = document.getElementById('modal-title');
    const modalDescription = document.getElementById('modal-description');
    const modalPrice = document.getElementById('modal-price');
    const modalOriginalPrice = document.getElementById('modal-original-price');
    const modalRating = document.getElementById('modal-rating');
    const modalCategory = document.getElementById('modal-category');
    const modalStars = document.getElementById('modal-stars');
    const modalDiscount = document.getElementById('modal-discount');
    
    const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
    
    modalImage.innerHTML = product.image;
    modalTitle.textContent = product.name;
    modalDescription.textContent = product.description;
    modalPrice.textContent = `$${product.price.toFixed(2)}`;
    modalOriginalPrice.textContent = `$${product.originalPrice.toFixed(2)}`;
    modalRating.textContent = `(${product.rating})`;
    modalCategory.textContent = getCategoryName(product.category);
    modalStars.innerHTML = generateStars(product.rating);
    modalDiscount.textContent = `-${discount}%`;
    
    // Resetear rotación de imagen
    currentImageRotation = 0;
    updateImageRotation();
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    
    // Efecto de entrada 3D
    setTimeout(() => {
        modal.querySelector('.modal-content').style.transform = 'rotateX(0deg)';
    }, 100);
}

// Cerrar modal
function closeModal() {
    const modal = document.getElementById('product-modal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Rotar imagen
function rotateImage(direction) {
    if (direction === 'left') {
        currentImageRotation -= 90;
    } else {
        currentImageRotation += 90;
    }
    updateImageRotation();
}

// Actualizar rotación de imagen
function updateImageRotation() {
    const modalImage = document.getElementById('modal-image');
    modalImage.style.transform = `rotateY(${currentImageRotation}deg)`;
}

// Cerrar modal al hacer clic fuera
window.onclick = function(event) {
    const modal = document.getElementById('product-modal');
    if (event.target === modal) {
        closeModal();
    }
}

// Cerrar modal con Escape
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeModal();
    }
});

// Efectos de hover para botones
document.addEventListener('DOMContentLoaded', function() {
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            if (!this.disabled) {
                this.style.transform = 'translateY(-2px) scale(1.05)';
            }
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// Animación de entrada para elementos
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observar elementos para animación
document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll('.product-card, .stat-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}); 