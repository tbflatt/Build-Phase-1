
/* =====================================================
   SBSB LAW INTRANET
   SHARED EXCEL WORKBOOK READER
   VERSION 1.0

   Used by:
   - Extension Directory
   - Global Intranet Search
   ===================================================== */

(function () {

    "use strict";

    if (window.SBSBWorkbook) return;


    /* =================================================
       HELPER FUNCTIONS
       ================================================= */

    const clean = v => String(v ?? "").trim();

    const norm = v => clean(v)
        .normalize("NFKC")
        .replace(/[\u200B-\u200D\uFEFF]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, " ")
        .trim();


    /* =================================================
       RECOGNIZE EXCEL COLUMN HEADINGS

       Includes spelling variations found in the
       original SBSB extension workbook.
       ================================================= */

    const aliases = {

        name: [
            "name",
            "employee",
            "employee name",
            "full name",
            "staff name",
            "person",
            "staff",
            "attorney name",
            "user name"
        ],

        first: [
            "first",
            "first name",
            "given name",
            "fname"
        ],

        last: [
            "last",
            "last name",
            "surname",
            "lname"
        ],

        extension: [
            "ext",
            "etx",
            "extension",
            "extensions",
            "ext no",
            "ext number",
            "extension no",
            "extension number",
            "phone extension",
            "telephone extension",
            "phone ext",
            "extn",
            "extn no"
        ],

        office: [
            "office",
            "office location",
            "location",
            "city",
            "branch"
        ],

        position: [
            "position",
            "postition",
            "title",
            "job title",
            "job position",
            "role",
            "positions",
            "employee position",
            "position title",
            "p o s i t i o n",
            "posi tion",
            "pos"
        ]

    };


    /* =================================================
       IDENTIFY WORKSHEET HEADERS
       ================================================= */

    function headerMap(row) {

        const keys = row.map(norm);

        const map = {};

        for (const key of Object.keys(aliases)) {

            const hits = keys
                .map((v, i) =>
                    aliases[key].includes(v) ? i : -1
                )
                .filter(i => i >= 0);

            if (hits.length > 1) return null;

            map[key] = hits.length
                ? hits[0]
                : -1;

        }

        return (

            map.extension >= 0 &&

            (
                map.name >= 0 ||

                (
                    map.first >= 0 &&
                    map.last >= 0
                )
            )

        ) ? map : null;

    }


    /* =================================================
       PARSE EXCEL WORKBOOK

       Automatically reads all visible office tabs.
       ================================================= */

    function parseWorkbook(book, XLSX) {

        const entries = [];

        const report = [];

        let review = 0;


        for (const sheetName of book.SheetNames) {

            const info = book.Workbook?.Sheets?.find(
                s => s.name === sheetName
            );


            /* Ignore hidden worksheets */

            if (info?.Hidden) {

                report.push(
                    sheetName +
                    ": hidden worksheet — not displayed."
                );

                review++;

                continue;

            }


            /* Convert worksheet into readable rows */

            const rows = XLSX.utils.sheet_to_json(

                book.Sheets[sheetName],

                {
                    header: 1,
                    raw: false,
                    defval: "",
                    blankrows: true
                }

            );


            let map = null;

            let found = 0;

            let imported = 0;

            let skipped = 0;

            let before = 0;


            for (const row of rows) {


                /* Ignore empty rows */

                if (!row.some(v => clean(v))) {

                    continue;

                }


                /* Detect column headings */

                const next = headerMap(row);

                if (next) {

                    map = next;

                    found++;

                    continue;

                }


                /* Ignore rows before headings */

                if (!map) {

                    before++;

                    continue;

                }


                /* Read values from recognized columns */

                const value = k =>

                    map[k] >= 0

                        ? clean(row[map[k]])

                        : "";


                /* Support full or separate names */

                const name = map.name >= 0

                    ? value("name")

                    : [
                        value("first"),
                        value("last")
                    ]
                    .filter(Boolean)
                    .join(" ");


                const extension = value("extension");


                /* Validate directory entry */

                if (

                    !name ||

                    !extension ||

                    !/\d/.test(extension) ||

                    !/[\p{L}]/u.test(name)

                ) {

                    skipped++;

                    continue;

                }


                /* Store only directory information */

                entries.push({

                    name,

                    extension,

                    position: value("position"),

                    office:
                        value("office") ||
                        clean(sheetName)

                });


                imported++;

            }


            /* Internal workbook diagnostics */

            if (

                !found ||

                !imported ||

                skipped ||

                found > 1

            ) {

                review++;

            }


            report.push(

                `${clean(sheetName)}: ` +

                `${imported} entries; ` +

                `${found} header row(s); ` +

                `${skipped} skipped; ` +

                `${before} nonblank row(s) before headers.`

            );

        }


        return {

            entries,

            report,

            review

        };

    }


    /* =================================================
       AUTOMATICALLY LOAD EXCEL READER

       Only loads SheetJS when it is needed.
       ================================================= */

    let readerPromise;


    function ensureReader() {

        if (window.XLSX) {

            return Promise.resolve(window.XLSX);

        }


        if (!readerPromise) {

            readerPromise = new Promise(

                (resolve, reject) => {

                    const script =
                        document.createElement("script");

                    script.src = "js/xlsx.full.min.js";


                    const timer = setTimeout(

                        () => {

                            script.remove();

                            reject(
                                new Error(
                                    "Excel reader timed out."
                                )
                            );

                        },

                        12000

                    );


                    script.onload = () => {

                        clearTimeout(timer);

                        if (window.XLSX) {

                            resolve(window.XLSX);

                        } else {

                            reject(
                                new Error(
                                    "Excel reader unavailable."
                                )
                            );

                        }

                    };


                    script.onerror = () => {

                        clearTimeout(timer);

                        script.remove();

                        reject(
                            new Error(
                                "Excel reader unavailable."
                            )
                        );

                    };


                    document.head.appendChild(script);

                }

            ).catch(err => {

                readerPromise = null;

                throw err;

            });

        }


        return readerPromise;

    }


    /* =================================================
       LOAD THE WEEKLY EXTENSION WORKBOOK
       ================================================= */

    async function load() {

        const XLSX = await ensureReader();


        const url = new URL(

            "data/extension.xlsx",

            document.baseURI

        );


        /* Only allow the intranet's own workbook */

        if (url.origin !== location.origin) {

            throw new Error(

                "Workbook must be on the intranet."

            );

        }


        const controller = new AbortController();

        const timer = setTimeout(

            () => controller.abort(),

            12000

        );


        try {

            const response = await fetch(url, {

                credentials: "same-origin",

                cache: "no-store",

                redirect: "error",

                signal: controller.signal

            });


            if (

                !response.ok ||

                /text\/html/i.test(

                    response.headers.get(
                        "content-type"
                    ) || ""

                )

            ) {

                throw new Error(

                    "Workbook unavailable."

                );

            }


            const buffer =
                await response.arrayBuffer();


            const book = XLSX.read(buffer, {

                type: "array"

            });


            const result = parseWorkbook(

                book,

                XLSX

            );


            if (!result.entries.length) {

                throw new Error(

                    "No directory entries recognized."

                );

            }


            return result;


        } finally {

            clearTimeout(timer);

        }

    }


    /* =================================================
       BUILD GLOBAL SEARCH RESULTS

       Searchable information:
       - Employee name
       - Position
       - Office
       - Extension

       Cell phone numbers are not included.
       ================================================= */

    async function searchItems() {

        const { entries } = await load();


        return entries.map((e, i) => ({

            id: "employee-" + i,

            title: e.name,

            category: "Employee Directory",

            description: [

                e.position,

                e.office,

                "Ext. " + e.extension

            ]
            .filter(Boolean)
            .join(" • "),


            url:

                "extension.html?q=" +

                encodeURIComponent(

                    e.name + " " + e.extension

                ),


            keywords: [

                e.name,

                e.position,

                e.office,

                e.extension

            ].filter(Boolean),


            content: [

                e.name,

                e.position,

                e.office,

                e.extension

            ].join(" "),


            employee: e

        }));

    }


    /* =================================================
       MAKE READER AVAILABLE TO OTHER INTRANET SCRIPTS
       ================================================= */

    window.SBSBWorkbook = {

        parseWorkbook,

        load,

        searchItems

    };

})();


/* =====================================================
   END SBSB SHARED EXCEL WORKBOOK READER
   ===================================================== */
