import './index.css';

// Global state
let activeSpreadIndex = 0;
let currentTheme = 'yellow';
let currentViewMode = 'book'; // 'book' or 'grid'

// Selected references
const leftPane = document.getElementById('left-page-pane');
const rightPane = document.getElementById('right-page-pane');
const layoutBook = document.getElementById('layout-book');
const layoutGrid = document.getElementById('layout-grid');
const paginationDotsContainer = document.getElementById('pagination-dots-container');
const pageNavInfo = document.getElementById('page-nav-info');

const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');
const btnBookMode = document.getElementById('btn-book-mode');
const btnGridMode = document.getElementById('btn-grid-mode');

// Lightbox components
const lightboxModal = document.getElementById('lightbox-modal');
const lightboxImage = document.getElementById('lightbox-image');
const lightboxTitle = document.getElementById('lightbox-title');
const lightboxClose = document.getElementById('lightbox-close');

// Update footer year dynamically
const footerYear = document.getElementById('footer-year');
if (footerYear) {
  footerYear.textContent = new Date().getFullYear().toString();
}

// Theme color definitions
const themes = {
  yellow: { primary: '#FFC72C', light: 'rgba(255, 199, 44, 0.1)' },
  emerald: { primary: '#059669', light: 'rgba(5, 150, 105, 0.15)' },
  cobalt: { primary: '#2563EB', light: 'rgba(37, 99, 235, 0.15)' },
  charcoal: { primary: '#1F2937', light: 'rgba(31, 41, 55, 0.15)' },
};

// 1. Theme Ingress Injector
function applyTheme(themeKey) {
  currentTheme = themeKey;
  const config = themes[themeKey];
  
  // Find or create override tag
  let themeStyle = document.getElementById('theme-variable-overrides');
  if (!themeStyle) {
    themeStyle = document.createElement('style');
    themeStyle.id = 'theme-variable-overrides';
    document.head.appendChild(themeStyle);
  }
  
  themeStyle.textContent = `
    :root {
      --theme-color: ${config.primary};
      --theme-color-light: ${config.light};
    }
    .dynamic-theme-bg {
      background-color: var(--theme-color) !important;
    }
    .dynamic-theme-text {
      color: var(--theme-color) !important;
    }
    .dynamic-theme-focus-border:focus {
      border-color: var(--theme-color) !important;
    }
    .dynamic-theme-hover-text:hover {
      color: var(--theme-color) !important;
    }
    .dynamic-theme-bg-light {
      background-color: var(--theme-color-light) !important;
    }
  `;

  // Update activation state on theme buttons
  const buttonsNode = ['yellow', 'emerald', 'cobalt', 'charcoal'];
  buttonsNode.forEach(key => {
    const btn = document.getElementById(`theme-${key}`);
    if (btn) {
      if (key === themeKey) {
        btn.classList.remove('grayscale');
        btn.classList.add('scale-110', 'ring-2', 'ring-[#111111]/30');
      } else {
        btn.classList.add('grayscale');
        btn.classList.remove('scale-110', 'ring-2', 'ring-[#111111]/30');
      }
    }
  });

  // Color coordinate grid components
  const overviewBadge = document.getElementById('badge-overview-color');
  if (overviewBadge) {
    if (themeKey === 'yellow') {
      overviewBadge.style.backgroundColor = 'rgba(255, 199, 44, 0.15)';
      overviewBadge.style.color = '#111111';
    } else {
      overviewBadge.style.backgroundColor = config.light;
      overviewBadge.style.color = config.primary;
    }
  }
}

