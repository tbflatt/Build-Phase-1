
/* =========================================================
   SBSB LAW INTRANET
   WHO TO CALL DIRECTORY
   VERSION 1.0
   ========================================================= */

(function () {

    "use strict";

    /* Find the existing directory area */

    const oldSearch = document.getElementById("wdwSearch");

    if (!oldSearch) return;

    const host = oldSearch.closest(".container");

    if (!host || host.querySelector(".footer-copyright")) {
        return;
    }

    if (host.classList.contains("sbsb-wdw")) return;


    /* =====================================================
       DIRECTORY DATA

       Continue using the original JSON file.
       ===================================================== */

    let people = {};
    let items = [];
    let updated = "—";
    let loading = false;

    const officeNames = {
        "ALL": "All Offices",
        "HOU": "Houston",
        "DALLAS": "Dallas",
        "CORPUS CHRISTI": "Corpus Christi",
        "NEW ORLEANS": "New Orleans"
    };


    /* =====================================================
       SHARED HELPERS
       ===================================================== */

    function normalize(value) {

        return String(value ?? "")
            .toLowerCase()
            .trim();

    }

    function escapeHtml(value) {

        return String(value ?? "")
            .replaceAll("&", "&amp;")
            .replaceAll("<", "&lt;")
            .replaceAll(">", "&gt;")
            .replaceAll('"', "&quot;")
            .replaceAll("'", "&#039;");

    }

    function officeCode(value) {

        return String(value ?? "")
            .trim()
            .toUpperCase();

    }

    function officeName(value) {

        const code = officeCode(value);

        return officeNames[code] || value || "—";

    }


    /* =====================================================
       DIRECTORY APPEARANCE
       ===================================================== */

    const style = document.createElement("style");

    style.id = "sbsbDirectoryStyles";

    style.textContent = `

        /* LIGHT MODE */

        .sbsb-wdw {

            --wdw-surface: #ffffff;
            --wdw-text: #27313c;
            --wdw-muted: #64748b;
            --wdw-border: #dce2e8;
            --wdw-input: #ffffff;
            --wdw-soft: #f5f7fa;
            --wdw-accent: #0077b3;
            --wdw-accent-soft: #eaf3fa;
            --wdw-shadow: rgba(0,0,0,.04);

            max-width: 1260px;

            padding-top: 24px !important;
            padding-bottom: 32px !important;

        }


        /* DARK AND MIDNIGHT MODE */

        html.dark[data-intranet-theme] .sbsb-wdw {

            --wdw-surface: var(--sbsb-surface, #2d2e32);
            --wdw-text: var(--sbsb-text, #ffffff);
            --wdw-muted: var(--sbsb-muted, #cccccc);
            --wdw-border: var(--sbsb-border, #484b52);
            --wdw-input: var(--sbsb-input, #383a40);
            --wdw-soft: var(--sbsb-hover, #383a40);
            --wdw-accent: var(--sbsb-link, #77c5ff);
            --wdw-accent-soft: rgba(119,197,255,.09);
            --wdw-shadow: rgba(0,0,0,.15);

        }


        /* PAGE HEADING */

        .sbsb-wdw-heading {

            display: flex;
            align-items: center;

            gap: 15px;

            margin-bottom: 24px;

        }

        .sbsb-wdw-heading-icon {

            display: flex;
            align-items: center;
            justify-content: center;

            width: 52px;
            height: 52px;

            flex-shrink: 0;

            border-radius: 11px;

            background: var(--wdw-accent-soft);
            color: var(--wdw-accent);

            font-size: 21px;

        }

        .sbsb-wdw .sbsb-wdw-heading h1 {

            color: var(--wdw-text) !important;

            font-size: 28px;
            font-weight: 600;
            line-height: 1.4;

            margin: 0 0 4px;

            letter-spacing: -.5px;

        }

        .sbsb-wdw .sbsb-wdw-heading p {

            color: var(--wdw-muted) !important;

            font-size: 13px;
            margin: 0;

        }


        /* SEARCH AND FILTER PANEL */

        .sbsb-wdw-filters {

            padding: 20px;

            border: 1px solid var(--wdw-border);
            border-radius: 11px;

            background: var(--wdw-surface);

            box-shadow: 0 4px 16px var(--wdw-shadow);

        }

        .sbsb-wdw-search-wrap {

            position: relative;

            margin-bottom: 18px;

        }

        .sbsb-wdw-search-wrap > i {

            position: absolute;

            left: 16px;
            top: 50%;

            transform: translateY(-50%);

            color: var(--wdw-accent);

            pointer-events: none;

            z-index: 2;

        }

        .sbsb-wdw #wdwSearch {

            width: 100%;
            height: 49px;

            padding: 10px 16px 10px 43px !important;

            border-radius: 8px !important;

            border: 1px solid var(--wdw-border) !important;

            background: var(--wdw-input) !important;
            color: var(--wdw-text) !important;

            font-size: 14px;

        }

        .sbsb-wdw #wdwSearch::placeholder {

            color: var(--wdw-muted);

            opacity: .85;

        }

        .sbsb-wdw-filter-row {

            display: grid;

            grid-template-columns: 1fr 1fr auto;

            align-items: end;

            gap: 15px;

        }

        .sbsb-wdw-filter-row label {

            display: block;

            margin-bottom: 6px;

            color: var(--wdw-text) !important;

            font-size: 12px;
            font-weight: 500;

        }

        .sbsb-wdw .form-select {

            min-height: 40px;

            border: 1px solid var(--wdw-border) !important;
            border-radius: 7px !important;

            background-color: var(--wdw-input) !important;
            color: var(--wdw-text) !important;

            font-size: 13px;

        }

        .sbsb-wdw #wdwSearch:focus,
        .sbsb-wdw .form-select:focus {

            border-color: var(--wdw-accent) !important;

            box-shadow: 0 0 0 3px var(--wdw-accent-soft)
                !important;

        }


        /* SECONDARY BUTTONS */

        .sbsb-wdw .sbsb-wdw-button {

            display: inline-flex;

            align-items: center;
            justify-content: center;

            gap: 8px;

            min-height: 36px;

            padding: 8px 13px;

            border: 1px solid var(--wdw-border);

            border-radius: 7px;

            background: var(--wdw-surface);

            color: var(--wdw-text) !important;

            font-size: 12px;

            cursor: pointer;

            white-space: nowrap;

        }

        .sbsb-wdw .sbsb-wdw-button:hover {

            border-color: var(--wdw-accent);

            background: var(--wdw-soft);

        }

        .sbsb-wdw .sbsb-wdw-button:disabled {

            opacity: .5;

            cursor: default;

        }


        /* RESULTS TOOLBAR */

        .sbsb-wdw-toolbar {

            display: flex;

            align-items: center;
            justify-content: space-between;

            gap: 12px;

            margin: 24px 0 13px;

        }

        .sbsb-wdw-result-count {

            color: var(--wdw-text);

            font-size: 14px;
            font-weight: 600;

        }

        .sbsb-wdw-updated {

            color: var(--wdw-muted);

            font-size: 11px;

            margin-top: 3px;

        }


        /* TWO-COLUMN DIRECTORY */

        .sbsb-wdw-results {

            display: grid;

            grid-template-columns: repeat(2, minmax(0,1fr));

            align-items: start;

            gap: 15px;

        }

        .sbsb-wdw-result {

            min-width: 0;

            padding: 19px;

            border: 1px solid var(--wdw-border);

            border-radius: 10px;

            background: var(--wdw-surface);

            box-shadow: 0 3px 12px var(--wdw-shadow);

            transition: border-color .15s ease;

        }

        .sbsb-wdw-result:hover {

            border-color: var(--wdw-accent);

        }


        /* DEPARTMENT AND OFFICE */

        .sbsb-wdw-card-meta {

            display: flex;

            align-items: center;
            flex-wrap: wrap;

            gap: 8px;

            margin-bottom: 13px;

        }

        .sbsb-wdw-department {

            display: inline-block;

            padding: 4px 8px;

            border-radius: 5px;

            background: var(--wdw-accent-soft);

            color: var(--wdw-accent);

            font-size: 10px;
            font-weight: 600;

        }

        .sbsb-wdw-office {

            display: inline-flex;

            align-items: center;

            gap: 5px;

            color: var(--wdw-muted);

            font-size: 10px;

        }


        /* TOPIC AND NOTES */

        .sbsb-wdw .sbsb-wdw-topic {

            margin: 0 0 15px;

            font-size: 16px;
            font-weight: 600;

            line-height: 1.55;

            letter-spacing: 0;

            color: var(--wdw-text) !important;

        }

        .sbsb-wdw .sbsb-wdw-note {

            display: flex;

            align-items: flex-start;

            gap: 8px;

            margin: 0 0 15px;

            padding: 10px 12px;

            background: var(--wdw-soft);

            border-radius: 6px;

            color: var(--wdw-muted) !important;

            font-size: 12px;
            line-height: 1.6;

        }

        .sbsb-wdw-note i {

            color: var(--wdw-accent);

            margin-top: 3px;

        }


        /* CONTACT SECTION */

        .sbsb-wdw-contacts {

            padding-top: 12px;

            border-top: 1px solid var(--wdw-border);

        }

        .sbsb-wdw-contact-label {

            color: var(--wdw-muted);

            font-size: 10px;
            font-weight: 600;

            letter-spacing: .6px;

            text-transform: uppercase;

            margin-bottom: 7px;

        }

        .sbsb-wdw-person {

            margin-bottom: 6px;

            border-radius: 7px;

        }

        .sbsb-wdw-person > summary {

            display: flex;

            align-items: center;

            gap: 10px;

            padding: 8px;

            border-radius: 7px;

            list-style: none;

            cursor: pointer;

        }

        .sbsb-wdw-person > summary::-webkit-details-marker {

            display: none;

        }

        .sbsb-wdw-person > summary:hover,
        .sbsb-wdw-person[open] {

            background: var(--wdw-soft);

        }

        .sbsb-wdw-person-icon {

            display: flex;

            align-items: center;
            justify-content: center;

            flex-shrink: 0;

            width: 34px;
            height: 34px;

            border-radius: 50%;

            background: var(--wdw-accent-soft);

            color: var(--wdw-accent);

            font-size: 13px;

        }

        .sbsb-wdw-person-info {

            flex: 1;

            min-width: 0;

        }

        .sbsb-wdw-person-name {

            display: block;

            color: var(--wdw-text);

            font-size: 13px;
            font-weight: 500;

            overflow-wrap: anywhere;

        }

        .sbsb-wdw-person-subtitle {

            display: block;

            color: var(--wdw-muted);

            font-size: 11px;

            margin-top: 2px;

        }

        .sbsb-wdw-chevron {

            color: var(--wdw-muted);

            font-size: 10px;

            transition: transform .2s ease;

        }

        .sbsb-wdw-person[open] .sbsb-wdw-chevron {

            transform: rotate(180deg);

        }


        /* EXPANDED CONTACT DETAILS */

        .sbsb-wdw-person-details {

            display: grid;

            gap: 9px;

            padding: 5px 12px 15px 52px;

            font-size: 12px;

            overflow-wrap: anywhere;

        }

        .sbsb-wdw-detail-line {

            display: flex;

            align-items: flex-start;

            gap: 8px;

            color: var(--wdw-text);

        }

        .sbsb-wdw-detail-line i {

            width: 15px;

            flex-shrink: 0;

            color: var(--wdw-accent);

            margin-top: 4px;

        }

        .sbsb-wdw .sbsb-wdw-detail-line a {

            color: var(--wdw-accent) !important;

            text-decoration: none;

        }

        .sbsb-wdw .sbsb-wdw-detail-line a:hover {

            text-decoration: underline;

        }


        /* EMPTY, LOADING AND ERROR STATES */

        .sbsb-wdw-status {

            padding: 36px 20px;

            background: var(--wdw-surface);

            border: 1px solid var(--wdw-border);

            border-radius: 10px;

            text-align: center;

            color: var(--wdw-muted);

            font-size: 13px;

        }

        .sbsb-wdw-status > i {

            display: block;

            margin-bottom: 14px;

            color: var(--wdw-accent);

            font-size: 24px;

        }

        .sbsb-wdw-status[hidden] {

            display: none !important;

        }


        /* DISCLAIMER */

        .sbsb-wdw-disclaimer {

            display: flex;

            align-items: flex-start;

            gap: 9px;

            padding: 14px 15px;

            margin-top: 22px;

            border: 1px solid var(--wdw-border);

            border-radius: 7px;

            color: var(--wdw-muted);

            font-size: 12px;

        }

        .sbsb-wdw-disclaimer i {

            color: var(--wdw-accent);

            margin-top: 3px;

        }


        /* KEYBOARD ACCESSIBILITY */

        .sbsb-wdw button:focus-visible,
        .sbsb-wdw summary:focus-visible,
        .sbsb-wdw a:focus-visible {

            outline: 2px solid var(--wdw-accent);

            outline-offset: 3px;

        }


        /* Basic narrow-window fallback */

        @media (max-width: 767px) {

            .sbsb-wdw-results,
            .sbsb-wdw-filter-row {

                grid-template-columns: 1fr;

            }

        }

        @media (prefers-reduced-motion: reduce) {

            .sbsb-wdw * {

                transition: none !important;

            }

        }

    `;

    document.head.appendChild(style);


    /* =====================================================
       REBUILD DIRECTORY CONTENT

       Does not modify the surrounding header or footer.
       ===================================================== */

    host.classList.add("sbsb-wdw");

    host.innerHTML = `

        <!-- PAGE HEADING -->

        <div class="sbsb-wdw-heading">

            <div class="sbsb-wdw-heading-icon">

                <i class="fas fa-address-book"
                   aria-hidden="true"></i>

            </div>

            <div>

                <h1>Who to Call</h1>

                <p>
                    Find the right person or department
                    for your question.
                </p>

            </div>

        </div>


        <!-- SEARCH AND FILTERS -->

        <div class="sbsb-wdw-filters">

            <div class="sbsb-wdw-search-wrap">

                <i class="fas fa-search"
                   aria-hidden="true"></i>

                <input

                    id="wdwSearch"

                    type="search"

                    class="form-control"

                    placeholder="Search topics, departments, contact names or keywords..."

                    aria-label="Search Who to Call directory"

                    autocomplete="off"

                >

            </div>


            <div class="sbsb-wdw-filter-row">

                <div>

                    <label for="officeSelect">
                        Office
                    </label>

                    <select id="officeSelect"
                            class="form-select">

                        <option value="ALL">
                            All Offices
                        </option>

                        <option value="HOU">
                            Houston
                        </option>

                        <option value="DALLAS">
                            Dallas
                        </option>

                        <option value="CORPUS CHRISTI">
                            Corpus Christi
                        </option>

                        <option value="NEW ORLEANS">
                            New Orleans
                        </option>

                    </select>

                </div>


                <div>

                    <label for="wdwDepartment">
                        Department
                    </label>

                    <select id="wdwDepartment"
                            class="form-select">

                        <option value="">
                            All Departments
                        </option>

                    </select>

                </div>


                <button

                    id="wdwClear"

                    type="button"

                    class="sbsb-wdw-button"

                >

                    <i class="fas fa-times"
                       aria-hidden="true"></i>

                    Clear filters

                </button>

            </div>

        </div>


        <!-- RESULTS TOOLBAR -->

        <div class="sbsb-wdw-toolbar">

            <div>

                <div class="sbsb-wdw-result-count"
                     role="status">

                    <span id="wdwCount">0</span>
                    results

                </div>

                <div class="sbsb-wdw-updated">

                    Last updated:
                    <span id="wdwUpdated">—</span>

                </div>

            </div>

            <button

                id="wdwReload"

                type="button"

                class="sbsb-wdw-button"

            >

                <i class="fas fa-sync-alt"
                   aria-hidden="true"></i>

                Reload

            </button>

        </div>


        <!-- RESULTS -->

        <div id="wdwResults"
             class="sbsb-wdw-results">

        </div>


        <!-- STATUS MESSAGE -->

        <div id="wdwStatus"
             class="sbsb-wdw-status"
             role="status"
             hidden>

        </div>


        <!-- ORIGINAL DISCLAIMER -->

        <div class="sbsb-wdw-disclaimer">

            <i class="fas fa-info-circle"
               aria-hidden="true"></i>

            <div>

                Not all offices or topics are made
                available at this time. Content is
                updated as information becomes available.

            </div>

        </div>

    `;


    /* =====================================================
       ELEMENT REFERENCES
       ===================================================== */

    const search = document.getElementById("wdwSearch");

    const officeSelect =
        document.getElementById("officeSelect");

    const departmentSelect =
        document.getElementById("wdwDepartment");

    const results =
        document.getElementById("wdwResults");

    const status =
        document.getElementById("wdwStatus");

    const reloadButton =
        document.getElementById("wdwReload");

    const clearButton =
        document.getElementById("wdwClear");

    const count =
        document.getElementById("wdwCount");

    const updatedLabel =
        document.getElementById("wdwUpdated");


    /* =====================================================
       CONTACT DETAILS

       Use existing names, extensions, telephone
       numbers and emails from the JSON file.
       ===================================================== */

    function renderPerson(id) {

        const person = people[id];

        if (!person) {

            return `
                <div class="sbsb-wdw-person-name">
                    ${escapeHtml(id)}
                </div>
            `;

        }

        const name = person.name || "Contact";

        const extension = person.ext
            ? "Ext. " + person.ext
            : "View contact details";

        let details = "";


        /* Extension */

        if (person.ext) {

            details += `

                <div class="sbsb-wdw-detail-line">

                    <i class="fas fa-phone"
                       aria-hidden="true"></i>

                    <span>
                        Extension: ${escapeHtml(person.ext)}
                    </span>

                </div>

            `;

        }


        /* Telephone */

        if (person.phone) {

            const phone = String(person.phone).trim();

            const phoneLink =
                phone.replace(/[^\d+]/g, "");

            const isDialable =
                /^\+?[\d\s().-]+$/.test(phone) &&
                /^\+?\d+$/.test(phoneLink);

            details += `

                <div class="sbsb-wdw-detail-line">

                    <i class="fas fa-phone-alt"
                       aria-hidden="true"></i>

                    ${isDialable
                        ? `<a href="tel:${escapeHtml(phoneLink)}">
                            ${escapeHtml(phone)}
                           </a>`
                        : `<span>${escapeHtml(phone)}</span>`
                    }

                </div>

            `;

        }


        /* Email */

        if (person.email) {

            const email = String(person.email).trim();

            const validEmail =
                /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
                .test(email);

            details += `

                <div class="sbsb-wdw-detail-line">

                    <i class="fas fa-envelope"
                       aria-hidden="true"></i>

                    ${validEmail
                        ? `<a href="mailto:${escapeHtml(email)}">
                            ${escapeHtml(email)}
                           </a>`
                        : `<span>${escapeHtml(email)}</span>`
                    }

                </div>

            `;

        }

        if (!details) {

            details = `

                <div class="sbsb-wdw-person-subtitle">

                    No additional contact details on file.

                </div>

            `;

        }


        /* Expandable contact row */

        return `

            <details class="sbsb-wdw-person">

                <summary>

                    <span class="sbsb-wdw-person-icon">

                        <i class="fas fa-user"
                           aria-hidden="true"></i>

                    </span>

                    <span class="sbsb-wdw-person-info">

                        <span class="sbsb-wdw-person-name">

                            ${escapeHtml(name)}

                        </span>

                        <span class="sbsb-wdw-person-subtitle">

                            ${escapeHtml(extension)}

                        </span>

                    </span>

                    <i class="fas fa-chevron-down
                              sbsb-wdw-chevron"
                       aria-hidden="true"></i>

                </summary>

                <div class="sbsb-wdw-person-details">

                    ${details}

                </div>

            </details>

        `;

    }


    /* =====================================================
       RENDER A DIRECTORY CARD
       ===================================================== */

    function renderCard(item) {

        const refs = Array.isArray(item.personRefs)
            ? item.personRefs
            : [];

        const contacts = refs.length
            ? refs.map(renderPerson).join("")
            : `<div class="sbsb-wdw-person-subtitle">
                   No contact listed.
               </div>`;

        const notes = item.notes
            ? `<div class="sbsb-wdw-note">

                   <i class="fas fa-info-circle"
                      aria-hidden="true"></i>

                   <span>${escapeHtml(item.notes)}</span>

               </div>`
            : "";

        return `

            <article class="sbsb-wdw-result">

                <div class="sbsb-wdw-card-meta">

                    <span class="sbsb-wdw-department">

                        ${escapeHtml(item.dept || "—")}

                    </span>

                    <span class="sbsb-wdw-office">

                        <i class="fas fa-building"
                           aria-hidden="true"></i>

                        ${escapeHtml(officeName(item.office))}

                    </span>

                </div>


                <h2 class="sbsb-wdw-topic">

                    ${escapeHtml(item.topic || "—")}

                </h2>


                ${notes}


                <div class="sbsb-wdw-contacts">

                    <div class="sbsb-wdw-contact-label">

                        ${refs.length > 1
                            ? "Contacts"
                            : "Contact"}

                    </div>

                    ${contacts}

                </div>

            </article>

        `;

    }


    /* =====================================================
       STATUS MESSAGES
       ===================================================== */

    function showStatus(icon, message) {

        status.innerHTML = `

            <i class="fas ${icon}"
               aria-hidden="true"></i>

            ${escapeHtml(message)}

        `;

        status.hidden = false;

    }


    /* =====================================================
       SEARCH AND FILTER DIRECTORY
       ===================================================== */

    function renderResults() {

        if (loading) return;

        const query = normalize(search.value);

        const tokens = query
            .split(/\s+/)
            .filter(Boolean);

        const selectedOffice = officeSelect.value;

        const selectedDepartment =
            departmentSelect.value;


        /* Preserve firm-wide office behavior */

        let filtered = items.filter(function (item) {

            const code = officeCode(item.office);

            return selectedOffice === "ALL" ||
                   code === "ALL" ||
                   code === selectedOffice;

        });


        /* Department filter */

        if (selectedDepartment) {

            filtered = filtered.filter(function (item) {

                return String(item.dept ?? "") ===
                    selectedDepartment;

            });

        }


        /* Search all existing contact and topic fields */

        if (tokens.length) {

            filtered = filtered.filter(function (item) {

                const refs =
                    Array.isArray(item.personRefs)
                        ? item.personRefs
                        : [];

                const contactText = refs.map(function (id) {

                    const person = people[id] || {};

                    return [

                        person.name,
                        person.email,
                        person.ext,
                        person.phone

                    ].filter(Boolean).join(" ");

                }).join(" ");

                const searchableText = normalize([

                    item.topic,
                    item.office,
                    officeName(item.office),
                    item.dept,
                    item.notes,
                    contactText

                ].filter(Boolean).join(" "));

                return tokens.every(function (token) {

                    return searchableText.includes(token);

                });

            });

        }


        /* Display matching cards */

        results.innerHTML =
            filtered.map(renderCard).join("");

        count.textContent = filtered.length;

        updatedLabel.textContent = updated;

        status.hidden = true;


        /* No search results */

        if (!filtered.length) {

            showStatus(

                "fa-search",

                "No matching results. Try another keyword " +
                "or clear your filters."

            );

        }

    }


    /* =====================================================
       AUTOMATIC DEPARTMENT OPTIONS
       ===================================================== */

    function populateDepartments() {

        const previous = departmentSelect.value;

        const departments = Array.from(

            new Set(

                items
                    .map(item => String(item.dept ?? "").trim())
                    .filter(Boolean)

            )

        ).sort((a, b) => a.localeCompare(b));

        departmentSelect.replaceChildren(

            new Option("All Departments", "")

        );

        departments.forEach(function (department) {

            departmentSelect.add(

                new Option(department, department)

            );

        });

        departmentSelect.value =
            departments.includes(previous)
                ? previous
                : "";

    }


    /* =====================================================
       LOAD ORIGINAL JSON DATA
       ===================================================== */

    async function loadData() {

        if (loading) return;

        loading = true;

        reloadButton.disabled = true;

        results.innerHTML = "";

        count.textContent = "0";

        showStatus(

            "fa-spinner fa-spin",

            "Loading directory..."

        );

        try {

            const response = await fetch(

                "who-does-what.json?v=" + Date.now(),

                { cache: "no-store" }

            );

            if (!response.ok) {

                throw new Error(
                    "Directory data could not be loaded."
                );

            }

            const data = await response.json();

            if (

                !data ||
                !data.people ||
                typeof data.people !== "object" ||
                !Array.isArray(data.items)

            ) {

                throw new Error(
                    "The directory data format is invalid."
                );

            }

            people = data.people;

            items = data.items;

            updated = data.updated || "—";

            populateDepartments();

            loading = false;

            renderResults();

        } catch (error) {

            people = {};

            items = [];

            updated = "—";

            updatedLabel.textContent = updated;

            showStatus(

                "fa-exclamation-circle",

                "Unable to load the directory. " +
                "Please click Reload to try again."

            );

            console.error(error);

        } finally {

            loading = false;

            reloadButton.disabled = false;

        }

    }


    /* =====================================================
       EVENT LISTENERS
       ===================================================== */

    search.addEventListener("input", renderResults);

    officeSelect.addEventListener("change", renderResults);

    departmentSelect.addEventListener(
        "change",
        renderResults
    );

    reloadButton.addEventListener("click", loadData);

    clearButton.addEventListener("click", function () {

        search.value = "";

        officeSelect.value = "ALL";

        departmentSelect.value = "";

        renderResults();

        search.focus();

    });


    /* =====================================================
       INITIALIZE DIRECTORY
       ===================================================== */

    loadData();

})();


/* =========================================================
   END SBSB WHO TO CALL DIRECTORY
   ========================================================= */
