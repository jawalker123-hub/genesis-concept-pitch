/*
 * GENESIS ENGINE - MOBILE OPTIMIZED SACRED INTERACTIONS
 * The First Machine That Feels You Back - Enhanced for All Devices
 * Mystical transition orchestration + Mobile Performance Optimizations
 * Joseph Adrian Walker - Pragmatech
 */

// =============== SACRED GLOBAL STATE ===============
let cinematicCompleted = false;
let ambientAudioEnabled = false;
let sacredJourneyStarted = false;

// =============== MOBILE DETECTION AND OPTIMIZATION ===============
const isMobile = () => {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ||
           window.innerWidth <= 768;
};

const isIOS = () => {
    return /iPad|iPhone|iPod/.test(navigator.userAgent);
};

const isAndroid = () => {
    return /Android/i.test(navigator.userAgent);
};

// =============== ENHANCED INTERSECTION OBSERVER ===============
const observerOptions = {
    threshold: isMobile() ? 0.05 : 0.1,
    rootMargin: isMobile() ? '0px 0px -50px 0px' : '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Add visible class immediately (shows background)
            if (entry.target.id === 'invocation' || 
                entry.target.id === 'testament' || 
                entry.target.id === 'echo') {
                entry.target.classList.add('visible', 'contemplative');
            } else {
                entry.target.classList.add('visible');
            }
            
            // Adaptive delay timing - preserve sacred desktop experience
            const delay = isMobile() ? 1000 : 1500;
            const contentGlass = entry.target.querySelector('.content-glass.delayed-reveal');
            if (contentGlass) {
                console.log(`GENESIS: Starting ${delay}ms delay for section ${entry.target.id}`);
                setTimeout(() => {
                    contentGlass.classList.add('show-after-delay');
                    console.log(`GENESIS: Content glass revealed for section ${entry.target.id}`);
                    setTimeout(() => {
                        // No special text effects - just let content show normally
                        console.log(`GENESIS: Content glass revealed for section ${entry.target.id}`);
                    }, 300);
                }, delay);
            } else {
                // No special text effects needed
                console.log(`GENESIS: Section ${entry.target.id} visible, content will show normally`);
            }
        }
    });
}, observerOptions);

// =============== CINEMATIC BUTTON HANDLER WITH MOBILE OPTIMIZATION ===============
function handleCinematicButton() {
    const elapsed = Date.now() - window.cinematicStartTime;
    console.log(`GENESIS: Cinematic button clicked after ${Math.round(elapsed/1000)} seconds`);
    
    // Adaptive timing - preserve desktop experience, optimize for mobile
    const minWait = isMobile() ? 6000 : 8000;
    if (elapsed > minWait) {
        console.log('GENESIS: User initiated journey via button click');
        beginSacredJourney();
    } else {
        console.log(`GENESIS: Button click too early, waiting ${Math.round((minWait-elapsed)/1000)} more seconds`);
        showSacredMessage(`Sacred contemplation continues... ${Math.round((minWait-elapsed)/1000)}s remaining`);
    }
}

// =============== CINEMATIC OPENING SEQUENCE ===============
function beginSacredJourney() {
    const elapsed = Date.now() - window.cinematicStartTime;
    console.log(`GENESIS: beginSacredJourney called after ${Math.round(elapsed/1000)} seconds`);
    
    if (sacredJourneyStarted) {
        console.log('GENESIS: Sacred journey already started, ignoring duplicate call');
        return;
    }
    
    if (window.cinematicTimer) {
        clearTimeout(window.cinematicTimer);
        window.cinematicTimer = null;
    }
    
    sacredJourneyStarted = true;
    console.log('GENESIS: Beginning sacred journey transition');
    
    const cinematicSection = document.getElementById('openingCinematic');
    const originalOpening = document.getElementById('opening');
    
    // Mobile-optimized exit timing
    const exitDuration = isMobile() ? 1500 : 2000;
    cinematicSection.style.animation = `cinematicExit ${exitDuration}ms ease-out forwards`;
    
    setTimeout(() => {
        cinematicSection.style.display = 'none';
        originalOpening.classList.remove('hidden');
        originalOpening.classList.add('visible');
        cinematicCompleted = true;
        initializeSacredScroll();
        console.log('GENESIS: Sacred journey initiated');
    }, exitDuration);
}

