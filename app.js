const STORAGE_KEY = 'confused_mobiles_inventory_v2';
const CATEGORIES = [
  'All',
  'iPhone',
  'Samsung',
  'Xiaomi',
  'OnePlus',
  'Google Pixel',
  'Vivo',
  'Oppo',
  'Accessories'
];

function createPhonePlaceholder(title, accent = '#6366f1') {
  const safeTitle = String(title || 'Confused Mobiles').slice(0, 22);
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="600" height="450" viewBox="0 0 600 450">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#13192b"/>
          <stop offset="100%" stop-color="#0a0d16"/>
        </linearGradient>
        <linearGradient id="screen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${accent}" stop-opacity="0.85"/>
          <stop offset="100%" stop-color="#06b6d4" stop-opacity="0.6"/>
        </linearGradient>
      </defs>
      <rect width="600" height="450" fill="url(#bg)"/>
      <circle cx="300" cy="225" r="145" fill="${accent}" opacity="0.14"/>
      <rect x="220" y="65" width="160" height="310" rx="26" fill="#0f172a" stroke="#334155" stroke-width="5"/>
      <rect x="232" y="82" width="136" height="276" rx="18" fill="url(#screen)"/>
      <rect x="274" y="90" width="52" height="10" rx="5" fill="#090b10"/>
      <text x="300" y="415" text-anchor="middle" fill="#cbd5e1" font-family="sans-serif" font-size="18" font-weight="600">${safeTitle}</text>
    </svg>
  `.trim();
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

const DEFAULT_MOBILES = [
  {
    id: 'cm-1',
    title: 'iPhone 15 Pro Max 256GB',
    category: 'iPhone',
    condition: 'PTA Approved • 10/10 Condition',
    actualPrice: 445000,
    salePrice: 398000,
    available: true,
    specs: 'Natural Titanium, 97% Battery Health, Complete Box & Original Type-C Cable.',
    images: [
      createPhonePlaceholder('iPhone 15 Pro Max', '#6366f1'),
      createPhonePlaceholder('iPhone 15 Back View', '#4f46e5')
    ]
  },
  {
    id: 'cm-2',
    title: 'Samsung Galaxy S24 Ultra 512GB',
    category: 'Samsung',
    condition: 'Official PTA • Box Pack',
    actualPrice: 390000,
    salePrice: 349000,
    available: true,
    specs: 'Titanium Gray, S-Pen included, Snapdragon 8 Gen 3, 1 Year Official Warranty.',
    images: [createPhonePlaceholder('Galaxy S24 Ultra', '#06b6d4')]
  },
  {
    id: 'cm-3',
    title: 'Google Pixel 8 Pro 128GB',
    category: 'Google Pixel',
    condition: 'Non-PTA • 9.8/10 Mint',
    actualPrice: 175000,
    salePrice: null,
    available: true,
    specs: 'Obsidian Black, Tensor G3, Flagship 50MP Triple Camera, Factory Unlocked.',
    images: [createPhonePlaceholder('Pixel 8 Pro', '#8b5cf6')]
  },
  {
    id: 'cm-4',
    title: 'OnePlus 12 16GB / 512GB',
    category: 'OnePlus',
    condition: 'PTA Approved • 10/10',
    actualPrice: 245000,
    salePrice: 218000,
    available: true,
    specs: 'Flowy Emerald, 100W SuperVOOC Charger included, Hasselblad Camera.',
    images: [createPhonePlaceholder('OnePlus 12', '#10b981')]
  },
  {
    id: 'cm-5',
    title: 'Xiaomi 14 12GB / 256GB',
    category: 'Xiaomi',
    condition: 'PTA Approved • Like New',
    actualPrice: 215000,
    salePrice: 189000,
    available: true,
    specs: 'Leica Summilux Lens, Compact Flagship 6.36" LTPO AMOLED, 90W HyperCharge.',
    images: [createPhonePlaceholder('Xiaomi 14', '#f59e0b')]
  },
  {
    id: 'cm-6',
    title: 'Vivo V30 Pro 5G 512GB',
    category: 'Vivo',
    condition: 'PTA Approved • Box Pack',
    actualPrice: 169000,
    salePrice: null,
    available: false,
    specs: 'ZEISS Aura Light Portrait, 12GB RAM, Ultra-slim 3D Curved AMOLED Display.',
    images: [createPhonePlaceholder('Vivo V30 Pro', '#3b82f6')]
  },
  {
    id: 'cm-7',
    title: 'Apple AirPods Pro (2nd Gen USB-C)',
    category: 'Accessories',
    condition: 'Brand New • Sealed',
    actualPrice: 68000,
    salePrice: 57500,
    available: true,
    specs: 'Active Noise Cancellation, MagSafe Charging Case, 100% Original Apple.',
    images: [createPhonePlaceholder('AirPods Pro 2', '#ec4899')]
  }
];

// State
let mobiles = [];
let activeCategory = 'All';
let searchQuery = '';
let formImages = [];
let isAdminOpen = false;
let modalGalleryIndex = 0;

// DOM Elements
const heroSection = document.getElementById('heroSection');
const catalogSection = document.getElementById('catalog');
const storeInfoSection = document.getElementById('storeInfoSection');
const mobileGrid = document.getElementById('mobileGrid');
const allCategoryBtn = document.getElementById('allCategoryBtn');
const inlineSearchWrap = document.getElementById('inlineSearchWrap');
const searchToggleBtn = document.getElementById('searchToggleBtn');
const categoryDropdown = document.getElementById('categoryDropdown');
const dropdownToggleBtn = document.getElementById('dropdownToggleBtn');
const dropdownCurrentLabel = document.getElementById('dropdownCurrentLabel');
const dropdownMenu = document.getElementById('dropdownMenu');
const searchInput = document.getElementById('searchInput');
const emptyState = document.getElementById('emptyState');

const toggleAdminBtn = document.getElementById('toggleAdminBtn');
const adminToggleLabel = document.getElementById('adminToggleLabel');
const adminPanel = document.getElementById('adminPanel');
const closeAdminBtn = document.getElementById('closeAdminBtn');
const shuffleAdminBtn = document.getElementById('shuffleAdminBtn');
const clearSoldBtn = document.getElementById('clearSoldBtn');
const resetDemoBtn = document.getElementById('resetDemoBtn');

const addMobileForm = document.getElementById('addMobileForm');
const formHeading = document.getElementById('formHeading');
const editMobileIdInput = document.getElementById('editMobileId');
const cancelEditBtn = document.getElementById('cancelEditBtn');
const submitMobileBtn = document.getElementById('submitMobileBtn');

const actualPriceInput = document.getElementById('actualPrice');
const salePriceInput = document.getElementById('salePrice');
const livePricePreview = document.getElementById('livePricePreview');
const livePricePreviewContent = document.getElementById('livePricePreviewContent');

const mobileImageFile = document.getElementById('mobileImageFile');
const mobileImageUrl = document.getElementById('mobileImageUrl');
const addImageUrlBtn = document.getElementById('addImageUrlBtn');
const addPicLabel = document.getElementById('addPicLabel');
const photoCountBadge = document.getElementById('photoCountBadge');
const formImageList = document.getElementById('formImageList');

const adminInventoryList = document.getElementById('adminInventoryList');
const adminInventoryCount = document.getElementById('adminInventoryCount');

const detailModal = document.getElementById('detailModal');
const modalBody = document.getElementById('modalBody');
const closeModalBtn = document.getElementById('closeModalBtn');
const toastEl = document.getElementById('toast');

// Lightbox elements
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCounter = document.getElementById('lightboxCounter');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');
let lightboxImages = [];
let lightboxIndex = 0;

// Login Modal elements
const loginModal = document.getElementById('loginModal');
const closeLoginModalBtn = document.getElementById('closeLoginModalBtn');
const adminLoginForm = document.getElementById('adminLoginForm');
const loginUsernameInput = document.getElementById('loginUsername');
const loginPasswordInput = document.getElementById('loginPassword');
const loginErrorMsg = document.getElementById('loginErrorMsg');

// Contact Us Modal elements
const contactModal = document.getElementById('contactModal');
const openContactBtn = document.getElementById('openContactBtn');
const closeContactModalBtn = document.getElementById('closeContactModalBtn');

// Utilities
function formatPKR(amount) {
  return 'Rs. ' + Number(amount).toLocaleString('en-PK');
}

function getItemImages(item) {
  if (Array.isArray(item.images) && item.images.length > 0) {
    return item.images;
  }
  if (item.image) {
    return [item.image];
  }
  return [createPhonePlaceholder(item.title)];
}

function calculateDiscount(actualPrice, salePrice) {
  const actual = Number(actualPrice);
  const sale = Number(salePrice);
  if (!actual || !sale || sale <= 0 || sale >= actual) {
    return null;
  }
  const percent = Math.round(((actual - sale) / actual) * 100);
  return {
    actual,
    sale,
    percent: Math.max(1, percent)
  };
}

function shuffleArray(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.remove('hidden');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toastEl.classList.add('hidden');
  }, 2800);
}

function saveMobiles() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(mobiles));
}

// Firebase Firestore Sync Layer for Confused Mobiles
const COLLECTION_NAME = 'mobiles_inventory';

async function syncLoadMobiles() {
  if (!window.db) {
    setTimeout(syncLoadMobiles, 400);
    return;
  }
  try {
    const { collection, getDocs } = await import("https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js");
    
    // Show quick loading state on mobile grid if empty
    if (mobileGrid && mobiles.length === 0) {
      mobileGrid.innerHTML = `
        <div style="grid-column: 1/-1; text-align:center; padding:50px 20px; color:var(--text-secondary); display:flex; flex-direction:column; align-items:center; gap:12px;">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="animation: spinPulse 2s infinite linear; opacity: 0.6;">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="2" y1="12" x2="22" y2="12"></line>
            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
          </svg>
          <span style="font-size:0.9rem; font-weight:500; letter-spacing:0.02em;">Looking for connection...</span>
        </div>
      `;
    }

    // Fallback timer if cloud takes too long or connection is loose / offline
    const cloudTimeout = setTimeout(() => {
      if (mobiles.length === 0) {
        loadMobilesLocal();
        showToast('Slow connection. Loaded local cached stock.');
      }
    }, 5000);

    const querySnapshot = await getDocs(collection(window.db, COLLECTION_NAME));
    clearTimeout(cloudTimeout);
    const cloudItems = [];
    querySnapshot.forEach((docSnap) => {
      cloudItems.push(docSnap.data());
    });

    if (cloudItems.length > 0) {
      mobiles = shuffleArray(cloudItems).map((m) => ({
        ...m,
        images: getItemImages(m)
      }));
    } else {
      mobiles = shuffleArray(DEFAULT_MOBILES);
      await seedCloudDatabase();
    }
    refreshAll();
  } catch (err) {
    console.error("Cloud load error:", err);
    loadMobilesLocal();
  }
}

async function seedCloudDatabase() {
  if (!window.db) return;
  try {
    const { doc, setDoc } = await import("https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js");
    for (const item of mobiles) {
      await setDoc(doc(window.db, COLLECTION_NAME, String(item.id)), item);
    }
  } catch (err) {
    console.error("Seed error:", err);
  }
}

async function syncSaveMobile(item) {
  if (!window.db) return;
  try {
    const { doc, setDoc } = await import("https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js");
    await setDoc(doc(window.db, COLLECTION_NAME, String(item.id)), item);
  } catch (err) {
    console.error("Cloud save error:", err);
  }
}

async function syncDeleteMobile(id) {
  if (!window.db) return;
  try {
    const { doc, deleteDoc } = await import("https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js");
    await deleteDoc(doc(window.db, COLLECTION_NAME, String(id)));
  } catch (err) {
    console.error("Cloud delete error:", err);
  }
}

function loadMobilesLocal() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('confused_mobiles_inventory_v1');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        mobiles = shuffleArray(parsed).map((m) => ({
          ...m,
          images: getItemImages(m)
        }));
        refreshAll();
        return;
      }
    }
  } catch {}
  mobiles = shuffleArray(DEFAULT_MOBILES);
  refreshAll();
}

function listenRealtimeCloud() {
  if (!window.db) {
    setTimeout(listenRealtimeCloud, 1000);
    return;
  }
  try {
    import("https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js").then(({ collection, onSnapshot }) => {
      onSnapshot(collection(window.db, COLLECTION_NAME), (snapshot) => {
        const cloudItems = [];
        snapshot.forEach((docSnap) => {
          cloudItems.push(docSnap.data());
        });
        if (cloudItems.length > 0) {
          // Keep current order if matching IDs, else update
          mobiles = cloudItems.map((m) => ({
            ...m,
            images: getItemImages(m)
          }));
          refreshAll();
        }
      });
    });
  } catch (err) {
    console.error("Realtime listener error:", err);
  }
}

// Toggle Admin View (hides public ads grid & hero when Admin is open)
function setAdminMode(open) {
  isAdminOpen = open;
  adminPanel.classList.toggle('hidden', !open);
  adminPanel.setAttribute('aria-hidden', String(!open));

  // Hide public Hero, Ads Grid & Store Info when Admin Panel is open
  heroSection.classList.toggle('hidden', open);
  catalogSection.classList.toggle('hidden', open);
  if (storeInfoSection) {
    storeInfoSection.classList.toggle('hidden', open);
  }

  toggleAdminBtn.classList.toggle('active', open);
  adminToggleLabel.textContent = open ? 'Exit Admin' : 'Login';

  if (open) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

// Multi-Image Form Helpers
function renderFormImages() {
  const count = formImages.length;
  photoCountBadge.textContent = `${count} ${count === 1 ? 'pic' : 'pics'} added`;
  addPicLabel.textContent = count > 0 ? '+ Next Pic' : 'Upload Pic';

  if (count === 0) {
    formImageList.classList.add('hidden');
    formImageList.innerHTML = '';
    return;
  }

  formImageList.classList.remove('hidden');
  formImageList.innerHTML = '';

  formImages.forEach((src, idx) => {
    const wrap = document.createElement('div');
    wrap.className = 'form-thumb-wrap';
    wrap.innerHTML = `
      <img src="${src}" alt="Preview ${idx + 1}" />
      <button type="button" class="form-thumb-remove" title="Remove photo">&times;</button>
      ${idx === 0 ? '<span class="form-thumb-main">Main</span>' : ''}
    `;
    wrap.querySelector('.form-thumb-remove').addEventListener('click', () => {
      formImages.splice(idx, 1);
      renderFormImages();
    });
    formImageList.appendChild(wrap);
  });
}

function compressImageFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const maxWidth = 720;
        const scale = Math.min(1, maxWidth / img.width);
        canvas.width = img.width * scale;
        canvas.height = img.height * scale;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.78));
      };
      img.onerror = reject;
      img.src = event.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

// Render Stats (kept as no-op if hero stats are removed)
function renderStats() {}

// Render Categories (All button + Custom Filter Dropdown)
function closeDropdown() {
  categoryDropdown.classList.remove('open', 'open-up');
  dropdownMenu.classList.add('hidden');
  dropdownToggleBtn.setAttribute('aria-expanded', 'false');
}

function positionDropdownMenu() {
  const rect = dropdownToggleBtn.getBoundingClientRect();
  const spaceBelow = window.innerHeight - rect.bottom;
  const spaceAbove = rect.top;
  const menuHeight = Math.min(dropdownMenu.scrollHeight || 300, window.innerHeight * 0.6);
  const openUp = spaceBelow < menuHeight + 16 && spaceAbove > spaceBelow;
  categoryDropdown.classList.toggle('open-up', openUp);
}

function renderCategories() {
  allCategoryBtn.textContent = `All (${mobiles.length})`;
  allCategoryBtn.classList.toggle('active', activeCategory === 'All');
  dropdownCurrentLabel.textContent = activeCategory === 'All' ? 'Filter: All' : `Filter: ${activeCategory}`;

  dropdownMenu.innerHTML = '';
  CATEGORIES.forEach((cat) => {
    const count =
      cat === 'All'
        ? mobiles.length
        : mobiles.filter((m) => m.category === cat).length;

    const itemBtn = document.createElement('button');
    itemBtn.type = 'button';
    itemBtn.className = `dropdown-item${activeCategory === cat ? ' active' : ''}`;
    itemBtn.setAttribute('role', 'option');
    itemBtn.innerHTML = `
      <span>${cat === 'All' ? 'All Categories' : cat}</span>
      <span class="dropdown-item-count">${count}</span>
    `;
    itemBtn.addEventListener('click', () => {
      activeCategory = cat;
      closeDropdown();
      renderCategories();
      renderCatalog();
    });
    dropdownMenu.appendChild(itemBtn);
  });
}

// Build Price HTML
function getPriceMarkup(item) {
  const discount = calculateDiscount(item.actualPrice, item.salePrice);
  if (discount) {
    return `
      <div class="price-stack">
        <div class="price-main-row">
          <span class="price-current">${formatPKR(discount.sale)}</span>
          <span class="price-discount-inline">${discount.percent}% OFF</span>
        </div>
        <div class="price-sub-row">
          <span class="price-actual-cut">${formatPKR(discount.actual)}</span>
        </div>
      </div>
    `;
  }
  return `
    <div class="price-stack">
      <div class="price-main-row">
        <span class="price-current">${formatPKR(item.actualPrice)}</span>
      </div>
      <div class="price-sub-row price-sub-empty"></div>
    </div>
  `;
}

// Build WhatsApp URL with specific mobile model popup text
function buildWhatsAppUrl(item) {
  const discount = calculateDiscount(item.actualPrice, item.salePrice);
  const finalPrice = discount ? formatPKR(discount.sale) : formatPKR(item.actualPrice);
  const text = `Assalam-o-Alaikum Confused Mobiles! Mujhe ye mobile lena hai:\n📱 Model: ${item.title}\n✨ Condition: ${item.condition}\n💰 Price: ${finalPrice}\nKya ye available hai?`;
  return `https://wa.me/923447285163?text=${encodeURIComponent(text)}`;
}

