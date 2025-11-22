// Global state
let filteredProducts = [];
let selectedCategories = [];
let searchQuery = '';
const THEME_KEY = 'preferred-theme';

function getSystemTheme() {
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

function updateThemeToggleLabel(theme) {
  document.querySelectorAll('.theme-toggle').forEach(btn => {
    btn.textContent = theme === 'dark' ? '☀️' : '🌙';
    btn.setAttribute(
      'aria-label',
      theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
    );
  });
}

function applyTheme(theme) {
  document.body.setAttribute('data-theme', theme);
  localStorage.setItem(THEME_KEY, theme);
  updateThemeToggleLabel(theme);
}

function initTheme() {
  const savedTheme = localStorage.getItem(THEME_KEY);
  const theme = savedTheme || 'light';
  applyTheme(theme);

  if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (event) => {
      const stored = localStorage.getItem(THEME_KEY);
      if (!stored) {
        const nextTheme = event.matches ? 'dark' : 'light';
        applyTheme(nextTheme);
      }
    });
  }
}

function toggleTheme() {
  const currentTheme = document.body.getAttribute('data-theme') || getSystemTheme();
  const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
  applyTheme(nextTheme);
}

// Toggle mobile menu
function toggleMobileMenu() {
  const menu = document.getElementById('mobileMenu');
  menu.classList.toggle('open');
}

// Initialize featured products on home page
function initFeaturedProducts() {
  const container = document.getElementById('featuredProducts');
  if (!container) return;

  const featured = PRODUCTS.filter(p => p.isFeatured === 1).slice(0, 3);
  
  container.innerHTML = featured.map(product => `
    <a href="product-detail.html?id=${product.id}" class="product-card">
      <img src="${product.image}" alt="${product.name}" class="product-image">
      <div class="product-info">
        <div class="product-category">${product.category}</div>
        <h3>${product.name}</h3>
        <p>${product.shortDescription}</p>
      </div>
    </a>
  `).join('');
}

// Initialize products page
function initProductsPage() {
  const container = document.getElementById('productsList');
  if (!container) return;

  // Initialize filters
  initFilters();
  
  // Set up event listeners
  document.getElementById('searchInput')?.addEventListener('input', (e) => {
    searchQuery = e.target.value.toLowerCase();
    filterAndRenderProducts();
  });

  // Initial render
  filteredProducts = [...PRODUCTS];
  renderProducts();
}

// Initialize filters
function initFilters() {
  const categoriesContainer = document.getElementById('categoryFilters');
  if (!categoriesContainer) return;

  // Get unique categories
  const categories = [...new Set(PRODUCTS.map(p => p.category))].sort();
  
  // Count products per category
  const categoryCounts = {};
  categories.forEach(cat => {
    categoryCounts[cat] = PRODUCTS.filter(p => p.category === cat).length;
  });

  categoriesContainer.innerHTML = categories.map(category => `
    <div class="filter-option">
      <input 
        type="checkbox" 
        id="cat-${category}" 
        value="${category}"
        onchange="handleCategoryChange('${category}')"
      >
      <label for="cat-${category}">${category}</label>
      <span class="filter-count">${categoryCounts[category]}</span>
    </div>
  `).join('');
}

// Handle category filter change
function handleCategoryChange(category) {
  const checkbox = document.getElementById(`cat-${category}`);
  
  if (checkbox.checked) {
    selectedCategories.push(category);
  } else {
    selectedCategories = selectedCategories.filter(c => c !== category);
  }

  filterAndRenderProducts();
  updateClearButton();
}

// Filter and render products
function filterAndRenderProducts() {
  filteredProducts = PRODUCTS.filter(product => {
    // Category filter
    const categoryMatch = selectedCategories.length === 0 || 
                         selectedCategories.includes(product.category);
    
    // Search filter
    const searchMatch = searchQuery === '' || 
                       product.name.toLowerCase().includes(searchQuery) ||
                       product.shortDescription.toLowerCase().includes(searchQuery) ||
                       product.composition.toLowerCase().includes(searchQuery);
    
    return categoryMatch && searchMatch;
  });

  renderProducts();
  updateResultsInfo();
}

// Render products
function renderProducts() {
  const container = document.getElementById('productsList');
  const noResults = document.getElementById('noResults');
  
  if (!container) return;

  if (filteredProducts.length === 0) {
    container.innerHTML = '';
    noResults.style.display = 'block';
  } else {
    noResults.style.display = 'none';
    container.innerHTML = filteredProducts.map(product => `
      <a href="product-detail.html?id=${product.id}" class="product-card">
        <img src="${product.image}" alt="${product.name}" class="product-image">
        <div class="product-info">
          <div class="product-category">${product.category}</div>
          <h3>${product.name}</h3>
          <p>${product.shortDescription}</p>
        </div>
      </a>
    `).join('');
  }
}

// Update results info
function updateResultsInfo() {
  const resultsCount = document.getElementById('resultsCount');
  const productCount = document.getElementById('productCount');
  
  if (resultsCount) {
    const count = filteredProducts.length;
    const total = PRODUCTS.length;
    
    if (count === total) {
      resultsCount.textContent = `Showing all ${total} products`;
    } else {
      resultsCount.textContent = `Showing ${count} of ${total} products`;
    }
  }

  if (productCount) {
    productCount.textContent = `${PRODUCTS.length}+`;
  }
}