// Helper template: Left intro cover card
function getIntroCardHTML() {
  return `
    <div class="h-full flex flex-col justify-between p-8 md:p-11 bg-neutral-900 text-neutral-400 relative h-full w-full min-h-[500px] md:min-h-[660px]">
      <div class="absolute inset-0 bg-radial from-neutral-800 to-neutral-900 opacity-50 pointer-events-none"></div>
      <div class="relative z-10 flex flex-col justify-between h-full flex-grow">
        <div>
          <p class="text-[9px] font-mono uppercase tracking-widest text-[#FFC72C] mb-2 font-bold dynamic-theme-text flex items-center gap-1.5">
            <span class="inline-block w-1.5 h-1.5 bg-[#FFC72C] dynamic-theme-bg rounded-full"></span>
            PORTFOLIO PROOF DOCUMENT
          </p>
          <h3 class="text-xl font-display font-bold text-white uppercase tracking-wider mb-0.5">JAMES DON</h3>
          <p class="text-[9px] font-mono text-neutral-500 uppercase">Copenhagen, Denmark &bull; Vol. I</p>
        </div>
        <div class="my-auto py-8 text-left">
          <span class="text-[8.5px] font-mono bg-white/5 py-1 px-2.5 text-neutral-300 rounded border border-white/5 block w-max uppercase tracking-wider mb-2 select-none">Print Layout Specs</span>
          <div class="space-y-1.5 font-mono text-[9px] leading-relaxed text-neutral-500">
            <div>&bull; Paper: Mohawk Superfine Eggshell 160gsm</div>
            <div>&bull; Press: Digital Indigo Multi-pass Proof</div>
            <div>&bull; Code Theme: Minimalist Accent Color Grid</div>
            <div>&bull; Grid System: 12-Column Modular Spacing</div>
          </div>
        </div>
        <div class="border-t border-neutral-800/80 pt-3 flex justify-between items-center text-[8.5px] font-mono text-neutral-500">
          <span>PORTFOLIO DIGITAL ENGRAVING</span>
          <span class="text-[#FFC72C] dynamic-theme-text font-bold uppercase tracking-wider">● Online Replica</span>
        </div>
      </div>
    </div>
  `;
}

// Helper template: Right ending colophon card
function getColophonCardHTML() {
  return `
    <div class="h-full flex flex-col justify-between p-8 md:p-11 bg-neutral-50 text-neutral-800 relative h-full w-full min-h-[500px] md:min-h-[660px] overflow-hidden">
      <div class="absolute -bottom-8 -right-8 w-24 h-24 bg-[#FFC72C]/5 rounded-full dynamic-theme-bg-light pointer-events-none"></div>
      <!-- Crop markings -->
      <div class="absolute top-4 right-4 w-4 h-4 border-t border-r border-neutral-200 pointer-events-none"></div>
      <div class="absolute bottom-4 right-4 w-4 h-4 border-b border-r border-neutral-200 pointer-events-none"></div>

      <div class="flex justify-between items-start">
        <div>
          <h4 class="text-xs font-mono font-bold uppercase tracking-widest text-[#FFC72C] dynamic-theme-text">FINE ART COLOPHON</h4>
          <p class="text-[8.5px] font-mono text-neutral-400 mt-0.5 uppercase">Made in Denmark &bull; Copenhagen</p>
        </div>
        <span class="text-[9px] font-mono text-neutral-400 select-all font-semibold uppercase">JD/PR-2026</span>
      </div>
      <div class="my-auto py-6">
        <p class="text-[11px] text-neutral-500 leading-relaxed font-sans mb-4">
          This digital publication replicas is custom optimized to preview beautiful photography grids, delicate flora still life collections, botanical shadows, and culinary arts layout with adaptive colors.
        </p>
        <!-- Horizontal grid line graphics -->
        <div class="flex gap-2 items-center">
          <div class="h-1 bg-[#FFC72C] dynamic-theme-bg flex-grow"></div>
          <div class="h-1 bg-black w-6"></div>
          <div class="h-1 bg-neutral-200 w-12"></div>
        </div>
      </div>
      <div class="flex justify-between items-end border-t border-neutral-100 pt-3">
        <div class="text-[9px] font-mono text-neutral-400 uppercase tracking-wider">
          Thank you for exploring.
        </div>
        <div class="text-[8px] font-mono text-neutral-400 uppercase">
          FINE PRINT DESIGN CO.
        </div>
      </div>
    </div>
  `;
}

// 2. Spread Config mapping
const totalSpreads = 6;