// Render Public Mobile Grid
function renderCatalog() {
  const query = searchQuery.trim().toLowerCase();
  const filtered = mobiles.filter((item) => {
    const matchesCat = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch =
      !query ||
      item.title.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query) ||
      item.condition.toLowerCase().includes(query) ||
      (item.specs && item.specs.toLowerCase().includes(query));
    return matchesCat && matchesSearch;
  });

  mobileGrid.innerHTML = '';

  if (filtered.length === 0) {
    emptyState.classList.remove('hidden');
    return;
  }

  emptyState.classList.add('hidden');

  filtered.forEach((item, index) => {
    const discount = calculateDiscount(item.actualPrice, item.salePrice);
    const images = getItemImages(item);
    const card = document.createElement('article');
    card.className = `mobile-card${item.available ? '' : ' sold-out'}`;
    card.style.animationDelay = `${Math.min(index * 0.05, 0.4)}s`;

    card.innerHTML = `
      <div class="card-media">
        <img src="${images[0]}" alt="${item.title}" loading="lazy" />
        ${discount ? `<span class="badge-discount card-discount-float">-${discount.percent}% OFF</span>` : ''}
        ${!item.available ? '<span class="badge-sold">Sold Out</span>' : ''}
      </div>
      <div class="card-body">
        <div class="card-condition">${item.category} • ${item.condition}</div>
        <h3 class="card-title">${item.title}</h3>
        <div class="card-price-row">
          ${getPriceMarkup(item)}
        </div>
        <div class="card-actions">
          <a
            href="${buildWhatsAppUrl(item)}"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-card-order${item.available ? '' : ' disabled'}"
          >
            ${item.available ? 'Order via WhatsApp' : 'Sold Out'}
          </a>
          <button type="button" class="btn-card-details">View</button>
        </div>
      </div>
    `;

    // Clicking anywhere on card opens popup (except direct WhatsApp link)
    card.addEventListener('click', (e) => {
      if (e.target.closest('.btn-card-order')) return;
      openModal(item.id);
    });

    mobileGrid.appendChild(card);
  });
}

