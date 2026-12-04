
/* ======================================================
   SBSB LAW INTRANET
   SETTINGS MANAGER V3

   - Compact appearance slider
   - Light, Dark and Midnight modes
   - Automatic preference saving
   - Settings gear
   - Future logout integration
   ====================================================== */

(function () {

    "use strict";

    const STORAGE_KEY = "sbsb-intranet-theme";
    const DEFAULT_THEME = "light";
    const VALID_THEMES = ["light", "dark", "midnight"];

    const root = document.documentElement;

    let currentTheme = DEFAULT_THEME;
    let saveFailed = false;
    let statusMessage = "Preferences saved automatically";


    /* ==================================================
       VALIDATE THEME
       ================================================== */

    function validateTheme(theme) {
        return VALID_THEMES.includes(theme)
            ? theme
            : DEFAULT_THEME;
    }


    /* ==================================================
       LOAD SAVED PREFERENCE
       ================================================== */

    function getSavedTheme() {

        try {

            const savedTheme =
                localStorage.getItem(STORAGE_KEY);

            saveFailed = false;

            statusMessage = savedTheme
                ? "Saved preference restored"
                : "Preferences saved automatically";

            return validateTheme(savedTheme);

        } catch (error) {

            saveFailed = true;
            statusMessage = "Browser storage unavailable";

            return DEFAULT_THEME;

        }

    }


    /* ==================================================
       SAVE PREFERENCE
       ================================================== */

    function saveTheme(theme) {

        try {

            localStorage.setItem(
                STORAGE_KEY,
                validateTheme(theme)
            );

            saveFailed = false;
            statusMessage = "Saved automatically";

            return true;

        } catch (error) {

            saveFailed = true;
            statusMessage = "Preference could not be saved";

            return false;

        }

    }


    /* ==================================================
       UPDATE SETTINGS CONTROLS
       ================================================== */

    function updateThemeControls() {

        document.querySelectorAll(
            "[data-sbsb-theme-option]"
        ).forEach(function (option) {

            option.checked =
                option.value === currentTheme;

        });

        const status =
            document.getElementById("sbsbThemeStatus");

        if (status) {

            status.textContent = statusMessage;

            const footer = status.closest(
                ".sbsb-settings-footer"
            );

            if (footer) {

                footer.classList.toggle(
                    "save-failed",
                    saveFailed
                );

                const icon = footer.querySelector("i");

                if (icon) {

                    icon.classList.toggle(
                        "fa-check-circle",
                        !saveFailed
                    );

                    icon.classList.toggle(
                        "fa-exclamation-circle",
                        saveFailed
                    );

                }

            }

        }

    }


    /* ==================================================
       APPLY SELECTED THEME
       ================================================== */

    function applyTheme(theme) {

        currentTheme = validateTheme(theme);

        root.setAttribute(
            "data-intranet-theme",
            currentTheme
        );

        root.classList.toggle(
            "dark",
            currentTheme !== "light"
        );

        if (currentTheme === "light") {

            root.removeAttribute("data-bs-theme");

        } else {

            root.setAttribute(
                "data-bs-theme",
                "dark"
            );

        }

        updateThemeControls();

    }


    /* ==================================================
       CHANGE AND SAVE THEME
       ================================================== */

    function setTheme(theme) {

        applyTheme(theme);

        saveTheme(currentTheme);

        updateThemeControls();

    }


    /* ==================================================
       RESTORE THEME BEFORE PAGE DISPLAY
       ================================================== */

    applyTheme(getSavedTheme());


    /* ==================================================
       CREATE SETTINGS GEAR
       ================================================== */

    function createSettingsGear() {

        if (document.getElementById("sbsbSettings")) {
            return;
        }

        const navigation = document.querySelector(
            "#header .header-nav"
        );

        if (!navigation) {
            return;
        }

        const settings = document.createElement("div");

        settings.id = "sbsbSettings";
        settings.className = "sbsb-settings";


        /* ==================================================
           SETTINGS MENU HTML
           ================================================== */

        settings.innerHTML = `

            <button
                type="button"
                class="sbsb-settings-button"
                id="sbsbSettingsButton"
                aria-label="Settings"
                aria-controls="sbsbSettingsMenu"
                aria-expanded="false"
                title="Settings">

                <i class="fas fa-cog"
                   aria-hidden="true"></i>

            </button>


            <div
                class="sbsb-settings-menu"
                id="sbsbSettingsMenu"
                role="region"
                aria-labelledby="sbsbSettingsHeading"
                hidden>


                <!-- Settings title -->

                <div
                    class="sbsb-settings-heading"
                    id="sbsbSettingsHeading">

                    Settings

                </div>


                <!-- Appearance slider -->

                <fieldset class="sbsb-appearance-group">

                    <legend class="sbsb-appearance-label">

                        Appearance

                    </legend>


                    <div class="sbsb-theme-slider">


                        <!-- Light Mode -->

                        <label class="sbsb-slider-option">

                            <input
                                type="radio"
                                name="sbsbAppearance"
                                value="light"
                                data-sbsb-theme-option>

                            <span class="sbsb-slider-label">

                                <i class="fas fa-sun"
                                   aria-hidden="true"></i>

                                <span>Light</span>

                            </span>

                        </label>


                        <!-- Dark Mode -->

                        <label class="sbsb-slider-option">

                            <input
                                type="radio"
                                name="sbsbAppearance"
                                value="dark"
                                data-sbsb-theme-option>

                            <span class="sbsb-slider-label">

                                <i class="fas fa-moon"
                                   aria-hidden="true"></i>

                                <span>Dark</span>

                            </span>

                        </label>


                        <!-- Midnight Mode -->

                        <label class="sbsb-slider-option">

                            <input
                                type="radio"
                                name="sbsbAppearance"
                                value="midnight"
                                data-sbsb-theme-option>

                            <span class="sbsb-slider-label">

                                <i class="fas fa-star"
                                   aria-hidden="true"></i>

                                <span>Midnight</span>

                            </span>

                        </label>

                    </div>

                </fieldset>


                <!-- Saved preference message -->

                <div class="sbsb-settings-footer">

                    <i class="fas fa-check-circle"
                       aria-hidden="true"></i>

                    <span
                        id="sbsbThemeStatus"
                        role="status">

                        Saved automatically

                    </span>

                </div>


                <div class="sbsb-settings-divider"></div>


                <!-- Logout button -->

                <!-- Enable when authentication is connected -->

                <button
                    type="button"
                    class="sbsb-logout-button"
                    id="sbsbLogoutButton"
                    aria-describedby="sbsbLogoutNote"
                    disabled>

                    <i class="fas fa-sign-out-alt"
                       aria-hidden="true"></i>

                    <span>Log out</span>

                    <i class="fas fa-chevron-right
                              sbsb-logout-arrow"
                       aria-hidden="true"></i>

                </button>

                <div
                    class="sbsb-logout-note"
                    id="sbsbLogoutNote">

                    Logout not connected yet

                </div>

            </div>

        `;


        /* Insert gear beside the navigation */

        navigation.insertAdjacentElement(
            "afterend",
            settings
        );


        const gearButton =
            settings.querySelector("#sbsbSettingsButton");

        const menu =
            settings.querySelector("#sbsbSettingsMenu");


        /* ==================================================
           OPEN SETTINGS MENU
           ================================================== */

        function openMenu() {

            menu.hidden = false;

            gearButton.setAttribute(
                "aria-expanded",
                "true"
            );

            updateThemeControls();

            const selected = menu.querySelector(
                "[data-sbsb-theme-option]:checked"
            );

            if (selected) {
                selected.focus();
            }

        }


        /* ==================================================
           CLOSE SETTINGS MENU
           ================================================== */

        function closeMenu(returnFocus) {

            menu.hidden = true;

            gearButton.setAttribute(
                "aria-expanded",
                "false"
            );

            if (returnFocus) {
                gearButton.focus();
            }

        }


        /* Toggle the gear menu */

        gearButton.addEventListener("click", function () {

            if (menu.hidden) {

                openMenu();

            } else {

                closeMenu(true);

            }

        });


        /* ==================================================
           APPEARANCE SLIDER
           ================================================== */

        menu.addEventListener("change", function (event) {

            if (
                event.target.matches(
                    "[data-sbsb-theme-option]"
                )
            ) {

                setTheme(event.target.value);

                /* Keep settings open so users can
                   compare the three appearances. */

            }

        });


        /* Close when clicking outside */

        document.addEventListener("click", function (event) {

            if (
                !menu.hidden &&
                !settings.contains(event.target)
            ) {

                closeMenu(false);

            }

        });


        /* Close when pressing Escape */

        document.addEventListener("keydown", function (event) {

            if (
                event.key === "Escape" &&
                !menu.hidden
            ) {

                event.preventDefault();

                closeMenu(true);

            }

        });


        updateThemeControls();

    }


    /* ==================================================
       INITIALIZE SETTINGS
       ================================================== */

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            createSettingsGear
        );

    } else {

        createSettingsGear();

    }


    /* ==================================================
       SUPPORT SHARED HEADERS
       ================================================== */

    const observer = new MutationObserver(function () {

        if (!document.getElementById("sbsbSettings")) {

            createSettingsGear();

        }

    });

    observer.observe(root, {
        childList: true,
        subtree: true
    });


    /* ==================================================
       SYNCHRONIZE SETTINGS BETWEEN BROWSER TABS
       ================================================== */

    window.addEventListener("storage", function (event) {

        if (
            event.storageArea === localStorage &&
            (
                event.key === STORAGE_KEY ||
                event.key === null
            )
        ) {

            applyTheme(getSavedTheme());

        }

    });

})();


/* ======================================================
   END SBSB SETTINGS MANAGER V3
   ====================================================== */