function loadSpreadContent(spreadIndex) {
  // Clear current panels
  leftPane.innerHTML = '';
  rightPane.innerHTML = '';

  // Retrieve content from templates inside #hidden-pages
  const fetchPageElement = (pIndex) => {
    const rawEl = document.querySelector(`#hidden-pages [data-page-index="${pIndex}"]`);
    if (!rawEl) return null;
    return rawEl.cloneNode(true);
  };

  // Populate left pane
  if (spreadIndex === 0) {
    // Lead page introduction
    leftPane.innerHTML = getIntroCardHTML();
    leftPane.className = "bg-neutral-900 border-b md:border-b-0 md:border-r border-black/5 min-h-[500px] md:min-h-[660px] relative transition-all duration-300 flex flex-col justify-between";
  } else {
    const lPageNum = (spreadIndex * 2) - 1;
    const lPageNode = fetchPageElement(lPageNum);
    if (lPageNode) {
      leftPane.appendChild(lPageNode);
    }
    leftPane.className = "bg-white border-b md:border-b-0 md:border-r border-black/5 min-h-[500px] md:min-h-[660px] relative transition-all duration-300 flex flex-col justify-between page-seam-left";
  }

  // Populate right pane
  if (spreadIndex === totalSpreads - 1) {
    // End colophon page
    rightPane.innerHTML = getColophonCardHTML();
  } else {
    const rPageNum = spreadIndex * 2;
    const rPageNode = fetchPageElement(rPageNum);
    if (rPageNode) {
      rightPane.appendChild(rPageNode);
    }
  }

  // Bind interactions inside newly injected nodes
  bindInjectClickTriggers();
  
  // Re-run contact form listener if active on page 9
  if (spreadIndex === totalSpreads - 1) {
    bindContactFormEvent();
  }
}

// Trigger animations and indicators
function updateNavigationState() {
  // Prev/next buttons status
  btnPrev.disabled = activeSpreadIndex === 0;
  btnNext.disabled = activeSpreadIndex === totalSpreads - 1;

  // Active pagination stats text
  if (activeSpreadIndex === 0) {
    pageNavInfo.textContent = `Cover Spread ● Page 00`;
  } else if (activeSpreadIndex === totalSpreads - 1) {
    pageNavInfo.textContent = `Contact Spread ● Page 09`;
  } else {
    const pageL = (activeSpreadIndex * 2) - 1;
    const pageR = activeSpreadIndex * 2;
    pageNavInfo.innerHTML = `Spread ${activeSpreadIndex} of 5 ● <span class="bg-neutral-200 text-neutral-800 px-1.5 py-0.5 rounded font-bold">Pages 0${pageL} & 0${pageR}</span>`;
  }

  // Update dots pagination indicator
  const dots = paginationDotsContainer.querySelectorAll('.dot-indicator');
  dots.forEach((dot, index) => {
    if (index === activeSpreadIndex) {
      dot.className = "dot-indicator w-7 h-2 bg-[#FFC72C] dynamic-theme-bg rounded-full transition-all duration-300";
    } else {
      dot.className = "dot-indicator w-2 h-2 bg-neutral-300 rounded-full hover:bg-neutral-400 transition-all duration-300 cursor-pointer";
    }
  });
}

// Move reader spreads
function navigateSpread(direction) {
  const nextTarget = activeSpreadIndex + direction;
  if (nextTarget >= 0 && nextTarget < totalSpreads) {
    activeSpreadIndex = nextTarget;
    
    // Add page transition fade
    leftPane.style.opacity = '0.4';
    rightPane.style.opacity = '0.4';
    
    setTimeout(() => {
      loadSpreadContent(activeSpreadIndex);
      updateNavigationState();
      
      leftPane.style.opacity = '1';
      rightPane.style.opacity = '1';
    }, 150);
  }
}

// Jump to specific index page (triggered from TOC, etc)
function jumpToPageIndex(pageIndex) {
  let targetSpread = 0;
  if (pageIndex === 0) {
    targetSpread = 0;
  } else if (pageIndex === 9) {
    targetSpread = totalSpreads - 1;
  } else {
    targetSpread = Math.ceil(pageIndex / 2);
  }
  
  if (currentViewMode !== 'book') {
    setViewMode('book');
  }
  
  activeSpreadIndex = targetSpread;
  loadSpreadContent(activeSpreadIndex);
  updateNavigationState();
}