// Render Admin Inventory Manager (with Edit, Sold/Available, Delete)
function renderAdminInventory() {
  adminInventoryCount.textContent = mobiles.length;
  adminInventoryList.innerHTML = '';

  if (mobiles.length === 0) {
    adminInventoryList.innerHTML = '<p style="color: var(--text-muted); font-size: 0.9rem;">No mobiles posted yet.</p>';
    return;
  }

  mobiles.forEach((item) => {
    const discount = calculateDiscount(item.actualPrice, item.salePrice);
    const images = getItemImages(item);
    const priceText = discount
      ? `${formatPKR(discount.sale)} (was ${formatPKR(discount.actual)} • ${discount.percent}% OFF)`
      : formatPKR(item.actualPrice);

    const row = document.createElement('div');
    row.className = 'admin-item';
    row.innerHTML = `
      <div class="admin-item-info">
        <img class="admin-item-thumb" src="${images[0]}" alt="${item.title}" />
        <div class="admin-item-text">
          <div class="admin-item-title">${item.title}</div>
          <div class="admin-item-meta">${item.category} • ${priceText}</div>
        </div>
      </div>
      <div class="admin-item-actions">
        <button type="button" class="btn-edit-item">Edit</button>
        <button type="button" class="btn-status-toggle ${item.available ? 'is-available' : 'is-sold'}">
          ${item.available ? 'Available' : 'Sold Out'}
        </button>
        <button type="button" class="btn-delete-item">Delete</button>
      </div>
    `;

    row.querySelector('.btn-edit-item').addEventListener('click', () => {
      startEditMobile(item);
    });

    row.querySelector('.btn-status-toggle').addEventListener('click', async () => {
      const btn = row.querySelector('.btn-status-toggle');
      btn.disabled = true;
      btn.style.opacity = '0.6';
      try {
        item.available = !item.available;
        saveMobiles();
        await syncSaveMobile(item);
        refreshAll();
        showToast(`Marked "${item.title}" as ${item.available ? 'Available' : 'Sold Out'}`);
      } finally {
        btn.disabled = false;
        btn.style.opacity = '1';
      }
    });

    row.querySelector('.btn-delete-item').addEventListener('click', async () => {
      const btn = row.querySelector('.btn-delete-item');
      btn.disabled = true;
      btn.style.opacity = '0.6';
      try {
        mobiles = mobiles.filter((m) => m.id !== item.id);
        if (editMobileIdInput.value === item.id) {
          resetFormToCreateMode();
        }
        saveMobiles();
        await syncDeleteMobile(item.id);
        refreshAll();
        showToast(`Deleted "${item.title}"`);
      } finally {
        btn.disabled = false;
        btn.style.opacity = '1';
      }
    });

    adminInventoryList.appendChild(row);
  });
}

