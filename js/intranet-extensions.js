
/* SBSB Extension Directory - preview / weekly workbook reader.
   Requires locally hosted SheetJS (xlsx.full.min.js).
   No uploads, localStorage, or workbook edits. */

(function () {
  'use strict';

  const script = document.currentScript;
  const host = document.getElementById('sbsbExtensionDirectory');

  if (!host || host.dataset.ready) return;

  host.dataset.ready = 'true';

  const source = script && script.getAttribute('data-workbook');
  const style = document.createElement('style');

  style.textContent = `

  /* ==========================================
     APPEARANCE SETTINGS
     ========================================== */

  #sbsbExtensionDirectory {
    --ex-bg: #fff;
    --ex-soft: #f5f7fa;
    --ex-text: #27313c;
    --ex-muted: #64748b;
    --ex-border: #dce2e8;
    --ex-accent: #0077b3;

    max-width: 1260px;
    margin: 0 auto;
    padding: 24px 18px 36px;
    color: var(--ex-text);
    font-size: 14px;
  }

  html[data-intranet-theme="dark"] #sbsbExtensionDirectory {
    --ex-bg: #2d2e32;
    --ex-soft: #383a40;
    --ex-text: #fff;
    --ex-muted: #e0e0e0;
    --ex-border: #484b52;
    --ex-accent: #77c5ff;
  }

  html[data-intranet-theme="midnight"] #sbsbExtensionDirectory {
    --ex-bg: #101d33;
    --ex-soft: #192c48;
    --ex-text: #fff;
    --ex-muted: #dce8ff;
    --ex-border: #304a70;
    --ex-accent: #8ebaff;
  }

  #sbsbExtensionDirectory * {
    box-sizing: border-box;
  }

  #sbsbExtensionDirectory h1 {
    font-size: 28px;
    line-height: 1.3;
    margin: 0 0 5px;
    color: var(--ex-text) !important;
    font-weight: 600;
    letter-spacing: -.5px;
  }

  #sbsbExtensionDirectory p {
    margin: 0;
    color: var(--ex-muted) !important;
  }

  /* ==========================================
     PAGE HEADING
     ========================================== */

  .ex-heading {
    display: flex;
    align-items: center;
    gap: 15px;
    margin-bottom: 24px;
  }

  .ex-icon {
    display: grid;
    place-items: center;
    width: 50px;
    height: 50px;
    border-radius: 10px;
    background: var(--ex-soft);
    color: var(--ex-accent);
    font-size: 21px;
    flex-shrink: 0;
  }

  .ex-panel {
    background: var(--ex-bg);
    border: 1px solid var(--ex-border);
    border-radius: 10px;
    padding: 18px;
    margin-bottom: 18px;
  }

  .ex-load {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    flex-wrap: wrap;
  }

  .ex-load p {
    font-size: 12px;
    margin-top: 4px !important;
  }

  /* ==========================================
     BUTTONS
     ========================================== */

  #sbsbExtensionDirectory .ex-button {
    border: 1px solid var(--ex-border);
    border-radius: 7px;
    background: var(--ex-bg) !important;
    color: var(--ex-text) !important;
    padding: 8px 13px;
    cursor: pointer;
    font: inherit;
    font-size: 12px;
    line-height: 1.5;
    white-space: nowrap;
  }

  #sbsbExtensionDirectory .ex-button:hover {
    border-color: var(--ex-accent);
    background: var(--ex-soft) !important;
  }

  #sbsbExtensionDirectory .ex-primary {
    background: #086b9c !important;
    border-color: #086b9c;
    color: #fff !important;
    font-weight: 600;
  }

  #sbsbExtensionDirectory .ex-primary:hover {
    background: #075780 !important;
  }

  #sbsbExtensionDirectory button:focus-visible,
  #sbsbExtensionDirectory input:focus-visible,
  #sbsbExtensionDirectory select:focus-visible {
    outline: 2px solid var(--ex-accent);
    outline-offset: 2px;
  }

  /* ==========================================
     SEARCH AND OFFICE FILTERS
     ========================================== */

  .ex-search {
    position: relative;
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .ex-search i {
    position: absolute;
    left: 14px;
    color: var(--ex-accent);
    pointer-events: none;
  }

  #sbsbExtensionDirectory input[type=search],
  #sbsbExtensionDirectory select {
    border: 1px solid var(--ex-border) !important;
    border-radius: 7px !important;
    background-color: var(--ex-bg) !important;
    color: var(--ex-text) !important;
    font-size: 14px;
    min-height: 43px;
    width: 100%;
    padding: 9px 12px;
  }

  #sbsbExtensionDirectory input[type=search] {
    padding-left: 40px;
  }

  #sbsbExtensionDirectory input::placeholder {
    color: var(--ex-muted);
  }

  .ex-tabs {
    display: flex;
    flex-wrap: wrap;
    gap: 7px;
    margin-top: 14px;
  }

  #sbsbExtensionDirectory .ex-tab[aria-pressed=true] {
    background: var(--ex-soft) !important;
    color: var(--ex-accent) !important;
    border-color: var(--ex-accent);
    font-weight: 600;
  }

  /* ==========================================
     DIRECTORY TABLE
     ========================================== */

  .ex-toolbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin: 20px 0 12px;
    flex-wrap: wrap;
  }

  .ex-count {
    font-weight: 600;
  }

  .ex-meta {
    font-size: 12px;
    color: var(--ex-muted);
  }

  .ex-tablebox {
    overflow-x: auto;
    background: var(--ex-bg);
    border: 1px solid var(--ex-border);
    border-radius: 10px;
  }

  #sbsbExtensionDirectory table {
    width: 100%;
    border-collapse: collapse;
    margin: 0;
    color: var(--ex-text) !important;
    background: var(--ex-bg) !important;
  }

  #sbsbExtensionDirectory th,
  #sbsbExtensionDirectory td {
    padding: 12px 15px;
    border-bottom: 1px solid var(--ex-border);
    text-align: left;
    vertical-align: middle;
    background: transparent !important;
    color: var(--ex-text) !important;
  }

  #sbsbExtensionDirectory th {
    background: var(--ex-soft) !important;
    font-size: 12px;
    font-weight: 600;
    white-space: nowrap;
  }

  #sbsbExtensionDirectory th button {
    border: 0;
    background: transparent;
    color: inherit;
    font: inherit;
    cursor: pointer;
    padding: 0;
  }

  #sbsbExtensionDirectory tr:last-child td {
    border-bottom: 0;
  }

  #sbsbExtensionDirectory tbody tr:hover {
    background: var(--ex-soft) !important;
  }

  .ex-extension {
    font-weight: 600;
    color: var(--ex-accent);
    font-variant-numeric: tabular-nums;
    margin-right: 10px;
  }

  /* ==========================================
     STATUS AND IMPORT REPORT
     ========================================== */

  .ex-status {
    padding: 25px;
    text-align: center;
    color: var(--ex-muted);
    background: var(--ex-bg);
    border: 1px solid var(--ex-border);
    border-radius: 8px;
    margin-top: 12px;
  }

  .ex-report {
    margin-top: 16px;
    background: var(--ex-bg);
    border: 1px solid var(--ex-border);
    border-radius: 8px;
    padding: 14px;
    color: var(--ex-muted);
    font-size: 12px;
  }

  .ex-report summary {
    cursor: pointer;
    font-weight: 600;
    color: var(--ex-text);
  }

  .ex-report ul {
    margin: 10px 0 0;
    padding-left: 22px;
  }

  .ex-report li {
    margin: 5px 0;
    overflow-wrap: anywhere;
  }

  #sbsbExtensionDirectory [hidden] {
    display: none !important;
  }

  `;

  document.head.append(style);


  /* ==========================================
     DIRECTORY PAGE CONTENT
     ========================================== */

  host.innerHTML = `

    <div class="ex-heading">

      <div class="ex-icon">
        <i class="fas fa-phone" aria-hidden="true"></i>
      </div>

      <div>
        <h1>Extension Directory</h1>
        <p>Find employee extensions across the firm.</p>
      </div>

    </div>


    <!-- WORKBOOK SELECTOR -->

    <div class="ex-panel ex-load" id="exLoader">

      <div>

        <strong id="exLoaderTitle">
          Preview mode — select a workbook
        </strong>

        <p id="exLoaderNote">
          The file is read in this browser.
          This page does not upload or save it.
        </p>

      </div>

      <div>

        <input
          id="exFile"
          type="file"
          accept=".xlsx,.xlsm,.xls,.xlsb"
          hidden
        >

        <button
          type="button"
          class="ex-button ex-primary"
          id="exChoose"
        >
          <i class="fas fa-file-excel"
             aria-hidden="true"></i>
          Choose Excel file
        </button>

        <button
          type="button"
          class="ex-button"
          id="exReload"
          hidden
        >
          Reload
        </button>

      </div>

    </div>


    <!-- SEARCH -->

    <div class="ex-panel">

      <div class="ex-search">

        <i class="fas fa-search"
           aria-hidden="true"></i>

        <input
          id="exQuery"
          type="search"
          placeholder="Search name, position, extension or office..."
          aria-label="Search extensions"
          autocomplete="off"
        >

        <button
          type="button"
          class="ex-button"
          id="exClear"
        >
          Clear
        </button>

      </div>

      <div
        class="ex-tabs"
        id="exTabs"
        aria-label="Office filters"
      ></div>

    </div>


    <!-- RESULTS COUNTER -->

    <div class="ex-toolbar">

      <span
        class="ex-count"
        id="exCount"
        role="status"
      >
        0 directory entries
      </span>

      <span
        class="ex-meta"
        id="exMeta"
      >
        No workbook loaded
      </span>

    </div>


    <!-- DIRECTORY TABLE -->

    <div class="ex-tablebox"
         id="exTable"
         hidden>

      <table aria-label="Extension directory">

        <thead>

          <tr>

            <th scope="col" data-key="name">
              <button type="button">
                Employee <span></span>
              </button>
            </th>

            <th scope="col" data-key="position">
                <button type="button">
                    Position <span></span>
                 </button>
            </th>

            <th scope="col" data-key="office">
              <button type="button">
                Office <span></span>
              </button>
            </th>

            <th scope="col" data-key="extension">
              <button type="button">
                Extension <span></span>
              </button>
            </th>

          </tr>

        </thead>

        <tbody id="exRows"></tbody>

      </table>

    </div>


    <!-- STATUS MESSAGE -->

    <div
      class="ex-status"
      id="exStatus"
      role="status"
    >
      Select your original Excel workbook to begin.
    </div>


    <!-- WORKBOOK IMPORT REPORT -->

    <details
      class="ex-report"
      id="exReport"
      hidden
    >

      <summary id="exReportTitle">
        Workbook import report
      </summary>

      <ul id="exReportList"></ul>

    </details>

  `;


  /* ==========================================
     HELPER FUNCTIONS
     ========================================== */

  const $ = id => host.querySelector('#' + id);
  /* Accept searches from the global intranet search */

$('exQuery').value =

    new URLSearchParams(
        window.location.search
    ).get('q') || '';

  const clean = v => String(v ?? '').trim();

  const norm = v => clean(v)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();


  /* ==========================================
     RECOGNIZE EXCEL COLUMN HEADINGS

     Supports alternative column names.
     ========================================== */

  const aliases = {

    name: [
      'name',
      'employee',
      'employee name',
      'full name',
      'staff name',
      'person',
      'staff',
      'attorney name',
      'user name'
    ],

    first: [
      'first',
      'first name',
      'given name',
      'fname'
    ],

    last: [
      'last',
      'last name',
      'surname',
      'lname'
    ],

    extension: [
      'ext',
      'etx',
      'extension',
      'extensions',
      'ext no',
      'ext number',
      'extension no',
      'extension number',
      'phone extension',
      'telephone extension',
      'phone ext',
      'extn',
      'extn no'
    ],

office: [
  'office',
  'office location',
  'location',
  'city',
  'branch'
],

position: [
  'position',
  'postition',
  'title',
  'job title',
  'job position',
  'role',
  'positions',
  'employee position',
  'position title',
  'p o s i t i o n',
  'posi tion',
  'pos'
]

  };


  function headerMap(row) {

    const keys = row.map(value =>
  norm(
    String(value ?? '')
      .normalize('NFKC')
      .replace(/[\u200B-\u200D\uFEFF]/g, '')
  )
);
    const map = {};

    for (const key of Object.keys(aliases)) {

      const hits = keys
        .map((v, i) => aliases[key].includes(v) ? i : -1)
        .filter(i => i >= 0);

      if (hits.length > 1) return null;

      map[key] = hits.length ? hits[0] : -1;

    }

    if (
      map.extension < 0 ||
      (
        map.name < 0 &&
        (map.first < 0 || map.last < 0)
      )
    ) {
      return null;
    }

    return map;

  }


  /* ==========================================
     EXCEL WORKBOOK READER

     Reads multiple worksheet tabs.
     Ignores Excel formatting.
     ========================================== */

  function parseWorkbook(book, XLSX) {

    const entries = [];
    const report = [];

    let review = 0;

    for (const sheetName of book.SheetNames) {

      const info = book.Workbook?.Sheets?.find(
        s => s.name === sheetName
      );


      /* Skip hidden worksheets */

      if (info?.Hidden) {

        report.push(
          sheetName +
          ": hidden worksheet — not displayed; " +
          "review before publication."
        );

        review++;

        continue;

      }


      const ws = book.Sheets[sheetName];

      const rows = XLSX.utils.sheet_to_json(ws, {
        header: 1,
        raw: false,
        defval: '',
        blankrows: true
      });


      let map = null;
      let found = 0;
      let imported = 0;
      let skipped = 0;
      let before = 0;


      for (const row of rows) {


        /* Ignore completely blank rows */

        if (!row.some(v => clean(v))) continue;


        /* Look for column headings */

        const next = headerMap(row);

if (next) {

  report.push(
    sheetName +
    " — Position column: " +
    (next.position >= 0
      ? XLSX.utils.encode_col(next.position)
      : "NOT FOUND") +
    " — Headers: " +
    row.map(v => clean(v)).filter(Boolean).join(" | ")
  );
          map = next;
          found++;

          continue;

        }


        if (!map) {

          before++;

          continue;

        }


        const value = k =>
          map[k] >= 0 ? clean(row[map[k]]) : '';


        /* Support full name or separate name columns */

        const name = map.name >= 0
          ? value('name')
          : [
              value('first'),
              value('last')
            ].filter(Boolean).join(' ');


        const extension = value('extension');


        /* Flag rows without recognizable data */

        if (
          !name ||
          !extension ||
          !/\d/.test(extension) ||
          !/[\p{L}]/u.test(name)
        ) {

          skipped++;

          continue;

        }


entries.push({

  name,
  extension,
  position: value('position'),
  office: value('office') || sheetName

});

        imported++;

      }


      if (
        !found ||
        !imported ||
        skipped ||
        found > 1
      ) {
        review++;
      }


      report.push(

        `${sheetName}: ${imported} entries; ` +

        `${found
          ? found + ' header row(s) detected'
          : 'no recognized name/extension headers'
        }` +

        `${before
          ? '; ' + before +
            ' nonblank row(s) outside recognized headers'
          : ''
        }` +

        `${skipped
          ? '; ' + skipped +
            ' nonblank row(s) skipped after header'
          : ''
        }` +

        `${!found || !imported
          ? ' — review required'
          : found > 1 || skipped
            ? ' — check against original'
            : ''
        }.`

      );

    }

    return {
      entries,
      report,
      review
    };

  }


  /* ==========================================
     DIRECTORY STATE
     ========================================== */

  let entries = [];

  let active = '';

  let sortKey = 'name';

  let ascending = true;

  let busy = false;


  const collator = new Intl.Collator(undefined, {
    numeric: true,
    sensitivity: 'base'
  });


  function setStatus(message) {

    $('exStatus').textContent = message;

    $('exStatus').hidden = !message;

  }


  function make(tag, text, cls) {

    const el = document.createElement(tag);

    if (text !== undefined) {
      el.textContent = text;
    }

    if (cls) {
      el.className = cls;
    }

    return el;

  }


  /* ==========================================
     AUTOMATIC OFFICE FILTERS
     ========================================== */

  function renderTabs() {

    const tabs = $('exTabs');

    tabs.replaceChildren();


    const offices = [
      ...new Set(entries.map(e => e.office))
    ].sort(collator.compare);


    if (active && !offices.includes(active)) {

      active = '';

    }


    for (const office of ['', ...offices]) {

      const button = make(
        'button',
        office || 'All Offices',
        'ex-button ex-tab'
      );

      button.type = 'button';

      button.setAttribute(
        'aria-pressed',
        String(office === active)
      );


      button.addEventListener('click', () => {

        active = office;

        renderTabs();

        render();

      });


      tabs.append(button);

    }

  }


  /* ==========================================
     COPY EXTENSION BUTTON
     ========================================== */

  async function copyExtension(value, button) {

    try {

      await navigator.clipboard.writeText(value);

      button.textContent = 'Copied';

      setTimeout(
        () => button.textContent = 'Copy',
        1100
      );

    } catch {

      button.textContent = 'Select to copy';

    }

  }


  /* ==========================================
     SEARCH, SORT AND DISPLAY RESULTS
     ========================================== */

  function render() {

    const tokens = clean($('exQuery').value)
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean);


    const filtered = entries.filter(e =>

      (!active || e.office === active) &&

      tokens.every(t =>

        [e.name, e.position, e.office, e.extension]
          .join(' ')
          .toLowerCase()
          .includes(t)

      )

    );


    filtered.sort((a, b) =>

      (ascending ? 1 : -1) *

      collator.compare(a[sortKey], b[sortKey]) ||

      collator.compare(a.name, b.name)

    );


    const fragment = document.createDocumentFragment();


    for (const entry of filtered) {

      const tr = make('tr');

tr.append(
  make('td', entry.name),
  make('td', entry.position || '—'),
  make('td', entry.office)
);

      const td = make('td');

      const ext = make(
        'span',
        entry.extension,
        'ex-extension'
      );

      const copy = make(
        'button',
        'Copy',
        'ex-button'
      );


      copy.type = 'button';

      copy.setAttribute(
        'aria-label',
        'Copy extension for ' + entry.name
      );


      copy.addEventListener('click', () =>

        copyExtension(entry.extension, copy)

      );


      td.append(ext, copy);

      tr.append(td);

      fragment.append(tr);

    }


    $('exRows').replaceChildren(fragment);


    $('exCount').textContent =
      `${filtered.length} of ${entries.length} directory entries`;


    $('exTable').hidden = !filtered.length;


    /* Update sorting indicators */

    for (const th of host.querySelectorAll('th[data-key]')) {

      const selected = th.dataset.key === sortKey;

      th.setAttribute(

        'aria-sort',

        selected
          ? (ascending ? 'ascending' : 'descending')
          : 'none'

      );


      th.querySelector('span').textContent =

        selected
          ? (ascending ? '↑' : '↓')
          : '';

    }


    if (entries.length) {

      setStatus(

        filtered.length
          ? ''
          : 'No matching entries. Clear your filters or try another search.'

      );

    }

  }


  /* ==========================================
     LOAD EXCEL WORKBOOK
     ========================================== */

  async function load(getBuffer, label) {

    if (busy) return;

    busy = true;

    $('exChoose').disabled = true;

    $('exReload').disabled = true;


    entries = [];

    active = '';

    renderTabs();

    render();


    $('exReport').hidden = true;

    $('exMeta').textContent = 'Loading…';

    setStatus('Reading workbook…');


    try {


      if (!window.XLSX) {

        throw new Error(
          'Excel reader is missing. Check js/xlsx.full.min.js.'
        );

      }


      const buffer = await getBuffer();


      const workbook = window.XLSX.read(buffer, {
        type: 'array'
      });


      const result = window.SBSBWorkbook.parseWorkbook(
        workbook,
        window.XLSX
      );


      entries = result.entries;


      $('exMeta').textContent =

        label + ' · ' +

        workbook.SheetNames.length +

        ' worksheets';


      $('exReportList').replaceChildren(

        ...result.report.map(
          line => make('li', line)
        )

      );


      $('exReportTitle').textContent =

        'Workbook import report' +

        (
          result.review

            ? ' — ' + result.review +
              ' worksheet(s) need review'

            : ' — verify counts against Excel'
        );


      $('exReport').hidden = false;

      $('exReport').open = !!result.review;


      renderTabs();

      render();


      if (!entries.length) {

        setStatus(

          'No entries recognized. Review the import report; ' +

          'this workbook needs a custom column mapping.'

        );

      }


    } catch (err) {


      $('exMeta').textContent = 'Workbook not loaded';


      setStatus(

        'Could not read workbook. ' +

        (err.message || 'Try again.')

      );


    } finally {


      busy = false;

      $('exChoose').disabled = false;

      $('exReload').disabled = false;


    }

  }


  /* ==========================================
     CHOOSE LOCAL EXCEL FILE
     ========================================== */

  $('exChoose').addEventListener('click', () =>

    $('exFile').click()

  );


  $('exFile').addEventListener('change', () => {

    const file = $('exFile').files[0];

    if (file) {

      load(
        () => file.arrayBuffer(),
        'Preview: ' + file.name
      );

    }

    $('exFile').value = '';

  });


  /* ==========================================
     SEARCH AND CLEAR BUTTON
     ========================================== */

  $('exQuery').addEventListener('input', render);


  $('exClear').addEventListener('click', () => {

    $('exQuery').value = '';

    active = '';

    renderTabs();

    render();

    $('exQuery').focus();

  });


  /* ==========================================
     SORTABLE COLUMN HEADINGS
     ========================================== */

  for (const th of host.querySelectorAll('th[data-key]')) {

    th.querySelector('button').addEventListener('click', () => {

      if (sortKey === th.dataset.key) {

        ascending = !ascending;

      } else {

        sortKey = th.dataset.key;

        ascending = true;

      }

      render();

    });

  }


  renderTabs();


  /* ==========================================
     FUTURE PRODUCTION MODE

     Production mode is opt-in.

     Supply only an authenticated same-origin URL.

     Leave disabled during initial testing.
     ========================================== */

  if (source) {


    $('exLoaderTitle').textContent =
      'Directory workbook';


    $('exLoaderNote').textContent =
      'Reads the published extension list.';


    $('exChoose').hidden = true;

    $('exReload').hidden = false;


    const reload = () => load(async () => {


      const url = new URL(
        source,
        location.href
      );


      if (url.origin !== location.origin) {

        throw new Error(
          'Workbook URL must be on this intranet.'
        );

      }


      const response = await fetch(url, {

        credentials: 'same-origin',

        cache: 'no-store'

      });


      if (!response.ok) {

        throw new Error(

          'Workbook request failed (' +

          response.status +

          ').'

        );

      }


      if (

        new URL(response.url).origin !== location.origin ||

        /text\/html/i.test(
          response.headers.get('content-type') || ''
        )

      ) {

        throw new Error(

          'Workbook access failed or returned a login page.'

        );

      }


      return response.arrayBuffer();


    }, 'Published workbook');


    $('exReload').addEventListener('click', reload);

    reload();

  }

})();

/* ==========================================
   END SBSB EXTENSION DIRECTORY
   ========================================== */