// Update clear button visibility
function updateClearButton() {
  const clearBtn = document.getElementById('clearFilters');
  if (clearBtn) {
    clearBtn.style.display = (selectedCategories.length > 0 || searchQuery !== '') ? 'block' : 'none';
  }
}

// Clear all filters
function clearAllFilters() {
  // Clear category checkboxes
  selectedCategories.forEach(category => {
    const checkbox = document.getElementById(`cat-${category}`);
    if (checkbox) checkbox.checked = false;
  });
  
  selectedCategories = [];
  
  // Clear search
  const searchInput = document.getElementById('searchInput');
  if (searchInput) searchInput.value = '';
  searchQuery = '';
  
  // Re-render
  filterAndRenderProducts();
  updateClearButton();
}

// Initialize product detail page
function initProductDetail() {
  const container = document.getElementById('productDetail');
  if (!container) return;

  // Get product ID from URL
  const urlParams = new URLSearchParams(window.location.search);
  const productId = parseInt(urlParams.get('id'));
  
  const product = PRODUCTS.find(p => p.id === productId);
  
  if (!product) {
    container.innerHTML = `
      <div style="text-align: center; padding: 4rem 2rem;">
        <h2>Product not found</h2>
        <p class="text-muted">The product you're looking for doesn't exist.</p>
        <a href="products.html" class="btn primary" style="margin-top: 2rem;">Browse All Products</a>
      </div>
    `;
    return;
  }

  // Update page title
  document.title = `${product.name} — Red Maple Genetics`;

  container.innerHTML = `
    <div class="product-detail-grid">
      <div class="product-media">
        <img src="${product.image}" alt="${product.name}" class="product-detail-image">
        <h1 class="mobile-title">${product.name}</h1>
        ${product.technicalSpecifications && product.technicalSpecifications.length ? `
          <div class="tech-specs">
            <h3>Key specifications</h3>
            <ul>
              ${product.technicalSpecifications.map(spec => `<li>${spec}</li>`).join('')}
            </ul>
          </div>
        ` : ''}
      </div>
      
      <div class="product-detail-info">
        <div class="product-category">${product.category}</div>
        <h1 class="desktop-title">${product.name}</h1>
        <p class="text-muted lead-detail" style="margin-bottom: 1.5rem;">${product.shortDescription}</p>

        <div class="product-meta-grid">
          ${product.composition ? `
            <div class="meta-card">
              <h4>Composition</h4>
              <p class="text-muted">${product.composition}</p>
            </div>
          ` : ''}
          ${product.dosage ? `
            <div class="meta-card">
              <h4>Dosage</h4>
              <p class="text-muted">${product.dosage}</p>
            </div>
          ` : ''}
          ${product.storage ? `
            <div class="meta-card">
              <h4>Storage</h4>
              <p class="text-muted">${product.storage}</p>
            </div>
          ` : ''}
        </div>

        ${product.applications && product.applications.length > 0 ? `
          <div class="product-section">
            <h2>Applications</h2>
            <ul>
              ${product.applications.map(app => `<li>${app}</li>`).join('')}
            </ul>
          </div>
        ` : ''}

        <div style="margin-top: 2rem;">
          <a href="contact.html" class="btn primary lg">Request Information</a>
        </div>
      </div>
    </div>
  `;
}

// Handle contact form submission
function handleContactSubmit(event) {
  event.preventDefault();
  
  const form = event.target;
  const formMessage = document.getElementById('formMessage');
  const submitBtn = form.querySelector('button[type="submit"]');
  
  // Disable submit button
  submitBtn.disabled = true;
  submitBtn.textContent = 'Sending...';
  
  // Simulate form submission
  setTimeout(() => {
    // Clear form
    form.reset();
    
    // Show success message
    formMessage.className = 'form-message success';
    formMessage.textContent = 'Thank you for your message! We\'ll get back to you within 24 hours.';
    
    // Re-enable submit button
    submitBtn.disabled = false;
    submitBtn.textContent = 'Send Message';
    
    // Hide message after 5 seconds
    setTimeout(() => {
      formMessage.className = 'form-message';
      formMessage.textContent = '';
    }, 5000);
  }, 1000);
}

// Initialize page based on URL
document.addEventListener('DOMContentLoaded', () => {
  initTheme();

  const path = window.location.pathname;
  
  if (path.includes('index.html') || path === '/' || path.endsWith('/')) {
    initFeaturedProducts();
  } else if (path.includes('products.html')) {
    initProductsPage();
  } else if (path.includes('product-detail.html')) {
    initProductDetail();
  }
  
  // Update product count on all pages
  updateResultsInfo();
});

// Smooth scroll for anchor links
document.addEventListener('click', (e) => {
  const target = e.target.closest('a[href^="#"]');
  if (target) {
    e.preventDefault();
    const id = target.getAttribute('href').slice(1);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }
});