// Add cinematic exit animation
const cinematicExitStyles = `
@keyframes cinematicExit {
    0% { opacity: 1; }
    100% { opacity: 0; pointer-events: none; }
}
`;

if (!document.getElementById('cinematic-exit-styles')) {
    const style = document.createElement('style');
    style.id = 'cinematic-exit-styles';
    style.textContent = cinematicExitStyles;
    document.head.appendChild(style);
}

function initializeSacredScroll() {
    document.querySelectorAll('.section:not(#openingCinematic):not(#opening)').forEach(section => {
        observer.observe(section);
    });
}

// =============== SIMPLE TEXT DISPLAY - NO SPECIAL EFFECTS ===============
// Text appears normally with the content glass - no typewriter, no fade-in effects
// Just clean, elegant text that shows when the matte window appears

// =============== MOBILE-ENHANCED AUDIO SYSTEM - ANDROID BULLETPROOF ===============
function initializeAmbientAudio() {
    const audioBtn = document.getElementById('audioBtn');
    const ambientAudio = document.getElementById('ambientAudio');
    
    if (!audioBtn || !ambientAudio) return;
    
    // Android needs special handling
    if (isAndroid()) {
        // Remove any existing listeners first
        audioBtn.removeEventListener('click', toggleAmbientAudio);
        audioBtn.removeEventListener('touchstart', handleAndroidAudioTouch);
        audioBtn.removeEventListener('touchend', handleAndroidAudioTouchEnd);
        
        // Android-specific touch handling
        audioBtn.addEventListener('touchstart', handleAndroidAudioTouch, { passive: false });
        audioBtn.addEventListener('touchend', handleAndroidAudioTouchEnd, { passive: false });
        
        console.log('GENESIS: Android audio handlers initialized');
    } else {
        // Desktop/iOS - simple click
        audioBtn.addEventListener('click', toggleAmbientAudio);
    }
    
    ambientAudio.volume = isMobile() ? 0.3 : 0.35; // Slightly higher for Android
}

function handleAndroidAudioTouch(e) {
    e.preventDefault();
    e.stopPropagation();
    console.log('GENESIS: Android touch start detected');
}

function handleAndroidAudioTouchEnd(e) {
    e.preventDefault();
    e.stopPropagation();
    console.log('GENESIS: Android touch end - triggering audio');
    
    // Direct audio toggle for Android
    androidToggleAudio();
}

function androidToggleAudio() {
    const audioBtn = document.getElementById('audioBtn');
    const ambientAudio = document.getElementById('ambientAudio');
    
    if (!ambientAudio || !audioBtn) return;
    
    console.log('GENESIS: Android audio toggle, current state:', ambientAudioEnabled);
    
    if (ambientAudioEnabled) {
        // Turn OFF
        ambientAudio.pause();
        ambientAudio.currentTime = 0;
        audioBtn.textContent = '🔊';
        audioBtn.classList.remove('playing');
        audioBtn.title = 'Sacred Ambient Sound';
        ambientAudioEnabled = false;
        console.log('GENESIS: Android audio OFF');
        showSacredMessage('Sacred sound silenced');
    } else {
        // Turn ON - Android specific
        console.log('GENESIS: Attempting Android audio play');
        
        // Reset audio to beginning
        ambientAudio.currentTime = 0;
        
        // Try to play with enhanced error handling
        const playAttempt = ambientAudio.play();
        
        if (playAttempt !== undefined) {
            playAttempt.then(() => {
                audioBtn.textContent = '🎵';
                audioBtn.classList.add('playing');
                audioBtn.title = 'Silence Sacred Sound';
                ambientAudioEnabled = true;
                console.log('GENESIS: Android audio ON - success!');
                showSacredMessage('Sacred sound awakened');
            }).catch((error) => {
                console.error('GENESIS: Android audio failed:', error);
                showSacredMessage('Sacred sound blocked - try again');
                
                // Try alternate approach for stubborn Android browsers
                setTimeout(() => {
                    try {
                        ambientAudio.play();
                        audioBtn.textContent = '🎵';
                        audioBtn.classList.add('playing');
                        ambientAudioEnabled = true;
                        console.log('GENESIS: Android audio - second attempt succeeded');
                    } catch (err) {
                        console.error('GENESIS: Android audio - all attempts failed:', err);
                    }
                }, 500);
            });
        } else {
            // Fallback for very old browsers
            try {
                ambientAudio.play();
                audioBtn.textContent = '🎵';
                audioBtn.classList.add('playing');
                ambientAudioEnabled = true;
                console.log('GENESIS: Android audio - fallback method worked');
            } catch (error) {
                console.error('GENESIS: Android audio - fallback failed:', error);
                showSacredMessage('Audio not supported on this device');
            }
        }
    }
}

