
/* =====================================================
   SBSB LAW INTRANET
   SIMPLIFIED SETTINGS MANAGER
   VERSION 2.0

   - Existing appearance slider
   - Text size
   - Office clocks
   - Reset to defaults
   - Automatic preference saving
   ===================================================== */

(function () {

    "use strict";

    if (window.SBSBPreferencesLoaded) return;

    window.SBSBPreferencesLoaded = true;

    const root = document.documentElement;

    const STORAGE_KEY = "sbsb-intranet-preferences";

    const defaults = {
        textSize: "default",
        clocks: false
    };

    let storageAvailable = true;


    /* =================================================
       LOAD SAVED PREFERENCES
       ================================================= */

    function loadPreferences() {

        try {

            const saved = JSON.parse(
                localStorage.getItem(STORAGE_KEY) || "{}"
            ) || {};

            storageAvailable = true;

            return {

                textSize:
                    ["small", "default", "large"]
                    .includes(saved.textSize)
                        ? saved.textSize
                        : defaults.textSize,

                clocks: saved.clocks === true

            };

        } catch (error) {

            storageAvailable = false;

            return { ...defaults };

        }

    }

    let preferences = loadPreferences();


    /* =================================================
       SAVE PREFERENCES
       ================================================= */

    function savePreferences() {

        try {

            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(preferences)
            );

            storageAvailable = true;

        } catch (error) {

            storageAvailable = false;

        }

    }


    /* =================================================
       SETTINGS MENU STYLES
       ================================================= */

    const style = document.createElement("style");

    style.id = "sbsbExpandedSettingsStyles";

    style.textContent = `

        #header #sbsbSettingsMenu {

            width: 310px;

            max-width: calc(100vw - 24px);

            max-height: calc(100vh - 120px);

            overflow-y: auto;

            padding: 18px;

        }

        #sbsbExtraPreferences {

            color: var(--settings-text);

        }

        .sp-section {

            margin-top: 16px;

        }

        .sp-label {

            display: block;

            margin-bottom: 8px;

            color: var(--settings-muted);

            font-size: 11px;

            font-weight: 500;

        }


        /* =============================================
           TEXT SIZE SELECTOR
           ============================================= */

        .sp-segments {

            display: flex;

            gap: 3px;

            padding: 3px;

            background: var(--settings-hover);

            border-radius: 8px;

        }

        #header .sp-segment {

            flex: 1;

            min-width: 0;

            padding: 9px 5px;

            border: 1px solid transparent;

            border-radius: 6px;

            background: transparent;

            color: var(--settings-muted);

            font-family: inherit;

            font-size: 11px;

            cursor: pointer;

        }

        #header .sp-segment[aria-pressed="true"] {

            background: var(--settings-bg);

            color: var(--settings-accent);

            border-color: var(--settings-border);

            box-shadow: 0 2px 5px rgba(0,0,0,.08);

            font-weight: 600;

        }

        #header .sp-segment:hover {

            color: var(--settings-accent);

        }


        /* =============================================
           DIVIDERS
           ============================================= */

        .sp-divider {

            height: 1px;

            background: var(--settings-border);

            margin: 16px 0 9px;

        }


        /* =============================================
           OFFICE CLOCK SWITCH
           ============================================= */

        #header .sp-switch {

            display: flex;

            align-items: center;

            gap: 11px;

            width: 100%;

            padding: 11px 5px;

            border: 0;

            border-radius: 7px;

            background: transparent;

            color: var(--settings-text);

            text-align: left;

            font-family: inherit;

            cursor: pointer;

        }

        #header .sp-switch:hover {

            background: var(--settings-hover);

        }

        .sp-switch > i {

            width: 19px;

            color: var(--settings-muted);

            font-size: 16px;

            flex-shrink: 0;

        }

        .sp-switch-text {

            flex: 1;

            min-width: 0;

        }

        .sp-switch-title {

            display: block;

            font-size: 12px;

            font-weight: 500;

        }

        .sp-switch-description {

            display: block;

            margin-top: 4px;

            color: var(--settings-muted);

            font-size: 10px;

            line-height: 1.5;

        }

        .sp-track {

            position: relative;

            width: 36px;

            height: 20px;

            flex-shrink: 0;

            border-radius: 999px;

            background: #90959d;

            transition: background .2s ease;

        }

        .sp-track::after {

            content: "";

            position: absolute;

            top: 3px;

            left: 3px;

            width: 14px;

            height: 14px;

            border-radius: 50%;

            background: #ffffff;

            transition: transform .2s ease;

        }

        .sp-switch[aria-checked="true"] .sp-track {

            background: #0088cc;

        }

        .sp-switch[aria-checked="true"] .sp-track::after {

            transform: translateX(16px);

        }


        /* =============================================
           RESET BUTTON
           ============================================= */

        #header .sp-reset {

            display: flex;

            align-items: center;

            justify-content: center;

            gap: 8px;

            width: 100%;

            padding: 10px;

            background: transparent;

            color: var(--settings-text);

            border: 1px solid var(--settings-border);

            border-radius: 7px;

            font-family: inherit;

            font-size: 12px;

            cursor: pointer;

        }

        #header .sp-reset:hover {

            background: var(--settings-hover);

            color: var(--settings-accent);

        }

        .sp-status {

            margin-top: 9px;

            color: var(--settings-muted);

            font-size: 10px;

            line-height: 1.5;

        }

        .sp-status[hidden] {

            display: none !important;

        }

        #header #sbsbExtraPreferences button:focus-visible {

            outline: 2px solid var(--settings-accent);

            outline-offset: 2px;

        }


        /* =============================================
           TEXT SIZE PREFERENCES
           ============================================= */

        html[data-sbsb-text="small"] {

            --sp-content-font: 12px;

            --sp-secondary-font: 10px;

        }

        html[data-sbsb-text="large"] {

            --sp-content-font: 16px;

            --sp-secondary-font: 13px;

        }

        html:is(
            [data-sbsb-text="small"],
            [data-sbsb-text="large"]
        )
        :is(
            .main,
            .body > .container,
            .sbsb-wdw,
            .sbsb-benefits,
            .sbsb-request-card,
            #sbsbExtensionDirectory,
            #sbsbHomeEnhancements,
            #page-content
        )
        :is(
            p,
            label,
            td,
            .form-control,
            .form-select,
            textarea,
            .btn,
            .ex-button,
            .ex-search input,
            .sbsb-wdw-person-name,
            .sbsb-wdw-detail-line,
            .sbsb-wdw-note,
            .sbsb-quick-link,
            .fc-event,
            .fc-day-number
        ):not(.owl-carousel *) {

            font-size: var(--sp-content-font) !important;

        }

        html:is(
            [data-sbsb-text="small"],
            [data-sbsb-text="large"]
        )
        :is(
            .main,
            .body > .container,
            .sbsb-wdw,
            .sbsb-benefits,
            .sbsb-request-card,
            #sbsbExtensionDirectory
        )
        :is(
            .muted-note,
            .sbsb-wdw-person-subtitle,
            .sbsb-wdw-updated,
            .sbsb-message-counter,
            .ex-meta
        ) {

            font-size: var(--sp-secondary-font) !important;

        }


        /* =============================================
           OFFICE CLOCK BAR
           ============================================= */

        #sbsbOfficeClocks {

            display: flex;

            justify-content: center;

            align-items: center;

            flex-wrap: wrap;

            gap: 25px;

            padding: 13px 20px;

            background: #f5f7fa;

            border-top: 1px solid #dce2e8;

            color: #27313c;

            font-size: 11px;

        }

        html.dark[data-intranet-theme]
        #sbsbOfficeClocks {

            background: var(--sbsb-header);

            border-color: var(--sbsb-border);

            color: var(--sbsb-text);

        }

        #sbsbOfficeClocks[hidden] {

            display: none !important;

        }

        .sp-clock {

            display: flex;

            align-items: center;

            gap: 8px;

        }

        .sp-clock i {

            color: #0088cc;

        }

        html.dark .sp-clock i {

            color: var(--sbsb-link);

        }

        .sp-clock strong {

            font-variant-numeric: tabular-nums;

            font-weight: 600;

        }

        @media (prefers-reduced-motion: reduce) {

            .sp-track,
            .sp-track::after {

                transition: none !important;

            }

        }

    `;

    document.head.appendChild(style);


    /* =================================================
       OFFICE CLOCKS
       ================================================= */

    const centralFormatter = new Intl.DateTimeFormat(
        "en-US",
        {
            timeZone: "America/Chicago",
            hour: "numeric",
            minute: "2-digit",
            hour12: true
        }
    );

    const easternFormatter = new Intl.DateTimeFormat(
        "en-US",
        {
            timeZone: "America/New_York",
            hour: "numeric",
            minute: "2-digit",
            hour12: true
        }
    );

    function updateClocks() {

        const bar = document.getElementById(
            "sbsbOfficeClocks"
        );

        if (!bar || bar.hidden) return;

        const now = new Date();

        bar.querySelector("#spCentralTime").textContent =
            centralFormatter.format(now);

        bar.querySelector("#spEasternTime").textContent =
            easternFormatter.format(now);

    }

    function renderClocks() {

        let bar = document.getElementById(
            "sbsbOfficeClocks"
        );

        if (!bar && preferences.clocks) {

            const footer = document.querySelector(
                ".footer-copyright"
            );

            if (!footer) return;

            bar = document.createElement("div");

            bar.id = "sbsbOfficeClocks";

            bar.innerHTML = `

                <div class="sp-clock">

                    <i class="far fa-clock"
                       aria-hidden="true"></i>

                    <span>Central Offices</span>

                    <strong id="spCentralTime"></strong>

                </div>

                <div class="sp-clock">

                    <i class="far fa-clock"
                       aria-hidden="true"></i>

                    <span>Eastern Offices</span>

                    <strong id="spEasternTime"></strong>

                </div>

            `;

            footer.before(bar);

        }

        if (bar) {

            bar.hidden = !preferences.clocks;

            updateClocks();

        }

    }

    setInterval(updateClocks, 15000);


    /* =================================================
       APPLY PREFERENCES
       ================================================= */

    function applyPreferences() {

        root.setAttribute(
            "data-sbsb-text",
            preferences.textSize
        );

        renderClocks();

        updateControls();

    }


    /* =================================================
       UPDATE MENU CONTROLS
       ================================================= */

    function updateControls() {

        const panel = document.getElementById(
            "sbsbExtraPreferences"
        );

        if (!panel) return;

        panel.querySelectorAll(".sp-segment")
            .forEach(function (button) {

                button.setAttribute(

                    "aria-pressed",

                    String(
                        preferences.textSize ===
                        button.dataset.value
                    )

                );

            });

        panel.querySelector("#spClockToggle")
            .setAttribute(

                "aria-checked",

                String(preferences.clocks)

            );

        const status = panel.querySelector(".sp-status");

        status.hidden = storageAvailable;

        status.textContent = storageAvailable
            ? ""
            : "Browser storage is unavailable. " +
              "Preferences may not be remembered.";

    }


    /* =================================================
       EXPAND EXISTING SETTINGS MENU
       ================================================= */

    function enhanceMenu() {

        const menu = document.getElementById(
            "sbsbSettingsMenu"
        );

        if (!menu) return;

        if (menu.querySelector("#sbsbExtraPreferences")) {
            return;
        }

        const heading = menu.querySelector(
            "#sbsbSettingsHeading"
        );

        if (heading) {

            heading.textContent = "Intranet Settings";

        }

        const panel = document.createElement("div");

        panel.id = "sbsbExtraPreferences";

        panel.innerHTML = `

            <!-- TEXT SIZE -->

            <div class="sp-section">

                <span class="sp-label">

                    Text size

                </span>

                <div class="sp-segments"
                     role="group"
                     aria-label="Text size">

                    <button
                        type="button"
                        class="sp-segment"
                        data-value="small"
                        aria-pressed="false">

                        Small

                    </button>

                    <button
                        type="button"
                        class="sp-segment"
                        data-value="default"
                        aria-pressed="false">

                        Default

                    </button>

                    <button
                        type="button"
                        class="sp-segment"
                        data-value="large"
                        aria-pressed="false">

                        Large

                    </button>

                </div>

            </div>


            <div class="sp-divider"></div>


            <!-- OFFICE CLOCKS -->

            <button
                type="button"
                class="sp-switch"
                id="spClockToggle"
                role="switch"
                aria-label="Office clocks"
                aria-checked="false">

                <i class="fas fa-clock"
                   aria-hidden="true"></i>

                <span class="sp-switch-text">

                    <span class="sp-switch-title">

                        Office clocks

                    </span>

                    <span class="sp-switch-description">

                        Show Central and Eastern office times.

                    </span>

                </span>

                <span class="sp-track"
                      aria-hidden="true"></span>

            </button>


            <div class="sp-divider"></div>


            <!-- RESET PREFERENCES -->

            <button
                type="button"
                class="sp-reset"
                id="spReset">

                <i class="fas fa-undo"
                   aria-hidden="true"></i>

                Reset to defaults

            </button>


            <div class="sp-status"
                 role="status"
                 hidden>

            </div>

        `;


        /* Preserve existing appearance and logout controls */

        const footer = menu.querySelector(
            ".sbsb-settings-footer"
        );

        if (footer) {

            footer.before(panel);

        } else {

            menu.appendChild(panel);

        }


        /* Text size buttons */

        panel.querySelectorAll(".sp-segment")
            .forEach(function (button) {

                button.addEventListener(
                    "click",
                    function () {

                        preferences.textSize =
                            button.dataset.value;

                        savePreferences();

                        applyPreferences();

                    }
                );

            });


        /* Office clock switch */

        panel.querySelector("#spClockToggle")
            .addEventListener("click", function () {

                preferences.clocks =
                    !preferences.clocks;

                savePreferences();

                applyPreferences();

            });


        /* Reset preferences and original appearance */

        panel.querySelector("#spReset")
            .addEventListener("click", function () {

                preferences = { ...defaults };

                const lightTheme = menu.querySelector(
                    '[data-sbsb-theme-option][value="light"]'
                );

                if (lightTheme) {

                    lightTheme.checked = true;

                    lightTheme.dispatchEvent(

                        new Event(
                            "change",
                            { bubbles: true }
                        )

                    );

                }

                savePreferences();

                applyPreferences();

            });

        updateControls();

    }


    /* =================================================
       SUPPORT CENTRALIZED HEADER
       ================================================= */

    const observer = new MutationObserver(function () {

        enhanceMenu();

    });

    observer.observe(root, {

        childList: true,

        subtree: true

    });


    /* =================================================
       SYNCHRONIZE BROWSER TABS
       ================================================= */

    window.addEventListener("storage", function (event) {

        if (

            event.key === STORAGE_KEY ||

            event.key === null

        ) {

            preferences = loadPreferences();

            applyPreferences();

        }

    });


    /* =================================================
       INITIALIZE
       ================================================= */

    applyPreferences();

    enhanceMenu();

    document.addEventListener(
        "DOMContentLoaded",
        function () {

            enhanceMenu();

            renderClocks();

        },
        { once: true }
    );

})();


/* =====================================================
   END SBSB SIMPLIFIED SETTINGS MANAGER
   ===================================================== */
