
/* =========================================================
   SBSB LAW INTRANET
   STANDARDIZED REQUEST FORMS
   VERSION 1.0

   Supports:
   - Office Service Request
   - Conference Room Request
   - Light, Dark and Midnight modes
   - Existing EmailJS submission handlers
   - Organized form sections
   - Required field indicators
   - Character counters
   - Drag and drop attachments
   - Attachment removal
   - Clear form confirmation
   - Safe preview mode
   ========================================================= */

(function () {

    "use strict";

    const script = document.currentScript;

    const previewMode =
        script && script.hasAttribute("data-preview");

    const form = document.querySelector(".contact-form");

    if (!form) return;

    if (form.classList.contains("sbsb-request")) return;

    const isConference = form.id === "conf-form";

    const card = form.closest(".card");


    /* =====================================================
       SAFE PREVIEW MODE

       Prevent test pages from sending real requests.
       ===================================================== */

    if (previewMode) {

        document.addEventListener("submit", function (event) {

            if (event.target !== form) return;

            event.preventDefault();
            event.stopImmediatePropagation();

            if (form.reportValidity()) {

                alert(
                    "Preview complete. Your form has been " +
                    "validated, but no email was sent."
                );

            }

        }, true);

    }


    /* =====================================================
       FIELD CONFIGURATION

       Existing form fields are preserved.
       ===================================================== */

    const configuration = isConference ? [

        {
            title: "Requester information",
            icon: "fa-user",
            fields: [
                "name",
                "email",
                "meeting_group",
                "phone"
            ]
        },

        {
            title: "Room selection",
            icon: "fa-door-open",
            fields: [
                "conf_room",
                "number",
                "reason"
            ]
        },

        {
            title: "Meeting schedule",
            icon: "fa-calendar-alt",
            fields: [
                "datetime",
                "time_needed"
            ]
        },

        {
            title: "Additional requirements",
            icon: "fa-clipboard-list",
            fields: [
                "video_conf",
                "food",
                "message"
            ]
        }

    ] : [

        {
            title: "Contact information",
            icon: "fa-user",
            fields: [
                "name",
                "email",
                "city",
                "phone"
            ]
        },

        {
            title: "Request details",
            icon: "fa-clipboard-list",
            fields: [
                "category",
                "message"
            ]
        }

    ];


    /* =====================================================
       VERIFY EXISTING FORM ELEMENTS
       ===================================================== */

    const fileInput =
        form.querySelector("#fileUpload");

    const fileName =
        form.querySelector("#fileUploadName");

    const submitButton =
        form.querySelector('input[type="submit"]');

    const confirmation =
        form.querySelector('[name="agree"]');

    const attachmentButton = fileInput
        ? fileInput.closest(".form-group")
            ?.querySelector('button[type="button"]')
        : null;

    const confirmationGroup = confirmation
        ? confirmation.closest(".form-group")
        : null;

    const message =
        form.querySelector('[name="message"]');

    const originalRows = Array.from(
        form.querySelectorAll(":scope > .row")
    );

    const groups = new Map();

    let validStructure = true;

    configuration.forEach(function (section) {

        section.fields.forEach(function (name) {

            const field = form.querySelector(
                '[name="' + name + '"]'
            );

            const group = field
                ? field.closest(".form-group")
                : null;

            if (!group) {

                validStructure = false;

            } else {

                groups.set(name, group);

            }

        });

    });

    if (
        !validStructure ||
        !card ||
        !fileInput ||
        !fileName ||
        !submitButton ||
        !attachmentButton ||
        !confirmationGroup ||
        !message
    ) {

        return;

    }


    /* =====================================================
       SHARED FORM STYLES
       ===================================================== */

    const style = document.createElement("style");

    style.textContent = `

        /* ---------------------------------------------
           THEME COLORS
           --------------------------------------------- */

        .sbsb-request-card {

            --request-bg: #ffffff;
            --request-text: #27313c;
            --request-muted: #697586;
            --request-border: #dce2e8;
            --request-input: #ffffff;
            --request-soft: #f6f8fa;
            --request-accent: #0088cc;
            --request-accent-soft: rgba(0,136,204,.08);

            max-width: 1080px;

            margin-left: auto;
            margin-right: auto;

            background: var(--request-bg);

            border: 1px solid var(--request-border)
                !important;

            border-radius: 14px !important;

            box-shadow:
                0 8px 28px rgba(0,0,0,.05);

        }


        html.dark[data-intranet-theme]
        .sbsb-request-card {

            --request-bg:
                var(--sbsb-surface, #24272d);

            --request-text:
                var(--sbsb-text, #ffffff);

            --request-muted:
                var(--sbsb-muted, #cccccc);

            --request-border:
                var(--sbsb-border, #41464f);

            --request-input:
                var(--sbsb-input, #30343b);

            --request-soft:
                var(--sbsb-hover, #343942);

            --request-accent:
                var(--sbsb-link, #77c5ff);

            --request-accent-soft:
                rgba(119,197,255,.08);

        }


        html[data-intranet-theme="midnight"]
        .sbsb-request-card {

            --request-accent-soft:
                rgba(142,186,255,.08);

        }


        .sbsb-request-card .card-body {

            padding: 32px !important;

        }


        /* ---------------------------------------------
           PAGE HEADING
           --------------------------------------------- */

        .sbsb-request-heading {

            display: flex;

            align-items: center;

            gap: 16px;

            margin-bottom: 24px;

        }


        .sbsb-request-heading-icon {

            display: flex;

            align-items: center;
            justify-content: center;

            flex: 0 0 50px;

            width: 50px;
            height: 50px;

            border-radius: 10px;

            background: var(--request-accent-soft);

            color: var(--request-accent);

            font-size: 20px;

        }


        .sbsb-request-heading h2 {

            margin: 0 0 5px;

            font-size: 23px;
            font-weight: 600;

            color: var(--request-text) !important;

        }


        .sbsb-request-heading p {

            margin: 0;

            font-size: 13px;

            color: var(--request-muted) !important;

        }


        .sbsb-required-note {

            margin-bottom: 16px;

            color: var(--request-muted);

            font-size: 12px;

        }


        .sbsb-required-star {

            margin-left: 3px;

            color: #bb4444;

            font-weight: 600;

        }


        html.dark .sbsb-required-star {

            color: #ffa0a0;

        }


        /* ---------------------------------------------
           FORM SECTIONS
           --------------------------------------------- */

        .sbsb-form-section {

            margin: 0 0 24px;

            padding: 20px 0 0;

            border-top:
                1px solid var(--request-border);

        }


        .sbsb-section-heading {

            display: flex;

            align-items: center;

            gap: 10px;

            margin: 0 0 18px;

        }


        .sbsb-section-number {

            color: var(--request-accent);

            font-size: 12px;
            font-weight: 600;

            font-variant-numeric: tabular-nums;

        }


        .sbsb-section-heading h3 {

            margin: 0;

            color: var(--request-text) !important;

            font-size: 15px;
            font-weight: 600;

            letter-spacing: 0;

            line-height: 1.5;

        }


        .sbsb-section-heading > i {

            margin-left: auto;

            color: var(--request-muted);

            font-size: 14px;

        }


        /* ---------------------------------------------
           FIELD LAYOUT
           --------------------------------------------- */

        .sbsb-field-grid {

            display: grid;

            grid-template-columns:
                repeat(2, minmax(0, 1fr));

            gap: 18px 20px;

        }


        .sbsb-request .sbsb-field {

            width: auto;

            max-width: none;

            padding: 0 !important;

            margin: 0 !important;

            min-width: 0;

        }


        .sbsb-field-wide {

            grid-column: 1 / -1;

        }


        .sbsb-request-card
        .sbsb-request .form-label {

            display: block;

            margin-bottom: 7px !important;

            color: var(--request-text) !important;

            font-size: 13px !important;
            font-weight: 500;

        }


        /* ---------------------------------------------
           INPUTS
           --------------------------------------------- */

        .sbsb-request-card
        .sbsb-request .form-control,

        .sbsb-request-card
        .sbsb-request .form-select {

            min-height: 43px;

            padding: 10px 12px !important;

            background-color:
                var(--request-input) !important;

            color: var(--request-text) !important;

            border:
                1px solid var(--request-border)
                !important;

            border-radius: 7px !important;

            font-size: 13px !important;

            line-height: 1.5;

        }


        .sbsb-request-card
        .sbsb-request select {

            padding-right: 35px !important;

        }


        .sbsb-request-card
        .sbsb-request .form-control:focus,

        .sbsb-request-card
        .sbsb-request .form-select:focus {

            border-color:
                var(--request-accent) !important;

            box-shadow:
                0 0 0 3px
                var(--request-accent-soft) !important;

            outline: none;

        }


        .sbsb-request-card
        .sbsb-request textarea {

            min-height: 140px;

            resize: vertical;

        }


        .sbsb-request textarea::placeholder {

            color: var(--request-muted);

            opacity: 0.8;

        }


        .sbsb-request .form-control.error,

        .sbsb-request .form-select.error,

        .sbsb-request .form-control.is-invalid,

        .sbsb-request .form-select.is-invalid {

            border-color: #d9534f !important;

        }


        /* ---------------------------------------------
           CHARACTER COUNTER
           --------------------------------------------- */

        .sbsb-message-counter {

            margin-top: 6px;

            text-align: right;

            color: var(--request-muted);

            font-size: 11px;

        }


        /* ---------------------------------------------
           ATTACHMENT DROP ZONE
           --------------------------------------------- */

        .sbsb-attachment-zone {

            display: flex;

            flex-direction: column;

            align-items: center;

            gap: 8px;

            padding: 25px 20px;

            border:
                1px dashed var(--request-border);

            border-radius: 9px;

            background: var(--request-soft);

            text-align: center;

            transition:
                border-color .15s ease,
                background-color .15s ease;

        }


        .sbsb-attachment-zone.is-dragging {

            background: var(--request-accent-soft);

            border-color: var(--request-accent);

        }


        .sbsb-attachment-zone > i {

            color: var(--request-accent);

            font-size: 26px;

        }


        .sbsb-attachment-title {

            color: var(--request-text);

            font-size: 13px;

            font-weight: 600;

        }


        .sbsb-attachment-hint {

            color: var(--request-muted);

            font-size: 12px;

        }


        .sbsb-request #fileUploadName {

            display: block;

            max-width: 100%;

            padding: 4px 0;

            margin: 0;

            color: var(--request-text) !important;

            background: transparent !important;

            white-space: normal;

            overflow-wrap: anywhere;

            font-size: 12px;

        }


        .sbsb-file-actions {

            display: flex;

            align-items: center;
            justify-content: center;

            gap: 10px;

        }


        .sbsb-remove-file {

            padding: 6px 9px;

            border: 0;

            background: transparent;

            color: var(--request-muted);

            font-size: 12px;

            cursor: pointer;

        }


        .sbsb-remove-file:hover {

            text-decoration: underline;

        }


        .sbsb-remove-file[hidden] {

            display: none !important;

        }


        /* ---------------------------------------------
           CONFIRMATION CHECKBOX
           --------------------------------------------- */

        .sbsb-request .form-check {

            display: flex;

            align-items: center;

            gap: 10px;

            padding: 14px 16px !important;

            border:
                1px solid var(--request-border)
                !important;

            border-radius: 8px !important;

            background:
                var(--request-soft) !important;

        }


        .sbsb-request .form-check-input {

            float: none;

            flex-shrink: 0;

            margin: 0 !important;

            cursor: pointer;

        }


        .sbsb-request .form-check-label {

            color: var(--request-text) !important;

            font-size: 13px;

            cursor: pointer;

        }


        /* ---------------------------------------------
           FORM BUTTONS
           --------------------------------------------- */

        .sbsb-form-actions {

            display: flex;

            justify-content: flex-end;

            align-items: center;

            gap: 12px;

            margin-top: 20px;

        }


        .sbsb-request .sbsb-submit-button,

        .sbsb-request .sbsb-browse-button,

        .sbsb-request .sbsb-clear-button {

            min-height: 40px;

            padding: 10px 18px !important;

            border-radius: 7px !important;

            font-size: 13px;

            font-weight: 500;

            text-transform: none;

        }


        .sbsb-request .sbsb-clear-button,

        .sbsb-request .sbsb-browse-button {

            background:
                var(--request-input) !important;

            border:
                1px solid var(--request-border)
                !important;

            color:
                var(--request-text) !important;

        }


        .sbsb-request .sbsb-clear-button:hover,

        .sbsb-request .sbsb-browse-button:hover {

            border-color:
                var(--request-accent) !important;

        }


        /* ---------------------------------------------
           PREVIEW MODE NOTICE
           --------------------------------------------- */

        .sbsb-preview-notice {

            padding: 12px 15px;

            margin-bottom: 20px;

            border:
                1px solid var(--request-border);

            border-radius: 7px;

            background: var(--request-soft);

            color: var(--request-text);

            font-size: 12px;

        }


        /* ---------------------------------------------
           BASIC NARROW-SCREEN FALLBACK
           --------------------------------------------- */

        @media (max-width: 767px) {

            .sbsb-field-grid {

                grid-template-columns: 1fr;

            }

            .sbsb-request-card .card-body {

                padding: 20px !important;

            }

        }

    `;

    document.head.appendChild(style);


    /* =====================================================
       ACTIVATE SHARED FORM DESIGN
       ===================================================== */

    form.classList.add("sbsb-request");

    card.classList.add("sbsb-request-card");


    /* =====================================================
       PAGE HEADING
       ===================================================== */

    const heading = document.createElement("div");

    heading.className = "sbsb-request-heading";

    heading.innerHTML = `

        <div class="sbsb-request-heading-icon">

            <i class="fas ${
                isConference
                    ? "fa-calendar-alt"
                    : "fa-clipboard-list"
            }" aria-hidden="true"></i>

        </div>

        <div>

            <h2>${
                isConference
                    ? "Conference Room Request"
                    : "Office Service Request"
            }</h2>

            <p>${
                isConference
                    ? "Submit your conference room request."
                    : "Submit a request based on your selected city."
            }</p>

        </div>

    `;

    const oldHeading = card.querySelector(".form-hero");

    if (oldHeading) {

        oldHeading.replaceWith(heading);

    } else {

        form.before(heading);

    }


    /* Preview notice */

    if (previewMode) {

        const notice = document.createElement("div");

        notice.className = "sbsb-preview-notice";

        notice.textContent =
            "TEST MODE — Form submissions are disabled. " +
            "No request emails will be sent.";

        form.prepend(notice);

    }


    /* Required field note */

    const requiredNote = document.createElement("div");

    requiredNote.className = "sbsb-required-note";

    requiredNote.textContent =
        "Fields marked with * are required.";

    form.appendChild(requiredNote);


    /* =====================================================
       CREATE A FORM SECTION
       ===================================================== */

    function createSection(number, title, icon) {

        const section = document.createElement("section");

        section.className = "sbsb-form-section";

        const sectionHeading =
            document.createElement("div");

        sectionHeading.className =
            "sbsb-section-heading";

        const numberText =
            String(number).padStart(2, "0");

        sectionHeading.innerHTML = `

            <span class="sbsb-section-number">
                ${numberText}
            </span>

            <h3>${title}</h3>

            <i class="fas ${icon}"
               aria-hidden="true"></i>

        `;

        section.appendChild(sectionHeading);

        const grid = document.createElement("div");

        grid.className = "sbsb-field-grid";

        section.appendChild(grid);

        form.appendChild(section);

        return grid;

    }


    /* =====================================================
       ORGANIZE EXISTING FIELDS

       Move the existing elements.
       Do not recreate or rename the inputs.
       ===================================================== */

    configuration.forEach(function (section, index) {

        const grid = createSection(
            index + 1,
            section.title,
            section.icon
        );

        section.fields.forEach(function (name) {

            const group = groups.get(name);

            const field = form.querySelector(
                '[name="' + name + '"]'
            );

            const label = group.querySelector("label");


            /* Remove old Bootstrap column sizing */

            Array.from(group.classList)
                .filter(function (className) {

                    return /^col(?:-|$)/.test(className);

                })
                .forEach(function (className) {

                    group.classList.remove(className);

                });

            group.classList.add("sbsb-field");


            /* Give longer fields the full width */

            if (
                name === "message" ||
                name === "reason" ||
                name === "category"
            ) {

                group.classList.add("sbsb-field-wide");

            }


            /* Connect labels with their existing inputs */

            if (label) {

                if (!field.id) {

                    field.id = "sbsb-request-" + name;

                }

                label.htmlFor = field.id;


                /* Mark existing required fields */

                if (field.required) {

                    const star =
                        document.createElement("span");

                    star.className =
                        "sbsb-required-star";

                    star.textContent = "*";

                    star.setAttribute(
                        "aria-hidden",
                        "true"
                    );

                    label.appendChild(star);

                }

            }

            grid.appendChild(group);

        });

    });


    /* =====================================================
       GROUP CONFERENCE ROOMS BY FLOOR

       Preserve existing room names and option values.
       ===================================================== */

    if (isConference) {

        const roomSelect =
            form.querySelector('[name="conf_room"]');

        const selectedRoom = roomSelect.value;

        const options = Array.from(roomSelect.options);

        const floors = new Map();

        options.forEach(function (option) {

            const match = option.textContent.match(
                /^(\d+(?:st|nd|rd|th))\s+Floor/i
            );

            if (!match) return;

            const floor = match[1] + " Floor";

            if (!floors.has(floor)) {

                const group =
                    document.createElement("optgroup");

                group.label = floor;

                floors.set(floor, group);

                roomSelect.appendChild(group);

            }

            floors.get(floor).appendChild(option);

        });

        roomSelect.value = selectedRoom;

    }


    /* =====================================================
       MESSAGE CHARACTER COUNTER
       ===================================================== */

    const counter = document.createElement("div");

    counter.className = "sbsb-message-counter";

    counter.id = "sbsbMessageCounter";

    message.placeholder = isConference
        ? "Enter any additional meeting details..."
        : "Describe your request...";

    const describedBy =
        message.getAttribute("aria-describedby");

    message.setAttribute(
        "aria-describedby",
        [describedBy, counter.id]
            .filter(Boolean)
            .join(" ")
    );

    message.after(counter);

    function updateCounter() {

        counter.textContent =
            message.value.length.toLocaleString() +
            " / " +
            message.maxLength.toLocaleString() +
            " characters";

    }

    message.addEventListener("input", updateCounter);

    updateCounter();


    /* =====================================================
       ATTACHMENT SECTION
       ===================================================== */

    const attachmentGrid = createSection(

        configuration.length + 1,

        "Attachment",

        "fa-paperclip"

    );

    const dropZone = document.createElement("div");

    dropZone.className =
        "sbsb-attachment-zone sbsb-field-wide";

    dropZone.innerHTML = `

        <i class="fas fa-cloud-upload-alt"
           aria-hidden="true"></i>

        <div class="sbsb-attachment-title">
            Drag and drop your attachment
        </div>

        <div class="sbsb-attachment-hint">
            Or browse your computer to select a file.
        </div>

    `;

    attachmentGrid.appendChild(dropZone);


    /* Preserve the existing attachment button */

    attachmentButton.classList.remove(
        "btn-primary",
        "btn-outline-primary",
        "btn-pill"
    );

    attachmentButton.classList.add(
        "btn",
        "sbsb-browse-button"
    );

    attachmentButton.textContent = "Browse files";


    /* Create a remove attachment button */

    const removeFile = document.createElement("button");

    removeFile.type = "button";

    removeFile.className = "sbsb-remove-file";

    removeFile.textContent = "Remove file";

    removeFile.hidden = true;


    const fileActions = document.createElement("div");

    fileActions.className = "sbsb-file-actions";

    fileActions.appendChild(attachmentButton);

    fileActions.appendChild(removeFile);

    dropZone.appendChild(fileActions);

    dropZone.appendChild(fileInput);

    dropZone.appendChild(fileName);

    fileName.setAttribute("role", "status");


    /* =====================================================
       ATTACHMENT INFORMATION
       ===================================================== */

    function formatFileSize(bytes) {

        if (bytes < 1024) {

            return bytes + " B";

        }

        if (bytes < 1024 * 1024) {

            return (bytes / 1024).toFixed(1) + " KB";

        }

        return (
            bytes / (1024 * 1024)
        ).toFixed(1) + " MB";

    }

    function updateAttachment() {

        const file = fileInput.files[0];

        if (file) {

            fileName.textContent =
                file.name +
                " · " +
                formatFileSize(file.size);

            removeFile.hidden = false;

        } else {

            fileName.textContent = "No file selected";

            removeFile.hidden = true;

        }

    }

    fileInput.addEventListener(
        "change",
        updateAttachment
    );

    updateAttachment();


    /* Remove selected attachment */

    removeFile.addEventListener("click", function () {

        fileInput.value = "";

        fileInput.dispatchEvent(
            new Event("change", { bubbles: true })
        );

    });


    /* =====================================================
       DRAG AND DROP FILE SUPPORT
       ===================================================== */

    dropZone.addEventListener("dragover", function (event) {

        event.preventDefault();

        dropZone.classList.add("is-dragging");

    });

    dropZone.addEventListener("dragleave", function (event) {

        if (!dropZone.contains(event.relatedTarget)) {

            dropZone.classList.remove("is-dragging");

        }

    });

    dropZone.addEventListener("drop", function (event) {

        event.preventDefault();

        dropZone.classList.remove("is-dragging");

        const files = event.dataTransfer.files;

        if (!files.length) return;

        if (files.length > 1) {

            alert("Please select one attachment.");

            return;

        }

        const file = files[0];

        const accepted = fileInput.accept
            .split(",")
            .map(function (extension) {

                return extension.trim().toLowerCase();

            })
            .filter(Boolean);

        if (
            accepted.length &&
            !accepted.some(function (extension) {

                return file.name.toLowerCase()
                    .endsWith(extension);

            })
        ) {

            alert("This file type is not supported.");

            return;

        }

        try {

            const transfer = new DataTransfer();

            transfer.items.add(file);

            fileInput.files = transfer.files;

            fileInput.dispatchEvent(
                new Event("change", { bubbles: true })
            );

        } catch (error) {

            alert(
                "Please use Browse files to select " +
                "your attachment."
            );

        }

    });


    /* =====================================================
       CONFIRMATION SECTION
       ===================================================== */

    const confirmationGrid = createSection(

        configuration.length + 2,

        "Confirmation",

        "fa-check-circle"

    );

    confirmationGroup.classList.add(
        "sbsb-field",
        "sbsb-field-wide"
    );

    confirmationGrid.appendChild(confirmationGroup);


    /* =====================================================
       FORM ACTION BUTTONS
       ===================================================== */

    const actions = document.createElement("div");

    actions.className = "sbsb-form-actions";


    const clearButton = document.createElement("button");

    clearButton.type = "button";

    clearButton.className = "btn sbsb-clear-button";

    clearButton.textContent = "Clear form";


    /* Keep original submit input and its attributes */

    submitButton.classList.add("sbsb-submit-button");

    submitButton.classList.remove("btn-pill");

    actions.appendChild(clearButton);

    actions.appendChild(submitButton);

    form.appendChild(actions);


    /* =====================================================
       CLEAR FORM WITH CONFIRMATION
       ===================================================== */

    clearButton.addEventListener("click", function () {

        if (submitButton.disabled) return;

        const confirmed = window.confirm(

            "Clear this form? " +
            "All entered information and attachments " +
            "will be removed."

        );

        if (!confirmed) return;

        form.reset();

        updateCounter();

        updateAttachment();


        /* Preserve Office Service city routing behavior */

        const city = form.querySelector("#citySelect");

        if (city) {

            city.dispatchEvent(
                new Event("change", { bubbles: true })
            );

        }


        /* Clear previous submission messages */

        form.querySelectorAll(

            ".contact-form-success, " +
            ".contact-form-error"

        ).forEach(function (alertBox) {

            alertBox.classList.add("d-none");

        });

    });


    /* Support existing form reset functionality */

    form.addEventListener("reset", function () {

        setTimeout(function () {

            updateCounter();

            updateAttachment();

        }, 0);

    });


    /* =====================================================
       CLEAN UP EMPTY ORIGINAL ROWS

       Only remove rows that no longer contain
       any form inputs, buttons or selects.
       ===================================================== */

    originalRows.forEach(function (row) {

        const remainingControls = row.querySelector(

            "input, select, textarea, button"

        );

        if (!remainingControls) {

            row.remove();

        }

    });


    /* Existing EmailJS handlers remain untouched. */

})();


/* =========================================================
   END SBSB STANDARDIZED REQUEST FORMS
   ========================================================= */