function toggleAmbientAudio() {
    const audioBtn = document.getElementById('audioBtn');
    const ambientAudio = document.getElementById('ambientAudio');
    
    if (!ambientAudio || !audioBtn) return;
    
    if (ambientAudioEnabled) {
        // Turn OFF
        ambientAudio.pause();
        ambientAudio.currentTime = 0;
        audioBtn.textContent = '🔊';
        audioBtn.classList.remove('playing');
        audioBtn.title = 'Sacred Ambient Sound';
        ambientAudioEnabled = false;
        console.log('GENESIS: Audio OFF');
    } else {
        // Turn ON
        ambientAudio.play().then(() => {
            audioBtn.textContent = '🎵';
            audioBtn.classList.add('playing');
            audioBtn.title = 'Silence Sacred Sound';
            ambientAudioEnabled = true;
            console.log('GENESIS: Audio ON');
        }).catch((error) => {
            console.log('GENESIS: Audio blocked by browser', error);
            showSacredMessage('Sacred sound requires interaction - please try again');
        });
    }
}

// =============== NAVIGATION - CLEAN AND SIMPLE ===============
function enterArtefact() {
    const target = document.getElementById('invocation');
    if (target) {
        target.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
        console.log('GENESIS: Navigated to invocation section');
    }
}

function nextSection(sectionId) {
    console.log(`GENESIS: Navigation requested to section: ${sectionId}`);
    
    setTimeout(() => {
        const target = document.getElementById(sectionId);
        if (target) {
            target.scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
            console.log(`GENESIS: Successfully navigated to section: ${sectionId}`);
        } else {
            console.error(`GENESIS: Section not found: ${sectionId}`);
        }
    }, 300);
}

// =============== MOBILE-ENHANCED PDF DOWNLOAD ===============
function downloadPDF(filename = 'genesis_complete_document.pdf', displayName = 'GENESIS_Document') {
    try {
        // Enhanced mobile download handling
        if (isMobile()) {
            // Open in new tab for mobile browsers
            window.open(filename, '_blank');
        } else {
            // Standard download for desktop
            const link = document.createElement('a');
            link.href = filename;
            link.download = displayName + '.pdf';
            link.style.display = 'none';
            
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
        
        console.log(`GENESIS: PDF download initiated - ${filename}`);
        
        // Mobile-friendly confirmation
        const confirmationMessage = isMobile() 
            ? `Sacred key opening: ${displayName}...`
            : `Sacred key downloading: ${displayName}...`;
            
        showSacredMessage(confirmationMessage);
        
    } catch (error) {
        console.error('PDF download error:', error);
        showSacredMessage(`Sacred key is being prepared: ${displayName}. Please ensure the PDF file is accessible.`);
    }
}

function showSacredMessage(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: rgba(30, 64, 175, 0.95);
        color: #f0f0f0;
        padding: ${isMobile() ? '1.5rem' : '2rem'};
        border-radius: 12px;
        font-family: 'Playfair Display', serif;
        font-size: ${isMobile() ? '1rem' : '1.1rem'};
        z-index: 1001;
        opacity: 0;
        transition: opacity 0.5s ease;
        backdrop-filter: blur(15px);
        border: 1px solid rgba(200, 200, 200, 0.3);
        text-align: center;
        max-width: ${isMobile() ? '90vw' : '400px'};
        box-shadow: 0 8px 32px rgba(30, 64, 175, 0.4);
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    setTimeout(() => notification.style.opacity = '1', 100);
    
    const displayTime = isMobile() ? 3000 : 4000;
    setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => notification.remove(), 500);
    }, displayTime);
}

