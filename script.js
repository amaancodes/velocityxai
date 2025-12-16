document.addEventListener('DOMContentLoaded', () => {
    // 1. Smooth Scroll for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId && targetId !== '#') {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Mobile Navigation Toggle
    const navToggle = document.querySelector('.mobile-nav-toggle');
    const primaryNav = document.querySelector('.nav');

    if (navToggle && primaryNav) {
        navToggle.addEventListener('click', () => {
            const isVisible = primaryNav.getAttribute('data-visible') === 'true';

            if (isVisible) {
                primaryNav.setAttribute('data-visible', 'false');
                navToggle.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = 'auto'; // Enable scrolling
            } else {
                primaryNav.setAttribute('data-visible', 'true');
                navToggle.setAttribute('aria-expanded', 'true');
                document.body.style.overflow = 'hidden'; // Disable scrolling when menu is open
            }
        });

        // Close menu when clicking a link
        primaryNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                primaryNav.setAttribute('data-visible', 'false');
                navToggle.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = 'auto';
            });
        });
    }

    // 2. Intersection Observer for Fade-in Animations
    const observerOptions = {
        root: null, // viewport
        rootMargin: '0px',
        threshold: 0.1 // trigger when 10% of the element is visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.fade-in-up');
    animatedElements.forEach(el => observer.observe(el));

    // 3. Carousel Logic
    const track = document.querySelector('.carousel-track');
    if (track) {
        const slides = Array.from(track.children);
        const nextButton = document.querySelector('.carousel-button--right');
        const prevButton = document.querySelector('.carousel-button--left');
        const dotsNav = document.querySelector('.carousel-nav');
        const dots = Array.from(dotsNav.children);

        const slideWidth = slides[0].getBoundingClientRect().width;

        // Arrange slides next to one another
        const setSlidePosition = (slide, index) => {
            slide.style.left = slideWidth * index + 'px';
        };
        slides.forEach(setSlidePosition);

        const moveToSlide = (track, currentSlide, targetSlide) => {
            if (!targetSlide) return;
            track.style.transform = 'translateX(-' + targetSlide.style.left + ')';
            currentSlide.classList.remove('current-slide');
            targetSlide.classList.add('current-slide');
        };

        const updateDots = (currentDot, targetDot) => {
            currentDot.classList.remove('current-slide');
            targetDot.classList.add('current-slide');
        }

        // Click Left
        prevButton.addEventListener('click', e => {
            const currentSlide = track.querySelector('.current-slide');
            const prevSlide = currentSlide.previousElementSibling;
            const currentDot = dotsNav.querySelector('.current-slide');
            const prevDot = currentDot.previousElementSibling;

            // Loop to last if at start
            if (!prevSlide) {
                const lastSlide = slides[slides.length - 1];
                const lastDot = dots[dots.length - 1];
                moveToSlide(track, currentSlide, lastSlide);
                updateDots(currentDot, lastDot);
            } else {
                moveToSlide(track, currentSlide, prevSlide);
                updateDots(currentDot, prevDot);
            }
        });

        // Click Right
        nextButton.addEventListener('click', e => {
            const currentSlide = track.querySelector('.current-slide');
            const nextSlide = currentSlide.nextElementSibling;
            const currentDot = dotsNav.querySelector('.current-slide');
            const nextDot = currentDot.nextElementSibling;

            // Loop to first if at end
            if (!nextSlide) {
                const firstSlide = slides[0];
                const firstDot = dots[0];
                moveToSlide(track, currentSlide, firstSlide);
                updateDots(currentDot, firstDot);
            } else {
                moveToSlide(track, currentSlide, nextSlide);
                updateDots(currentDot, nextDot);
            }
        });

        // Click Nav Indicators
        dotsNav.addEventListener('click', e => {
            const targetDot = e.target.closest('button');
            if (!targetDot) return;

            const currentSlide = track.querySelector('.current-slide');
            const currentDot = dotsNav.querySelector('.current-slide');
            const targetIndex = dots.findIndex(dot => dot === targetDot);
            const targetSlide = slides[targetIndex];

            moveToSlide(track, currentSlide, targetSlide);
            updateDots(currentDot, targetDot);
        });

        // Auto play
        setInterval(() => {
            const currentSlide = track.querySelector('.current-slide');
            const nextSlide = currentSlide.nextElementSibling || slides[0];
            const currentDot = dotsNav.querySelector('.current-slide');
            const nextDot = currentDot.nextElementSibling || dots[0];

            moveToSlide(track, currentSlide, nextSlide);
            updateDots(currentDot, nextDot);
        }, 5000); // 5 seconds
    }

    // VSL Autoplay Handling
    const vslVideo = document.getElementById('vsl-video');
    const unmuteBtn = document.getElementById('unmute-btn');

    if (vslVideo) {
        // Video has 'autoplay muted' in HTML, so it should start automatically.
        // We'll try to unmute it programmatically.

        const attemptUnmute = async () => {
            try {
                // Check if video is playing
                if (vslVideo.paused) {
                    await vslVideo.play();
                }

                vslVideo.muted = false;
                // If browser doesn't allow unmuting without interaction, it might pause the video.
                // We check if it's still playing.

                // Note: vslVideo.paused doesn't update synchronously in all browsers immediately 
                // after setting muted=false, so we wrap in a try/catch or simple check.

                /*
                Warning: Explicitly setting muted=false without user interaction triggers a promise rejection
                in many modern browsers if initiated by script. 
                */
            } catch (err) {
                // If any error occurs or playback stops
                console.log("Unmute prevented or playback failed. Reverting.");
                vslVideo.muted = true;
                vslVideo.play();
            }

            // Re-check status. If muted, show button.
            // We use a slight delay or just check properties.
            if (vslVideo.muted || vslVideo.paused) {
                vslVideo.muted = true;
                vslVideo.play();
                if (unmuteBtn) {
                    unmuteBtn.style.display = 'block';
                    const handleUnmute = () => {
                        vslVideo.muted = false;
                        unmuteBtn.style.display = 'none';
                    };
                    unmuteBtn.addEventListener('click', handleUnmute);
                    vslVideo.addEventListener('click', handleUnmute);
                }
            }
        };

        // Wait a small moment for initial autoplay to kick in
        setTimeout(attemptUnmute, 500);
    }
});
