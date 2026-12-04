
/* =====================================================
   SBSB LAW INTRANET
   GLOBAL SEARCH SYSTEM
   VERSION 2.0

   Searches:
   - Intranet pages
   - Support resources
   - Documents
   - Who to Call
   - Employee names
   - Employee positions
   - Employee offices
   - Employee extensions

   Includes automatic Excel integration.
   ===================================================== */

(function () {

    "use strict";

    if (window.SBSBSearchLoaded) return;

    window.SBSBSearchLoaded = true;

    const INDEX_URL = "search-index.json";
    const WDW_URL = "who-does-what.json";
    const MIN_CHARS = 2;

    let searchDataPromise = null;
    let autocompleteTerms = null;
    let employeeSearchUnavailable = false;
    let resourceSearchUnavailable = false;


    /* =================================================
       SEARCH SYNONYMS
       ================================================= */

    const aliases = {

        vacation: ["pto", "paid time off"],
        leave: ["pto", "paid time off"],

        benefits: ["insurance", "401k", "health"],
        insurance: ["benefits", "health"],
        retirement: ["401k", "benefits"],

        it: ["tech", "technology", "helpdesk", "support"],
        tech: ["it", "helpdesk", "technology"],
        computer: ["it", "tech", "helpdesk"],
        printer: ["print", "office services", "it"],

        expense: [
            "emburse",
            "accounts payable",
            "reimbursement"
        ],

        reimbursement: [
            "emburse",
            "expense",
            "accounts payable"
        ],

        ap: ["accounts payable", "emburse"],
        cc: ["credit card"],

        conference: ["conf room", "meeting room"],
        meeting: ["conference", "conf room"],

        phone: ["extension", "directory"],
        extensions: ["extension", "directory"],

        people: ["directory", "org chart", "who to call"],
        staff: ["directory", "org chart", "who to call"]

    };


    /* =================================================
       BASIC HELPERS
       ================================================= */

    function normalize(value) {

        return String(value ?? "")
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLowerCase()
            .replace(/[^a-z0-9@.\s&/-]/g, " ")
            .replace(/\s+/g, " ")
            .trim();

    }


    function escapeHtml(value) {

        return String(value ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");

    }


    /* =================================================
       LOAD EMPLOYEE DIRECTORY

       Uses the shared Excel workbook reader.
       ================================================= */

    async function loadEmployeeResults() {

        if (!window.SBSBWorkbook) {

            await new Promise((resolve, reject) => {

                const script =
                    document.createElement("script");

                script.src =
                    "js/intranet-workbook.js?v=1";

                const timer = setTimeout(() => {

                    script.remove();

                    reject(
                        new Error("Workbook reader timed out.")
                    );

                }, 12000);

                script.onload = function () {

                    clearTimeout(timer);

                    resolve();

                };

                script.onerror = function () {

                    clearTimeout(timer);

                    script.remove();

                    reject(
                        new Error(
                            "Could not load intranet-workbook.js"
                        )
                    );

                };

                document.head.appendChild(script);

            });

        }

        if (
            !window.SBSBWorkbook ||
            typeof window.SBSBWorkbook.searchItems !== "function"
        ) {

            throw new Error(
                "Shared workbook reader is unavailable."
            );

        }

        return window.SBSBWorkbook.searchItems();

    }


    /* =================================================
       SEARCH TOKEN EXPANSION
       ================================================= */

    function getQueryTokens(query) {

        const base = normalize(query);

        const tokens = base
            .split(" ")
            .filter(Boolean);

        const expanded = new Set(tokens);

        tokens.forEach(token => {

            const relatedTerms =
                Array.isArray(aliases[token])
                    ? aliases[token]
                    : [];

            relatedTerms.forEach(alias => {

                normalize(alias)
                    .split(" ")
                    .filter(Boolean)
                    .forEach(part => expanded.add(part));

            });

        });

        return {

            base,
            tokens,
            expanded: Array.from(expanded)

        };

    }


    /* =================================================
       EMPLOYEE SEARCH SCORING
       ================================================= */

    function scoreEmployee(employee, q) {

        const name = normalize(employee.name);

        const extension =
            normalize(employee.extension);

        const searchable = normalize([

            employee.name,
            employee.position,
            employee.office,
            employee.extension

        ].join(" "));

        let tokens = q.tokens;

        if (tokens.length > 1) {

            tokens = tokens.filter(token =>

                ![
                    "ext",
                    "ext.",
                    "extension",
                    "extensions"
                ].includes(token)

            );

        }

        /* Every search word must match the employee */

        if (

            !tokens.length ||

            !tokens.every(token =>
                searchable.includes(token)
            )

        ) {

            return 0;

        }

        const employeeQuery = tokens.join(" ");

        if (name === employeeQuery) return 350;

        if (extension === employeeQuery) return 340;

        if (name.startsWith(employeeQuery)) return 250;

        if (name.includes(employeeQuery)) return 200;

        return 120;

    }


    /* =================================================
       REGULAR SEARCH RESULT SCORING
       ================================================= */

    function scoreItem(item, query) {

        const q = getQueryTokens(query);

        if (!q.base) return 0;


        /* Employee directory results */

        if (item.employee) {

            return scoreEmployee(item.employee, q);

        }


        /* Regular intranet resources */

        const title = normalize(item.title);

        const category = normalize(item.category);

        const description = normalize(item.description);

        const keywords = normalize(

            Array.isArray(item.keywords)
                ? item.keywords.join(" ")
                : item.keywords

        );

        const content = normalize(item.content);

        let score = 0;


        /* Full phrase matches */

        if (title === q.base) {

            score += 160;

        } else if (title.startsWith(q.base)) {

            score += 100;

        } else if (title.includes(q.base)) {

            score += 70;

        }

        if (keywords.includes(q.base)) score += 55;

        if (description.includes(q.base)) score += 30;

        if (content.includes(q.base)) score += 18;

        if (category.includes(q.base)) score += 18;


        /* Individual word matches */

        let matchedOriginal = 0;

        q.tokens.forEach(token => {

            let matched = false;

            if (title.includes(token)) {

                score += 26;
                matched = true;

            }

            if (keywords.includes(token)) {

                score += 16;
                matched = true;

            }

            if (description.includes(token)) {

                score += 9;
                matched = true;

            }

            if (content.includes(token)) {

                score += 5;
                matched = true;

            }

            if (category.includes(token)) {

                score += 5;
                matched = true;

            }

            if (matched) matchedOriginal++;

        });


        /* Synonym matches */

        q.expanded

            .filter(token => !q.tokens.includes(token))

            .forEach(token => {

                if (title.includes(token)) score += 8;

                if (keywords.includes(token)) score += 6;

                if (description.includes(token)) score += 3;

                if (content.includes(token)) score += 2;

            });


        /* Reward complete search matches */

        if (

            q.tokens.length > 1 &&

            matchedOriginal === q.tokens.length

        ) {

            score += 35;

        }


        /* Remove unrelated results */

        if (

            q.tokens.length > 1 &&

            matchedOriginal === 0

        ) {

            score = 0;

        }


        /* Prefer concise titles */

        if (score > 0 && title.length < 45) {

            score += 3;

        }

        return score;

    }


    /* =================================================
       RUN SEARCH
       ================================================= */

    function search(items, query, limit) {

        const q = normalize(query);

        if (q.length < MIN_CHARS) return [];

        return items

            .map(item => ({

                item: item,

                score: scoreItem(item, query)

            }))

            .filter(result => result.score > 0)

            .sort((a, b) =>

                b.score - a.score ||

                String(a.item.title).localeCompare(
                    String(b.item.title)
                )

            )

            .slice(0, limit || 100)

            .map(result => result.item);

    }


    /* =================================================
       LOAD JSON FILES
       ================================================= */

    async function fetchJson(url) {

        const controller = new AbortController();

        const timer = setTimeout(
            () => controller.abort(),
            12000
        );

        try {

            const response = await fetch(url, {

                cache: "no-store",

                credentials: "same-origin",

                signal: controller.signal

            });

            if (!response.ok) {

                throw new Error(

                    "Could not load " +

                    url +

                    " (" + response.status + ")"

                );

            }

            return await response.json();

        } finally {

            clearTimeout(timer);

        }

    }


    /* =================================================
       WHO TO CALL SEARCH RESULTS
       ================================================= */

    function buildWhoDoesWhatResults(json) {

        if (!json || !Array.isArray(json.items)) {

            return [];

        }

        const people = json.people || {};

        return json.items.map((row, index) => {

            const contacts = (

                Array.isArray(row.personRefs)
                    ? row.personRefs
                    : []

            )

                .map(id => people[id])

                .filter(Boolean);


            const contactNames = contacts

                .map(person => person.name)

                .filter(Boolean);


            const contactDetails = contacts

                .flatMap(person => [

                    person.email,
                    person.ext,
                    person.phone

                ])

                .filter(Boolean);


            const topic = row.topic || "Who to Call";


            return {

                id: "wdw-" + index,

                title: topic,

                category: "Who to Call",

                description: [

                    row.dept,

                    row.office && row.office !== "ALL"
                        ? row.office
                        : "All offices",

                    contactNames.join(", "),

                    row.notes

                ]

                    .filter(Boolean)

                    .join(" • "),


                url:

                    "Help.html?q=" +

                    encodeURIComponent(topic),


                keywords: [

                    row.office,

                    row.dept,

                    row.notes,

                    ...contactNames,

                    ...contactDetails

                ],


                content: [

                    topic,

                    row.office,

                    row.dept,

                    row.notes,

                    ...contactNames,

                    ...contactDetails

                ]

                    .filter(Boolean)

                    .join(" ")

            };

        });

    }


    /* =================================================
       LOAD COMPLETE SEARCH DATABASE

       Combines:
       1. Search index
       2. Who to Call
       3. Employee extension workbook
       ================================================= */

    async function loadSearchData() {

        if (!searchDataPromise) {

            searchDataPromise = Promise.allSettled([

                fetchJson(INDEX_URL),

                fetchJson(WDW_URL),

                loadEmployeeResults()

            ]).then(results => {

                let items = [];


                /* Regular intranet search index */

                if (results[0].status === "fulfilled") {

                    const indexJson = results[0].value;

                    if (Array.isArray(indexJson)) {

                        items = items.concat(indexJson);

                    } else if (

                        indexJson &&

                        Array.isArray(indexJson.items)

                    ) {

                        items = items.concat(
                            indexJson.items
                        );

                    } else {

                        resourceSearchUnavailable = true;

                    }

                } else {

                    resourceSearchUnavailable = true;

                    console.warn(

                        "Intranet search index failed:",

                        results[0].reason

                    );

                }


                /* Who to Call results */

                if (results[1].status === "fulfilled") {

                    const wdw = results[1].value;

                    if (wdw && Array.isArray(wdw.items)) {

                        items = items.concat(

                            buildWhoDoesWhatResults(wdw)

                        );

                    } else {

                        resourceSearchUnavailable = true;

                    }

                } else {

                    resourceSearchUnavailable = true;

                    console.warn(

                        "Who to Call search failed:",

                        results[1].reason

                    );

                }


                /* Employee directory results */

                if (

                    results[2].status === "fulfilled" &&

                    Array.isArray(results[2].value)

                ) {

                    items = items.concat(
                        results[2].value
                    );

                } else {

                    employeeSearchUnavailable = true;

                    console.warn(

                        "Employee directory search unavailable.",

                        results[2].reason

                    );

                }


                return items.filter(item =>

                    item && item.title && item.url

                );

            });

        }

        return searchDataPromise;

    }


    /* =================================================
       AUTOCOMPLETE TERMS
       ================================================= */

    function buildAutocompleteTerms(items) {

        const priorityTerms = [

            "PTO",
            "helpdesk",
            "benefits",
            "billing",
            "directory",
            "Emburse",
            "FedEx",
            "WestLaw",
            "conference room",
            "office services",
            "extension list",
            "organizational chart",
            "health insurance",
            "IT Ticket",
            "Who to Call"

        ];

        const terms = new Set(priorityTerms);


        function addTerm(value) {

            const term = String(value ?? "").trim();

            if (term.length >= 3) {

                terms.add(term);

            }

        }


        items.forEach(item => {

            addTerm(item.title);

            if (Array.isArray(item.keywords)) {

                item.keywords.forEach(addTerm);

            }

        });

        return Array.from(terms);

    }


    /* =================================================
       FIND AUTOCOMPLETE SUGGESTION
       ================================================= */

    async function getAutocompleteSuggestion(typed) {

        const normalizedTyped = normalize(typed);

        if (normalizedTyped.length < MIN_CHARS) {

            return "";

        }

        try {

            const items = await loadSearchData();

            if (!autocompleteTerms) {

                autocompleteTerms =
                    buildAutocompleteTerms(items);

            }

            const matchingTerms = autocompleteTerms

                .filter(term => {

                    const normalizedTerm =
                        normalize(term);

                    return (

                        normalizedTerm.startsWith(
                            normalizedTyped
                        ) &&

                        normalizedTerm !==
                            normalizedTyped &&

                        term.toLowerCase().startsWith(
                            typed.toLowerCase()
                        )

                    );

                });


            if (!matchingTerms.length) return "";


            matchingTerms.sort((a, b) =>

                normalize(a).length -

                normalize(b).length ||

                a.localeCompare(b)

            );

            return matchingTerms[0];


        } catch (error) {

            console.warn(

                "Autocomplete failed:",

                error

            );

            return "";

        }

    }


    /* =================================================
       HEADER SEARCH AND GHOST AUTOCOMPLETE
       ================================================= */

    function setupHeaderSearch() {

        const nav = document.getElementById("mainNav");

        if (!nav) return;


        const form =

            document.getElementById(
                "intranetSearchForm"
            ) ||

            nav.querySelector(
                'form[action="search.html"]'
            );


        if (!form) return;


        const input =

            form.querySelector(
                "#intranetSearchInput"
            ) ||

            form.querySelector(
                'input[name="q"]'
            );


        if (!input || form.dataset.searchReady) return;

        form.dataset.searchReady = "true";


        /* Standardize search field */

        form.id = "intranetSearchForm";

        form.classList.add("intranet-search-form");

        input.id = "intranetSearchInput";

        input.classList.add("intranet-search-input");

        input.setAttribute("autocomplete", "off");

        input.setAttribute("spellcheck", "false");


        /* Text input supports cursor positioning */

        input.type = "text";

        input.setAttribute("role", "searchbox");

        input.setAttribute("enterkeyhint", "search");


        const searchLi = form.closest("li");

        if (searchLi) {

            searchLi.classList.add(
                "intranet-search-nav"
            );

        }


        /* Remove obsolete dropdown */

        const oldDropdown = document.getElementById(
            "intranetSearchDropdown"
        );

        if (oldDropdown) oldDropdown.remove();


        /* Create ghost autocomplete */

        let ghost = form.querySelector(
            "#intranetSearchGhost"
        );

        if (!ghost) {

            ghost = document.createElement("div");

            ghost.id = "intranetSearchGhost";

            ghost.className = "intranet-search-ghost";

            ghost.setAttribute("aria-hidden", "true");

            input.parentNode.insertBefore(ghost, input);

        }


        let suggestionVersion = 0;


        function clearSuggestion() {

            suggestionVersion++;

            ghost.innerHTML = "";

            input.dataset.suggestion = "";

        }


        async function updateGhostSuggestion() {

            clearSuggestion();

            const version = suggestionVersion;

            const typed = input.value;

            if (normalize(typed).length < MIN_CHARS) {

                return;

            }

            const suggestion =
                await getAutocompleteSuggestion(typed);


            /* Prevent outdated suggestions */

            if (

                version !== suggestionVersion ||

                input.value !== typed ||

                document.activeElement !== input

            ) {

                return;

            }

            if (!suggestion) return;

            const remainder =
                suggestion.substring(typed.length);

            if (!remainder) return;


            ghost.innerHTML =

                '<span class="intranet-search-ghost-prefix">' +

                escapeHtml(typed) +

                '</span>' +

                '<span class="intranet-search-ghost-remainder">' +

                escapeHtml(remainder) +

                '</span>';


            input.dataset.suggestion = suggestion;

        }


        /* Restore search query on search page */

        const urlQuery = new URLSearchParams(

            window.location.search

        ).get("q");


        if (

            /search\.html$/i.test(
                window.location.pathname
            ) &&

            urlQuery

        ) {

            input.value = urlQuery;

        }


        /* Search input events */

        input.addEventListener(
            "input",
            updateGhostSuggestion
        );

        input.addEventListener(
            "focus",
            updateGhostSuggestion
        );

        input.addEventListener(
            "blur",
            clearSuggestion
        );


        /* Keyboard autocomplete controls */

        input.addEventListener("keydown", event => {

            const suggestion =
                input.dataset.suggestion || "";

            const caretAtEnd =

                input.selectionStart ===
                    input.value.length &&

                input.selectionEnd ===
                    input.value.length;


            const acceptsSuggestion =

                suggestion &&

                caretAtEnd &&

                !event.shiftKey &&

                (

                    event.key === "Tab" ||

                    event.key === "ArrowRight"

                );


            if (acceptsSuggestion) {

                event.preventDefault();

                input.value = suggestion;

                clearSuggestion();

                input.setSelectionRange(

                    input.value.length,

                    input.value.length

                );

                return;

            }


            if (event.key === "Escape") {

                clearSuggestion();

            }

        });


        /* Submit search */

        form.addEventListener("submit", event => {

            event.preventDefault();

            const query = input.value.trim();

            if (!query) return;

            window.location.href =

                "search.html?q=" +

                encodeURIComponent(query);

        });

    }


    /* =================================================
       SEARCH RESULTS PAGE
       ================================================= */

    function initSearchPage() {

        const pageInput = document.getElementById(
            "searchPageInput"
        );

        const resultsElement = document.getElementById(
            "searchPageResults"
        );

        const summaryElement = document.getElementById(
            "searchPageSummary"
        );


        /* Only run on search.html */

        if (

            !pageInput ||

            !resultsElement ||

            !summaryElement

        ) {

            return;

        }


        const headerInput = document.getElementById(
            "intranetSearchInput"
        );

        const query = new URLSearchParams(

            window.location.search

        ).get("q") || "";


        pageInput.value = query;

        if (headerInput) {

            headerInput.value = query;

        }


        let debounce = null;

        let renderVersion = 0;


        /* =============================================
           RENDER SEARCH RESULTS
           ============================================= */

        async function renderPage(value) {

            const version = ++renderVersion;

            const trimmed = value.trim();


            if (normalize(trimmed).length < MIN_CHARS) {

                summaryElement.textContent =

                    "Type at least 2 characters to search the intranet.";

                resultsElement.innerHTML = "";

                return;

            }


            summaryElement.textContent = "Searching...";

            resultsElement.innerHTML = "";


            try {

                const items = await loadSearchData();


                /* Prevent outdated search results */

                if (

                    version !== renderVersion ||

                    pageInput.value.trim() !== trimmed

                ) {

                    return;

                }


                /* Find matching results */

                const results = search(

                    items,

                    trimmed,

                    Math.max(items.length, 1)

                );

                const displayed = results.slice(0, 100);


                /* Display results count */

                summaryElement.textContent =

                    results.length +

                    " result" +

                    (results.length === 1 ? "" : "s") +

                    ' for "' + trimmed + '"';


                if (results.length > 100) {

                    summaryElement.textContent +=

                        " — Showing first 100 results";

                }


                /* Employee workbook availability */

                if (employeeSearchUnavailable) {

                    summaryElement.textContent +=

                        " — Employee directory currently unavailable.";

                }


                /* Other search resource availability */

                if (resourceSearchUnavailable) {

                    summaryElement.textContent +=

                        " — Some intranet resources are unavailable.";

                }


                /* No results */

                if (!results.length) {

                    resultsElement.innerHTML = `

                        <div class="alert alert-light border mb-0">

                            <strong>No matches.</strong>

                            Try searching for an employee name,
                            position, office, extension,
                            PTO, IT, billing or FedEx.

                        </div>

                    `;

                    return;

                }


                /* =====================================
                   BUILD RESULT CARDS
                   ===================================== */

                resultsElement.innerHTML = displayed

                    .map(item => `

                        <a

                            class="search-page-result"

                            href="${escapeHtml(item.url)}">

                            <div class="category">

                                ${escapeHtml(

                                    item.category ||
                                    "Intranet"

                                )}

                            </div>

                            <h3>

                                ${escapeHtml(item.title)}

                            </h3>

                            ${item.description

                                ? `

                                    <p>

                                        ${escapeHtml(
                                            item.description
                                        )}

                                    </p>

                                `

                                : ""

                            }

                        </a>

                    `)

                    .join("");


            } catch (error) {

                if (version !== renderVersion) return;

                console.error(error);

                summaryElement.textContent =

                    "Search could not load.";


                resultsElement.innerHTML = `

                    <div class="alert alert-danger mb-0">

                        The search system could not be loaded.

                        Please refresh the page and try again.

                    </div>

                `;

            }

        }


        /* =============================================
           LIVE SEARCH INPUT
           ============================================= */

        pageInput.addEventListener("input", () => {

            const value = pageInput.value;

            renderVersion++;


            if (headerInput) {

                headerInput.value = value;

                headerInput.dataset.suggestion = "";

                const ghost = document.getElementById(
                    "intranetSearchGhost"
                );

                if (ghost) ghost.innerHTML = "";

            }


            clearTimeout(debounce);


            debounce = setTimeout(() => {

                const url = new URL(
                    window.location.href
                );

                if (value.trim()) {

                    url.searchParams.set(

                        "q",

                        value.trim()

                    );

                } else {

                    url.searchParams.delete("q");

                }


                history.replaceState(

                    null,

                    "",

                    url

                );


                renderPage(value);

            }, 120);

        });


        /* Initial search */

        renderPage(query);

    }


    /* =================================================
       INITIALIZE SEARCH
       ================================================= */

    function initializeSearch() {

        setupHeaderSearch();

        initSearchPage();

    }


    if (document.readyState === "loading") {

        document.addEventListener(

            "DOMContentLoaded",

            initializeSearch,

            { once: true }

        );

    } else {

        initializeSearch();

    }


})();


/* =====================================================
   END SBSB GLOBAL INTRANET SEARCH
   ===================================================== */
