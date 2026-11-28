
/* ============================================================
   JACK FERVER
   SHARED SITE INTERACTIONS
============================================================ */

document.addEventListener("DOMContentLoaded", () => {

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const finePointer = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    ).matches;


    /* --------------------------------------------------------
       PROJECT IMAGE CAROUSEL
    -------------------------------------------------------- */

    const carousel = document.querySelector(".mytown-page [data-carousel-track]");

    if (carousel) {

        const slides = Array.from(carousel.querySelectorAll("[data-carousel-slide]"));
        const count = document.querySelector(".mytown-page [data-carousel-count]");
        const previous = document.querySelector(".mytown-page [data-carousel-prev]");
        const next = document.querySelector(".mytown-page [data-carousel-next]");
        let activeIndex = 0;
        let updateFrame = 0;

        const updateActiveSlide = () => {
            updateFrame = 0;

            const trackBounds = carousel.getBoundingClientRect();
            const center = trackBounds.left + carousel.clientWidth / 2;
            let closestDistance = Infinity;

            slides.forEach((slide, index) => {
                const bounds = slide.getBoundingClientRect();
                const distance = Math.abs(bounds.left + bounds.width / 2 - center);

                if (distance < closestDistance) {
                    closestDistance = distance;
                    activeIndex = index;
                }
            });

            slides.forEach((slide, index) => {
                slide.classList.toggle("is-active", index === activeIndex);
            });

            if (count) {
                count.textContent = `${String(activeIndex + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
            }
        };

        const scheduleUpdate = () => {
            if (!updateFrame) updateFrame = requestAnimationFrame(updateActiveSlide);
        };

        const goToSlide = index => {
            const target = slides[(index + slides.length) % slides.length];
            if (!target) return;

            const trackBounds = carousel.getBoundingClientRect();
            const slideBounds = target.getBoundingClientRect();
            const delta = slideBounds.left + slideBounds.width / 2 - (trackBounds.left + carousel.clientWidth / 2);

            carousel.scrollTo({
                left: carousel.scrollLeft + delta,
                behavior: reducedMotion ? "auto" : "smooth"
            });
        };

        previous?.addEventListener("click", () => goToSlide(activeIndex - 1));
        next?.addEventListener("click", () => goToSlide(activeIndex + 1));
        carousel.addEventListener("scroll", scheduleUpdate, { passive: true });
        carousel.addEventListener("keydown", event => {
            if (event.key === "ArrowLeft") {
                event.preventDefault();
                goToSlide(activeIndex - 1);
            } else if (event.key === "ArrowRight") {
                event.preventDefault();
                goToSlide(activeIndex + 1);
            }
        });

        window.addEventListener("resize", scheduleUpdate);
        updateActiveSlide();

    }


    /* --------------------------------------------------------
       00 — COVER BACKGROUND VIDEOS TO THEIR ACTUAL SECTIONS
    -------------------------------------------------------- */

    const fitBackgroundVideo = container => {
        const iframe = container.querySelector("iframe");
        if (!iframe) return;

        const fit = () => {
            const width = container.clientWidth;
            const height = container.clientHeight;
            if (!width || !height) return;

            const videoHeight = height;
            const videoWidth = videoHeight * (16 / 9);
            const coverScale = Math.max(1, width / videoWidth);
            iframe.style.width = `${videoWidth}px`;
            iframe.style.height = `${videoHeight}px`;
            iframe.style.transform = `translate(-50%, -50%) scale(${coverScale})`;
        };

        fit();

        if ("ResizeObserver" in window) {
            new ResizeObserver(fit).observe(container);
        } else {
            window.addEventListener("resize", fit, { passive: true });
        }
    };

    document.querySelectorAll(".hero-video, .video-interlude-image")
        .forEach(fitBackgroundVideo);


    /* --------------------------------------------------------
       01 — CURRENT YEAR
    -------------------------------------------------------- */

    const currentYear = new Date().getFullYear();

    [
        document.getElementById("currentYear"),
        document.getElementById("footerYear")
    ].forEach(element => {
        if (element) {
            element.textContent = currentYear;
        }
    });


    /* --------------------------------------------------------
       02 — SECTION REVEALS
    -------------------------------------------------------- */

    const revealTargets = document.querySelectorAll(
        [
            ".intro-heading",
            ".intro-copy",
            ".statement > p",
            ".section-head",
            ".work-card",
            ".video-interlude-copy",
            ".writing-feature",
            ".writing-quote",
            ".about-heading",
            ".about-copy",
            ".contact-main",

            /* Project pages */
            ".project-opening-top",
            ".project-opening h1",
            ".project-opening-bottom",
            ".project-media",
            ".project-media-caption",
            ".project-information-heading",
            ".project-description",
            ".project-image-feature",
            ".project-interlude h2",
            ".project-interlude-top",
            ".project-interlude-bottom",
            ".project-credits-content",
            ".project-navigation"
        ].join(", ")
    );


    revealTargets.forEach(element => {
        element.classList.add("reveal");
    });


    /* --------------------------------------------------------
       03 — ARCHIVE REVEALS
       Staggered entrance with restrained focus
    -------------------------------------------------------- */

    const archiveItems = document.querySelectorAll(".archive-work");

    archiveItems.forEach((item, index) => {

        item.classList.add("archive-reveal");

        item.style.setProperty(
            "--archive-delay",
            `${(index % 7) * 75}ms`
        );

    });


    /* --------------------------------------------------------
       04 — INTERSECTION OBSERVER
    -------------------------------------------------------- */

    if ("IntersectionObserver" in window && !reducedMotion) {

        const revealObserver = new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;

                entry.target.classList.add("is-visible");

                revealObserver.unobserve(entry.target);

            });

        }, {
            threshold: 0.12,
            rootMargin: "0px 0px -45px 0px"
        });


        revealTargets.forEach(element => {
            revealObserver.observe(element);
        });


        const archiveObserver = new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;

                entry.target.classList.add("archive-visible");

                archiveObserver.unobserve(entry.target);

            });

        }, {
            threshold: 0.08,
            rootMargin: "0px 0px -25px 0px"
        });


        archiveItems.forEach(item => {
            archiveObserver.observe(item);
        });

    } else {

        revealTargets.forEach(element => {
            element.classList.add("is-visible");
        });

        archiveItems.forEach(item => {
            item.classList.add("archive-visible");
        });

    }


    /* --------------------------------------------------------
       05 — SMOOTH INTERNAL NAVIGATION
    -------------------------------------------------------- */

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: reducedMotion ? "auto" : "smooth",
                block: "start"
            });

        });

    });


    /* --------------------------------------------------------
       06 — HERO TYPOGRAPHY MOVEMENT
    -------------------------------------------------------- */

    const hero = document.querySelector(".hero");
    const heroTitle = document.querySelector(".hero-title");

    if (hero && heroTitle && !reducedMotion) {

        let ticking = false;

        window.addEventListener("scroll", () => {

            if (ticking) return;

            ticking = true;

            window.requestAnimationFrame(() => {

                const rect = hero.getBoundingClientRect();

                const progress = Math.max(
                    0,
                    Math.min(1, -rect.top / hero.offsetHeight)
                );

                if (window.innerWidth > 760) {

                    heroTitle.style.transform =
                        `translate3d(0, ${progress * 35}px, 0)`;

                }

                ticking = false;

            });

        }, { passive: true });

    }


    /* --------------------------------------------------------
       07 — FEATURED WORK CARD INTERACTION
       Distinct movement for each featured project
    -------------------------------------------------------- */

    const workCards = document.querySelectorAll(".work-card");

    workCards.forEach(card => {

        const title = card.querySelector(".work-card-bottom h3");

        if (!title) return;

        const isMyTown = card.classList.contains("work-card-one");


        /* Keyboard focus */

        card.addEventListener("focusin", () => {
            card.classList.add("is-active");
        });

        card.addEventListener("focusout", event => {

            if (!card.contains(event.relatedTarget)) {
                card.classList.remove("is-active");
            }

        });


        /* Touch devices */

        if (!finePointer || reducedMotion) return;

        let animationFrame = null;


        card.addEventListener("pointerenter", () => {
            card.classList.add("is-active");
        });


        card.addEventListener("pointermove", event => {

            if (animationFrame) {
                cancelAnimationFrame(animationFrame);
            }

            animationFrame = requestAnimationFrame(() => {

                const rect = card.getBoundingClientRect();

                const x = (event.clientX - rect.left) / rect.width;
                const y = (event.clientY - rect.top) / rect.height;

                const horizontal = (x - 0.5) * 16;
                const vertical = (y - 0.5) * 12;


                if (isMyTown) {

                    title.style.setProperty(
                        "--title-x",
                        `${horizontal * 0.45}px`
                    );

                    title.style.setProperty(
                        "--title-y",
                        `${vertical * 0.45}px`
                    );

                } else {

                    title.style.setProperty(
                        "--title-x",
                        `${horizontal * -0.25}px`
                    );

                    title.style.setProperty(
                        "--title-y",
                        `${vertical * 0.25}px`
                    );

                }

            });

        });


        card.addEventListener("pointerleave", () => {

            card.classList.remove("is-active");

            if (animationFrame) {
                cancelAnimationFrame(animationFrame);
                animationFrame = null;
            }

            title.style.setProperty("--title-x", "0px");
            title.style.setProperty("--title-y", "0px");

        });

    });


    /* --------------------------------------------------------
       08 — LEGACY WORK FEATURE SUPPORT
    -------------------------------------------------------- */

    const workFeature = document.querySelector(".work-feature");

    if (workFeature) {

        workFeature.addEventListener("mouseenter", () => {
            workFeature.classList.add("is-hovered");
        });

        workFeature.addEventListener("mouseleave", () => {
            workFeature.classList.remove("is-hovered");
        });

    }


    /* --------------------------------------------------------
       09 — PROJECT PAGE IMAGE HANDLING
       Avoids layout shifts while images load
    -------------------------------------------------------- */

    document.querySelectorAll(".project-media img, .project-image-feature img")
        .forEach(img => {

            if (img.complete) {
                img.classList.add("image-loaded");
                return;
            }

            img.addEventListener("load", () => {
                img.classList.add("image-loaded");
            }, { once: true });

        });


    /* --------------------------------------------------------
       10 — ARCHIVE KEYBOARD SUPPORT
       Archive entries remain non-interactive display items.
    -------------------------------------------------------- */


    /* --------------------------------------------------------
       11 — HERO VIDEO POSTER / VIMEO TRANSITION

       Poster stays visible until Vimeo confirms playback.
       The video then fades in over the still image.
    -------------------------------------------------------- */

    const heroVideoContainer = document.querySelector(".hero-video");
    const heroVideoIframe = document.getElementById("heroVideo");

    if (heroVideoContainer && heroVideoIframe) {

        let playerInitialized = false;
        let videoRevealScheduled = false;
        const posterShownAt = performance.now();

        const initializeHeroPlayer = () => {

            if (playerInitialized || !window.Vimeo?.Player) return;

            playerInitialized = true;

            try {

                const player = new Vimeo.Player(heroVideoIframe);

                player.setLoop(true).catch(error => {
                    console.warn("Unable to enable hero Vimeo looping:", error);
                });

                player.on("playing", () => {

                    if (videoRevealScheduled) return;

                    videoRevealScheduled = true;
                    const minimumPosterTime = 4000;
                    const elapsed = performance.now() - posterShownAt;
                    const remaining = Math.max(0, minimumPosterTime - elapsed);

                    window.setTimeout(() => {
                        heroVideoContainer.classList.add("is-playing");
                    }, remaining);

                });

                player.on("error", error => {

                    console.warn("Hero Vimeo playback error:", error);

                });

            } catch (error) {

                console.warn("Unable to initialize hero Vimeo player:", error);

            }

        };


        const loadVimeoAPI = () => {

            if (window.Vimeo?.Player) {
                initializeHeroPlayer();
                return;
            }

            const existingScript = document.querySelector(
                'script[src="https://player.vimeo.com/api/player.js"]'
            );

            if (existingScript) {

                existingScript.addEventListener(
                    "load",
                    initializeHeroPlayer,
                    { once: true }
                );

                return;
            }

            const script = document.createElement("script");

            script.src = "https://player.vimeo.com/api/player.js";
            script.async = true;

            script.addEventListener(
                "load",
                initializeHeroPlayer,
                { once: true }
            );

            script.addEventListener("error", () => {

                console.warn("Vimeo Player API could not be loaded.");

            }, { once: true });

            document.head.appendChild(script);

        };


        loadVimeoAPI();

    }

});
