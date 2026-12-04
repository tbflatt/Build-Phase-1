
/* =====================================================
   SBSB LAW INTRANET
   PTO & BENEFITS REDESIGN
   VERSION 1.0
   ===================================================== */

(function () {

    "use strict";

    const pto = document.getElementById("pto");

    const health = document.getElementById("health");

    const documents = document.getElementById("documents");

    if (!pto || !health || !documents) return;

    const host = pto.parentElement;

    if (host.classList.contains("sbsb-benefits")) return;

    if (
        health.parentElement !== host ||
        documents.parentElement !== host
    ) return;


    /* =================================================
       APPEARANCE SETTINGS
       ================================================= */

    const style = document.createElement("style");

    style.textContent = `

        .sbsb-benefits {

            --hr-surface: #ffffff;
            --hr-text: #27313c;
            --hr-muted: #64748b;
            --hr-border: #dce2e8;
            --hr-soft: #f5f7fa;
            --hr-accent: #0077b3;
            --hr-highlight: #eaf3fa;

            max-width: 1260px;

            padding-top: 24px !important;
            padding-bottom: 36px !important;

            color: var(--hr-text);

        }


        /* DARK MODE */

        html[data-intranet-theme="dark"]
        .sbsb-benefits {

            --hr-surface: #2d2e32;
            --hr-text: #ffffff;
            --hr-muted: #cccccc;
            --hr-border: #484b52;
            --hr-soft: #383a40;
            --hr-accent: #77c5ff;
            --hr-highlight: rgba(119,197,255,.09);

        }


        /* MIDNIGHT MODE */

        html[data-intranet-theme="midnight"]
        .sbsb-benefits {

            --hr-surface: #101d33;
            --hr-text: #ffffff;
            --hr-muted: #a5b5d1;
            --hr-border: #304a70;
            --hr-soft: #192c48;
            --hr-accent: #8ebaff;
            --hr-highlight: rgba(142,186,255,.09);

        }


        /* =================================================
           PAGE HEADING
           ================================================= */

        .sbsb-hr-heading {

            display: flex;
            align-items: center;

            gap: 15px;

            margin-bottom: 24px;

        }

        .sbsb-hr-heading-icon {

            display: flex;
            align-items: center;
            justify-content: center;

            width: 52px;
            height: 52px;

            flex-shrink: 0;

            border-radius: 11px;

            background: var(--hr-highlight);
            color: var(--hr-accent);

            font-size: 22px;

        }

        .sbsb-benefits .sbsb-hr-heading h1 {

            color: var(--hr-text) !important;

            font-size: 28px;
            font-weight: 600;
            line-height: 1.4;

            letter-spacing: -.5px;

            margin: 0 0 4px;

        }

        .sbsb-benefits .sbsb-hr-heading p {

            color: var(--hr-muted) !important;

            font-size: 13px;

            margin: 0;

        }


        /* =================================================
           SECTION NAVIGATION
           ================================================= */

        .sbsb-hr-navigation {

            display: flex;
            align-items: center;
            flex-wrap: wrap;

            gap: 10px;

            margin-bottom: 24px;

        }

        .sbsb-benefits .sbsb-hr-nav-link {

            display: inline-flex;
            align-items: center;

            gap: 8px;

            padding: 10px 16px;

            border: 1px solid var(--hr-border);

            border-radius: 7px;

            background: var(--hr-surface);

            color: var(--hr-text) !important;

            text-decoration: none !important;

            font-size: 13px;
            font-weight: 500;

            transition: background-color .15s ease,
                        border-color .15s ease;

        }

        .sbsb-hr-nav-link i {

            color: var(--hr-accent);

        }

        .sbsb-benefits .sbsb-hr-nav-link:hover {

            background: var(--hr-soft);

            border-color: var(--hr-accent);

        }


        /* =================================================
           CONTENT PANELS
           ================================================= */

        .sbsb-benefits > .card {

            background: var(--hr-surface) !important;

            border: 1px solid var(--hr-border) !important;

            border-radius: 12px !important;

            box-shadow: 0 4px 18px rgba(0,0,0,.04);

            margin-bottom: 22px !important;

        }

        .sbsb-benefits > .card > .card-body {

            padding: 28px !important;

        }

        .sbsb-benefits h2 {

            color: var(--hr-text) !important;

            font-size: 21px !important;
            font-weight: 600;

            line-height: 1.5;

            letter-spacing: 0;

        }

        .sbsb-benefits h3 {

            color: var(--hr-text) !important;

            font-weight: 600;

            letter-spacing: 0;

        }

        .sbsb-benefits p {

            color: var(--hr-text) !important;

            font-size: 13px;

            line-height: 1.85;

        }

        .sbsb-benefits .muted-note {

            color: var(--hr-muted) !important;

        }

        .sbsb-benefits .text-primary {

            color: var(--hr-accent) !important;

        }

        .sbsb-benefits #pto,
        .sbsb-benefits #health,
        .sbsb-benefits #documents {

            scroll-margin-top: 110px;

        }


        /* =================================================
           PTO LAYOUT
           ================================================= */

        .sbsb-pto-grid {

            display: grid !important;

            grid-template-columns:
                minmax(0, 1.4fr)
                minmax(0, 1fr);

            align-items: start;

            gap: 28px;

            margin: 0 !important;

        }

        .sbsb-pto-grid > div {

            width: auto !important;

            max-width: none !important;

            min-width: 0;

            padding: 0 !important;

            margin: 0 !important;

        }

        .sbsb-pto-policy {

            min-width: 0;

        }

        .sbsb-benefits .sbsb-policy-title {

            color: var(--hr-text) !important;

            font-size: 14px !important;
            font-weight: 600;

            margin: 20px 0 7px;

        }


        /* Monthly PTO notice */

        .sbsb-benefits #pto .alert-info {

            background: var(--hr-highlight) !important;

            border: 1px solid var(--hr-border) !important;

            border-left: 3px solid var(--hr-accent)
                !important;

            border-radius: 7px !important;

            color: var(--hr-text) !important;

            padding: 15px 17px;

            font-size: 13px;

            line-height: 1.75;

        }


        /* =================================================
           PTO ACCRUAL TABLE
           ================================================= */

        .sbsb-benefits .sbsb-accrual-card {

            background: var(--hr-soft) !important;

            border: 1px solid var(--hr-border)
                !important;

            border-radius: 9px !important;

            box-shadow: none !important;

        }

        .sbsb-accrual-card .card-body {

            padding: 19px !important;

        }

        .sbsb-accrual-card h3 {

            font-size: 17px !important;

            margin-bottom: 14px !important;

        }

        .sbsb-benefits .sbsb-accrual-card table {

            width: 100%;

            background: transparent !important;

            color: var(--hr-text) !important;

            font-size: 12px;

            margin-bottom: 0;

        }

        .sbsb-benefits .sbsb-accrual-card thead {

            background: transparent !important;

        }

        .sbsb-benefits .sbsb-accrual-card th,
        .sbsb-benefits .sbsb-accrual-card td {

            background: transparent !important;

            color: var(--hr-text) !important;

            border-bottom:
                1px solid var(--hr-border) !important;

            padding: 12px 8px !important;

        }

        .sbsb-benefits .sbsb-accrual-card th {

            font-size: 11px;

            font-weight: 500;

            color: var(--hr-muted) !important;

        }

        .sbsb-benefits .sbsb-accrual-card td:last-child {

            color: var(--hr-accent) !important;

            font-weight: 600;

        }

        .sbsb-accrual-card td:not(:first-child) {

            font-variant-numeric: tabular-nums;

        }

        .sbsb-accrual-card hr {

            border-color: var(--hr-border);

        }


        /* =================================================
           DOCUMENT LIBRARY
           ================================================= */

        .sbsb-benefits .sbsb-documents-inner {

            border: none !important;

            border-radius: 0 !important;

            box-shadow: none !important;

            background: transparent !important;

            margin: 22px 0 0 !important;

            padding-top: 20px;

            border-top: 1px solid var(--hr-border)
                !important;

        }

        .sbsb-documents-inner > .card-body {

            padding: 0 !important;

        }

        .sbsb-document-grid {

            display: grid !important;

            grid-template-columns: 1fr;

            gap: 12px;

            margin: 0 !important;

        }

        .sbsb-document-grid > div {

            width: 100% !important;

            max-width: none !important;

            margin: 0 !important;

            padding: 0 !important;

        }

        .sbsb-benefits .doc-card {

            background: var(--hr-surface) !important;

            border: 1px solid var(--hr-border)
                !important;

            border-radius: 9px !important;

            box-shadow: none !important;

        }

        .sbsb-document-grid .doc-card > .card-body {

            display: grid;

            grid-template-columns:
                40px minmax(0, 1fr) auto;

            grid-template-rows: auto auto;

            align-items: center;

            column-gap: 15px;

            row-gap: 4px;

            padding: 17px !important;

        }

        .sbsb-hr-file-icon {

            display: flex !important;
            align-items: center;
            justify-content: center;

            grid-column: 1;
            grid-row: 1 / 3;

            width: 40px;
            height: 40px;

            background: var(--hr-highlight);

            color: var(--hr-accent);

            border-radius: 8px;

            font-size: 19px;

        }

        .sbsb-document-grid .doc-card h3 {

            grid-column: 2;
            grid-row: 1;

            margin: 0 !important;

            font-size: 15px !important;

            line-height: 1.5;

        }

        .sbsb-document-grid .doc-card .muted-note {

            grid-column: 2;
            grid-row: 2;

            font-size: 12px;

            line-height: 1.6;

            margin: 0 !important;

        }

        .sbsb-document-grid .doc-card .d-grid {

            grid-column: 3;
            grid-row: 1 / 3;

            display: flex !important;

            align-items: center;

            gap: 8px !important;

        }


        /* Document buttons */

        .sbsb-benefits .doc-card .btn {

            padding: 9px 15px !important;

            border-radius: 7px !important;

            font-size: 12px !important;

            font-weight: 500;

            text-transform: none !important;

            white-space: nowrap;

        }

        .sbsb-benefits .doc-card .btn-outline-primary,
        .sbsb-benefits .doc-card .btn-primary {

            color: #ffffff !important;

            background: #086b9c !important;

            border-color: #086b9c !important;

        }

        .sbsb-benefits .doc-card .btn-light {

            color: var(--hr-text) !important;

            background: var(--hr-soft) !important;

            border: 1px solid var(--hr-border)
                !important;

        }

        .sbsb-benefits .doc-card .btn:hover {

            filter: brightness(1.08);

        }


        /* =================================================
           HELP PANEL
           ================================================= */

        .sbsb-hr-help {

            display: flex;

            align-items: center;
            justify-content: space-between;

            gap: 16px;

            padding: 20px;

            border: 1px solid var(--hr-border);

            border-radius: 9px;

            background: var(--hr-surface);

        }

        .sbsb-hr-help-text {

            display: flex;

            align-items: center;

            gap: 13px;

        }

        .sbsb-hr-help-text > i {

            color: var(--hr-accent);

            font-size: 25px;

        }

        .sbsb-hr-help strong {

            color: var(--hr-text);

            font-size: 14px;

        }

        .sbsb-benefits .sbsb-hr-help p {

            color: var(--hr-muted) !important;

            margin: 4px 0 0;

            font-size: 12px;

        }


        /* Basic narrow-window fallback */

        @media (max-width: 991px) {

            .sbsb-pto-grid {

                grid-template-columns: 1fr;

            }

        }

        @media (max-width: 767px) {

            .sbsb-document-grid .doc-card > .card-body {

                grid-template-columns: 40px 1fr;

                row-gap: 10px;

            }

            .sbsb-document-grid .doc-card .d-grid {

                grid-column: 2;
                grid-row: 3;

            }

            .sbsb-hr-help {

                flex-wrap: wrap;

            }

        }

    `;

    document.head.appendChild(style);

    host.classList.add("sbsb-benefits");


    /* =================================================
       CREATE PAGE HEADING
       ================================================= */

    const heading = document.createElement("div");

    heading.className = "sbsb-hr-heading";

    heading.innerHTML = `

        <div class="sbsb-hr-heading-icon">

            <i class="fas fa-heartbeat"
               aria-hidden="true"></i>

        </div>

        <div>

            <h1>PTO &amp; Benefits</h1>

            <p>
                Employee policies, health insurance
                and benefit resources.
            </p>

        </div>

    `;

    host.prepend(heading);


    /* =================================================
       IMPROVE EXISTING SECTION NAVIGATION
       ================================================= */

    const oldNavigation =
        host.querySelector(".quick-link");

    const oldNavigationCard = oldNavigation
        ? oldNavigation.closest(".card")
        : null;

    const navigation = document.createElement("nav");

    navigation.className = "sbsb-hr-navigation";

    navigation.setAttribute(
        "aria-label",
        "Benefits sections"
    );

    navigation.innerHTML = `

        <a href="#pto"
           class="sbsb-hr-nav-link">

            <i class="fas fa-calendar-check"
               aria-hidden="true"></i>

            Paid Time Off

        </a>

        <a href="#health"
           class="sbsb-hr-nav-link">

            <i class="fas fa-heartbeat"
               aria-hidden="true"></i>

            Health Insurance

        </a>

        <a href="#documents"
           class="sbsb-hr-nav-link">

            <i class="far fa-folder-open"
               aria-hidden="true"></i>

            Documents

        </a>

    `;

    if (
        oldNavigationCard &&
        oldNavigationCard.parentElement === host
    ) {

        oldNavigationCard.replaceWith(navigation);

    } else {

        heading.after(navigation);

    }


    /* =================================================
       ORGANIZE EXISTING PTO INFORMATION

       Original policy wording remains unchanged.
       ================================================= */

    const policyColumn =
        pto.querySelector(".col-lg-8");

    const accrualColumn =
        pto.querySelector(".col-lg-4");

    if (policyColumn && accrualColumn) {

        const row = policyColumn.parentElement;

        if (row === accrualColumn.parentElement) {

            row.classList.add("sbsb-pto-grid");

        }

        policyColumn.classList.add("sbsb-pto-policy");

        const paragraphs = Array.from(
            policyColumn.querySelectorAll(":scope > p")
        );

        const policyHeadings = [

            "Eligibility and accrual",

            "Requesting time off",

            "PTO compensation and holidays",

            "Unused PTO at termination"

        ];


        /* Add headings only if the original
           four-paragraph structure is present. */

        if (paragraphs.length === 4) {

            paragraphs.forEach(function (paragraph, index) {

                const title = document.createElement("h3");

                title.className = "sbsb-policy-title";

                title.textContent = policyHeadings[index];

                paragraph.before(title);

            });

        }


        const accrualCard =
            accrualColumn.querySelector(".card");

        if (accrualCard) {

            accrualCard.classList.add(
                "sbsb-accrual-card"
            );

        }

    }


    /* =================================================
       CONSOLIDATE BENEFIT DOCUMENTS

       Remove duplicate PDF cards only when the same
       document links exist in the Documents section.
       ================================================= */

    const healthBody =
        health.querySelector(":scope > .card-body");

    const documentsBody =
        documents.querySelector(":scope > .card-body");

    const healthRows = healthBody
        ? Array.from(
            healthBody.querySelectorAll(":scope > .row")
          )
        : [];

    const healthCards = Array.from(
        health.querySelectorAll(".doc-card")
    );

    const documentCards = Array.from(
        documents.querySelectorAll(".doc-card")
    );


    /* Verify every original PDF link is retained. */

    const existingDocumentLinks = new Set(

        Array.from(
            documents.querySelectorAll("a[href]")
        ).map(link => link.href)

    );

    const healthLinks = Array.from(
        health.querySelectorAll("a[href]")
    );

    const canConsolidate =

        healthBody &&
        documentsBody &&
        healthRows.length > 0 &&
        healthCards.length > 0 &&
        healthLinks.length > 0 &&

        healthLinks.every(function (link) {

            return existingDocumentLinks.has(link.href);

        });


    if (canConsolidate) {


        /* Preserve descriptions from duplicate cards. */

        healthCards.forEach(function (oldCard) {

            const oldLink =
                oldCard.querySelector("a[href]");

            const oldDescription =
                oldCard.querySelector(".muted-note");

            if (!oldLink || !oldDescription) return;

            const matchingCard = documentCards.find(
                function (card) {

                    return Array.from(
                        card.querySelectorAll("a[href]")
                    ).some(function (link) {

                        return link.href === oldLink.href;

                    });

                }
            );

            if (!matchingCard) return;

            const description =
                matchingCard.querySelector(".muted-note");

            if (description) {

                const extra =
                    oldDescription.textContent.trim();

                if (
                    extra &&
                    !description.textContent.includes(extra)
                ) {

                    description.append(

                        document.createTextNode(
                            " — " + extra
                        )

                    );

                }

            }

        });


        /* Remove only the duplicate document rows. */

        healthRows.forEach(function (row) {

            row.remove();

        });


        /* Keep the existing #documents anchor. */

        documents.classList.add(
            "sbsb-documents-inner"
        );

        healthBody.appendChild(documents);

    }


    /* =================================================
       STYLE THE DOCUMENT LIBRARY

       All original Open and Download links remain.
       ================================================= */

    const documentGrid = documentsBody
        ? documentsBody.querySelector(":scope > .row")
        : null;

    if (documentGrid) {

        documentGrid.classList.add(
            "sbsb-document-grid"
        );

        documentCards.forEach(function (card) {

            const body =
                card.querySelector(":scope > .card-body");

            if (!body) return;

            const icon = document.createElement("i");

            icon.className =
                "far fa-file-pdf sbsb-hr-file-icon";

            icon.setAttribute(
                "aria-hidden",
                "true"
            );

            body.prepend(icon);

        });

    }


    /* =================================================
       ADD WHO TO CALL SHORTCUT
       ================================================= */

    const help = document.createElement("div");

    help.className = "sbsb-hr-help";

    help.innerHTML = `

        <div class="sbsb-hr-help-text">

            <i class="far fa-question-circle"
               aria-hidden="true"></i>

            <div>

                <strong>
                    Have a PTO or benefits question?
                </strong>

                <p>
                    Find the appropriate person in
                    the Who to Call directory.
                </p>

            </div>

        </div>

        <a href="Help.html"
           class="sbsb-hr-nav-link">

            Who to Call

            <i class="fas fa-arrow-right"
               aria-hidden="true"></i>

        </a>

    `;

    host.appendChild(help);

})();


/* =====================================================
   END SBSB PTO & BENEFITS REDESIGN
   ===================================================== */
