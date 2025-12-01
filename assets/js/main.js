document.addEventListener('DOMContentLoaded', () => {
    console.log('Lassi Portfolio Loaded');

    // --- Theme Toggle Logic ---
    const initTheme = () => {
        const savedTheme = localStorage.getItem('theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
        
        // Create Toggle Button
        const navContainer = document.querySelector('.site-header .container');
        if (navContainer) {
            const toggleBtn = document.createElement('button');
            toggleBtn.className = 'theme-toggle';
            toggleBtn.setAttribute('aria-label', 'Changer le thème');
            
            // Icons SVG
            const sunIcon = `<svg class="sun-icon" viewBox="0 0 24 24" style="display: ${savedTheme === 'dark' ? 'none' : 'block'}"><path d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1zM5.99 4.58c-.39-.39-1.03-.39-1.41 0-.39.39-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41L5.99 4.58zm12.37 12.37c-.39-.39-1.03-.39-1.41 0-.39.39-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0 .39-.39.39-1.03 0-1.41l-1.06-1.06zm1.06-10.96c.39-.39.39-1.03 0-1.41-.39-.39-1.03-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06zM7.05 18.36c.39-.39.39-1.03 0-1.41-.39-.39-1.03-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06z"/></svg>`;
            const moonIcon = `<svg class="moon-icon" viewBox="0 0 24 24" style="display: ${savedTheme === 'dark' ? 'block' : 'none'}"><path d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9 9-4.03 9-9c0-.46-.04-.92-.1-1.36-.98 1.37-2.58 2.26-4.4 2.26-3.03 0-5.5-2.47-5.5-5.5 0-1.82.89-3.42 2.26-4.4-.44-.06-.9-.1-1.36-.1z"/></svg>`;
            
            toggleBtn.innerHTML = sunIcon + moonIcon;
            
            // Insert before mobile toggle
            const mobileToggle = document.querySelector('.mobile-menu-toggle');
            if (mobileToggle) {
                navContainer.insertBefore(toggleBtn, mobileToggle);
            } else {
                navContainer.appendChild(toggleBtn);
            }

            toggleBtn.addEventListener('click', () => {
                const currentTheme = document.documentElement.getAttribute('data-theme');
                const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
                
                document.documentElement.setAttribute('data-theme', newTheme);
                localStorage.setItem('theme', newTheme);
                
                // Toggle Icons
                const sun = toggleBtn.querySelector('.sun-icon');
                const moon = toggleBtn.querySelector('.moon-icon');
                if (sun && moon) {
                    sun.style.display = newTheme === 'dark' ? 'none' : 'block';
                    moon.style.display = newTheme === 'dark' ? 'block' : 'none';
                }
            });
        }
    };
    initTheme();

    // --- Mobile Menu Toggle ---
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const mainNav = document.querySelector('.main-nav');

    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', () => {
            mainNav.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });
    }

    // --- Portfolio Filtering ---
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    if (filterBtns.length > 0 && portfolioItems.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filterValue = btn.getAttribute('data-filter');

                portfolioItems.forEach(item => {
                    if (filterValue === 'all' || item.classList.contains(filterValue)) {
                        item.style.display = 'block';
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        });
    }

    // --- Video Lightbox Logic ---
    // Select videos in work-items and the featured video
    const videoElements = document.querySelectorAll('.work-item video, .video-featured video');
    
    if (videoElements.length > 0) {
        // Create Lightbox Elements
        const lightbox = document.createElement('div');
        lightbox.className = 'lightbox';
        
        const lightboxContent = document.createElement('div');
        lightboxContent.className = 'lightbox-content';
        
        const closeBtn = document.createElement('button');
        closeBtn.className = 'lightbox-close';
        closeBtn.innerHTML = '&times;';
        closeBtn.setAttribute('aria-label', 'Fermer');
        
        const lightboxVideo = document.createElement('video');
        lightboxVideo.className = 'lightbox-video';
        lightboxVideo.controls = true;
        lightboxVideo.autoplay = true;
        
        lightboxContent.appendChild(closeBtn);
        lightboxContent.appendChild(lightboxVideo);
        lightbox.appendChild(lightboxContent);
        document.body.appendChild(lightbox);
        
        // Open Lightbox
        videoElements.forEach(video => {
            // Make parent clickable
            const parent = video.closest('.placeholder-media') || video.parentElement;
            if (parent) {
                parent.style.cursor = 'pointer';
                parent.addEventListener('click', function(e) {
                    e.preventDefault();
                    e.stopPropagation(); // Prevent bubbling
                    const src = video.currentSrc || video.src;
                    if (src) {
                        lightboxVideo.src = src;
                        lightbox.classList.add('active');
                        // Attempt to play
                        const playPromise = lightboxVideo.play();
                        if (playPromise !== undefined) {
                            playPromise.catch(error => {
                                console.log('Auto-play was prevented:', error);
                            });
                        }
                    }
                });
            }
        });
        
        // Close Lightbox Functions
        const closeLightbox = () => {
            lightbox.classList.remove('active');
            lightboxVideo.pause();
            lightboxVideo.src = '';
        };

        closeBtn.addEventListener('click', closeLightbox);
        
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });

        // Close on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && lightbox.classList.contains('active')) {
                closeLightbox();
            }
        });
    }

    // --- Image Lightbox for Portfolio ---
    const portfolioImages = document.querySelectorAll('.portfolio-item img, .work-item img');
    
    if (portfolioImages.length > 0) {
        // Create Image Lightbox Elements
        const imageLightbox = document.createElement('div');
        imageLightbox.className = 'lightbox';
        
        const imageLightboxContent = document.createElement('div');
        imageLightboxContent.className = 'lightbox-content';
        
        const imageCloseBtn = document.createElement('button');
        imageCloseBtn.className = 'lightbox-close';
        imageCloseBtn.innerHTML = '&times;';
        imageCloseBtn.setAttribute('aria-label', 'Fermer');
        
        const lightboxImage = document.createElement('img');
        lightboxImage.className = 'lightbox-image';
        
        imageLightboxContent.appendChild(imageCloseBtn);
        imageLightboxContent.appendChild(lightboxImage);
        imageLightbox.appendChild(imageLightboxContent);
        document.body.appendChild(imageLightbox);
        
        // Open Image Lightbox
        portfolioImages.forEach(img => {
            const parent = img.closest('.placeholder-img') || img.parentElement;
            if (parent) {
                parent.style.cursor = 'pointer';
                parent.addEventListener('click', function(e) {
                    e.preventDefault();
                    e.stopPropagation();
                    const src = img.currentSrc || img.src;
                    if (src) {
                        lightboxImage.src = src;
                        lightboxImage.alt = img.alt || 'Image agrandie';
                        imageLightbox.classList.add('active');
                    }
                });
            }
        });
        
        // Close Image Lightbox Functions
        const closeImageLightbox = () => {
            imageLightbox.classList.remove('active');
            lightboxImage.src = '';
        };

        imageCloseBtn.addEventListener('click', closeImageLightbox);
        
        imageLightbox.addEventListener('click', (e) => {
            if (e.target === imageLightbox) {
                closeImageLightbox();
            }
        });

        // Close on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && imageLightbox.classList.contains('active')) {
                closeImageLightbox();
            }
        });
    }
});