// Load Ad into Upload Form for Editing
function startEditMobile(item) {
  editMobileIdInput.value = item.id;
  document.getElementById('mobileTitle').value = item.title;
  document.getElementById('mobileCategory').value = item.category;
  document.getElementById('mobileCondition').value = item.condition;
  document.getElementById('mobileAvailability').value = item.available ? 'available' : 'sold';
  actualPriceInput.value = item.actualPrice;
  salePriceInput.value = item.salePrice || '';
  document.getElementById('mobileSpecs').value = item.specs || '';

  formImages = [...getItemImages(item)];
  renderFormImages();
  updateLivePricePreview();

  formHeading.textContent = 'Edit Mobile Ad';
  submitMobileBtn.textContent = 'Save Changes';
  cancelEditBtn.classList.remove('hidden');

  addMobileForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
  showToast(`Editing "${item.title}"`);
}

function resetFormToCreateMode() {
  addMobileForm.reset();
  editMobileIdInput.value = '';
  formImages = [];
  renderFormImages();
  livePricePreview.classList.add('hidden');
  formHeading.textContent = '+ Post New Mobile';
  submitMobileBtn.textContent = 'Publish Mobile Ad';
  cancelEditBtn.classList.add('hidden');
}

// Live Price Preview
function updateLivePricePreview() {
  const actual = Number(actualPriceInput.value);
  const sale = Number(salePriceInput.value);

  if (!actual || actual <= 0) {
    livePricePreview.classList.add('hidden');
    return;
  }

  livePricePreview.classList.remove('hidden');
  const discount = calculateDiscount(actual, sale);

  if (discount) {
    livePricePreviewContent.innerHTML = `
      <span class="price-current" style="font-size:1.1rem">${formatPKR(discount.sale)}</span>
      <span class="price-actual-cut">${formatPKR(discount.actual)}</span>
      <span class="price-discount-inline">${discount.percent}% OFF</span>
    `;
  } else {
    livePricePreviewContent.innerHTML = `
      <span class="price-current" style="font-size:1.1rem">${formatPKR(actual)}</span>
    `;
  }
}