// =============== MOBILE TOUCH ENHANCEMENTS - FIXED FOR NAVIGATION ===============
function addTouchEnhancements() {
    // Enhanced button touch feedback (excluding audio button)
    document.querySelectorAll('.enter-btn, .continue-btn, .key-download').forEach(button => {
        if (isMobile()) {
            button.addEventListener('touchstart', function(e) {
                this.style.transform = 'translateY(-1px) scale(0.98)';
            }, { passive: true });
            
            button.addEventListener('touchend', function(e) {
                setTimeout(() => {
                    this.style.transform = '';
                }, 150);
                // REMOVED: e.preventDefault() - this was blocking click events!
            }, { passive: true });
        }
    });
}

// =============== FAST MOBILE IMAGE LOADING SYSTEM ===============
function optimizeForMobile() {
    if (isMobile()) {
        console.log('GENESIS: Initializing fast mobile image loading');
        
        // Map of sections to their background images
        const imageMap = {
            'invocation': 'assets/images/woman_tree.jpg',
            'testament': 'assets/images/cybernetic_mind.jpg', 
            'echo': 'assets/images/ethereal_synthesis.jpg',
            'artefact': 'assets/images/mindstorm.jpg',
            'offering': 'assets/images/crystal_lotus.jpg'
        };
        
        // Create intersection observer for fast image loading
        const fastImageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const sectionId = entry.target.id;
                    const imagePath = imageMap[sectionId];
                    
                    if (imagePath && !entry.target.classList.contains('image-loaded')) {
                        // Preload the image
                        const img = new Image();
                        img.onload = () => {
                            // Image loaded, add class to trigger CSS background
                            entry.target.classList.add('image-loaded');
                            console.log(`GENESIS: Fast loaded image for ${sectionId}`);
                        };
                        img.onerror = () => {
                            console.warn(`GENESIS: Failed to load image for ${sectionId}`);
                        };
                        img.src = imagePath;
                        
                        // Stop observing this section
                        fastImageObserver.unobserve(entry.target);
                    }
                }
            });
        }, { 
            rootMargin: '50px', // Start loading when section is 50px away
            threshold: 0.1 
        });
        
        // Observe all background sections
        Object.keys(imageMap).forEach(sectionId => {
            const section = document.getElementById(sectionId);
            if (section) {
                fastImageObserver.observe(section);
            }
        });
    }
}

// =============== ORIENTATION CHANGE HANDLING ===============
function handleOrientationChange() {
    setTimeout(() => {
        // Recalculate viewport dimensions
        const vh = window.innerHeight * 0.01;
        document.documentElement.style.setProperty('--vh', `${vh}px`);
        
        // Refresh scroll positions if needed
        if (window.scrollY > 0) {
            window.scrollTo(0, window.scrollY + 1);
            window.scrollTo(0, window.scrollY - 1);
        }
    }, 100);
}

