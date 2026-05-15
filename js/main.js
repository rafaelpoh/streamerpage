import { createElement, updateTheme, getRandomItem } from './utils.js';

let appData = null;

// Initialization
async function init() {
    try {
        const response = await fetch('./config.json');
        if (!response.ok) throw new Error("Failed to load config.json");
        appData = await response.json();

        setupThemeControls();
        setupNavigation();
        setupMobileMenu();
        renderProfileInfo();
        renderGallery();
        startMockChat();

    } catch (error) {
        console.error("Error initializing StreamerHub:", error);
    }
}

// Set up event listeners for theme pickers
function setupThemeControls() {
    const bgColorPicker = document.getElementById('bgColorPicker');
    const textColorPicker = document.getElementById('textColorPicker');

    // Initialize inputs with values from JSON
    bgColorPicker.value = appData.theme.backgroundColor;
    textColorPicker.value = appData.theme.textColor;
    
    // Apply initial themes
    updateTheme('--bg-color', appData.theme.backgroundColor);
    updateTheme('--text-color', appData.theme.textColor);

    // Event Delegation para controles de tema
    // Como os controles estão num contêiner específico, podemos delegar
    const themeControlsContainer = document.querySelector('.theme-controls');
    themeControlsContainer.addEventListener('input', (e) => {
        if (e.target.id === 'bgColorPicker') {
            updateTheme('--bg-color', e.target.value);
        } else if (e.target.id === 'textColorPicker') {
            updateTheme('--text-color', e.target.value);
        }
    });
}

// Setup SPA Navigation using Event Delegation
function setupNavigation() {
    const navMenu = document.getElementById('mainNav');
    
    navMenu.addEventListener('click', (e) => {
        // Find if a link was clicked
        const link = e.target.closest('a[data-view]');
        if (!link) return;
        
        e.preventDefault(); // Prevent URL change/jump
        
        const targetView = link.getAttribute('data-view');
        navigateTo(targetView);
        
        // Update active class on nav
        navMenu.querySelectorAll('a').forEach(a => a.classList.remove('active'));
        link.classList.add('active');

        // Close mobile menu if open
        closeMobileMenu();
    });
}

// Mobile Menu Toggle Logic
function setupMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('mainNav');
    const menuOverlay = document.getElementById('menuOverlay');

    const toggleMenu = () => {
        const isOpen = menuToggle.classList.toggle('active');
        navMenu.classList.toggle('active', isOpen);
        menuOverlay.classList.toggle('active', isOpen);
        document.body.style.overflow = isOpen ? 'hidden' : '';
    };

    menuToggle.addEventListener('click', toggleMenu);
    menuOverlay.addEventListener('click', toggleMenu);
}

function closeMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('mainNav');
    const menuOverlay = document.getElementById('menuOverlay');

    menuToggle.classList.remove('active');
    navMenu.classList.remove('active');
    menuOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

// Switch between views
function navigateTo(viewId) {
    const allViews = document.querySelectorAll('.view-section');
    allViews.forEach(view => view.classList.add('hidden'));
    
    const targetEl = document.getElementById(`view-${viewId}`);
    if (targetEl) {
        targetEl.classList.remove('hidden');
    }
    
    // Toggle layout mode: if not home, give right side more space
    const appContainer = document.getElementById('appContainer');
    if (viewId === 'home') {
        appContainer.classList.remove('content-mode');
    } else {
        appContainer.classList.add('content-mode');
    }
}

// Populate the profile and player info without innerHTML
function renderProfileInfo() {
    document.getElementById('streamerName').textContent = appData.profile.name;
    document.getElementById('bioText').textContent = appData.profile.bio;
    document.getElementById('avatar').src = appData.profile.avatar;
    
    document.getElementById('streamTitle').textContent = appData.live.title;
    
    // Set YouTube iframe src dynamically (muted autoplay for better UX)
    const ytUrl = `https://www.youtube.com/embed/${appData.live.youtubeId}?autoplay=1&mute=1`;
    document.getElementById('youtubePlayer').src = ytUrl;
}

// Render video gallery securely
function renderGallery() {
    const galleryContainer = document.getElementById('videoGallery');
    
    // Using DocumentFragment for performance when appending multiple elements
    const fragment = document.createDocumentFragment();

    appData.videos.forEach(video => {
        const titleEl = createElement('div', { className: 'video-title', textContent: video.title });
        const thumbEl = createElement('img', { className: 'video-thumb', src: video.thumbnail, alt: video.title });
        const card = createElement('div', { className: 'video-card' }, [thumbEl, titleEl]);
        
        fragment.appendChild(card);
    });

    galleryContainer.appendChild(fragment);
}

// Simulate an active chat loop
function startMockChat() {
    const chatContainer = document.getElementById('chatMessages');
    const chatMessagesList = appData.mockChat;
    
    // Intent: To create a lively feel for the portfolio piece, we inject messages on a timer.
    setInterval(() => {
        const msgData = getRandomItem(chatMessagesList);
        
        const userSpan = createElement('span', { className: 'chat-user', textContent: `${msgData.user}:` });
        const textSpan = createElement('span', { textContent: msgData.message });
        const msgDiv = createElement('div', { className: 'chat-msg' }, [userSpan, textSpan]);
        
        chatContainer.appendChild(msgDiv);
        
        // Auto-scroll
        chatContainer.scrollTop = chatContainer.scrollHeight;
    }, 2500);
}

// Start the app when DOM is ready
document.addEventListener('DOMContentLoaded', init);