// 3. Setup dynamic event bindings inside injected page content templates
function bindInjectClickTriggers() {
  // Bind TOC link clicks
  const links = document.querySelectorAll('.toc-link');
  links.forEach(item => {
    item.addEventListener('click', () => {
      const pageTargetStr = item.getAttribute('data-target-page');
      if (pageTargetStr) {
        const pageNum = parseInt(pageTargetStr, 10);
        jumpToPageIndex(pageNum);
      }
    });
  });

  // Bind Lightbox on images
  const imagesWithLightboxes = [
    { id: 'cover-photo-lightbox', title: 'James Don', desc: 'Editorial Portrait / Copenhagen Studio Portfolio Cover' },
    { id: 'about-photo-lightbox', title: 'Hello, I\'m James', desc: 'Personal Bio Shot / Sandstone Yellow Aesthetic Series' },
    { id: 'p1-main-lightbox', title: 'Dried Pampas & Botanical Stems', desc: 'Project 01 / Pampas Art Still Life Series' },
    { id: 'p1-g1-lightbox', title: 'Dried Botanical Shadow study A', desc: 'Project 01 Gallery / Plate 01A' },
    { id: 'p1-g2-lightbox', title: 'Botanical Stem details B', desc: 'Project 01 Gallery / Shade Play 01B' },
    { id: 'p2-main-lightbox', title: 'Swedish Oak Stool & Terracotta Pottery', desc: 'Project 02 / Scandinavian Interior Form' },
    { id: 'p2-g1-lightbox', title: 'Modern Pottery Studio Clay Detail', desc: 'Project 02 Gallery / Plate 02C' },
    { id: 'p2-g2-lightbox', title: 'Palm Leaf Shadow Architectural play', desc: 'Project 02 Gallery / Shade Play 02D' },
    { id: 'p3-main-lightbox', title: 'Sliced Lemon & Fresh Botanical Grapes', desc: 'Project 03 / Culinary Light play Still Life' },
    { id: 'p3-g1-lightbox', title: 'Plate arrangements food flatlay study', desc: 'Project 03 Gallery / culinary aesthetics' },
    { id: 'p3-g2-lightbox', title: 'Fine Ceramic cup shadow-play study', desc: 'Project 03 Gallery / sweet juices details' },
  ];

  imagesWithLightboxes.forEach(item => {
    const container = document.getElementById(item.id);
    if (container) {
      container.addEventListener('click', () => {
        const img = container.querySelector('img');
        if (img) {
          openLightbox(img.src, item.title, item.desc);
        }
      });
    }
  });
}

// Dynamic injection of contact form validation and feedbacks
function bindContactFormEvent() {
  const form = document.getElementById('contact-form-replica');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = document.getElementById('form-submit-btn');
    const nameVal = document.getElementById('form-name').value;
    
    if (btn) {
      btn.disabled = true;
      btn.textContent = 'Sending Message...';
      btn.style.opacity = '0.7';

      setTimeout(() => {
        // Build success card inline
        form.innerHTML = `
          <div class="bg-neutral-900 border border-[#FFC72C]/30 dynamic-theme-focus-border p-5 rounded-md text-center space-y-3 shadow-md animate-fade-in text-neutral-300">
            <div class="w-10 h-10 rounded-full bg-[#FFC72C]/10 dynamic-theme-bg-light flex items-center justify-center text-[#FFC72C] dynamic-theme-text mx-auto">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/></svg>
            </div>
            <h5 class="text-white font-display font-bold text-sm uppercase tracking-wide">Thank You, ${nameVal}!</h5>
            <p class="text-[10.5px] text-neutral-400 font-mono leading-relaxed">
              Your inquiry has been successfully transmitted. James Don's Cph Studio representative will respond within 24 working hours.
            </p>
            <div class="text-[8.5px] font-mono text-neutral-500 uppercase">INQUIRY REF: #JD-${Math.floor(100000 + Math.random() * 900000)}</div>
          </div>
        `;
      }, 1000);
    }
  });
}

// 4. Lightbox opening
function openLightbox(src, title, desc) {
  lightboxImage.src = src;
  lightboxTitle.textContent = title;
  lightboxClose.focus();

  lightboxModal.classList.remove('hidden');
  setTimeout(() => {
    lightboxModal.classList.add('opacity-100');
  }, 10);
}

function closeLightbox() {
  lightboxModal.classList.remove('opacity-100');
  setTimeout(() => {
    lightboxModal.classList.add('hidden');
  }, 300);
}