// Popup Modal with Multi-Image Gallery
function openModal(id) {
  const item = mobiles.find((m) => m.id === id);
  if (!item) return;

  const images = getItemImages(item);
  modalGalleryIndex = 0;

  function renderModalContent() {
    const hasMultiple = images.length > 1;
    modalBody.innerHTML = `
      <div class="modal-gallery">
        <div class="modal-main-img-wrap" id="modalImgWrap">
          <img class="modal-img" id="modalMainImg" src="${images[modalGalleryIndex]}" alt="${item.title}" title="Click for full view" />
          <span class="modal-zoom-hint">Tap for Full View</span>
          ${
            hasMultiple
              ? `
            <button type="button" class="gallery-nav-btn gallery-prev" aria-label="Previous photo">&#8249;</button>
            <button type="button" class="gallery-nav-btn gallery-next" aria-label="Next photo">&#8250;</button>
          `
              : ''
          }
        </div>
        ${
          hasMultiple
            ? `
          <div class="modal-thumbs">
            ${images
              .map(
                (src, i) =>
                  `<img src="${src}" class="modal-thumb${i === modalGalleryIndex ? ' active' : ''}" data-idx="${i}" alt="Thumb ${i + 1}" />`
              )
              .join('')}
          </div>
        `
            : ''
        }
      </div>
      <div class="modal-info">
        <div>
          <span class="badge-category" style="display:inline-block; margin-bottom:10px;">${item.category}</span>
          <h2>${item.title}</h2>
          <div class="card-condition">${item.condition}</div>
          <div class="card-price-row" style="margin-top:12px;">
            ${getPriceMarkup(item)}
          </div>
          <p class="modal-specs">${item.specs || 'Verified device from Confused Mobiles.'}</p>
        </div>
        <div style="display:flex; flex-direction:column; gap:10px;">
          <a
            href="${buildWhatsAppUrl(item)}"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-card-order${item.available ? '' : ' disabled'}"
            style="padding:13px;"
          >
            ${item.available ? 'Order via WhatsApp (03447285163)' : 'Currently Sold Out'}
          </a>
          <a href="tel:03447285163" class="btn-card-details" style="text-align:center; text-decoration:none;">
            Call Now: 03447285163
          </a>
        </div>
      </div>
    `;

    // Click main image to open Full-View Lightbox
    const mainImg = modalBody.querySelector('#modalMainImg');
    mainImg.addEventListener('click', () => {
      openLightbox(images, modalGalleryIndex);
    });

    // Touch swipe inside modal gallery
    let modalTouchStartX = 0;
    const imgWrap = modalBody.querySelector('#modalImgWrap');
    imgWrap.addEventListener('touchstart', (e) => {
      modalTouchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    imgWrap.addEventListener('touchend', (e) => {
      if (!hasMultiple) return;
      const diff = e.changedTouches[0].screenX - modalTouchStartX;
      if (Math.abs(diff) > 40) {
        modalGalleryIndex = diff < 0
          ? (modalGalleryIndex + 1) % images.length
          : (modalGalleryIndex - 1 + images.length) % images.length;
        renderModalContent();
      }
    }, { passive: true });

    if (hasMultiple) {
      modalBody.querySelector('.gallery-prev').addEventListener('click', (e) => {
        e.stopPropagation();
        modalGalleryIndex = (modalGalleryIndex - 1 + images.length) % images.length;
        renderModalContent();
      });
      modalBody.querySelector('.gallery-next').addEventListener('click', (e) => {
        e.stopPropagation();
        modalGalleryIndex = (modalGalleryIndex + 1) % images.length;
        renderModalContent();
      });
      modalBody.querySelectorAll('.modal-thumb').forEach((thumb) => {
        thumb.addEventListener('click', () => {
          modalGalleryIndex = Number(thumb.dataset.idx);
          renderModalContent();
        });
      });
    }
  }

  renderModalContent();
  detailModal.classList.remove('hidden');
}

function closeModal() {
  detailModal.classList.add('hidden');
}

// Full-View Lightbox Controls
function renderLightbox() {
  if (lightboxImages.length === 0) return;
  lightboxImg.src = lightboxImages[lightboxIndex];
  lightboxCounter.textContent = `${lightboxIndex + 1} / ${lightboxImages.length}`;
  const showNav = lightboxImages.length > 1;
  lightboxPrev.classList.toggle('hidden', !showNav);
  lightboxNext.classList.toggle('hidden', !showNav);
}

function openLightbox(images, startIndex = 0) {
  lightboxImages = images;
  lightboxIndex = startIndex;
  renderLightbox();
  lightbox.classList.remove('hidden');
}

function closeLightbox() {
  lightbox.classList.add('hidden');
}

function lightboxStep(dir) {
  if (lightboxImages.length <= 1) return;
  lightboxIndex = (lightboxIndex + dir + lightboxImages.length) % lightboxImages.length;
  renderLightbox();
}

function refreshAll() {
  renderStats();
  renderCategories();
  renderCatalog();
  renderAdminInventory();
}

// Event Listeners
function openLoginModal() {
  adminLoginForm.reset();
  loginErrorMsg.classList.add('hidden');
  loginModal.classList.remove('hidden');
  setTimeout(() => loginUsernameInput.focus(), 50);
}

function closeLoginModal() {
  loginModal.classList.add('hidden');
}

toggleAdminBtn.addEventListener('click', () => {
  if (isAdminOpen) {
    setAdminMode(false);
  } else {
    openLoginModal();
  }
});

closeLoginModalBtn.addEventListener('click', closeLoginModal);
loginModal.addEventListener('click', (e) => {
  if (e.target === loginModal) closeLoginModal();
});

openContactBtn.addEventListener('click', () => {
  contactModal.classList.remove('hidden');
});
closeContactModalBtn.addEventListener('click', () => {
  contactModal.classList.add('hidden');
});
contactModal.addEventListener('click', (e) => {
  if (e.target === contactModal) contactModal.classList.add('hidden');
});

adminLoginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const user = loginUsernameInput.value.trim();
  const pass = loginPasswordInput.value;

  if (user === 'admin' && pass === 'confused123') {
    closeLoginModal();
    setAdminMode(true);
    showToast('Welcome Admin!');
  } else {
    loginErrorMsg.classList.remove('hidden');
  }
});

