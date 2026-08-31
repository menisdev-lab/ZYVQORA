/**
 * ============================================================
 * iHub — Main Application Module
 * Product Catalog, Cover Customizer, Map, Vendor Logic
 * ============================================================
 */

// ============================================================
// EXHAUSTIVE APPLE PRODUCT DATABASE
// ============================================================
const APPLE_PRODUCTS = [
  // ---- iPhones ----
  { id: 'iph-001', name: 'iPhone (1st Gen)',    category: 'iphones',  year: 2007, price: 8000,    icon: '📱', tag: 'Classic' },
  { id: 'iph-002', name: 'iPhone 3G',           category: 'iphones',  year: 2008, price: 10000,   icon: '📱', tag: 'Classic' },
  { id: 'iph-003', name: 'iPhone 3GS',          category: 'iphones',  year: 2009, price: 12000,   icon: '📱', tag: 'Classic' },
  { id: 'iph-004', name: 'iPhone 4',            category: 'iphones',  year: 2010, price: 15000,   icon: '📱', tag: 'Classic' },
  { id: 'iph-005', name: 'iPhone 4S',           category: 'iphones',  year: 2011, price: 18000,   icon: '📱', tag: 'Classic' },
  { id: 'iph-006', name: 'iPhone 5',            category: 'iphones',  year: 2012, price: 20000,   icon: '📱', tag: '' },
  { id: 'iph-007', name: 'iPhone 5c',           category: 'iphones',  year: 2013, price: 18000,   icon: '📱', tag: '' },
  { id: 'iph-008', name: 'iPhone 5s',           category: 'iphones',  year: 2013, price: 22000,   icon: '📱', tag: '' },
  { id: 'iph-009', name: 'iPhone 6',            category: 'iphones',  year: 2014, price: 28000,   icon: '📱', tag: '' },
  { id: 'iph-010', name: 'iPhone 6 Plus',       category: 'iphones',  year: 2014, price: 32000,   icon: '📱', tag: '' },
  { id: 'iph-011', name: 'iPhone 6s',           category: 'iphones',  year: 2015, price: 35000,   icon: '📱', tag: '' },
  { id: 'iph-012', name: 'iPhone 6s Plus',      category: 'iphones',  year: 2015, price: 38000,   icon: '📱', tag: '' },
  { id: 'iph-013', name: 'iPhone SE (1st Gen)', category: 'iphones',  year: 2016, price: 35000,   icon: '📱', tag: '' },
  { id: 'iph-014', name: 'iPhone 7',            category: 'iphones',  year: 2016, price: 42000,   icon: '📱', tag: '' },
  { id: 'iph-015', name: 'iPhone 7 Plus',       category: 'iphones',  year: 2016, price: 48000,   icon: '📱', tag: '' },
  { id: 'iph-016', name: 'iPhone 8',            category: 'iphones',  year: 2017, price: 55000,   icon: '📱', tag: '' },
  { id: 'iph-017', name: 'iPhone 8 Plus',       category: 'iphones',  year: 2017, price: 62000,   icon: '📱', tag: '' },
  { id: 'iph-018', name: 'iPhone X',            category: 'iphones',  year: 2017, price: 75000,   icon: '📱', tag: '' },
  { id: 'iph-019', name: 'iPhone XR',           category: 'iphones',  year: 2018, price: 68000,   icon: '📱', tag: '' },
  { id: 'iph-020', name: 'iPhone XS',           category: 'iphones',  year: 2018, price: 82000,   icon: '📱', tag: '' },
  { id: 'iph-021', name: 'iPhone XS Max',       category: 'iphones',  year: 2018, price: 90000,   icon: '📱', tag: '' },
  { id: 'iph-022', name: 'iPhone 11',           category: 'iphones',  year: 2019, price: 95000,   icon: '📱', tag: '' },
  { id: 'iph-023', name: 'iPhone 11 Pro',       category: 'iphones',  year: 2019, price: 115000,  icon: '📱', tag: '' },
  { id: 'iph-024', name: 'iPhone 11 Pro Max',   category: 'iphones',  year: 2019, price: 125000,  icon: '📱', tag: '' },
  { id: 'iph-025', name: 'iPhone SE (2nd Gen)', category: 'iphones',  year: 2020, price: 72000,   icon: '📱', tag: '' },
  { id: 'iph-026', name: 'iPhone 12 mini',      category: 'iphones',  year: 2020, price: 110000,  icon: '📱', tag: '' },
  { id: 'iph-027', name: 'iPhone 12',           category: 'iphones',  year: 2020, price: 130000,  icon: '📱', tag: '' },
  { id: 'iph-028', name: 'iPhone 12 Pro',       category: 'iphones',  year: 2020, price: 155000,  icon: '📱', tag: '' },
  { id: 'iph-029', name: 'iPhone 12 Pro Max',   category: 'iphones',  year: 2020, price: 170000,  icon: '📱', tag: '' },
  { id: 'iph-030', name: 'iPhone 13 mini',      category: 'iphones',  year: 2021, price: 145000,  icon: '📱', tag: '' },
  { id: 'iph-031', name: 'iPhone 13',           category: 'iphones',  year: 2021, price: 165000,  icon: '📱', tag: '' },
  { id: 'iph-032', name: 'iPhone 13 Pro',       category: 'iphones',  year: 2021, price: 195000,  icon: '📱', tag: '' },
  { id: 'iph-033', name: 'iPhone 13 Pro Max',   category: 'iphones',  year: 2021, price: 215000,  icon: '📱', tag: '' },
  { id: 'iph-034', name: 'iPhone SE (3rd Gen)', category: 'iphones',  year: 2022, price: 95000,   icon: '📱', tag: '' },
  { id: 'iph-035', name: 'iPhone 14',           category: 'iphones',  year: 2022, price: 195000,  icon: '📱', tag: '' },
  { id: 'iph-036', name: 'iPhone 14 Plus',      category: 'iphones',  year: 2022, price: 215000,  icon: '📱', tag: '' },
  { id: 'iph-037', name: 'iPhone 14 Pro',       category: 'iphones',  year: 2022, price: 255000,  icon: '📱', tag: '' },
  { id: 'iph-038', name: 'iPhone 14 Pro Max',   category: 'iphones',  year: 2022, price: 285000,  icon: '📱', tag: '' },
  { id: 'iph-039', name: 'iPhone 15',           category: 'iphones',  year: 2023, price: 245000,  icon: '📱', tag: '' },
  { id: 'iph-040', name: 'iPhone 15 Plus',      category: 'iphones',  year: 2023, price: 270000,  icon: '📱', tag: '' },
  { id: 'iph-041', name: 'iPhone 15 Pro',       category: 'iphones',  year: 2023, price: 320000,  icon: '📱', tag: '' },
  { id: 'iph-042', name: 'iPhone 15 Pro Max',   category: 'iphones',  year: 2023, price: 370000,  icon: '📱', tag: '' },
  { id: 'iph-043', name: 'iPhone 16',           category: 'iphones',  year: 2024, price: 290000,  icon: '📱', tag: 'New' },
  { id: 'iph-044', name: 'iPhone 16 Plus',      category: 'iphones',  year: 2024, price: 320000,  icon: '📱', tag: 'New' },
  { id: 'iph-045', name: 'iPhone 16 Pro',       category: 'iphones',  year: 2024, price: 380000,  icon: '📱', tag: 'New' },
  { id: 'iph-046', name: 'iPhone 16 Pro Max',   category: 'iphones',  year: 2024, price: 430000,  icon: '📱', tag: 'New' },
  { id: 'iph-047', name: 'iPhone 16e',          category: 'iphones',  year: 2024, price: 200000,  icon: '📱', tag: 'New' },
  { id: 'iph-048', name: 'iPhone 17',           category: 'iphones',  year: 2025, price: 340000,  icon: '📱', tag: 'Latest' },
  { id: 'iph-049', name: 'iPhone 17 Pro',       category: 'iphones',  year: 2025, price: 420000,  icon: '📱', tag: 'Latest' },
  { id: 'iph-050', name: 'iPhone 17 Pro Max',   category: 'iphones',  year: 2025, price: 480000,  icon: '📱', tag: 'Latest' },
  { id: 'iph-051', name: 'iPhone 17e',          category: 'iphones',  year: 2025, price: 220000,  icon: '📱', tag: 'Latest' },
  { id: 'iph-052', name: 'iPhone Air',          category: 'iphones',  year: 2025, price: 360000,  icon: '📱', tag: 'Latest' },

  // ---- Macs ----
  { id: 'mac-001', name: 'iMac (24" M3)',       category: 'macs',     year: 2024, price: 450000,  icon: '🖥️', tag: '' },
  { id: 'mac-002', name: 'iMac (24" M4)',       category: 'macs',     year: 2025, price: 520000,  icon: '🖥️', tag: 'Latest' },
  { id: 'mac-003', name: 'iMac Pro',            category: 'macs',     year: 2017, price: 800000,  icon: '🖥️', tag: 'Pro' },
  { id: 'mac-004', name: 'MacBook (12")',       category: 'macs',     year: 2015, price: 180000,  icon: '💻', tag: '' },
  { id: 'mac-005', name: 'MacBook Air M1',      category: 'macs',     year: 2020, price: 220000,  icon: '💻', tag: '' },
  { id: 'mac-006', name: 'MacBook Air M2',      category: 'macs',     year: 2022, price: 280000,  icon: '💻', tag: '' },
  { id: 'mac-007', name: 'MacBook Air M3',      category: 'macs',     year: 2024, price: 330000,  icon: '💻', tag: 'New' },
  { id: 'mac-008', name: 'MacBook Air M4',      category: 'macs',     year: 2025, price: 380000,  icon: '💻', tag: 'Latest' },
  { id: 'mac-009', name: 'MacBook Pro 14" M3',  category: 'macs',     year: 2023, price: 520000,  icon: '💻', tag: '' },
  { id: 'mac-010', name: 'MacBook Pro 16" M3 Max', category: 'macs',  year: 2023, price: 850000,  icon: '💻', tag: '' },
  { id: 'mac-011', name: 'MacBook Pro 14" M4',  category: 'macs',     year: 2024, price: 580000,  icon: '💻', tag: 'New' },
  { id: 'mac-012', name: 'MacBook Pro 16" M4 Max', category: 'macs',  year: 2024, price: 920000,  icon: '💻', tag: 'Latest' },
  { id: 'mac-013', name: 'MacBook Neo',         category: 'macs',     year: 2025, price: 280000,  icon: '💻', tag: 'Latest' },
  { id: 'mac-014', name: 'Mac mini M2',         category: 'macs',     year: 2023, price: 175000,  icon: '🖥️', tag: '' },
  { id: 'mac-015', name: 'Mac mini M4',         category: 'macs',     year: 2024, price: 195000,  icon: '🖥️', tag: 'New' },
  { id: 'mac-016', name: 'Mac Studio M2 Max',   category: 'macs',     year: 2023, price: 580000,  icon: '🖥️', tag: '' },
  { id: 'mac-017', name: 'Mac Studio M2 Ultra', category: 'macs',     year: 2023, price: 980000,  icon: '🖥️', tag: 'Pro' },
  { id: 'mac-018', name: 'Mac Pro M2 Ultra',    category: 'macs',     year: 2023, price: 1850000, icon: '🖥️', tag: 'Pro' },

  // ---- iPads ----
  { id: 'ipd-001', name: 'iPad (10th Gen)',     category: 'ipads',    year: 2022, price: 95000,   icon: '📋', tag: '' },
  { id: 'ipd-002', name: 'iPad (11th Gen)',     category: 'ipads',    year: 2024, price: 110000,  icon: '📋', tag: 'New' },
  { id: 'ipd-003', name: 'iPad mini (6th Gen)', category: 'ipads',    year: 2021, price: 125000,  icon: '📋', tag: '' },
  { id: 'ipd-004', name: 'iPad mini (7th Gen)', category: 'ipads',    year: 2024, price: 140000,  icon: '📋', tag: 'New' },
  { id: 'ipd-005', name: 'iPad Air M2',         category: 'ipads',    year: 2024, price: 180000,  icon: '📋', tag: '' },
  { id: 'ipd-006', name: 'iPad Air M3',         category: 'ipads',    year: 2025, price: 210000,  icon: '📋', tag: 'Latest' },
  { id: 'ipd-007', name: 'iPad Pro 11" M4',     category: 'ipads',    year: 2024, price: 280000,  icon: '📋', tag: 'New' },
  { id: 'ipd-008', name: 'iPad Pro 13" M4',     category: 'ipads',    year: 2024, price: 350000,  icon: '📋', tag: 'Latest' },

  // ---- Apple Watches ----
  { id: 'wch-001', name: 'Apple Watch (1st Gen)', category: 'watches', year: 2015, price: 35000,  icon: '⌚', tag: 'Classic' },
  { id: 'wch-002', name: 'Apple Watch Series 1',  category: 'watches', year: 2016, price: 38000,  icon: '⌚', tag: '' },
  { id: 'wch-003', name: 'Apple Watch Series 2',  category: 'watches', year: 2016, price: 42000,  icon: '⌚', tag: '' },
  { id: 'wch-004', name: 'Apple Watch Series 3',  category: 'watches', year: 2017, price: 48000,  icon: '⌚', tag: '' },
  { id: 'wch-005', name: 'Apple Watch Series 4',  category: 'watches', year: 2018, price: 55000,  icon: '⌚', tag: '' },
  { id: 'wch-006', name: 'Apple Watch Series 5',  category: 'watches', year: 2019, price: 62000,  icon: '⌚', tag: '' },
  { id: 'wch-007', name: 'Apple Watch Series 6',  category: 'watches', year: 2020, price: 72000,  icon: '⌚', tag: '' },
  { id: 'wch-008', name: 'Apple Watch Series 7',  category: 'watches', year: 2021, price: 82000,  icon: '⌚', tag: '' },
  { id: 'wch-009', name: 'Apple Watch Series 8',  category: 'watches', year: 2022, price: 92000,  icon: '⌚', tag: '' },
  { id: 'wch-010', name: 'Apple Watch Series 9',  category: 'watches', year: 2023, price: 105000, icon: '⌚', tag: '' },
  { id: 'wch-011', name: 'Apple Watch Series 10', category: 'watches', year: 2024, price: 118000, icon: '⌚', tag: 'New' },
  { id: 'wch-012', name: 'Apple Watch Series 11', category: 'watches', year: 2025, price: 130000, icon: '⌚', tag: 'Latest' },
  { id: 'wch-013', name: 'Apple Watch SE (1st Gen)', category: 'watches', year: 2020, price: 55000, icon: '⌚', tag: '' },
  { id: 'wch-014', name: 'Apple Watch SE (2nd Gen)', category: 'watches', year: 2022, price: 65000, icon: '⌚', tag: '' },

  // ---- Displays ----
  { id: 'dsp-001', name: 'Apple Studio Display',    category: 'displays', year: 2022, price: 450000, icon: '🖥️', tag: '' },
  { id: 'dsp-002', name: 'Pro Display XDR',         category: 'displays', year: 2019, price: 1200000, icon: '🖥️', tag: 'Pro' },
];