// 5. Layout View switching
function setViewMode(mode) {
  currentViewMode = mode;
  if (mode === 'grid') {
    // Hide book, show grid
    layoutBook.classList.add('opacity-0');
    setTimeout(() => {
      layoutBook.classList.add('hidden');
      layoutBook.classList.remove('opacity-0');

      layoutGrid.classList.remove('hidden');
      layoutGrid.classList.add('opacity-100');
      
      // Update toggle buttons actively
      btnGridMode.className = "px-4 py-2 rounded-lg text-xs font-semibold tracking-wide transition-all duration-200 flex items-center gap-2 bg-white text-black shadow-sm";
      btnBookMode.className = "px-4 py-2 rounded-lg text-xs font-medium tracking-wide transition-all duration-200 flex items-center gap-2 text-neutral-700 hover:text-black hover:bg-neutral-50";

      renderGridElements();
    }, 150);
  } else {
    // Hide grid, show book
    layoutGrid.classList.remove('opacity-100');
    layoutGrid.classList.add('hidden');

    layoutBook.classList.remove('hidden');
    layoutBook.classList.add('opacity-100');

    // Update toggle buttons actively
    btnBookMode.className = "px-4 py-2 rounded-lg text-xs font-semibold tracking-wide transition-all duration-200 flex items-center gap-2 bg-white text-black shadow-sm";
    btnGridMode.className = "px-4 py-2 rounded-lg text-xs font-medium tracking-wide transition-all duration-200 flex items-center gap-2 text-neutral-700 hover:text-black hover:bg-neutral-50";
    
    loadSpreadContent(activeSpreadIndex);
    updateNavigationState();
  }
}

// Build the fully detailed grid overview boards
function renderGridElements() {
  const container = document.getElementById('grid-cards-container');
  if (!container) return;

  container.innerHTML = '';

  // Return static wrappers for all 10 pages
  for (let i = 0; i <= 9; i++) {
    const cardOuter = document.createElement('div');
    cardOuter.className = "bg-white border border-black/10 shadow-sm aspect-[1/1.414] w-full max-w-sm mx-auto overflow-hidden rounded-sm relative group cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-1.5 active:scale-98 select-none";
    cardOuter.setAttribute('data-target-spread-index', i.toString());

    // Internal pane element
    const cardInner = document.createElement('div');
    cardInner.className = "w-full h-full transform scale-[0.98] origin-center transition-all";

    // Feed it with clones from templates or generate the dynamic intro/colophon covers
    if (i === 1) {
      cardInner.innerHTML = getIntroCardHTML();
    } else if (i === 9) {
      cardInner.innerHTML = getColophonCardHTML();
    } else {
      const pageIndexLookup = i === 0 ? 0 : i - 1;
      const originalNode = document.querySelector(`#hidden-pages [data-page-index="${pageIndexLookup}"]`);
      if (originalNode) {
        cardInner.innerHTML = originalNode.innerHTML;
        const maybeForm = cardInner.querySelector('form');
        if (maybeForm) {
          maybeForm.innerHTML = `
            <div class="border border-dashed border-neutral-700 p-4 font-mono text-[8px] text-center text-neutral-500 uppercase rounded">
              INTERACTIVE BUSINESS CONTACT ENVELOPE
            </div>
          `;
        }
      }
    }

    // Embed sheet numbering
    const pinBadge = document.createElement('div');
    pinBadge.className = "absolute bottom-3 right-3 bg-black/60 backdrop-blur-xs text-white text-[8px] font-mono px-1.5 py-0.5 rounded tracking-wide font-bold z-30 select-none group-hover:bg-[#FFC72C] group-hover:text-black transition-colors dynamic-theme-hover-bg dynamic-theme-hover-text";
    
    let displayTitle = '';
    if (i === 0) displayTitle = "STUDIO HEADER";
    else if (i === 1) displayTitle = "COVER PAGE";
    else if (i === 2) displayTitle = "PAGE 01 (ABOUT)";
    else if (i === 3) displayTitle = "PAGE 02 (INDEX)";
    else if (i === 4) displayTitle = "PAGE 03 (P1)";
    else if (i === 5) displayTitle = "PAGE 04 (P1 GALLERY)";
    else if (i === 6) displayTitle = "PAGE 05 (P2)";
    else if (i === 7) displayTitle = "PAGE 06 (P2 GALLERY)";
    else if (i === 8) displayTitle = "PAGE 07 (P3)";
    else if (i === 9) displayTitle = "PAGE 08 (P3 GALLERY)";
    else if (i === 10) displayTitle = "PAGE 09 (CONTACT)";
    else displayTitle = "STUDIO CLOSING";

    pinBadge.textContent = displayTitle;

    cardOuter.appendChild(cardInner);
    cardOuter.appendChild(pinBadge);
    container.appendChild(cardOuter);

    // Event on hover/click to return directly to interactive book spread mode
    cardOuter.addEventListener('click', () => {
      const mappedPageIndex = i === 0 ? 0 : i - 1;
      jumpToPageIndex(mappedPageIndex);
    });
  }
}

