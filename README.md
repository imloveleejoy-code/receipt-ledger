# Receipt Ledger — U.S. Tax & Receipt Organizer

**Hidden receipts, subscriptions, and a filing-ready U.S. tax evidence packet — in one free, private web app, in 6 languages.**

Receipt Ledger organises scattered email and download-folder receipts, recurring subscriptions, and return or warranty deadlines by year. It then helps you build a **U.S. Tax Evidence Packet** for a U.S. amended return (Form 1040-X) or a Taxpayer Advocate Service (TAS) request, with a step-by-step **TAS · U.S. tax correction guide** built from official IRS sources.

> **Live app:** https://imloveleejoy-code.github.io/receipt-ledger/
> **Repository:** https://github.com/imloveleejoy-code/receipt-ledger

---

## What it is — clearly

- **🇺🇸 U.S. Federal Tax · IRS Rules.** Everything tax-related follows **U.S. federal** rules (IRS): **Schedule C** reference categories, **Form 1040-X**, **Form 4506-T**, **TAS Form 911 (Rev. 6-2026)**, **LITC**, **VITA/TCE**. Other countries' tax systems are **not** covered, and the app shows that notice on the top-bar badge, on screen, and on printed pages.
- **6 languages — English is the default.** The top-bar selector offers **EN · KO · 中文 · हिन्दी · FR · ES**. The choice is saved in `localStorage` (`rl.lang.v1`) and kept across reloads. In EN mode no Korean / Chinese / Hindi text appears.
- **$0 · no sign-up** — no account, login, payment, paid plan, paid API, LLM call, or backend server.
- **100% in-browser processing (0 bytes sent to a server)** — receipt files, pasted text, and memos are read and calculated only inside your browser. No server upload, analytics, tracker, or external CDN / web font.
- **20 fictional sample receipts included** — a 2024–2026 demo dataset from fictional merchants (`*.example`), always labelled **Sample data (example)**. No real people or accounts.
- **Not tax or legal advice** — a reference organiser based on official IRS/TAS guidance. Confirm with the IRS, TAS, or a qualified tax professional (CPA/EA/LITC) before filing or submitting.
- **IRS proper nouns are kept verbatim in every language** — `Form 1040-X`, `Form 911 (Rev. 6-2026)`, `Form 4506-T`, `Schedule C`, `800-908-9946`, `866-464-2050`, `1-877-777-4778`, `(855) 828-2723`, `7940 Kentucky Dr.`, `TAS.Form.911.Request.for.Assistance@irs.gov`, and every `irs.gov` URL.

---

## What it does

### 1. Collect receipts (no sign-up, local only)
- **Load sample data** — try everything in one click with 20 fictional receipts
- **Choose or drop files** — `.eml` (headers, MIME, base64 body decoded), `.txt`, `.csv` (header alias mapping, multiple rows per file), `.html`
- **Paste text** — extracts title, date, amount, merchant, order number, and return/warranty wording (separate multiple documents with a `---` line)

### 2. Analyse automatically
- **By year** — 2024 / 2025 / 2026 / Unknown year, with automatic categories
- **Hidden subscriptions & auto-pay** — detects recurring cadence (weekly, monthly, quarterly, semiannual, annual) and estimates annual spend
- **Duplicate charges & anomalies** — same merchant + same amount within 72 hours, subtotal + tax ≠ total, subscription price increases
- **Return & warranty deadlines** — calculated from the order date and the terms printed on the document (due soon / expired / open / not stated)
- **Unverified stays unverified** — anything that cannot be read is flagged instead of guessed

### 3. U.S. Tax Evidence Packet (IRS Schedule C reference)
- Maps receipts to 9 U.S. tax reference categories (editable), original-document status (complete / missing / duplicate excluded / personal excluded), and a business-purpose memo
- Year selector with submission-readiness dashboard: total items, included amount, excluded amount, duplicate warnings, needs review
- **One-click exports**
  - Print/PDF **cover sheet + yearly receipt index** (audit hash included; taxpayer name and case number left blank by default)
  - **CSV with tax categories and labels** (localised to the selected language)
  - **Audit metadata JSON** (SHA-256 hash, no taxpayer fields)

### 4. TAS · U.S. tax correction guide (6 languages)
- **5 steps · 32-item checklist**: IRS transcripts → Form 1040-X → Form 911 (TAS) → LITC / VITA / TCE → evidence retention
- Progress per step, official `irs.gov` / `taxpayeradvocate.irs.gov` source links with page-updated dates, checklist saved only in this browser's `localStorage`
- Usable even before loading any receipt