// ============================================================
// PAKISTAN LOCATION DATA (Province → City → Area)
// ============================================================
const PAKISTAN_LOCATIONS = {
  punjab: {
    label: 'Punjab',
    cities: {
      lahore:      { label: 'Lahore',       areas: ['Gulberg', 'DHA', 'Model Town', 'Johar Town', 'Garden Town', 'Cantt', 'Wapda Town'], lat: 31.5204, lng: 74.3587 },
      rawalpindi:   { label: 'Rawalpindi',   areas: ['Satellite Town', 'Bahria Town', 'Saddar', 'Westridge', 'Adiala Road'], lat: 33.5651, lng: 73.0169 },
      faisalabad:   { label: 'Faisalabad',   areas: ['D Ground', 'Peoples Colony', 'Madina Town', 'Jaranwala Road'], lat: 31.4504, lng: 73.1350 },
      multan:       { label: 'Multan',       areas: ['Cantt', 'Shah Rukn-e-Alam', 'Bosan Road', 'Gulgasht Colony'], lat: 30.1575, lng: 71.5249 },
    },
  },
  sindh: {
    label: 'Sindh',
    cities: {
      karachi:     { label: 'Karachi',      areas: ['North Nazimabad', 'Gulshan-e-Iqbal', 'DHA', 'Clifton', 'PECHS', 'Saddar', 'Nazimabad', 'Gulistan-e-Johar'], lat: 24.8607, lng: 67.0011 },
      hyderabad:   { label: 'Hyderabad',    areas: ['Latifabad', 'Qasimabad', 'City Gate', 'Auto Bhan Road'], lat: 25.3960, lng: 68.3578 },
    },
  },
  kpk: {
    label: 'Khyber Pakhtunkhwa',
    cities: {
      peshawar:    { label: 'Peshawar',     areas: ['University Town', 'Hayatabad', 'Saddar', 'Gulbahar', 'Dabgari Gardens'], lat: 34.0151, lng: 71.5249 },
      abbottabad:  { label: 'Abbottabad',   areas: ['Mandian', 'Jinnahabad', 'Cantt', 'Supply'], lat: 34.1688, lng: 73.2215 },
    },
  },
  balochistan: {
    label: 'Balochistan',
    cities: {
      quetta:      { label: 'Quetta',       areas: ['Cantt', 'Satellite Town', 'Jinnah Town', 'Airport Road'], lat: 30.1798, lng: 66.9750 },
    },
  },
  islamabad: {
    label: 'Islamabad Capital Territory',
    cities: {
      islamabad:   { label: 'Islamabad',    areas: ['F-6 (Super Market)', 'F-7 (Jinnah Super)', 'G-9 (Karachi Company)', 'Blue Area', 'I-8', 'E-11', 'DHA Phase 2'], lat: 33.6844, lng: 73.0479 },
    },
  },
  gilgit: {
    label: 'Gilgit-Baltistan',
    cities: {
      gilgit:      { label: 'Gilgit',       areas: ['City Center', 'Jutial', 'Sonikot', 'Airport Road'], lat: 35.9208, lng: 74.3141 },
    },
  },
  ajk: {
    label: 'Azad Jammu & Kashmir',
    cities: {
      muzaffarabad:{ label: 'Muzaffarabad', areas: ['City Center', 'Neelum Road', 'Lower Plate', 'Chatter Domel'], lat: 34.3700, lng: 73.4711 },
    },
  },
};

