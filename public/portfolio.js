// Projects data from Astro (set via define:vars)
const projectsData = window.portfolioProjects || [];

// State
let currentFilter = 'all';
let visibleCount = 6;
const PER_PAGE = 6;

// Get total projects from DOM attribute
function getTotalProjects() {
    const countEl = document.getElementById('projectsCount');
    if (countEl && countEl.dataset.total) {
        return parseInt(countEl.dataset.total, 10);
    }
    return document.querySelectorAll('.pf-project-card').length;
}

function filterProjects() {
    const search = document.getElementById('search').value.toLowerCase();
    const allCards = document.querySelectorAll('.pf-project-card');
    let visible = 0;

    allCards.forEach(card => {
        const title = card.querySelector('h3').textContent.toLowerCase();
        const subtitle = card.querySelector('.pf-project-subtitle')?.textContent.toLowerCase() || '';
        const desc = card.querySelector('.pf-project-description').textContent.toLowerCase();
        const techs = (card.dataset.techs || '').toLowerCase();
        const cardTechs = card.querySelector('.pf-project-techs').textContent.toLowerCase();

        const matchesSearch = !search || 
            title.includes(search) || 
            subtitle.includes(search) || 
            desc.includes(search) || 
            cardTechs.includes(search);
        
        const matchesFilter = currentFilter === 'all' || 
            techs.toLowerCase().includes(currentFilter.toLowerCase()) ||
            cardTechs.toLowerCase().includes(currentFilter.toLowerCase());

        if (matchesSearch && matchesFilter) {
            card.classList.remove('hidden');
            visible++;
        } else {
            card.classList.add('hidden');
        }
    });

    const countEl = document.getElementById('projectsCount');
    if (countEl) {
        const total = countEl.dataset.total || visible;
        countEl.textContent = `${visible} of ${total} projects`;
    }
}

function setFilter(filter) {
    currentFilter = filter;
    visibleCount = PER_PAGE;
    
    // Update active state on buttons
    document.querySelectorAll('.pf-filter-tag').forEach(tag => {
        const isActive = tag.dataset.filter === filter;
        tag.classList.toggle('active', isActive);
        tag.setAttribute('aria-pressed', isActive);
    });
    
    filterProjects();
    
    // Reset visibility based on filter
    const allCards = document.querySelectorAll('.pf-project-card');
    allCards.forEach((card, idx) => {
        if (!card.classList.contains('hidden') && idx >= visibleCount) {
            card.classList.add('hidden');
        }
    });
    
    // Update load more button
    updateLoadMoreButton();
}

function loadMoreProjects() {
    const hiddenCards = document.querySelectorAll('.pf-project-card.hidden:not(.filtered-out)');
    
    hiddenCards.forEach((card, idx) => {
        if (idx < PER_PAGE) {
            card.classList.remove('hidden');
        }
    });
    
    // Update count
    const visibleNow = document.querySelectorAll('.pf-project-card:not(.hidden)').length;
    const total = getTotalProjects();
    const countEl = document.getElementById('projectsCount');
    if (countEl) {
        countEl.textContent = `${visibleNow} of ${total} projects`;
    }
    
    updateLoadMoreButton();
}

function updateLoadMoreButton() {
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (!loadMoreBtn) return;
    
    const hiddenCards = document.querySelectorAll('.pf-project-card.hidden');
    
    if (hiddenCards.length === 0) {
        loadMoreBtn.classList.add('hidden');
    } else {
        loadMoreBtn.classList.remove('hidden');
    }
}

// Also handle search input
function initSearch() {
    const searchInput = document.getElementById('search');
    if (searchInput) {
        searchInput.addEventListener('input', filterProjects);
    }
}

// Initialize interactivity
function initProjects() {
    updateLoadMoreButton();
    initSearch();
}

// Expose functions globally for onclick handlers
window.setFilter = setFilter;
window.filterProjects = filterProjects;
window.loadMoreProjects = loadMoreProjects;

// Auto-init on DOM ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initProjects);
} else {
    initProjects();
}

// Also run after Astro client-side navigation
document.addEventListener('astro:page-load', initProjects);

// Animations - only if GSAP/Lenis are loaded
function initAnimations() {
    if (typeof window.gsap === 'undefined' || typeof window.Lenis === 'undefined') {
        return;
    }
    
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;
    
    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    
    const lenis = new window.Lenis({
        duration: 1.4,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    gsap.registerPlugin(ScrollTrigger);
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);

    gsap.from('.pf-profile', { opacity: 0, y: 30, duration: 1, ease: 'power3.out' });
    gsap.from('.pf-tech-badge', { scrollTrigger: { trigger: '.pf-tech', start: 'top 70%' }, opacity: 0, scale: 0.8, stagger: 0.05, duration: 0.6, ease: 'back.out(1.7)' });
    gsap.from('.pf-project-card', { scrollTrigger: { trigger: '.pf-projects-grid', start: 'top 70%' }, opacity: 0, y: 40, stagger: 0.1, duration: 0.7, ease: 'power3.out' });
    gsap.from('.pf-contact', { scrollTrigger: { trigger: '.pf-contact', start: 'top 70%' }, opacity: 0, y: 40, duration: 0.8, ease: 'power3.out' });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAnimations);
} else {
    initAnimations();
}

document.addEventListener('astro:page-load', initAnimations);