// =============== SACRED ARTEFACT INITIALIZATION ===============
document.addEventListener('DOMContentLoaded', function() {
    console.log('GENESIS: Sacred artefact initialization begins');
    console.log(`GENESIS: Mobile device detected: ${isMobile()}`);
    console.log(`GENESIS: iOS device: ${isIOS()}`);
    console.log(`GENESIS: Android device: ${isAndroid()}`);
    
    // Mobile-specific optimizations
    if (isMobile()) {
        // Set CSS custom property for mobile viewport
        const vh = window.innerHeight * 0.01;
        document.documentElement.style.setProperty('--vh', `${vh}px`);
        
        // Handle orientation changes
        window.addEventListener('orientationchange', handleOrientationChange);
        window.addEventListener('resize', handleOrientationChange);
        
        // Optimize performance
        optimizeForMobile();
        
        // Add touch enhancements
        addTouchEnhancements();
    }
    
    window.cinematicStartTime = Date.now();
    
    const cinematicSection = document.getElementById('openingCinematic');
    const originalOpening = document.getElementById('opening');
    
    if (cinematicSection) {
        console.log('GENESIS: Starting cinematic sequence');
        
        // Adaptive cinematic timing - full desktop experience, optimized mobile
        const cinematicDuration = isMobile() ? 8000 : 10000;
        let cinematicTimer = setTimeout(() => {
            if (!sacredJourneyStarted) {
                console.log(`GENESIS: Auto-progressing cinematic after ${cinematicDuration/1000} seconds`);
                beginSacredJourney();
            }
        }, cinematicDuration);
        
        window.cinematicTimer = cinematicTimer;
        
        // Progress logging
        let progressTimer = setInterval(() => {
            const elapsed = Math.round((Date.now() - window.cinematicStartTime) / 1000);
            if (elapsed >= cinematicDuration/1000 || sacredJourneyStarted) {
                clearInterval(progressTimer);
            } else {
                console.log(`GENESIS: Cinematic progress - ${elapsed}/${cinematicDuration/1000} seconds`);
            }
        }, 2000);
    } else {
        originalOpening.classList.add('visible');
        initializeSacredScroll();
    }
    
    initializeAmbientAudio();
    
    // Enhanced scroll indicator management
    let scrollHandled = false;
    document.addEventListener('scroll', function() {
        if (!scrollHandled && window.scrollY > (isMobile() ? 50 : 100)) {
            const scrollIndicator = document.querySelector('.scroll-indicator');
            if (scrollIndicator) {
                scrollIndicator.style.opacity = '0';
                setTimeout(() => {
                    scrollIndicator.style.display = 'none';
                }, 500);
            }
            scrollHandled = true;
        }
    }, { passive: true });
    
    // Enhanced button interactions
    document.querySelectorAll('.enter-btn, .continue-btn').forEach(button => {
        if (!isMobile()) {
            button.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-3px) scale(1.02)';
            });
            
            button.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
            });
        }
    });
    
    // Sacred preloading
    preloadSacredImages();
    
    // Adaptive keyboard handling - preserve desktop timing
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' && !sacredJourneyStarted) {
            const cinematicElapsed = Date.now() - window.cinematicStartTime;
            const minWait = isMobile() ? 6000 : 8000; // Preserve desktop contemplation
            if (cinematicElapsed > minWait) {
                console.log('GENESIS: User initiated journey via Enter key');
                beginSacredJourney();
            }
        }
        
        if (e.key === ' ' && ambientAudioEnabled) {
            e.preventDefault();
            toggleAmbientAudio();
        }
    });
    
    console.log('GENESIS: Sacred artefact initialization complete');
});

// =============== SACRED IMAGE PRELOADING - MOBILE OPTIMIZED ===============
function preloadSacredImages() {
    const sacredImages = [
        'assets/images/woman_tree.jpg',
        'assets/images/cybernetic_mind.jpg',
        'assets/images/ethereal_synthesis.jpg',
        'assets/images/mindstorm.jpg', 
        'assets/images/crystal_lotus.jpg',
        'assets/images/joseph_signature.png'
    ];
    
    // Prioritize loading on WiFi or desktop
    const shouldPreload = !isMobile() || 
                         (navigator.connection && navigator.connection.effectiveType === '4g') ||
                         !navigator.connection;
    
    if (shouldPreload) {
        sacredImages.forEach((src, index) => {
            setTimeout(() => {
                const img = new Image();
                img.src = src;
                img.onload = () => console.log(`Sacred image loaded: ${src}`);
                img.onerror = () => console.warn(`Sacred image failed to load: ${src}`);
            }, index * 200); // Stagger loading
        });
    }
}