### 5. Design & accessibility
- Bright **White & Blue** premium SaaS theme: pure white surfaces, ice-blue gradients (`#F4F7FC` / `#EEF4FF`), royal blue `#2563EB`, high-contrast navy ink `#0B1221`
- Layered glass receipt illustration built in pure CSS — no images, fonts, or scripts fetched from the network
- System font stacks with CJK (`Noto Sans CJK SC`, `PingFang SC`, `Microsoft YaHei`) and Devanagari (`Noto Sans Devanagari`, `Nirmala UI`, `Mangal`) fallbacks — still 0 external font requests
- Responsive: desktop 1280/1440 and mobile 390 with zero horizontal overflow; tables become cards on mobile; 6-language `<select>` fits a 390 px top bar
- Keyboard friendly: skip link, `Esc` to close modals, `Ctrl/⌘+Enter` to analyse pasted text, labelled inputs, print stylesheet for the cover sheet and index

---

## Current limitations (honest record)

- **Encrypted PDFs, scanned-image OCR, and `.msg` are not supported.** Only text-based `.eml`, `.txt`, `.csv`, `.html`, and pasted text are parsed. Copying text out of a PDF and pasting it usually works.
- **No multi-currency conversion.** Non-USD amounts are summed as-is and a notice is shown.
- **Receipt originals reset on refresh.** Uploaded or pasted receipts live only in browser memory by design. `localStorage` holds only language, TAS checklist state, and tax category / status / memo edits.
- **Subscription and duplicate detection is heuristic** — recent billing gaps, 72 hours, and identical amounts; some recurring charges or partial duplicates will be missed. Check your card statement for the real charges and refunds.
- **Tax categories are a reference draft** — they do not decide deductibility or business-use percentage.
- **U.S. federal tax only** — other countries' tax rules are not covered.
- **TAS guide is general information as of its verified date** — rules, figures, addresses, and phone numbers change; re-check official pages before submitting. The app never contacts the IRS or TAS for you.
- **Printing/PDF** uses the browser print dialog (no server-side PDF generation).

---

## Tech

- Static HTML + CSS + vanilla JavaScript. No build step, no dependencies, no server.
- `index.html` — app shell (top-bar U.S. tax badge, 6-language `<select id="langSelect">`, tabs, import modal, print preview modal, print area)
- `assets/engine.js` — deterministic parsing, analysis, and export engine (pure functions) + 6-language LABELS
- `assets/sample-data.js` — 20 fictional sample receipts
- `assets/tas-guide.js` — TAS / tax correction guide content (EN/KO/ZH/HI/FR/ES) and official sources
- `assets/app.js` — UI, i18n (375 keys × 6 languages), exports, printing
- `assets/styles.css` — White & Blue responsive + print stylesheet
- No `fetch`, `XMLHttpRequest`, `WebSocket`, or `sendBeacon` calls. No external fonts, CDNs, or analytics.

### Run locally

```bash
python3 -m http.server 8080
# open http://localhost:8080/
```

You can also open `index.html` directly — everything runs locally.

### Verification

```bash
# v2: U.S. tax clarity + 6 languages (353 checks; desktop 1280 + mobile 390)
LD_LIBRARY_PATH=/workspace/tmp/pw-libs/usr/lib/x86_64-linux-gnu:/workspace/tmp/pw-libs/lib/x86_64-linux-gnu \
PLAYWRIGHT_BROWSERS_PATH=/workspace/tmp/pw-browsers \
/workspace/tmp/pwvenv/bin/python projects/hidden-receipt-mvp/scripts/verify_v2.py \
  --root projects/hidden-receipt-mvp-public \
  --shots projects/hidden-receipt-mvp/screenshots \
  --results projects/hidden-receipt-mvp/tests/v2-public-results.json
# → 353 / 353 checks passed · console errors 0 · page errors 0 · external requests 0
```

Screenshots (`projects/hidden-receipt-mvp/screenshots/`): `v2-en-desktop.png`, `v2-ko-desktop.png`, `v2-zh-desktop.png`, `v2-hi-desktop.png`, `v2-fr-desktop.png`, `v2-es-desktop.png`, `v2-mobile-390.png` (+ `v2-zh-tax.png`, `v2-zh-tax-preview.png`, `v2-hi-tax.png`, `v2-hi-tas.png`, `v2-fr-tas.png`, `v2-mobile-390-zh.png`, `v2-mobile-390-zh-tax.png`).

---

## Disclaimer

This project is for general organisation and information only and is not tax, legal, or accounting advice. It applies to **U.S. federal tax (IRS) rules only**. IRS/TAS procedures and figures were summarised from official documents and may change; always confirm with [IRS](https://www.irs.gov) and [Taxpayer Advocate Service](https://www.taxpayeradvocate.irs.gov) official guidance before filing or submitting.