closeAdminBtn.addEventListener('click', () => {
  setAdminMode(false);
});

shuffleAdminBtn.addEventListener('click', () => {
  mobiles = shuffleArray(mobiles);
  saveMobiles();
  refreshAll();
  showToast('Home listings order shuffled!');
});

clearSoldBtn.addEventListener('click', async () => {
  const before = mobiles.length;
  const soldItems = mobiles.filter((m) => !m.available);
  mobiles = mobiles.filter((m) => m.available);
  saveMobiles();
  for (const s of soldItems) {
    await syncDeleteMobile(s.id);
  }
  refreshAll();
  showToast(`Removed ${before - mobiles.length} sold out items.`);
});

resetDemoBtn.addEventListener('click', async () => {
  mobiles = shuffleArray(DEFAULT_MOBILES);
  saveMobiles();
  for (const item of mobiles) {
    await syncSaveMobile(item);
  }
  resetFormToCreateMode();
  refreshAll();
  showToast('Sample phones restored!');
});

cancelEditBtn.addEventListener('click', () => {
  resetFormToCreateMode();
  showToast('Edit cancelled.');
});

actualPriceInput.addEventListener('input', updateLivePricePreview);
salePriceInput.addEventListener('input', updateLivePricePreview);

mobileImageFile.addEventListener('change', async (e) => {
  const files = Array.from(e.target.files || []);
  if (files.length === 0) return;

  for (const file of files) {
    try {
      const compressed = await compressImageFile(file);
      formImages.push(compressed);
    } catch {
      showToast('Could not read one of the images.');
    }
  }
  mobileImageFile.value = '';
  renderFormImages();
  showToast(`${files.length} photo(s) added! You can add more.`);
});