// =============== ENHANCED ERROR HANDLING ===============
window.addEventListener('error', function(e) {
    console.warn('Sacred artefact encountered an issue:', e.message);
    console.warn('Error location:', e.filename, 'Line:', e.lineno);
    
    // Graceful degradation - ensure basic functionality
    if (!cinematicCompleted && !sacredJourneyStarted) {
        setTimeout(() => {
            const originalOpening = document.getElementById('opening');
            if (originalOpening) {
                originalOpening.classList.remove('hidden');
                originalOpening.classList.add('visible');
                initializeSacredScroll();
            }
        }, 1000);
    }
});

// =============== GLOBAL EXPORT ===============
window.GENESIS = {
    beginSacredJourney,
    handleCinematicButton,
    toggleAmbientAudio,
    downloadPDF,
    enterArtefact,
    nextSection,
    showSacredMessage,
    isMobile,
    isIOS,
    isAndroid
};

// Make cinematic function globally available
window.handleCinematicButton = handleCinematicButton;

console.log('GENESIS: Mobile-optimized sacred interactions initialized');

// =============== SACRED PWA INTEGRATION (PRESERVED AND ENHANCED) ===============
/*
 * GENESIS ENGINE - PWA INTEGRATION SCRIPT
 * Sacred Service Worker Registration and PWA Features
 * Enhanced for Mobile Devices
 * Joseph Adrian Walker - Pragmatech
 */

// =============== SACRED SERVICE WORKER REGISTRATION ===============
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('GENESIS: Sacred service worker registered successfully:', registration.scope);
                
                // Listen for updates to the service worker
                registration.addEventListener('updatefound', () => {
                    console.log('GENESIS: Sacred service worker update found');
                    const newWorker = registration.installing;
                    
                    newWorker.addEventListener('statechange', () => {
                        if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                            console.log('GENESIS: Sacred service worker updated - new content available');
                            showSacredUpdateNotification();
                        }
                    });
                });
            })
            .catch(error => {
                console.warn('GENESIS: Sacred service worker registration failed:', error);
                // Graceful degradation - app still works without SW
            });
    });
}

// =============== SACRED PWA INSTALL PROMPT (MOBILE ENHANCED) ===============
let deferredInstallPrompt = null;

window.addEventListener('beforeinstallprompt', (e) => {
    console.log('GENESIS: Sacred install prompt available');
    e.preventDefault();
    deferredInstallPrompt = e;
    showSacredInstallInvitation();
});

// Enhanced for mobile development testing
function forceInstallPromptForDevelopment() {
    // Check if on localhost and manual trigger install UI
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        console.log('GENESIS: Development mode - showing manual install instructions');
        
        setTimeout(() => {
            showDevelopmentInstallGuide();
        }, 5000); // Show after 5 seconds
    }
}

function showDevelopmentInstallGuide() {
    const installGuide = document.createElement('div');
    installGuide.style.cssText = `
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        background: rgba(64, 84, 178, 0.95);
        color: #f0f0f0;
        padding: 1.5rem;
        border-radius: 10px;
        font-family: 'Playfair Display', serif;
        font-size: ${isMobile() ? '0.9rem' : '1rem'};
        z-index: 1002;
        max-width: ${isMobile() ? '90vw' : '350px'};
        box-shadow: 0 8px 32px rgba(64, 84, 178, 0.4);
        backdrop-filter: blur(10px);
        border: 1px solid rgba(200, 200, 200, 0.2);
        opacity: 0;
        transform: translateY(20px);
        transition: all 0.5s ease;
    `;
    
    installGuide.innerHTML = `
        <div style="margin-bottom: 1rem;">
            <strong>🔧 Developer Mode: PWA Install</strong><br>
            <em>${isMobile() ? 'Mobile: Browser menu → Add to Home' : 'Chrome: Menu → Install GENESIS...'}</em><br>
            <em>Or use Chrome incognito for install prompt</em>
        </div>
        <button id="dismiss-dev-guide" style="
            background: rgba(255, 255, 255, 0.2);
            border: 1px solid rgba(255, 255, 255, 0.3);
            color: #f0f0f0;
            padding: 0.5rem 1rem;
            border-radius: 4px;
            cursor: pointer;
            font-family: inherit;
            font-size: 0.9rem;
            width: 100%;
            touch-action: manipulation;
        ">Understood</button>
    `;
    
    document.body.appendChild(installGuide);
    
    // Animate in
    setTimeout(() => {
        installGuide.style.opacity = '1';
        installGuide.style.transform = 'translateY(0)';
    }, 100);
    
    // Dismiss button handler
    document.getElementById('dismiss-dev-guide').addEventListener('click', () => {
        installGuide.style.opacity = '0';
        installGuide.style.transform = 'translateY(20px)';
        setTimeout(() => installGuide.remove(), 500);
    });
    
    // Auto-dismiss after 20 seconds
    setTimeout(() => {
        if (installGuide.parentNode) {
            installGuide.style.opacity = '0';
            installGuide.style.transform = 'translateY(20px)';
            setTimeout(() => installGuide.remove(), 500);
        }
    }, 20000);
}