// 6. Setup static click event listeners and arrow navigation keys
function setupGlobalEventListeners() {
  btnPrev.addEventListener('click', () => navigateSpread(-1));
  btnNext.addEventListener('click', () => navigateSpread(1));

  btnBookMode.addEventListener('click', () => setViewMode('book'));
  btnGridMode.addEventListener('click', () => setViewMode('grid'));

  lightboxClose.addEventListener('click', closeLightbox);
  lightboxModal.addEventListener('click', (e) => {
    if (e.target === lightboxModal) closeLightbox();
  });

  const themeIds = ['yellow', 'emerald', 'cobalt', 'charcoal'];
  themeIds.forEach(id => {
    const el = document.getElementById(`theme-${id}`);
    if (el) {
      el.addEventListener('click', () => applyTheme(id));
    }
  });

  const quickContactBtn = document.getElementById('btn-quick-contact');
  if (quickContactBtn) {
    quickContactBtn.addEventListener('click', () => {
      jumpToPageIndex(9);
    });
  }

  const headerLogo = document.getElementById('header-logo-container');
  if (headerLogo) {
    headerLogo.addEventListener('click', () => {
      jumpToPageIndex(0);
    });
  }

  const btnTerms = document.getElementById('btn-terms');
  const btnPrivacy = document.getElementById('btn-privacy');
  
  if (btnTerms) {
    btnTerms.addEventListener('click', (e) => {
      e.preventDefault();
      alert("JAMES DON Photography - TERMS OF USE:\nThis website serves as an interactive portfolio proof replication of the yellow booklet. All images generated via AI Studio are available under CC0 Public Domain.");
    });
  }
  
  if (btnPrivacy) {
    btnPrivacy.addEventListener('click', (e) => {
      e.preventDefault();
      alert("JAMES DON Photography - PRIVACY POLICY:\nWe respect your digital privacy. The Contact Inquiry form runs custom simulated client-side logic only; no personal details or messages are stored on any remote cloud databases.");
    });
  }

  window.addEventListener('keydown', (e) => {
    if (currentViewMode === 'book') {
      if (e.key === 'ArrowLeft') {
        navigateSpread(-1);
      } else if (e.key === 'ArrowRight') {
        navigateSpread(1);
      }
    }
    if (e.key === 'Escape') {
      closeLightbox();
    }
  });
}

// Initialize dynamic pagination dots index 0 to 5
function initPaginationIndicators() {
  paginationDotsContainer.innerHTML = '';
  for (let i = 0; i < totalSpreads; i++) {
    const dot = document.createElement('button');
    dot.className = "dot-indicator transition-all duration-300";
    if (i === 0) {
      dot.className += " w-7 h-2 bg-[#FFC72C] dynamic-theme-bg rounded-full";
    } else {
      dot.className += " w-2 h-2 bg-neutral-300 rounded-full hover:bg-neutral-400 cursor-pointer";
    }
    
    dot.setAttribute('title', `Spread ${i + 1}`);
    dot.addEventListener('click', () => {
      activeSpreadIndex = i;
      loadSpreadContent(activeSpreadIndex);
      updateNavigationState();
    });
    
    paginationDotsContainer.appendChild(dot);
  }
}

// Global Launcher Bootstrap
function init() {
  applyTheme('yellow');
  initPaginationIndicators();
  loadSpreadContent(0);
  updateNavigationState();
  setupGlobalEventListeners();
}

window.addEventListener('DOMContentLoaded', init);