addImageUrlBtn.addEventListener('click', () => {
  const url = mobileImageUrl.value.trim();
  if (!url) {
    showToast('Paste an image URL first.');
    return;
  }
  formImages.push(url);
  mobileImageUrl.value = '';
  renderFormImages();
  showToast('Image URL added!');
});

addMobileForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const title = document.getElementById('mobileTitle').value.trim();
  const category = document.getElementById('mobileCategory').value;
  const condition = document.getElementById('mobileCondition').value.trim();
  const available = document.getElementById('mobileAvailability').value === 'available';
  const actualPrice = Number(actualPriceInput.value);
  const rawSale = salePriceInput.value.trim();
  const salePrice = rawSale ? Number(rawSale) : null;
  const specs = document.getElementById('mobileSpecs').value.trim();

  // If user pasted a URL without clicking "+ Next Pic", include it automatically
  const pendingUrl = mobileImageUrl.value.trim();
  if (pendingUrl) {
    formImages.push(pendingUrl);
    mobileImageUrl.value = '';
  }

  if (!title || !actualPrice || actualPrice <= 0) {
    showToast('Please enter a valid mobile name and actual price.');
    return;
  }

  if (salePrice !== null && salePrice >= actualPrice) {
    showToast('Discounted price must be lower than actual price (or leave it empty).');
    return;
  }

  const finalImages = formImages.length > 0 ? [...formImages] : [createPhonePlaceholder(title)];
  const editId = editMobileIdInput.value;
  let targetItem = null;

  if (editId) {
    const idx = mobiles.findIndex((m) => m.id === editId);
    if (idx !== -1) {
      mobiles[idx] = {
        ...mobiles[idx],
        title,
        category,
        condition: condition || 'Verified Condition',
        actualPrice,
        salePrice: salePrice && salePrice > 0 ? salePrice : null,
        available,
        specs,
        images: finalImages
      };
      targetItem = mobiles[idx];
      showToast(`Updated "${title}" successfully!`);
    }
  } else {
    targetItem = {
      id: 'cm-' + Date.now(),
      title,
      category,
      condition: condition || 'Verified Condition',
      actualPrice,
      salePrice: salePrice && salePrice > 0 ? salePrice : null,
      available,
      specs,
      images: finalImages
    };
    mobiles.unshift(targetItem);
    showToast(`Posted "${title}" successfully!`);
  }

  // Disable button and show loading state
  const originalBtnText = submitMobileBtn.textContent;
  submitMobileBtn.disabled = true;
  submitMobileBtn.textContent = 'Publishing to Cloud...';
  submitMobileBtn.style.opacity = '0.7';

  try {
    saveMobiles();
    if (targetItem) {
      await syncSaveMobile(targetItem);
    }
    refreshAll();
    resetFormToCreateMode();
  } finally {
    submitMobileBtn.disabled = false;
    submitMobileBtn.textContent = originalBtnText;
    submitMobileBtn.style.opacity = '1';
  }
});