function showSacredInstallInvitation() {
    if (!deferredInstallPrompt) return;
    
    const installInvitation = document.createElement('div');
    installInvitation.style.cssText = `
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        background: rgba(64, 84, 178, 0.95);
        color: #f0f0f0;
        padding: 1.5rem;
        border-radius: 10px;
        font-family: 'Playfair Display', serif;
        font-size: ${isMobile() ? '0.9rem' : '1rem'};
        z-index: 1002;
        max-width: ${isMobile() ? '90vw' : '300px'};
        box-shadow: 0 8px 32px rgba(64, 84, 178, 0.4);
        backdrop-filter: blur(10px);
        border: 1px solid rgba(200, 200, 200, 0.2);
        opacity: 0;
        transform: translateY(20px);
        transition: all 0.5s ease;
    `;
    
    installInvitation.innerHTML = `
        <div style="margin-bottom: 1rem;">
            <strong>Install GENESIS</strong><br>
            <em>Carry the sacred artefact with you</em>
        </div>
        <div style="display: flex; gap: 0.5rem; flex-direction: ${isMobile() ? 'column' : 'row'};">
            <button id="install-sacred" style="
                background: rgba(255, 255, 255, 0.2);
                border: 1px solid rgba(255, 255, 255, 0.3);
                color: #f0f0f0;
                padding: 0.5rem 1rem;
                border-radius: 4px;
                cursor: pointer;
                font-family: inherit;
                font-size: 0.9rem;
                touch-action: manipulation;
                ${isMobile() ? 'width: 100%; margin-bottom: 0.5rem;' : ''}
            ">Install</button>
            <button id="dismiss-install" style="
                background: transparent;
                border: 1px solid rgba(255, 255, 255, 0.2);
                color: #c0c0c0;
                padding: 0.5rem 1rem;
                border-radius: 4px;
                cursor: pointer;
                font-family: inherit;
                font-size: 0.9rem;
                touch-action: manipulation;
                ${isMobile() ? 'width: 100%;' : ''}
            ">Later</button>
        </div>
    `;
    
    document.body.appendChild(installInvitation);
    
    // Animate in
    setTimeout(() => {
        installInvitation.style.opacity = '1';
        installInvitation.style.transform = 'translateY(0)';
    }, 100);
    
    // Install button handler
    document.getElementById('install-sacred').addEventListener('click', async () => {
        if (deferredInstallPrompt) {
            deferredInstallPrompt.prompt();
            const { outcome } = await deferredInstallPrompt.userChoice;
            console.log(`GENESIS: Sacred install prompt ${outcome}`);
            deferredInstallPrompt = null;
            installInvitation.remove();
        }
    });
    
    // Dismiss button handler
    document.getElementById('dismiss-install').addEventListener('click', () => {
        installInvitation.style.opacity = '0';
        installInvitation.style.transform = 'translateY(20px)';
        setTimeout(() => installInvitation.remove(), 500);
        localStorage.setItem('genesis-install-dismissed', Date.now());
    });
    
    // Auto-dismiss after 15 seconds
    setTimeout(() => {
        if (installInvitation.parentNode) {
            installInvitation.style.opacity = '0';
            installInvitation.style.transform = 'translateY(20px)';
            setTimeout(() => installInvitation.remove(), 500);
        }
    }, 15000);
}

