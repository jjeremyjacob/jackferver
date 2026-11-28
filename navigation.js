/* ============================================================
   JACK FERVER
   SHARED NAVIGATION
============================================================ */

(() => {

    const CONFIG = {
        brand: "Jack Ferver",
        descriptor: "ARTIST / WRITER / PERFORMER",
        status: "INDEPENDENT ARTIST",

        links: [
            { number: "01", label: "THE WORK", url: "index.html#works", expand: true },
            { number: "02", label: "THE PERSON", url: "index.html#about" },
            { number: "03", label: "MAKE A SCENE", url: "index.html#contact" }
        ]
    };

    const escapeHTML = value => String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        "\"": "&quot;",
        "'": "&#39;"
    }[character]));

    const indexWorkList = document.querySelector(".home-page #works .works-archive-list");
    const workListMarkup = indexWorkList
        ? Array.from(indexWorkList.querySelectorAll(".archive-work"), (work, index) => {
            const title = work.querySelector(".archive-title")?.textContent.trim() || "Untitled work";
            const meta = work.querySelector(".archive-meta")?.textContent.trim() || "";
            const targetURL = work.getAttribute("href") || "index.html#works";

            return `
                <a class="jf-nav-work-link" href="${escapeHTML(targetURL)}">
                    <span class="jf-nav-work-number">${String(index + 1).padStart(2, "0")}</span>
                    <span class="jf-nav-work-copy">
                        <span class="jf-nav-work-title">${escapeHTML(title)}</span>
                        <span class="jf-nav-work-meta">${escapeHTML(meta)}</span>
                    </span>
                    <span class="jf-nav-work-arrow" aria-hidden="true">↗</span>
                </a>
            `;
        }).join("")
        : "";


    /* ========================================================
       STYLES
    ======================================================== */

    const styles = document.createElement("style");

    styles.textContent = `

    :root {
        --jf-paper: #e9e5dc;
        --jf-ink: #1b1b19;
        --jf-muted: #858176;
        --jf-line: rgba(27,27,25,.2);

        --jf-serif: "Bodoni Moda", Georgia, serif;
        --jf-sans: "Space Grotesk", Arial, sans-serif;
        --jf-mono: "IBM Plex Mono", monospace;
    }

    /* TOP NAVIGATION */

    .jf-nav {
        position: fixed;
        z-index: 1000;
        top: 0;
        left: 0;
        width: 100%;
        min-height: 76px;
        padding: 14px clamp(24px, 5vw, 82px);
        display: flex;
        justify-content: space-between;
        align-items: center;

        color: var(--jf-ink);
        background: rgba(233,229,220,.94);
        border-bottom: 1px solid var(--jf-line);

        backdrop-filter: blur(14px);
        -webkit-backdrop-filter: blur(14px);

        transition: transform .4s ease;
    }

    .jf-nav.is-hidden {
        transform: translateY(-110%);
    }

    .jf-nav-brand {
        display: flex;
        flex-direction: column;
        gap: 4px;
        color: var(--jf-ink);
        text-decoration: none;
    }

    .jf-nav-brand-name {
        font-family: var(--jf-serif);
        font-size: 29px;
        line-height: .95;
        font-weight: 400;
        font-style: italic;
        letter-spacing: -.055em;
    }

    .jf-nav-period {
        color: var(--jf-muted);
    }

    .jf-nav-brand-description {
        font-family: var(--jf-mono);
        font-size: 8px;
        letter-spacing: .09em;
        color: var(--jf-muted);
    }


    /* MENU TRIGGER */

    .jf-nav-trigger {
        display: flex;
        align-items: center;
        gap: 16px;
        padding: 10px 0 10px 12px;
        border: 0;
        background: none;
        color: var(--jf-ink);
        cursor: pointer;
        font-family: var(--jf-mono);
        font-size: 9px;
        letter-spacing: .1em;
    }

    .jf-nav-trigger:hover {
        opacity: .55;
    }

    .jf-nav-trigger-symbol {
        width: 30px;
        height: 30px;
        border: 1px solid rgba(27,27,25,.55);
        border-radius: 50%;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 5px;
        transition: transform .3s ease;
    }

    .jf-nav-trigger:hover .jf-nav-trigger-symbol {
        transform: rotate(90deg);
    }

    .jf-nav-trigger-symbol span {
        width: 10px;
        height: 1px;
        background: var(--jf-ink);
    }


    /* FULLSCREEN INDEX */

    .jf-nav-overlay {
        position: fixed;
        z-index: 1100;
        inset: 0;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        padding: 25px clamp(24px, 5vw, 82px) 24px;

        background: var(--jf-paper);
        color: var(--jf-ink);

        opacity: 0;
        visibility: hidden;
        pointer-events: none;
        transform: translateY(-10px);

        transition:
            opacity .3s ease,
            visibility .3s ease,
            transform .4s ease,
            background-color .3s ease,
            color .3s ease;
    }

    .jf-nav-overlay.is-open {
        opacity: 1;
        visibility: visible;
        pointer-events: auto;
        transform: translateY(0);
    }


    /* INDEX HEADER */

    .jf-nav-overlay-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        min-height: 42px;
        padding-bottom: 15px;
        border-bottom: 1px solid var(--jf-line);
    }

    .jf-nav-overlay-label,
    .jf-nav-close {
        font-family: var(--jf-mono);
        font-size: 9px;
        letter-spacing: .1em;
        color: var(--jf-muted);
    }

    .jf-nav-close {
        display: flex;
        align-items: center;
        gap: 15px;
        border: 0;
        background: none;
        cursor: pointer;
    }

    .jf-nav-close-symbol {
        font-family: var(--jf-serif);
        font-size: 35px;
        line-height: .7;
        color: var(--jf-ink);
        transition: transform .3s ease;
    }

    .jf-nav-close:hover .jf-nav-close-symbol {
        transform: rotate(90deg);
    }


    /* INDEX CONTENT */

    .jf-nav-overlay-content {
        flex: 1;
        min-height: 0;
        display: grid;
        grid-template-columns: .65fr 2fr;
        align-items: center;
        gap: 30px;
        padding: 30px 0;
    }

    .jf-nav-aside {
        align-self: start;
        padding-top: 65px;
        display: flex;
        flex-direction: column;
        gap: 20px;
    }

    .jf-nav-aside-number {
        font-family: var(--jf-serif);
        font-size: clamp(65px, 9vw, 120px);
        font-style: italic;
        line-height: .8;
        letter-spacing: -.1em;
        color: #929789;
    }

    .jf-nav-aside-copy {
        font-family: var(--jf-mono);
        font-size: 9px;
        line-height: 1.8;
        letter-spacing: .08em;
        color: var(--jf-muted);
    }


    /* INDEX LINKS */

    .jf-nav-menu {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
    }

    .jf-nav-menu-item {
        display: flex;
        align-items: baseline;
        gap: clamp(15px, 3vw, 45px);
        width: 100%;
        padding: 7px 0 13px;
        color: var(--jf-ink);
        text-decoration: none;
        border-bottom: 1px solid var(--jf-line);
        transition: padding .3s ease;
    }

    .jf-nav-menu-toggle {
        appearance: none;
        border: 0;
        border-bottom: 1px solid var(--jf-line);
        background: transparent;
        text-align: left;
        cursor: pointer;
        font: inherit;
    }

    .jf-nav-menu-toggle:focus-visible {
        outline: 2px solid var(--jf-muted);
        outline-offset: 3px;
    }

    .jf-nav-menu-item:hover {
        padding-left: 14px;
    }

    .jf-nav-menu-number {
        flex: 0 0 32px;
        font-family: var(--jf-mono);
        font-size: 10px;
        color: var(--jf-muted);
    }

    .jf-nav-menu-label {
        font-family: var(--jf-sans);
        font-size: clamp(48px, 8.5vw, 118px);
        font-weight: 500;
        line-height: .98;
        letter-spacing: -.075em;
        transition: font-size .38s cubic-bezier(.2, .7, .2, 1);
    }

    .jf-nav-menu-item[data-nav-number="02"] .jf-nav-menu-label {
        font-family: var(--jf-serif);
        font-weight: 400;
        font-style: italic;
        letter-spacing: -.055em;
    }

    .jf-nav-work-list {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 0 clamp(18px, 3vw, 42px);
        width: 100%;
        max-height: 0;
        overflow: hidden;
        opacity: 0;
        transform: translateY(-10px);
        transition: max-height .48s cubic-bezier(.2, .7, .2, 1), opacity .32s ease, transform .42s cubic-bezier(.2, .7, .2, 1);
        scrollbar-width: thin;
        scrollbar-color: rgba(27,27,25,.3) transparent;
    }

    .jf-nav-work-list[hidden] { display: none; }

    .jf-nav-work-list.is-expanded {
        max-height: min(34vh, 340px);
        overflow-y: auto;
        opacity: 1;
        transform: translateY(0);
    }

    .jf-nav-work-link {
        display: grid;
        grid-template-columns: 25px minmax(0, 1fr) 18px;
        align-items: center;
        gap: 8px;
        min-width: 0;
        padding: 9px 0;
        border-bottom: 1px solid var(--jf-line);
        color: var(--jf-ink);
        text-decoration: none;
        transition: padding .25s ease, color .25s ease;
    }

    .jf-nav-work-title {
        color: inherit;
    }

    .jf-nav-work-link:hover,
    .jf-nav-work-link:focus-visible {
        padding-left: 5px;
        color: #72574f;
    }

    .jf-nav-work-number,
    .jf-nav-work-meta {
        font-family: var(--jf-mono);
        font-size: 7px;
        line-height: 1.5;
        letter-spacing: .06em;
        color: var(--jf-muted);
    }

    .jf-nav-work-copy {
        display: flex;
        min-width: 0;
        flex-direction: column;
        gap: 3px;
    }

    .jf-nav-work-title {
        overflow: hidden;
        font-family: var(--jf-serif);
        font-size: clamp(15px, 1.5vw, 20px);
        line-height: 1;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    .jf-nav-work-meta {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    .jf-nav-work-arrow {
        justify-self: end;
        font-family: var(--jf-serif);
        font-size: 15px;
        opacity: 0;
        transition: opacity .25s ease, transform .25s ease;
    }

    .jf-nav-work-link:hover .jf-nav-work-arrow,
    .jf-nav-work-link:focus-visible .jf-nav-work-arrow {
        opacity: 1;
        transform: translate(2px, -2px);
    }

    .jf-nav-menu-toggle .jf-nav-menu-arrow {
        opacity: .6;
        transform: rotate(0);
    }

    .jf-nav-menu-toggle[aria-expanded="true"] .jf-nav-menu-arrow {
        opacity: 1;
        transform: rotate(45deg);
    }

    .jf-nav-overlay.has-work-open .jf-nav-overlay-content {
        align-items: start;
        overflow-y: auto;
    }

    .jf-nav-overlay.has-work-open .jf-nav-aside {
        display: none;
    }

    .jf-nav-overlay.has-work-open .jf-nav-overlay-content {
        grid-template-columns: 1fr;
    }

    .jf-nav-overlay.has-work-open {
        background: #100e0d;
        color: #e5ded1;
    }

    .jf-nav-overlay.has-work-open .jf-nav-overlay-top {
        border-bottom-color: rgba(229, 222, 209, .2);
    }

    .jf-nav-overlay.has-work-open .jf-nav-overlay-label,
    .jf-nav-overlay.has-work-open .jf-nav-close,
    .jf-nav-overlay.has-work-open .jf-nav-footer-left,
    .jf-nav-overlay.has-work-open .jf-nav-footer-right,
    .jf-nav-overlay.has-work-open .jf-nav-menu-number,
    .jf-nav-overlay.has-work-open .jf-nav-work-number,
    .jf-nav-overlay.has-work-open .jf-nav-work-meta {
        color: #9b9488;
    }

    .jf-nav-overlay.has-work-open .jf-nav-close-symbol,
    .jf-nav-overlay.has-work-open .jf-nav-menu-item,
    .jf-nav-overlay.has-work-open .jf-nav-work-link {
        color: #e5ded1;
    }

    .jf-nav-overlay.has-work-open .jf-nav-menu-item {
        border-bottom-color: rgba(229, 222, 209, .22);
    }

    .jf-nav-overlay.has-work-open .jf-nav-work-link {
        border-bottom-color: rgba(229, 222, 209, .16);
    }

    .jf-nav-overlay.has-work-open .jf-nav-work-link:hover,
    .jf-nav-overlay.has-work-open .jf-nav-work-link:focus-visible {
        color: #ffffff;
    }

    .jf-nav-overlay.has-work-open .jf-nav-menu-item {
        padding-top: 5px;
        padding-bottom: 9px;
    }

    .jf-nav-overlay.has-work-open .jf-nav-menu-label {
        font-size: clamp(38px, 5.5vw, 72px);
    }

    .jf-nav-menu-arrow {
        margin-left: auto;
        font-family: var(--jf-serif);
        font-size: clamp(30px, 5vw, 65px);
        opacity: 0;
        transform: translate(-8px, 8px);
        transition: opacity .3s ease, transform .3s ease;
    }

    .jf-nav-menu-item[href]:hover .jf-nav-menu-arrow {
        opacity: 1;
        transform: translate(0,0);
    }


    /* INDEX FOOTER */

    .jf-nav-overlay-bottom {
        display: flex;
        justify-content: space-between;
        align-items: flex-end;
        gap: 20px;
        padding-top: 18px;
        border-top: 1px solid var(--jf-line);
    }

    .jf-nav-footer-left,
    .jf-nav-footer-right {
        display: flex;
        flex-direction: column;
        gap: 5px;
    }

    .jf-nav-footer-name {
        font-family: var(--jf-serif);
        font-size: 24px;
        font-style: italic;
        letter-spacing: -.05em;
    }

    .jf-nav-footer-name span {
        color: var(--jf-muted);
    }

    #jfNavStatus,
    .jf-nav-footer-right {
        font-family: var(--jf-mono);
        font-size: 8px;
        letter-spacing: .1em;
        color: var(--jf-muted);
    }

    .jf-nav-footer-right {
        flex-direction: row;
        gap: 30px;
    }

    body.jf-nav-open {
        overflow: hidden;
    }


    /* MOBILE */

    @media (max-width: 700px) {

        .jf-nav {
            min-height: 68px;
            padding: 12px 20px;
        }

        .jf-nav-brand-name {
            font-size: 26px;
        }

        .jf-nav-brand-description {
            font-size: 7px;
        }

        .jf-nav-trigger {
            gap: 10px;
            font-size: 8px;
        }

        .jf-nav-trigger-symbol {
            width: 27px;
            height: 27px;
        }

        .jf-nav-overlay {
            padding: 20px;
        }

        .jf-nav-overlay-content {
            grid-template-columns: 1fr;
            align-content: center;
            gap: 35px;
        }

        .jf-nav-aside {
            padding-top: 0;
            flex-direction: row;
            align-items: center;
            gap: 15px;
        }

        .jf-nav-aside-number {
            font-size: 48px;
        }

        .jf-nav-aside-copy {
            font-size: 8px;
        }

        .jf-nav-menu-item {
            gap: 12px;
            padding: 12px 0;
        }

        .jf-nav-menu-number {
            flex-basis: 25px;
            font-size: 9px;
        }

        .jf-nav-menu-label {
            font-size: clamp(44px, 12vw, 76px);
        }

        .jf-nav-menu-arrow {
            font-size: 30px;
            opacity: .7;
            transform: none;
        }

        .jf-nav-work-list {
            grid-template-columns: 1fr;
        }

        .jf-nav-work-list.is-expanded {
            max-height: 30vh;
        }

        .jf-nav-work-title {
            font-size: 18px;
        }

        .jf-nav-overlay.has-work-open .jf-nav-overlay-content {
            align-content: start;
            padding-top: 8px;
            padding-bottom: 8px;
        }

        .jf-nav-footer-right {
            gap: 12px;
        }
    }

    @media (max-width: 380px) {

        .jf-nav-trigger-label {
            font-size: 7px;
        }

        .jf-nav-menu-label {
            font-size: 12vw;
        }

        .jf-nav-overlay-label,
        .jf-nav-close {
            font-size: 8px;
        }
    }

    @media (prefers-reduced-motion: reduce) {

        .jf-nav,
        .jf-nav-overlay,
        .jf-nav-menu-item,
        .jf-nav-menu-arrow,
        .jf-nav-trigger-symbol,
        .jf-nav-menu-label,
        .jf-nav-work-list {
            transition-duration: .01ms !important;
        }
    }

    `;

    document.head.appendChild(styles);


    /* ========================================================
       HTML
    ======================================================== */

    const markup = `

    <header class="jf-nav" id="jfNav">

        <a class="jf-nav-brand" href="index.html" aria-label="Jack Ferver home">
            <span class="jf-nav-brand-name">
                ${CONFIG.brand}<span class="jf-nav-period">.</span>
            </span>
            <span class="jf-nav-brand-description">
                ${CONFIG.descriptor}
            </span>
        </a>

        <button
            class="jf-nav-trigger"
            id="jfNavTrigger"
            type="button"
            aria-expanded="false"
            aria-controls="jfNavOverlay">

            <span class="jf-nav-trigger-label">OPEN THE INDEX</span>

            <span class="jf-nav-trigger-symbol" aria-hidden="true">
                <span></span>
                <span></span>
            </span>

        </button>

    </header>


    <div class="jf-nav-overlay" id="jfNavOverlay" aria-hidden="true">

        <div class="jf-nav-overlay-top">
            <span class="jf-nav-overlay-label">
                JACK FERVER / THE INDEX
            </span>

            <button class="jf-nav-close" id="jfNavClose" type="button">
                <span>ENOUGH FOR NOW</span>
                <span class="jf-nav-close-symbol">×</span>
            </button>
        </div>


        <div class="jf-nav-overlay-content">

            <div class="jf-nav-aside">
                <span class="jf-nav-aside-number">J/F</span>
                <span class="jf-nav-aside-copy">
                    A FEW THINGS<br>WORTH LOOKING AT.
                </span>
            </div>

            <nav class="jf-nav-menu" aria-label="Main navigation">

                ${CONFIG.links.map(item => item.expand && workListMarkup ? `
                    <button class="jf-nav-menu-item jf-nav-menu-toggle" type="button" data-nav-number="${item.number}" data-nav-work-toggle aria-expanded="false" aria-controls="jfNavWorkList">
                        <span class="jf-nav-menu-number">${item.number}</span>
                        <span class="jf-nav-menu-label">${item.label}</span>
                        <span class="jf-nav-menu-arrow" aria-hidden="true">↗</span>
                    </button>
                    <div class="jf-nav-work-list" id="jfNavWorkList" hidden>
                        ${workListMarkup}
                    </div>
                ` : `
                    <a class="jf-nav-menu-item" data-nav-number="${item.number}" href="${item.url}">
                        <span class="jf-nav-menu-number">${item.number}</span>
                        <span class="jf-nav-menu-label">${item.label}</span>
                        <span class="jf-nav-menu-arrow" aria-hidden="true">↗</span>
                    </a>
                `).join("")}

            </nav>

        </div>


        <div class="jf-nav-overlay-bottom">

            <div class="jf-nav-footer-left">
                <span class="jf-nav-footer-name">
                    ${CONFIG.brand}<span>.</span>
                </span>
                <span id="jfNavStatus">${CONFIG.status}</span>
            </div>

            <div class="jf-nav-footer-right">
                <span>NEW YORK</span>
                <span>© ${new Date().getFullYear()}</span>
            </div>

        </div>

    </div>

    `;


    /* ========================================================
       INITIALIZE
    ======================================================== */

    function initialize() {

        if (document.getElementById("jfNav")) return;

        document.body.insertAdjacentHTML("afterbegin", markup);

        const nav = document.getElementById("jfNav");
        const overlay = document.getElementById("jfNavOverlay");
        const trigger = document.getElementById("jfNavTrigger");
        const close = document.getElementById("jfNavClose");

        let previousFocus = null;


        function openNavigation() {

            previousFocus = document.activeElement;

            overlay.classList.add("is-open");
            overlay.setAttribute("aria-hidden", "false");
            trigger.setAttribute("aria-expanded", "true");

            document.body.classList.add("jf-nav-open");

            close.focus();
        }


        function closeNavigation() {

            overlay.classList.remove("is-open");
            overlay.setAttribute("aria-hidden", "true");
            trigger.setAttribute("aria-expanded", "false");

            document.body.classList.remove("jf-nav-open");

            if (previousFocus) previousFocus.focus();
        }


        trigger.addEventListener("click", openNavigation);
        close.addEventListener("click", closeNavigation);


        overlay.querySelectorAll(".jf-nav-menu-item[href], .jf-nav-work-link").forEach(link => {
            link.addEventListener("click", closeNavigation);
        });

        const workToggle = overlay.querySelector("[data-nav-work-toggle]");
        const workList = overlay.querySelector("#jfNavWorkList");

        workList?.addEventListener("transitionend", event => {
            if (event.target === workList && event.propertyName === "max-height" && !workList.classList.contains("is-expanded")) {
                workList.hidden = true;
            }
        });

        workToggle?.addEventListener("click", () => {
            const expanded = workToggle.getAttribute("aria-expanded") !== "true";
            workToggle.setAttribute("aria-expanded", String(expanded));
            overlay.classList.toggle("has-work-open", expanded);

            if (expanded) {
                workList.hidden = false;
                workList.inert = false;
                workList.setAttribute("aria-hidden", "false");
                void workList.offsetHeight;
                requestAnimationFrame(() => {
                    if (workToggle.getAttribute("aria-expanded") === "true") workList.classList.add("is-expanded");
                });
            } else {
                workList.inert = true;
                workList.setAttribute("aria-hidden", "true");
                workList.classList.remove("is-expanded");
                if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) workList.hidden = true;
            }
        });


        document.addEventListener("keydown", event => {

            if (!overlay.classList.contains("is-open")) return;

            if (event.key === "Escape") {
                closeNavigation();
            }

            if (event.key === "Tab") {

                const focusable = Array.from(overlay.querySelectorAll(
                    'a[href], button:not([disabled])'
                )).filter(element => !element.closest("[hidden]"));

                const first = focusable[0];
                const last = focusable[focusable.length - 1];

                if (event.shiftKey && document.activeElement === first) {
                    event.preventDefault();
                    last.focus();
                }

                if (!event.shiftKey && document.activeElement === last) {
                    event.preventDefault();
                    first.focus();
                }
            }
        });


        /* HIDE ON DOWNWARD SCROLL */

        let lastScroll = window.scrollY;
        let ticking = false;

        window.addEventListener("scroll", () => {

            if (ticking) return;

            ticking = true;

            window.requestAnimationFrame(() => {

                const currentScroll = window.scrollY;
                const difference = currentScroll - lastScroll;

                if (!overlay.classList.contains("is-open")) {

                    if (currentScroll < 100 || difference < -5) {
                        nav.classList.remove("is-hidden");
                    }

                    if (difference > 5 && currentScroll > 150) {
                        nav.classList.add("is-hidden");
                    }
                }

                lastScroll = currentScroll;
                ticking = false;

            });

        }, { passive: true });


        /* REVEAL WHEN POINTER APPROACHES TOP */

        document.addEventListener("mousemove", event => {

            if (
                event.clientY < 90 &&
                !overlay.classList.contains("is-open")
            ) {
                nav.classList.remove("is-hidden");
            }

        });

    }


    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initialize);
    } else {
        initialize();
    }

})();