allCategoryBtn.addEventListener('click', () => {
  activeCategory = 'All';
  closeDropdown();
  renderCategories();
  renderCatalog();
});

dropdownToggleBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  const isOpen = categoryDropdown.classList.toggle('open');
  dropdownMenu.classList.toggle('hidden', !isOpen);
  dropdownToggleBtn.setAttribute('aria-expanded', String(isOpen));
  if (isOpen) {
    positionDropdownMenu();
  } else {
    categoryDropdown.classList.remove('open-up');
  }
});

searchToggleBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  const isOpen = inlineSearchWrap.classList.toggle('open');
  if (isOpen) {
    setTimeout(() => searchInput.focus(), 120);
  } else {
    searchInput.value = '';
    searchQuery = '';
    renderCatalog();
  }
});

document.addEventListener('click', (e) => {
  if (!categoryDropdown.contains(e.target)) {
    closeDropdown();
  }
  if (!inlineSearchWrap.contains(e.target) && !searchInput.value.trim()) {
    inlineSearchWrap.classList.remove('open');
  }
});

searchInput.addEventListener('input', (e) => {
  searchQuery = e.target.value;
  renderCatalog();
});

closeModalBtn.addEventListener('click', closeModal);
detailModal.addEventListener('click', (e) => {
  if (e.target === detailModal) closeModal();
});

lightboxClose.addEventListener('click', closeLightbox);
lightboxPrev.addEventListener('click', () => lightboxStep(-1));
lightboxNext.addEventListener('click', () => lightboxStep(1));
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox || e.target.id === 'lightboxStage') closeLightbox();
});

// Touch swipe support in Full-View Lightbox
let lbTouchStartX = 0;
lightbox.addEventListener('touchstart', (e) => {
  lbTouchStartX = e.changedTouches[0].screenX;
}, { passive: true });
lightbox.addEventListener('touchend', (e) => {
  const diff = e.changedTouches[0].screenX - lbTouchStartX;
  if (Math.abs(diff) > 40) {
    lightboxStep(diff < 0 ? 1 : -1);
  }
}, { passive: true });

document.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('hidden')) {
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') lightboxStep(1);
    if (e.key === 'ArrowLeft') lightboxStep(-1);
    return;
  }
  if (!loginModal.classList.contains('hidden')) {
    if (e.key === 'Escape') closeLoginModal();
    return;
  }
  if (!contactModal.classList.contains('hidden')) {
    if (e.key === 'Escape') contactModal.classList.add('hidden');
    return;
  }
  if (e.key === 'Escape') closeModal();
});

// Store Info / Policy Tabs & Footer Jump Links (toggle open/close on click)
const policyPanels = document.getElementById('policyPanels');

function activatePolicyTab(tabName, allowToggle = false) {
  const clickedBtn = document.querySelector(`.policy-tab[data-tab="${tabName}"]`);
  const isAlreadyActive = clickedBtn && clickedBtn.classList.contains('active') && !policyPanels.classList.contains('hidden');

  if (allowToggle && isAlreadyActive) {
    policyPanels.classList.add('hidden');
    document.querySelectorAll('.policy-tab').forEach((btn) => btn.classList.remove('active'));
    document.querySelectorAll('.policy-panel').forEach((panel) => panel.classList.remove('active'));
    return;
  }

  policyPanels.classList.remove('hidden');
  document.querySelectorAll('.policy-tab').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tab === tabName);
  });
  document.querySelectorAll('.policy-panel').forEach((panel) => {
    panel.classList.toggle('active', panel.id === `panel-${tabName}`);
  });
}

document.querySelectorAll('.policy-tab').forEach((btn) => {
  btn.addEventListener('click', () => activatePolicyTab(btn.dataset.tab, true));
});

document.querySelectorAll('[data-jump-tab]').forEach((link) => {
  link.addEventListener('click', () => {
    if (isAdminOpen) setAdminMode(false);
    activatePolicyTab(link.dataset.jumpTab, false);
  });
});

// Hero Typewriter Effect
function startHeroTypewriter() {
  const el = document.getElementById('heroTypedText');
  if (!el) return;

  const phrases = [
    'Confused about mobile? Visit Confused Mobiles',
    'Want a Phone? Explore Tested Stock',
    'Want to Upgrade? Exchange With Ease',
    'Want to Sell Your Phone? Get Fair Value',
    'Find Your Next Dream Phone at Unbeatable Prices'
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function tick() {
    const current = phrases[phraseIndex];
    if (isDeleting) {
      charIndex--;
      el.textContent = current.slice(0, charIndex);
    } else {
      charIndex++;
      el.textContent = current.slice(0, charIndex);
    }

    let delay = isDeleting ? 35 : 65;

    if (!isDeleting && charIndex === current.length) {
      delay = 1800;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      delay = 350;
    }

    setTimeout(tick, delay);
  }

  tick();
}

// Initialize
document.getElementById('yearSpan').textContent = new Date().getFullYear();
syncLoadMobiles();
listenRealtimeCloud();
startHeroTypewriter();