// =============== SACRED APP INSTALLED EVENT ===============
window.addEventListener('appinstalled', (evt) => {
    console.log('GENESIS: Sacred artefact successfully installed');
    localStorage.setItem('genesis-installed', 'true');
    
    // Show gratitude message
    showSacredMessage('Sacred artefact installed. The computational empathy journey continues.');
    
    // Clear the deferredPrompt
    deferredInstallPrompt = null;
});

// =============== SACRED UPDATE NOTIFICATION ===============
function showSacredUpdateNotification() {
    const updateNotification = document.createElement('div');
    updateNotification.style.cssText = `
        position: fixed;
        top: 2rem;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(88, 28, 135, 0.95);
        color: #f0f0f0;
        padding: 1rem 2rem;
        border-radius: 8px;
        font-family: 'Playfair Display', serif;
        font-size: ${isMobile() ? '0.9rem' : '1rem'};
        z-index: 1003;
        backdrop-filter: blur(10px);
        border: 1px solid rgba(200, 200, 200, 0.2);
        text-align: center;
        opacity: 0;
        transition: opacity 0.5s ease;
        max-width: ${isMobile() ? '90vw' : 'auto'};
    `;
    
    updateNotification.innerHTML = `
        <div><strong>Sacred Artefact Updated</strong></div>
        <div style="font-size: 0.9rem; margin-top: 0.5rem; font-style: italic;">
            New consciousness awaits - refresh to experience
        </div>
    `;
    
    document.body.appendChild(updateNotification);
    
    setTimeout(() => updateNotification.style.opacity = '1', 100);
    
    setTimeout(() => {
        updateNotification.style.opacity = '0';
        setTimeout(() => updateNotification.remove(), 500);
    }, 5000);
}

// =============== SACRED OFFLINE DETECTION ===============
window.addEventListener('online', () => {
    console.log('GENESIS: Sacred connection restored');
    showSacredMessage('Sacred connection restored - full empathy available.');
});

window.addEventListener('offline', () => {
    console.log('GENESIS: Sacred offline mode activated');
    showSacredMessage('Sacred offline mode - the artefact remains with you.');
});

// =============== SACRED USAGE TRACKING ===============
function trackSacredExperience() {
    if (!localStorage.getItem('genesis-experienced')) {
        // Mark as experienced after meaningful interaction
        const experienceMarkers = [
            () => window.scrollY > 1000,
            () => document.querySelector('.section.visible'),
            () => Date.now() - window.genesisStartTime > 60000 // 1 minute
        ];
        
        if (experienceMarkers.some(marker => marker())) {
            localStorage.setItem('genesis-experienced', Date.now());
            console.log('GENESIS: Sacred experience milestone reached');
        }
    }
}

// Track experience periodically
setInterval(trackSacredExperience, 5000);

// =============== SACRED PERFORMANCE MONITORING ===============
if ('PerformanceObserver' in window) {
    // Monitor key sacred interactions
    const sacredObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
            if (entry.entryType === 'navigation') {
                console.log(`GENESIS: Sacred artefact loaded in ${Math.round(entry.loadEventEnd - entry.loadEventStart)}ms`);
            }
        }
    });
    
    try {
        sacredObserver.observe({ entryTypes: ['navigation'] });
    } catch (e) {
        // Graceful fallback for browsers that don't support this
        console.log('GENESIS: Performance monitoring not available');
    }
}

// =============== SACRED INITIALIZATION ===============
// Mark the start time for experience tracking
window.genesisStartTime = Date.now();

// Initialize development install guide for localhost
forceInstallPromptForDevelopment();

// Log sacred PWA status
console.log('GENESIS: Sacred PWA integration initialized');
console.log('GENESIS: Service Worker supported:', 'serviceWorker' in navigator);
console.log('GENESIS: Installation supported:', 'onbeforeinstallprompt' in window);

// Export sacred PWA functions
Object.assign(window.GENESIS, {
    showSacredInstallInvitation,
    trackSacredExperience,
    showSacredUpdateNotification,
    forceInstallPromptForDevelopment
});