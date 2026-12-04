
/* =========================================================
   SBSB LAW INTRANET
   CENTRALIZED HEADER AND FOOTER
   VERSION 1.0

   This file controls:
   - Company logo
   - Navigation menu
   - Support links
   - Directory links
   - Gallery links
   - Intranet search
   - Mobile navigation
   - Active page highlighting
   - Footer

   Compatible with:
   - Light Mode
   - Dark Mode
   - Midnight Mode
   - SBSB Settings Gear
   ========================================================= */

(function () {

    "use strict";


    /* Prevent duplicate initialization */

    if (window.SBSBLayoutLoaded) {
        return;
    }

    window.SBSBLayoutLoaded = true;


    /* =====================================================
       CENTRALIZED HEADER

       Make all future navigation changes here.
       ===================================================== */

    const headerHTML = `

    <header
        id="header"
        class="header-effect-shrink"
        data-plugin-options="{
            'stickyEnabled': true,
            'stickyEffect': 'shrink',
            'stickyEnableOnBoxed': true,
            'stickyEnableOnMobile': false,
            'stickyChangeLogo': true,
            'stickyStartAt': 30,
            'stickyHeaderContainerHeight': 70
        }">

        <div class="header-body">

            <div class="header-container container">

                <div class="header-row">


                    <!-- =================================
                         COMPANY LOGO
                         ================================= -->

                    <div class="header-column">

                        <div class="header-row">

                            <div class="header-logo">

                                <a href="index.html">

                                    <img
                                        alt="SBSB Law"
                                        style="width: 90px; height: auto;"
                                        data-sticky-width="90"
                                        data-sticky-height="90"
                                        src="sbsblaw-logo.png">

                                </a>

                            </div>

                        </div>

                    </div>


                    <!-- =================================
                         MAIN NAVIGATION
                         ================================= -->

                    <div class="header-column justify-content-end">

                        <div class="header-row">

                            <div class="
                                header-nav
                                header-nav-line
                                header-nav-top-line
                                header-nav-top-line-with-border
                                order-2
                                order-lg-1
                            ">

                                <div class="
                                    header-nav-main
                                    header-nav-main-square
                                    header-nav-main-effect-2
                                    header-nav-main-sub-effect-1
                                ">

                                    <nav class="collapse"
                                         aria-label="Main navigation">

                                        <ul class="nav nav-pills"
                                            id="mainNav">


                                            <!-- =================
                                                 HOME
                                                 ================= -->

                                            <li class="dropdown">

                                                <a
                                                    class="dropdown-item dropdown-toggle"
                                                    href="index.html">

                                                    Home

                                                </a>

                                            </li>


                                            <!-- =================
                                                 SUPPORT
                                                 ================= -->

                                            <li class="dropdown">

                                                <a
                                                    class="dropdown-item dropdown-toggle"
                                                    href="#">

                                                    Support

                                                </a>

                                                <ul class="dropdown-menu">

                                                    <li>

                                                        <a
                                                            class="dropdown-item"
                                                            href="mailto:helpdesk@sbsblaw.com">

                                                            IT Ticket

                                                        </a>

                                                    </li>

                                                    <li>

                                                        <a
                                                            class="dropdown-item"
                                                            href="osr.html">

                                                            Office Service Request

                                                        </a>

                                                    </li>

                                                    <li>

                                                        <a
                                                            class="dropdown-item"
                                                            href="conf.html">

                                                            Conf. Room Request

                                                        </a>

                                                    </li>

                                                    <li>

                                                        <a
                                                            class="dropdown-item"
                                                            href="hrinfo.html">

                                                            PTO &amp; Benefits Info

                                                        </a>

                                                    </li>

                                                    <li>

                                                        <a
                                                            class="dropdown-item"
                                                            href="https://employee-sbsbacademy.talentlms.com/plus/login">

                                                            SBSB Academy

                                                        </a>

                                                    </li>

                                                </ul>

                                            </li>


                                            <!-- =================
                                                 DIRECTORY
                                                 ================= -->

                                            <li class="dropdown">

                                                <a
                                                    class="dropdown-item dropdown-toggle"
                                                    href="#">

                                                    Directory

                                                </a>

                                                <ul class="dropdown-menu">

                                                    <li>

                                                        <a
                                                            class="dropdown-item"
                                                            href="extension.html">

                                                            Extension List

                                                        </a>

                                                    </li>

                                                    <li>

                                                        <a
                                                            class="dropdown-item"
                                                            href="orgchart.html">

                                                            Org Chart

                                                        </a>

                                                    </li>

                                                    <li>

                                                        <a
                                                            class="dropdown-item"
                                                            href="Help.html">

                                                            Who to Call

                                                        </a>

                                                    </li>

                                                </ul>

                                            </li>


                                            <!-- =================
                                                 EVENTS
                                                 ================= -->

                                            <li class="dropdown">

                                                <a
                                                    class="dropdown-item dropdown-toggle"
                                                    href="event calendar.html">

                                                    Events

                                                </a>

                                            </li>

                                            <!-- TOOLBOX -->

                                            <li class="dropdown">
                                                <a class="dropdown-item" href="toolbox.html">
                                                    Tools
                                                </a>
                                            </li>


                                            <!-- =================
                                                 GALLERIES
                                                 ================= -->

                                            <li class="dropdown">

                                                <a
                                                    class="dropdown-item dropdown-toggle"
                                                    href="#">

                                                    Galleries

                                                </a>

                                                <ul class="dropdown-menu">

                                                    <li>

                                                        <a
                                                            class="dropdown-item"
                                                            href="gallery.html">

                                                            Christmas Party 2024

                                                        </a>

                                                    </li>

                                                    <li>

                                                        <a
                                                            class="dropdown-item"
                                                            href="Christmas-2025.html">

                                                            Christmas Party 2025

                                                        </a>

                                                    </li>

                                                </ul>

                                            </li>


                                            <!-- =================
                                                 INTRANET SEARCH
                                                 ================= -->

                                            <li class="
                                                nav-item
                                                intranet-search-nav
                                            ">

                                                <form
                                                    id="intranetSearchForm"
                                                    class="intranet-search-form"
                                                    action="search.html"
                                                    method="get">

                                                    <input
                                                        id="intranetSearchInput"
                                                        class="intranet-search-input"
                                                        type="search"
                                                        name="q"
                                                        placeholder="Search..."
                                                        aria-label="Search Intranet"
                                                        autocomplete="off">

                                                    <button
                                                        type="submit"
                                                        aria-label="Search">

                                                        <i class="fas fa-search"
                                                           aria-hidden="true"></i>

                                                    </button>

                                                </form>

                                            </li>

                                        </ul>

                                    </nav>

                                </div>


                                <!-- =====================
                                     MOBILE MENU BUTTON
                                     ===================== -->

                                <button
                                    type="button"
                                    class="btn header-btn-collapse-nav"
                                    data-bs-toggle="collapse"
                                    data-bs-target=".header-nav-main nav"
                                    aria-label="Toggle navigation"
                                    aria-expanded="false">

                                    <i class="fas fa-bars"
                                       aria-hidden="true"></i>

                                </button>

                            </div>


                            <!--
                                The appearance settings gear
                                is automatically inserted here
                                by intranet-themes.js.
                            -->


                        </div>

                    </div>

                </div>

            </div>

        </div>

    </header>

    `;


    /* =====================================================
       CENTRALIZED FOOTER

       Make all future footer changes here.
       ===================================================== */

    const footerHTML = `

        <div class="container py-2">

            <div class="row py-4">


                <!-- COMPANY LOGO -->

                <div class="
                    col-lg-1
                    d-flex
                    align-items-center
                    justify-content-center
                    justify-content-lg-start
                    mb-2
                    mb-lg-0
                ">

                    <a
                        href="index.html"
                        class="logo pe-0 pe-lg-3">

                        <img
                            alt="SBSB Law"
                            src="sbsblaw-logo.png"
                            class="opacity-7"
                            height="50">

                    </a>

                </div>


                <!-- COPYRIGHT -->

                <div class="
                    col-lg-7
                    d-flex
                    align-items-center
                    justify-content-center
                    justify-content-lg-start
                    mb-4
                    mb-lg-0
                ">

                    <p>

                        SBSB Law ${new Date().getFullYear()}

                    </p>

                </div>


                <!-- FUTURE FOOTER CONTENT -->

                <div class="
                    col-lg-4
                    d-flex
                    align-items-center
                    justify-content-center
                    justify-content-lg-end
                ">

                </div>

            </div>

        </div>

    `;


    /* =====================================================
       LOAD EXISTING SEARCH STYLESHEET

       Automatically adds the existing search CSS
       if the current page does not already have it.
       ===================================================== */

    function loadSearchStyles() {

        const searchCSS = new URL(
            "css/intranet-search.css",
            document.baseURI
        );

        const alreadyLoaded = Array.from(
            document.querySelectorAll(
                'link[rel="stylesheet"]'
            )
        ).some(function (link) {

            return new URL(
                link.href,
                document.baseURI
            ).pathname === searchCSS.pathname;

        });


        if (!alreadyLoaded) {

            const stylesheet =
                document.createElement("link");

            stylesheet.rel = "stylesheet";

            stylesheet.href =
                "css/intranet-search.css";

            document.head.appendChild(stylesheet);

        }

    }


    /* =====================================================
       SEARCH BAR APPEARANCE

       Keeps the search bar readable in all three themes.
       ===================================================== */

    function loadLayoutStyles() {

        if (
            document.getElementById(
                "sbsbSharedLayoutStyles"
            )
        ) {
            return;
        }

        const styles =
            document.createElement("style");

        styles.id = "sbsbSharedLayoutStyles";

        styles.textContent = `

            /* Header search - Dark and Midnight */

            html.dark[data-intranet-theme]
            #header .intranet-search-form::before {

                background:
                    var(--sbsb-input, #30343b);

            }

            html.dark[data-intranet-theme]
            #header .intranet-search-input {

                background: transparent !important;

                color:
                    var(--sbsb-text, #ffffff) !important;

                border-color:
                    var(--sbsb-border, #484b52);

            }

            html.dark[data-intranet-theme]
            #header .intranet-search-input::placeholder {

                color:
                    var(--sbsb-muted, #cccccc);

                opacity: 1;

            }

            html.dark[data-intranet-theme]
            #header .intranet-search-form button {

                color:
                    var(--sbsb-link, #77c5ff);

            }

            html.dark[data-intranet-theme]
            #header .intranet-search-ghost-remainder {

                color:
                    var(--sbsb-muted, #cccccc);

                opacity: 0.65;

            }


            /* Keyboard accessibility */

            #header .intranet-search-form button:focus-visible {

                outline: 2px solid #0088cc;

                outline-offset: 2px;

                border-radius: 50%;

            }


            /* Footer spacing */

            .footer-copyright p {

                margin-bottom: 0;

            }


            /* Responsive header search */

            @media (max-width: 991px) {

                #header .intranet-search-nav {

                    width: 100%;

                    margin-left: 0;

                }

                #header .intranet-search-form {

                    width: 100%;

                }

            }

        `;

        document.head.appendChild(styles);

    }


    /* =====================================================
       INSERT CENTRALIZED HEADER

       Replaces the old header without touching
       the rest of the page.
       ===================================================== */

    function renderHeader() {

        const oldHeader =
            document.getElementById("header");

        if (!oldHeader) {

            console.warn(
                "SBSB Layout: Header not found."
            );

            return;

        }


        const template =
            document.createElement("template");

        template.innerHTML = headerHTML.trim();

        const newHeader =
            template.content.firstElementChild;


        if (newHeader) {

            oldHeader.replaceWith(newHeader);

        }

    }


    /* =====================================================
       INSERT CENTRALIZED FOOTER

       Preserves the surrounding page structure.
       ===================================================== */

    function renderFooter() {

        const footer = document.querySelector(
            ".footer-copyright"
        );

        if (!footer) {

            console.warn(
                "SBSB Layout: Footer not found."
            );

            return;

        }

        footer.innerHTML = footerHTML;

    }


    /* =====================================================
       AUTOMATIC ACTIVE PAGE HIGHLIGHTING

       Highlights the correct navigation item based
       on which page the employee is viewing.
       ===================================================== */

    function highlightActivePage() {

        const navigation =
            document.getElementById("mainNav");

        if (!navigation) {
            return;
        }


        function getPageName(path) {

            const filename = decodeURIComponent(
                path.split("/").pop() || "index.html"
            );

            return filename.toLowerCase();

        }


        let currentPage = getPageName(
            window.location.pathname
        );


        /* Treat the test page as Who to Call */

        if (currentPage === "help-test.html") {

            currentPage = "help.html";

        }


        const links = navigation.querySelectorAll(
            "a[href]"
        );


        /* Remove previous active highlighting */

        links.forEach(function (link) {

            link.classList.remove("active");

            link.removeAttribute("aria-current");

        });


        /* Find and highlight the current page */

        links.forEach(function (link) {

            const href = link.getAttribute("href");

            if (!href || href === "#") {
                return;
            }


            const destination = new URL(
                href,
                document.baseURI
            );


            if (
                destination.origin !==
                window.location.origin
            ) {
                return;
            }


            const destinationPage =
                getPageName(destination.pathname);


            if (destinationPage === currentPage) {

                link.classList.add("active");

                link.setAttribute(
                    "aria-current",
                    "page"
                );


                /* Highlight the parent dropdown */

                const parentDropdown =
                    link.closest("li.dropdown");

                if (parentDropdown) {

                    const parentLink =
                        parentDropdown.querySelector(
                            ":scope > a"
                        );

                    if (parentLink) {

                        parentLink.classList.add(
                            "active"
                        );

                    }

                }

            }

        });

    }


    /* =====================================================
       INITIALIZE THE SHARED LAYOUT

       This file must load before Porto's theme.js.
       ===================================================== */


loadSearchStyles();

loadLayoutStyles();

renderHeader();

renderFooter();

highlightActivePage();


/* =====================================================
   LOAD EXPANDED SETTINGS ON ALL INTRANET PAGES
   ===================================================== */

if (
    !window.SBSBPreferencesLoaded &&
    !document.querySelector(
        'script[src*="intranet-preferences.js"]'
    )
) {

    const preferencesScript =
        document.createElement("script");

    preferencesScript.src =
        "js/intranet-preferences.js?v=2";

    document.head.appendChild(preferencesScript);

}

})();



/* =========================================================
   END SBSB CENTRALIZED HEADER AND FOOTER
   ========================================================= */