// ============================================================
// MAIN APP CLASS
// ============================================================
class IHubApp {
  constructor() {
    this.cart = [];
    this.currentCategory = 'all';
    this.currentSort = 'name';
    this.displayCount = 12;
    this.filteredProducts = [...APPLE_PRODUCTS];
    this.coverState = {
      bgType: 'gradient1',
      bgImage: null,
      text: '',
      fontSize: 32,
      textColor: '#FFFFFF',
      fontFamily: 'Inter',
      bold: false,
      italic: false,
      textX: 200,
      textY: 400,
      isDragging: false,
    };
    this.canvas = null;
    this.ctx = null;
    this.map = null;

    this._init();
  }

  _init() {
    this._renderProducts();
    this._initCategoryTabs();
    this._initSearch();
    this._initCoverCustomizer();
    this._initLocationDropdowns();
    this._initMap();
    this._initVendorForm();
    this._initCart();
  }

  // ============================================================
  // PRODUCT GRID
  // ============================================================
  _renderProducts() {
    const grid = document.getElementById('product-grid');
    if (!grid) return;

    // Apply sorting
    let products = [...this.filteredProducts];
    switch (this.currentSort) {
      case 'name':
        products.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'price-asc':
        products.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        products.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        products.sort((a, b) => b.year - a.year);
        break;
    }

    const visible = products.slice(0, this.displayCount);

    grid.innerHTML = visible.map((product) => `
      <div class="product-card bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-2xl hover:shadow-red-500/10 transition-all duration-500 group" data-id="${product.id}">
        <div class="relative p-6 pb-4 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-800 text-center">
          <span class="text-6xl block group-hover:scale-110 transition-transform duration-500">${product.icon}</span>
          ${product.tag ? `<span class="absolute top-3 ${document.documentElement.dir === 'rtl' ? 'left-3' : 'right-3'} px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
            product.tag === 'Latest' ? 'bg-ihub-crimson text-white' :
            product.tag === 'New' ? 'bg-green-500 text-white' :
            product.tag === 'Pro' ? 'bg-purple-500 text-white' :
            'bg-gray-500 text-white'
          }">${product.tag}</span>` : ''}
        </div>
        <div class="p-4">
          <h3 class="font-bold text-sm mb-1 truncate" title="${product.name}">${product.name}</h3>
          <p class="text-xs text-ihub-slate dark:text-gray-400 mb-3">${product.year} • ${product.category}</p>
          <div class="flex items-center justify-between">
            <span class="text-lg font-black text-ihub-darkred dark:text-ihub-crimson">PKR ${product.price.toLocaleString()}</span>
            <button class="add-to-cart-btn px-3 py-1.5 rounded-lg bg-ihub-darkred/10 dark:bg-ihub-crimson/20 text-ihub-darkred dark:text-ihub-crimson text-xs font-bold hover:bg-ihub-darkred hover:text-white dark:hover:bg-ihub-crimson dark:hover:text-white transition-all duration-300" data-product-id="${product.id}">
              + Cart
            </button>
          </div>
        </div>
      </div>
    `).join('');

    // Rebind add-to-cart buttons
    grid.querySelectorAll('.add-to-cart-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const productId = e.target.getAttribute('data-product-id');
        this.addToCart(productId);
      });
    });

    // Update load-more visibility
    const loadMoreBtn = document.getElementById('load-more-btn');
    if (loadMoreBtn) {
      loadMoreBtn.style.display = this.displayCount >= products.length ? 'none' : 'inline-block';
    }
  }

  // ============================================================
  // CATEGORY TABS
  // ============================================================
  _initCategoryTabs() {
    const tabs = document.querySelectorAll('.category-tab');
    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        // Update active tab
        tabs.forEach((t) => {
          t.classList.remove('active', 'bg-ihub-darkred', 'text-white');
          t.classList.add('bg-gray-200', 'dark:bg-gray-700', 'text-ihub-slate', 'dark:text-gray-300');
        });
        tab.classList.add('active', 'bg-ihub-darkred', 'text-white');
        tab.classList.remove('bg-gray-200', 'dark:bg-gray-700', 'text-ihub-slate', 'dark:text-gray-300');

        // Filter products
        this.currentCategory = tab.getAttribute('data-category');
        this.displayCount = 12;
        this._filterProducts();
      });
    });

    // Load More button
    const loadMoreBtn = document.getElementById('load-more-btn');
    if (loadMoreBtn) {
      loadMoreBtn.addEventListener('click', () => {
        this.displayCount += 12;
        this._renderProducts();
      });
    }
  }

  _filterProducts() {
    const searchTerm = (document.getElementById('product-search')?.value || '').toLowerCase();

    this.filteredProducts = APPLE_PRODUCTS.filter((p) => {
      const matchesCategory = this.currentCategory === 'all' || p.category === this.currentCategory;
      const matchesSearch = !searchTerm || p.name.toLowerCase().includes(searchTerm);
      return matchesCategory && matchesSearch;
    });

    this._renderProducts();
  }

  // ============================================================
  // SEARCH & SORT
  // ============================================================
  _initSearch() {
    const searchInput = document.getElementById('product-search');
    if (searchInput) {
      let debounceTimer;
      searchInput.addEventListener('input', () => {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => this._filterProducts(), 300);
      });
    }

    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) {
      sortSelect.addEventListener('change', (e) => {
        this.currentSort = e.target.value;
        this._renderProducts();
      });
    }
  }

  // ============================================================
  // CART
  // ============================================================
  _initCart() {
    // Load from localStorage
    const saved = localStorage.getItem('ihub-cart');
    if (saved) {
      try { this.cart = JSON.parse(saved); } catch(e) { this.cart = []; }
    }
    this._updateCartBadge();
  }

  addToCart(productId) {
    const product = APPLE_PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    const existing = this.cart.find((item) => item.id === productId);
    if (existing) {
      existing.qty += 1;
    } else {
      this.cart.push({ id: product.id, name: product.name, price: product.price, qty: 1 });
    }

    this._saveCart();
    this._updateCartBadge();

    // Show toast
    if (window.uiEngineDefault || typeof window !== 'undefined') {
      const toast = document.createElement('div');
      toast.className = 'ihub-toast success';
      toast.textContent = `✅ ${product.name} added to cart!`;
      document.body.appendChild(toast);
      requestAnimationFrame(() => toast.classList.add('show'));
      setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 400);
      }, 2500);
    }
  }

  _saveCart() {
    localStorage.setItem('ihub-cart', JSON.stringify(this.cart));
  }

  _updateCartBadge() {
    const badge = document.getElementById('cart-badge');
    if (badge) {
      const totalItems = this.cart.reduce((sum, item) => sum + item.qty, 0);
      badge.textContent = totalItems;
    }
  }

  // ============================================================
  // COVER CUSTOMIZER (HTML5 Canvas)
  // ============================================================
  _initCoverCustomizer() {
    this.canvas = document.getElementById('cover-canvas');
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');

    // Initial render
    this._renderCover();

    // Device select
    const deviceSelect = document.getElementById('device-select');
    if (deviceSelect) {
      deviceSelect.addEventListener('change', () => this._renderCover());
    }

    // Background preset buttons
    document.querySelectorAll('.bg-preset-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.coverState.bgType = btn.getAttribute('data-bg');
        this.coverState.bgImage = null;
        this._renderCover();
      });
    });

    // Background upload
    const bgUpload = document.getElementById('bg-upload');
    if (bgUpload) {
      bgUpload.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
          const img = new Image();
          img.onload = () => {
            this.coverState.bgImage = img;
            this.coverState.bgType = 'custom';
            this._renderCover();
          };
          img.src = ev.target.result;
        };
        reader.readAsDataURL(file);
      });
    }

    // Text input
    const textInput = document.getElementById('text-input');
    if (textInput) {
      textInput.addEventListener('input', (e) => {
        this.coverState.text = e.target.value;
        this._renderCover();
      });
    }

    // Font size slider
    const fontSizeSlider = document.getElementById('font-size-slider');
    if (fontSizeSlider) {
      fontSizeSlider.addEventListener('input', (e) => {
        this.coverState.fontSize = parseInt(e.target.value, 10);
        this._renderCover();
      });
    }

    // Text color picker
    const colorPicker = document.getElementById('text-color-picker');
    if (colorPicker) {
      colorPicker.addEventListener('input', (e) => {
        this.coverState.textColor = e.target.value;
        this._renderCover();
      });
    }

    // Font family
    const fontFamily = document.getElementById('font-family-select');
    if (fontFamily) {
      fontFamily.addEventListener('change', (e) => {
        this.coverState.fontFamily = e.target.value;
        this._renderCover();
      });
    }

    // Bold toggle
    const boldToggle = document.getElementById('bold-toggle');
    if (boldToggle) {
      boldToggle.addEventListener('click', () => {
        this.coverState.bold = !this.coverState.bold;
        boldToggle.classList.toggle('bg-ihub-crimson');
        boldToggle.classList.toggle('text-white');
        boldToggle.classList.toggle('border-ihub-crimson');
        this._renderCover();
      });
    }

    // Italic toggle
    const italicToggle = document.getElementById('italic-toggle');
    if (italicToggle) {
      italicToggle.addEventListener('click', () => {
        this.coverState.italic = !this.coverState.italic;
        italicToggle.classList.toggle('bg-ihub-crimson');
        italicToggle.classList.toggle('text-white');
        italicToggle.classList.toggle('border-ihub-crimson');
        this._renderCover();
      });
    }

    // Canvas drag for text positioning
    let dragOffsetX = 0, dragOffsetY = 0;

    this.canvas.addEventListener('mousedown', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const scaleX = this.canvas.width / rect.width;
      const scaleY = this.canvas.height / rect.height;
      const mx = (e.clientX - rect.left) * scaleX;
      const my = (e.clientY - rect.top) * scaleY;

      // Check if click is near text
      const textWidth = this.ctx.measureText(this.coverState.text || 'Sample').width;
      if (mx >= this.coverState.textX - textWidth/2 - 20 &&
          mx <= this.coverState.textX + textWidth/2 + 20 &&
          my >= this.coverState.textY - this.coverState.fontSize - 10 &&
          my <= this.coverState.textY + 10) {
        this.coverState.isDragging = true;
        dragOffsetX = mx - this.coverState.textX;
        dragOffsetY = my - this.coverState.textY;
      }
    });

    this.canvas.addEventListener('mousemove', (e) => {
      if (!this.coverState.isDragging) return;
      const rect = this.canvas.getBoundingClientRect();
      const scaleX = this.canvas.width / rect.width;
      const scaleY = this.canvas.height / rect.height;
      this.coverState.textX = (e.clientX - rect.left) * scaleX - dragOffsetX;
      this.coverState.textY = (e.clientY - rect.top) * scaleY - dragOffsetY;
      this._renderCover();
    });

    this.canvas.addEventListener('mouseup', () => {
      this.coverState.isDragging = false;
    });

    this.canvas.addEventListener('mouseleave', () => {
      this.coverState.isDragging = false;
    });

    // Touch support for mobile
    this.canvas.addEventListener('touchstart', (e) => {
      e.preventDefault();
      const touch = e.touches[0];
      const rect = this.canvas.getBoundingClientRect();
      const scaleX = this.canvas.width / rect.width;
      const scaleY = this.canvas.height / rect.height;
      const mx = (touch.clientX - rect.left) * scaleX;
      const my = (touch.clientY - rect.top) * scaleY;

      const textWidth = this.ctx.measureText(this.coverState.text || 'Sample').width;
      if (mx >= this.coverState.textX - textWidth/2 - 30 &&
          mx <= this.coverState.textX + textWidth/2 + 30 &&
          my >= this.coverState.textY - this.coverState.fontSize - 20 &&
          my <= this.coverState.textY + 20) {
        this.coverState.isDragging = true;
        dragOffsetX = mx - this.coverState.textX;
        dragOffsetY = my - this.coverState.textY;
      }
    }, { passive: false });

    this.canvas.addEventListener('touchmove', (e) => {
      if (!this.coverState.isDragging) return;
      e.preventDefault();
      const touch = e.touches[0];
      const rect = this.canvas.getBoundingClientRect();
      const scaleX = this.canvas.width / rect.width;
      const scaleY = this.canvas.height / rect.height;
      this.coverState.textX = (touch.clientX - rect.left) * scaleX - dragOffsetX;
      this.coverState.textY = (touch.clientY - rect.top) * scaleY - dragOffsetY;
      this._renderCover();
    }, { passive: false });

    this.canvas.addEventListener('touchend', () => {
      this.coverState.isDragging = false;
    });

    // Add to cart
    const addCoverBtn = document.getElementById('add-cover-to-cart');
    if (addCoverBtn) {
      addCoverBtn.addEventListener('click', () => {
        this.cart.push({
          id: `cover-${Date.now()}`,
          name: `Custom Cover (${document.getElementById('device-select')?.selectedOptions[0]?.text || 'iPhone'})`,
          price: 1299,
          qty: 1,
          isCustom: true,
          canvasData: this.canvas.toDataURL('image/png'),
        });
        this._saveCart();
        this._updateCartBadge();

        const toast = document.createElement('div');
        toast.className = 'ihub-toast success';
        toast.textContent = '🎨 Custom cover added to cart!';
        document.body.appendChild(toast);
        requestAnimationFrame(() => toast.classList.add('show'));
        setTimeout(() => {
          toast.classList.remove('show');
          setTimeout(() => toast.remove(), 400);
        }, 2500);
      });
    }
  }

  _renderCover() {
    if (!this.ctx) return;
    const w = this.canvas.width;
    const h = this.canvas.height;
    const state = this.coverState;

    // Clear
    this.ctx.clearRect(0, 0, w, h);

    // ---- Draw Background ----
    if (state.bgType === 'custom' && state.bgImage) {
      // Draw uploaded image to cover full canvas
      const img = state.bgImage;
      const scale = Math.max(w / img.width, h / img.height);
      const sw = img.width * scale;
      const sh = img.height * scale;
      this.ctx.drawImage(img, (w - sw) / 2, (h - sh) / 2, sw, sh);
    } else {
      // Gradient backgrounds
      const gradients = {
        'gradient1': ['#ef4444', '#ec4899'],
        'gradient2': ['#3b82f6', '#8b5cf6'],
        'gradient3': ['#34d399', '#06b6d4'],
        'gradient4': ['#fbbf24', '#f97316'],
        'solid-black': ['#111827', '#111827'],
        'solid-white': ['#ffffff', '#f3f4f6'],
      };
      const colors = gradients[state.bgType] || gradients['gradient1'];
      const gradient = this.ctx.createLinearGradient(0, 0, w, h);
      gradient.addColorStop(0, colors[0]);
      gradient.addColorStop(1, colors[1]);
      this.ctx.fillStyle = gradient;
      this.ctx.fillRect(0, 0, w, h);
    }

    // ---- Draw Device Outline (Phone shape) ----
    this.ctx.strokeStyle = 'rgba(255,255,255,0.2)';
    this.ctx.lineWidth = 3;
    this.ctx.beginPath();
    const rx = 30;
    const margin = 15;
    this.ctx.roundRect(margin, margin, w - margin * 2, h - margin * 2, rx);
    this.ctx.stroke();

    // Camera cutout
    this.ctx.fillStyle = 'rgba(0,0,0,0.5)';
    this.ctx.beginPath();
    this.ctx.roundRect(w / 2 - 40, margin + 8, 80, 22, 11);
    this.ctx.fill();

    // ---- Draw Text ----
    if (state.text) {
      const fontStyle = `${state.italic ? 'italic ' : ''}${state.bold ? 'bold ' : ''}${state.fontSize}px ${state.fontFamily}`;
      this.ctx.font = fontStyle;
      this.ctx.fillStyle = state.textColor;
      this.ctx.textAlign = 'center';
      this.ctx.textBaseline = 'middle';

      // Text shadow for readability
      this.ctx.shadowColor = 'rgba(0,0,0,0.5)';
      this.ctx.shadowBlur = 8;
      this.ctx.shadowOffsetX = 2;
      this.ctx.shadowOffsetY = 2;

      this.ctx.fillText(state.text, state.textX, state.textY);

      // Reset shadow
      this.ctx.shadowColor = 'transparent';
      this.ctx.shadowBlur = 0;
      this.ctx.shadowOffsetX = 0;
      this.ctx.shadowOffsetY = 0;
    }

    // ---- Draw watermark ----
    this.ctx.font = '12px Inter';
    this.ctx.fillStyle = 'rgba(255,255,255,0.3)';
    this.ctx.textAlign = 'center';
    this.ctx.fillText('iHub Cover Designer', w / 2, h - 30);
  }

  // ============================================================
  // LOCATION DROPDOWNS (Province → City → Area)
  // ============================================================
  _initLocationDropdowns() {
    const provinceSelect = document.getElementById('province-select');
    const citySelect = document.getElementById('city-select');
    const areaSelect = document.getElementById('area-select');

    if (!provinceSelect || !citySelect || !areaSelect) return;

    provinceSelect.addEventListener('change', () => {
      const province = provinceSelect.value;
      citySelect.innerHTML = '<option value="">Select City</option>';
      areaSelect.innerHTML = '<option value="">Select Area</option>';
      areaSelect.disabled = true;

      if (province && PAKISTAN_LOCATIONS[province]) {
        citySelect.disabled = false;
        const cities = PAKISTAN_LOCATIONS[province].cities;
        Object.keys(cities).forEach((key) => {
          const opt = document.createElement('option');
          opt.value = key;
          opt.textContent = cities[key].label;
          citySelect.appendChild(opt);
        });
      } else {
        citySelect.disabled = true;
      }
    });

    citySelect.addEventListener('change', () => {
      const province = provinceSelect.value;
      const city = citySelect.value;
      areaSelect.innerHTML = '<option value="">Select Area</option>';

      if (province && city && PAKISTAN_LOCATIONS[province]?.cities[city]) {
        areaSelect.disabled = false;
        const areas = PAKISTAN_LOCATIONS[province].cities[city].areas;
        areas.forEach((area) => {
          const opt = document.createElement('option');
          opt.value = area.toLowerCase().replace(/\s+/g, '-');
          opt.textContent = area;
          areaSelect.appendChild(opt);
        });

        // Move map to city
        if (this.map) {
          const { lat, lng } = PAKISTAN_LOCATIONS[province].cities[city];
          this.map.setView([lat, lng], 12, { animate: true });
        }
      } else {
        areaSelect.disabled = true;
      }
    });
  }

  // ============================================================
  // LEAFLET MAP (Pakistan)
  // ============================================================
  _initMap() {
    const mapContainer = document.getElementById('pakistan-map');
    if (!mapContainer || typeof L === 'undefined') return;

    this.map = L.map('pakistan-map', {
      center: [30.3753, 69.3451], // Center of Pakistan
      zoom: 5,
      zoomControl: true,
      scrollWheelZoom: true,
    });

    // OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 18,
    }).addTo(this.map);

    // Add markers for major cities
    const customIcon = L.divIcon({
      className: 'custom-marker',
      html: '<div style="background:#8B0000;width:12px;height:12px;border-radius:50%;border:2px solid white;box-shadow:0 2px 6px rgba(0,0,0,0.3);"></div>',
      iconSize: [12, 12],
      iconAnchor: [6, 6],
    });

    Object.values(PAKISTAN_LOCATIONS).forEach((province) => {
      Object.values(province.cities).forEach((city) => {
        L.marker([city.lat, city.lng], { icon: customIcon })
          .addTo(this.map)
          .bindPopup(`<strong>${city.label}</strong><br>${city.areas.length} areas covered`);
      });
    });

    // Fix map rendering on scroll into view
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          this.map.invalidateSize();
        }
      });
    }, { threshold: 0.1 });
    observer.observe(mapContainer);
  }

  // ============================================================
  // VENDOR APPLICATION FORM
  // ============================================================
  _initVendorForm() {
    const form = document.getElementById('vendor-application-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const formData = new FormData(form);
      const data = Object.fromEntries(formData.entries());

      // In production, this would save to Firestore
      // For now, simulate submission
      console.log('[iHub] Vendor Application Submitted:', data);

      const toast = document.createElement('div');
      toast.className = 'ihub-toast success';
      toast.innerHTML = '✅ Application submitted! Our admin team will review within 24-48 hours.';
      document.body.appendChild(toast);
      requestAnimationFrame(() => toast.classList.add('show'));
      setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 400);
      }, 4000);

      form.reset();
    });
  }
}

// ============================================================
// Initialize App on DOM Ready
// ============================================================
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => new IHubApp());
} else {
  new IHubApp();
}

export { IHubApp, APPLE_PRODUCTS, PAKISTAN_LOCATIONS };
