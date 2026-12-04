
/* =====================================================
   SBSB LAW INTRANET
   TOOLBOX
   VERSION 2.0

   - Date Calculator
   - Time Zone Converter
   - Text Tools
   - Text Comparison
   - File Size Calculator
   - Branded QR Code Generator

   All calculations and processing are local.
   ===================================================== */

(() => {

    'use strict';

    const root = document.getElementById('sbsbToolbox');

    if (!root) return;

    const $ = id => document.getElementById(id);

    const on = (id, event, fn) =>
        $(id).addEventListener(event, fn);


    /* =================================================
       SHARED HELPERS
       ================================================= */

    const status = (id, text, error = false) => {

        $(id).textContent = text;

        $(id).dataset.error = String(error);

    };


    const make = (tag, text, cls) => {

        const el = document.createElement(tag);

        if (text !== undefined) el.textContent = text;

        if (cls) el.className = cls;

        return el;

    };


    /* =================================================
       TOOLBOX NAVIGATION
       ================================================= */

    const tabs = [...root.querySelectorAll('[role=tab]')];


    function select(tab, focus = false) {

        tabs.forEach(t => {

            const active = t === tab;

            t.setAttribute(
                'aria-selected',
                String(active)
            );

            t.tabIndex = active ? 0 : -1;

            $(t.getAttribute('aria-controls')).hidden =
                !active;

        });

        if (focus) tab.focus();

    }


    tabs.forEach((tab, index) => {

        tab.addEventListener(
            'click',
            () => select(tab)
        );

        tab.addEventListener('keydown', e => {

            const i = ({

                ArrowDown:
                    (index + 1) % tabs.length,

                ArrowRight:
                    (index + 1) % tabs.length,

                ArrowUp:
                    (index + tabs.length - 1) % tabs.length,

                ArrowLeft:
                    (index + tabs.length - 1) % tabs.length,

                Home: 0,

                End: tabs.length - 1

            })[e.key];

            if (i !== undefined) {

                e.preventDefault();

                select(tabs[i], true);

            }

        });

    });


    /* =================================================
       DATE CALCULATOR
       ================================================= */

    const DAY = 86400000;


    function parseDate(value) {

        if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {

            throw new Error('Choose a valid date.');

        }

        const [y, m, d] = value
            .split('-')
            .map(Number);

        const date = new Date(
            Date.UTC(y, m - 1, d)
        );

        if (

            y < 1900 ||

            y > 2100 ||

            date.toISOString().slice(0, 10) !== value

        ) {

            throw new Error(
                'Use a valid date between 1900 and 2100.'
            );

        }

        return date.getTime();

    }


    const prettyDate = ms =>

        new Intl.DateTimeFormat('en-US', {

            dateStyle: 'full',

            timeZone: 'UTC'

        }).format(ms);


    const weekday = ms => {

        const d = new Date(ms).getUTCDay();

        return d !== 0 && d !== 6;

    };


    const today = new Date();

    const todayISO =

        `${today.getFullYear()}-` +

        `${String(today.getMonth() + 1).padStart(2, '0')}-` +

        `${String(today.getDate()).padStart(2, '0')}`;


    [
        'dateStart',
        'dateEnd',
        'dateBase',
        'zoneDate'

    ].forEach(id => {

        $(id).value = todayISO;

        $(id).min = '1900-01-01';

        $(id).max = '2100-12-31';

    });


    /* Calculate days between dates */

    on('dateCalc', 'click', () => {

        try {

            const start =
                parseDate($('dateStart').value);

            const end =
                parseDate($('dateEnd').value);


            if (end < start) {

                throw new Error(
                    'End date must be on or after the start date.'
                );

            }


            const first = start +

                ($('dateInclusive').checked ? 0 : DAY);


            let business = 0;


            for (let d = first; d <= end; d += DAY) {

                if (weekday(d)) business++;

            }


            const total = Math.max(

                0,

                (end - first) / DAY + 1

            );


            status(

                'dateResult',

                `${total.toLocaleString()} calendar days\n` +

                `${business.toLocaleString()} weekdays (Monday–Friday)\n` +

                `${(total - business).toLocaleString()} weekend days`

            );


        } catch (e) {

            status('dateResult', e.message, true);

        }

    });


    /* Add or subtract days */

    on('dateAdd', 'click', () => {

        try {

            let date =
                parseDate($('dateBase').value);

            const raw =
                $('dateAmount').value;

            const amount =
                Number(raw);


            if (

                !raw.trim() ||

                !Number.isInteger(amount) ||

                Math.abs(amount) > 10000

            ) {

                throw new Error(

                    'Enter a whole number between −10,000 and 10,000.'

                );

            }


            if ($('dateKind').value === 'business') {

                let remaining = Math.abs(amount);

                let step = Math.sign(amount) * DAY;


                while (remaining) {

                    date += step;

                    if (weekday(date)) remaining--;

                }


            } else {

                date += amount * DAY;

            }


            parseDate(

                new Date(date)
                    .toISOString()
                    .slice(0, 10)

            );


            status('dateAdded', prettyDate(date));


        } catch (e) {

            status('dateAdded', e.message, true);

        }

    });


    /* =================================================
       TIME ZONE CONVERTER
       ================================================= */

    function wall(ms, zone) {

        const parts = new Intl.DateTimeFormat(

            'en-GB',

            {

                timeZone: zone,

                year: 'numeric',

                month: '2-digit',

                day: '2-digit',

                hour: '2-digit',

                minute: '2-digit',

                second: '2-digit',

                hourCycle: 'h23'

            }

        ).formatToParts(ms);


        const p = Object.fromEntries(

            parts.map(x => [x.type, x.value])

        );


        return Date.UTC(

            +p.year,

            +p.month - 1,

            +p.day,

            +p.hour,

            +p.minute,

            +p.second

        );

    }


    function zoneCandidates(target, zone) {

        const offsets = new Set();


        for (let h = -36; h <= 36; h += 6) {

            const ms = target + h * 3600000;

            offsets.add(wall(ms, zone) - ms);

        }


        return [...offsets]

            .map(o => target - o)

            .filter(ms => wall(ms, zone) === target)

            .sort((a, b) => a - b);

    }


    const zoneFormat = (ms, zone) =>

        new Intl.DateTimeFormat('en-US', {

            timeZone: zone,

            weekday: 'short',

            month: 'short',

            day: 'numeric',

            year: 'numeric',

            hour: 'numeric',

            minute: '2-digit',

            timeZoneName: 'short'

        }).format(ms);


    on('zoneCalc', 'click', () => {

        try {

            const base =
                parseDate($('zoneDate').value);

            const time =
                $('zoneTime').value;


            if (!/^\d\d:\d\d$/.test(time)) {

                throw new Error('Choose a valid time.');

            }


            const [h, m] = time
                .split(':')
                .map(Number);


            if (h > 23 || m > 59) {

                throw new Error('Choose a valid time.');

            }


            const candidates = zoneCandidates(

                base + (h * 60 + m) * 60000,

                $('zoneFrom').value

            );


            if (!candidates.length) {

                throw new Error(

                    'This local time does not exist because of a daylight saving transition. Choose another time.'

                );

            }


            const result = candidates

                .map((ms, i) =>

                    (

                        candidates.length > 1

                            ? `Option ${i + 1} (repeated local time):\n`

                            : ''

                    ) +

                    `Central offices: ${zoneFormat(ms, 'America/Chicago')}\n` +

                    `Boca Raton: ${zoneFormat(ms, 'America/New_York')}`

                )

                .join('\n\n');


            status(

                'zoneResult',

                (

                    candidates.length > 1

                        ? 'Ambiguous time — confirm which occurrence you mean.\n\n'

                        : ''

                ) + result

            );


        } catch (e) {

            status('zoneResult', e.message, true);

        }

    });


    /* =================================================
       TEXT TOOLS
       ================================================= */

    const text = $('textInput');

    let textUndo = null;


    function countText() {

        const v = text.value;


        const counts = [

            `${v.trim() ? v.trim().split(/\s+/u).length : 0} words`,

            `${[...v].length} characters`,

            `${[...v.replace(/\s/gu, '')].length} without whitespace`,

            `${v ? v.split(/\r?\n/).length : 0} lines`

        ];


        $('textCounts').replaceChildren(

            ...counts.map(c => make('span', c))

        );

    }


    on('textInput', 'input', () => {

        textUndo = null;

        countText();

        status('textStatus', '');

    });


    countText();


    root.querySelectorAll('[data-text]').forEach(btn => {

        btn.addEventListener('click', () => {

            const v = text.value;

            const kind = btn.dataset.text;


            if (kind === 'undo') {

                if (textUndo === null) {

                    status(

                        'textStatus',

                        'No formatting change to undo.'

                    );

                    return;

                }

                text.value = textUndo;

                textUndo = null;


            } else {

                const transforms = {

                    upper: () =>
                        v.toUpperCase(),

                    lower: () =>
                        v.toLowerCase(),

                    title: () =>

                        v.toLowerCase().replace(

                            /\p{L}[\p{L}\p{M}\p{N}]*/gu,

                            w => w[0].toUpperCase() + w.slice(1)

                        ),

                    spaces: () =>

                        v.split('\n')

                            .map(line =>

                                line.replace(/[\t ]+/g, ' ').trim()

                            )

                            .join('\n'),

                    blank: () =>

                        v.split(/\r?\n/)

                            .filter(line => line.trim())

                            .join('\n')

                };


                textUndo = v;

                text.value = transforms[kind]();

            }


            countText();


            status(

                'textStatus',

                kind === 'undo'

                    ? 'Last formatting change undone.'

                    : 'Formatting applied.'

            );

        });

    });


    on('textClear', 'click', () => {

        text.value = '';

        textUndo = null;

        countText();

        status('textStatus', '');

    });


    on('textCopy', 'click', async () => {

        try {

            await navigator.clipboard.writeText(text.value);

            status('textStatus', 'Copied to clipboard.');

        } catch {

            text.focus();

            text.select();

            status(

                'textStatus',

                'Press Ctrl+C to copy the selected text.'

            );

        }

    });


    /* =================================================
       TEXT COMPARISON
       ================================================= */

    on('compareRun', 'click', () => {

        const a = $('compareOld').value.split(/\r?\n/);

        const b = $('compareNew').value.split(/\r?\n/);

        const out = $('compareResult');


        out.replaceChildren();


        if (a.length > 500 || b.length > 500) {

            status(

                'compareStatus',

                'Maximum 500 lines per version.',

                true

            );

            return;

        }


        if (

            !$('compareOld').value &&

            !$('compareNew').value

        ) {

            status(

                'compareStatus',

                'Enter text to compare.'

            );

            return;

        }


        if (!$('compareOld').value) a.length = 0;

        if (!$('compareNew').value) b.length = 0;


        const norm = s =>

            $('compareWhitespace').checked

                ? s.trim().replace(/\s+/g, ' ')

                : s;


        const aa = a.map(norm);

        const bb = b.map(norm);

        const n = a.length;

        const m = b.length;


        const dp = Array.from(

            { length: n + 1 },

            () => new Uint16Array(m + 1)

        );


        for (let i = n - 1; i >= 0; i--) {

            for (let j = m - 1; j >= 0; j--) {

                dp[i][j] = aa[i] === bb[j]

                    ? dp[i + 1][j + 1] + 1

                    : Math.max(

                        dp[i + 1][j],

                        dp[i][j + 1]

                    );

            }

        }


        let i = 0;

        let j = 0;

        let added = 0;

        let removed = 0;


        const frag = document.createDocumentFragment();


        while (i < n || j < m) {


            if (

                i < n &&

                j < m &&

                aa[i] === bb[j]

            ) {

                frag.append(

                    make('div', '  ' + b[j], 'same')

                );

                i++;

                j++;


            } else if (

                i < n &&

                (

                    j === m ||

                    dp[i + 1][j] >= dp[i][j + 1]

                )

            ) {

                frag.append(

                    make('div', '− ' + a[i++], 'remove')

                );

                removed++;


            } else {

                frag.append(

                    make('div', '+ ' + b[j++], 'add')

                );

                added++;

            }

        }


        out.append(frag);


        status(

            'compareStatus',

            `${added} added lines · ${removed} removed lines` +

            (

                !added && !removed

                    ? ' · No differences under the selected comparison settings.'

                    : ''

            )

        );

    });


    on('compareClear', 'click', () => {

        $('compareOld').value = '';

        $('compareNew').value = '';

        $('compareResult').replaceChildren();

        status('compareStatus', '');

    });


    /* =================================================
       FILE SIZE CALCULATOR
       ================================================= */

    const mb = n =>

        (n / 1e6).toLocaleString('en-US', {

            maximumFractionDigits: 3

        });


    function sizes() {

        const files = [...$('sizeFiles').files];

        const limit = Number($('sizeLimit').value);

        const list = $('sizeList');


        list.replaceChildren();


        if (!files.length) {

            status('sizeResult', 'No files selected.');

            return;

        }


        let total = 0;


        files.forEach(f => {

            total += f.size;


            const row = make(

                'div',

                undefined,

                'tb-file-line'

            );


            row.append(

                make('span', f.name),

                make('span', `${mb(f.size)} MB`)

            );


            list.append(row);

        });


        const summary =

            `${files.length} file(s) · ${total.toLocaleString()} bytes\n` +

            `${mb(total)} MB · ${(total / 1048576).toFixed(3)} MiB`;


        if (

            !Number.isFinite(limit) ||

            limit < .01 ||

            limit > 1000000

        ) {

            status(

                'sizeResult',

                summary + '\nEnter a valid size limit.',

                true

            );

            return;

        }


        const within = total <= limit * 1e6;


        status(

            'sizeResult',

            summary +

            `\n${within ? 'Within' : 'Over'} your ${limit} MB chosen limit (before encoding).`,

            !within

        );

    }


    on('sizeFiles', 'change', sizes);

    on('sizeLimit', 'input', sizes);


    on('sizeClear', 'click', () => {

        $('sizeFiles').value = '';

        sizes();

    });


    /* =================================================
       SBSB BRANDED QR CODE GENERATOR

       NEW IN VERSION 2.0

       - Optional SBSB logo
       - Standard black or SBSB blue
       - Higher resolution
       - High error correction for branded codes
       - Local image generation
       ================================================= */

    const qrCanvas = $('qrCanvas');


    /* Create branding controls */

    const qrControls = make(

        'div',

        undefined,

        'tb-grid2'

    );


    /* Include SBSB logo checkbox */

    const logoLabel = make(

        'label',

        undefined,

        'tb-check'

    );


    const logoCheck = make('input');

    logoCheck.type = 'checkbox';

    logoCheck.id = 'qrLogo';


    logoLabel.append(

        logoCheck,

        document.createTextNode('Include SBSB logo')

    );


    /* QR code color selector */

    const colorLabel = make(

        'label',

        'QR color',

        'tb-row'

    );


    const colorSelect = make('select');

    colorSelect.id = 'qrColor';


    [

        ['black', 'Standard black'],

        ['blue', 'SBSB blue']

    ].forEach(([value, label]) => {

        const option = make('option', label);

        option.value = value;

        colorSelect.append(option);

    });


    colorLabel.append(colorSelect);


    qrControls.append(

        logoLabel,

        colorLabel

    );


    $('qrMake')

        .closest('.tb-actions')

        .before(qrControls);


    qrControls.after(

        make(

            'div',

            'Branded codes support links up to 200 characters. Standard codes support up to 1,000.',

            'tb-small'

        )

    );


    /* QR image display size */

    qrCanvas.style.width = 'min(100%, 420px)';

    qrCanvas.style.height = 'auto';


    let qrVersion = 0;

    let logoPromise;


    /* =================================================
       LOAD EXISTING SBSB LOGO
       ================================================= */

    function loadBrandLogo() {

        if (!logoPromise) {

            logoPromise = new Promise((resolve, reject) => {

                const img = new Image();


                const timer = setTimeout(() => {

                    reject(

                        new Error(

                            'SBSB logo could not load. Try again or uncheck the logo option.'

                        )

                    );

                }, 8000);


                img.onload = () => {

                    clearTimeout(timer);

                    resolve(img);

                };


                img.onerror = () => {

                    clearTimeout(timer);

                    reject(

                        new Error(

                            'Cannot find sbsblaw-logo.png. Check the logo file or uncheck the logo option.'

                        )

                    );

                };


                const url = new URL(

                    'sbsblaw-logo.png',

                    window.location.href

                );


                img.src = url.href;


            }).catch(error => {

                logoPromise = null;

                throw error;

            });

        }


        return logoPromise;

    }


    /* =================================================
       CLEAR QR CODE
       ================================================= */

    function clearQR() {

        qrVersion++;

        $('qrOutput').hidden = true;

        $('qrLink').textContent = '';

        status('qrStatus', '');

        qrCanvas.width = 0;

        qrCanvas.height = 0;

        $('qrMake').disabled = false;

    }


    on('qrUrl', 'input', clearQR);

    on('qrLogo', 'change', clearQR);

    on('qrColor', 'change', clearQR);


    on('qrClear', 'click', () => {

        $('qrUrl').value = '';

        logoCheck.checked = false;

        colorSelect.value = 'black';

        clearQR();

    });


    /* =================================================
       PREPARE QR CODE

       Uses high error correction when branded.
       Selects a QR version with a clear center.
       ================================================= */

    function makeQR(value, branded) {

        const level = branded

            ? window.SBSBQRCodeLevel.H

            : window.SBSBQRCodeLevel.M;


        const encode = version => {

            const qr = new window.SBSBQRCode(

                version,

                level

            );

            qr.addData(value);

            qr.make();

            return qr;

        };


        let qr = encode(-1);


        if (branded) {

            let version =

                (qr.getModuleCount() - 17) / 4;


            let chosen = Math.max(4, version);


            /* Avoid center alignment markers */

            if (chosen >= 7 && chosen <= 13) {

                chosen = 14;

            }


            if (chosen >= 21 && chosen <= 27) {

                chosen = 28;

            }


            if (chosen >= 35) {

                throw new Error(

                    'This link is too long for a reliably centered logo. Shorten the link or uncheck Include SBSB logo.'

                );

            }


            if (chosen !== version) {

                qr = encode(chosen);

            }

        }


        return qr;

    }


    /* =================================================
       GENERATE QR IMAGE
       ================================================= */

    on('qrMake', 'click', async () => {

        clearQR();


        const generation = qrVersion;

        const branded = logoCheck.checked;


        const color = colorSelect.value === 'blue'

            ? '#005c8c'

            : '#000000';


        $('qrMake').disabled = true;


        try {

            const raw = $('qrUrl').value.trim();

            const url = new URL(raw);


            /* Validate website address */

            if (

                !['https:', 'http:'].includes(url.protocol) ||

                url.username ||

                url.password

            ) {

                throw new Error(

                    'Enter a valid HTTP or HTTPS link without credentials.'

                );

            }


            const value = url.href;


            /* Standard QR code length limit */

            if (value.length > 1000) {

                throw new Error(

                    'Use a link no longer than 1,000 characters.'

                );

            }


            /* Branded QR code length limit */

            if (branded && value.length > 200) {

                throw new Error(

                    'For reliable scanning, branded QR codes are limited to 200 characters. Shorten the link or uncheck Include SBSB logo.'

                );

            }


            /* Verify local QR library */

            if (!window.SBSBQRCode) {

                throw new Error(

                    'The bundled QR library is missing. Contact your intranet administrator.'

                );

            }


            /* Generate QR data */

            const qr = makeQR(value, branded);


            const logo = branded

                ? await loadBrandLogo()

                : null;


            if (generation !== qrVersion) return;


            const count = qr.getModuleCount();


            /* High resolution with sharp module edges */

            const scale = Math.max(

                6,

                Math.floor(960 / (count + 8))

            );


            qrCanvas.width =

                (count + 8) * scale;


            qrCanvas.height = qrCanvas.width;


            const ctx = qrCanvas.getContext('2d');


            /* White background and quiet zone */

            ctx.fillStyle = '#ffffff';


            ctx.fillRect(

                0,

                0,

                qrCanvas.width,

                qrCanvas.height

            );


            /* Draw QR code */

            ctx.fillStyle = color;


            for (let r = 0; r < count; r++) {

                for (let c = 0; c < count; c++) {

                    if (qr.isDark(r, c)) {

                        ctx.fillRect(

                            (c + 4) * scale,

                            (r + 4) * scale,

                            scale,

                            scale

                        );

                    }

                }

            }


            /* =========================================
               OPTIONAL SBSB LOGO OVERLAY
               ========================================= */

            if (logo) {

                /* Keep logo small for scanning reliability */

                const tile = Math.min(

                    15,

                    Math.max(

                        7,

                        2 * Math.floor(

                            (count * 0.28 - 1) / 2

                        ) + 1

                    )

                );


                const offset =

                    ((count - tile) / 2 + 4) * scale;


                const side = tile * scale;


                /* White background behind the logo */

                ctx.fillStyle = '#ffffff';


                ctx.fillRect(

                    offset,

                    offset,

                    side,

                    side

                );


                /* Preserve original logo proportions */

                const inner = side - scale;


                const ratio = Math.min(

                    inner / logo.naturalWidth,

                    inner / logo.naturalHeight

                );


                const w = logo.naturalWidth * ratio;

                const h = logo.naturalHeight * ratio;


                ctx.imageSmoothingEnabled = true;


                ctx.drawImage(

                    logo,

                    offset + (side - w) / 2,

                    offset + (side - h) / 2,

                    w,

                    h

                );

            }


            /* Show finished QR code */

            $('qrLink').textContent = value;

            $('qrOutput').hidden = false;


            status(

                'qrStatus',

                branded

                    ? 'Branded QR code generated. Scan-test the final image before sharing or printing.'

                    : 'QR code generated.'

            );


        } catch (e) {

            if (generation === qrVersion) {

                status(

                    'qrStatus',

                    e instanceof TypeError

                        ? 'Enter a complete link starting with https:// or http://.'

                        : e.message,

                    true

                );

            }


        } finally {

            if (generation === qrVersion) {

                $('qrMake').disabled = false;

            }

        }

    });


    /* =================================================
       COPY QR CODE TO CLIPBOARD
       ================================================= */

    on('qrCopy', 'click', async () => {

        const generation = qrVersion;


        try {

            const blob = await new Promise(

                resolve => qrCanvas.toBlob(

                    resolve,

                    'image/png'

                )

            );


            if (!blob || generation !== qrVersion) {

                return;

            }


            await navigator.clipboard.write([

                new ClipboardItem({

                    'image/png': blob

                })

            ]);


            if (generation === qrVersion) {

                status(

                    'qrStatus',

                    'QR image copied to clipboard.'

                );

            }


        } catch {

            if (generation === qrVersion) {

                status(

                    'qrStatus',

                    'Image clipboard access is unavailable. Try a supported browser over HTTPS or localhost.'

                );

            }

        }

    });


})();


/* =====================================================
   END SBSB TOOLBOX
   ===================================================== */
