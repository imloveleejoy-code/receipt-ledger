# Receipt Ledger

**Hidden receipts, subscriptions, and a filing-ready tax evidence packet — in one free, private web app.**

Receipt Ledger organises scattered email and download-folder receipts, recurring subscriptions, and return or warranty deadlines by year. It then helps you build a **Tax Evidence Packet** for a US amended return (Form 1040-X) or a Taxpayer Advocate Service (TAS) request, with a step-by-step **TAS · 1040-X guide** built from official IRS sources.

> **Live app:** https://imloveleejoy-code.github.io/receipt-ledger/

---

## Honest notes first

- **$0 · no sign-up** — no account, login, payment, or paid plan. No paid APIs, LLM calls, or backend server.
- **100% in-browser processing (0 bytes sent to a server)** — receipt files, pasted text, and memos are read and calculated only inside your browser. There is no server upload, analytics, tracker, or external CDN.
- **20 fictional sample receipts included** — a 2024–2026 demo dataset from fictional merchants (`*.example`), always labelled **Sample data (example)** on screen. No real people or accounts.
- **Not tax or legal advice** — this is a reference organiser based on official IRS/TAS guidance. Confirm with the IRS, TAS, or a qualified tax professional (CPA/EA/LITC) before filing or submitting.
- **No personal information** — no operator or third-party names, emails, stories, or account details appear anywhere in the app, samples, or docs.
- **English by default, 한국어 toggle included** — first-time visitors get the English (US) experience; the `KO` button switches the whole app instantly.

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

### 3. Tax Evidence Packet (US Schedule C reference)
- Maps receipts to 9 US tax reference categories (editable), original-document status (complete / missing / duplicate excluded / personal excluded), and a business-purpose memo
- Year selector with submission-readiness dashboard: total items, included amount, excluded amount, duplicate warnings, needs review
- **One-click exports**
  - Print/PDF **cover sheet + yearly receipt index** (audit hash included; taxpayer name and case number left blank by default)
  - **CSV with tax categories and labels**
  - **Audit metadata JSON** (SHA-256 hash, no taxpayer fields)

### 4. TAS · tax correction guide (EN / KO)
- **5 steps · 32-item checklist**: IRS transcripts → Form 1040-X → Form 911 (TAS) → LITC / VITA / TCE → evidence retention
- Progress per step, official `irs.gov` / `taxpayeradvocate.irs.gov` source links with page-updated dates, checklist saved only in this browser's `localStorage`
- Usable even before loading any receipt

### 5. Design & accessibility
- Bright **White & Blue** premium SaaS theme: pure white surfaces, ice-blue gradients (`#F4F7FC` / `#EEF4FF`), royal blue `#2563EB`, high-contrast navy ink `#0B1221`
- Layered glass receipt illustration built in pure CSS — no images, fonts, or scripts fetched from the network
- Responsive: desktop 1280/1440 and mobile 390 with zero horizontal overflow; tables become cards on mobile
- Keyboard friendly: skip link, `Esc` to close modals, `Ctrl/⌘+Enter` to analyse pasted text, labelled inputs, print stylesheet for the cover sheet and index

---

## Current limitations (honest record)

- **Encrypted PDFs, scanned-image OCR, and `.msg` are not supported.** Only text-based `.eml`, `.txt`, `.csv`, `.html`, and pasted text are parsed. Copying text out of a PDF and pasting it usually works.
- **No multi-currency conversion.** Non-USD amounts are summed as-is and a notice is shown.
- **Receipt originals reset on refresh.** Uploaded or pasted receipts live only in browser memory by design. `localStorage` holds only language, TAS checklist state, and tax category / status / memo edits.
- **Subscription and duplicate detection is heuristic** — recent billing gaps, 72 hours, and identical amounts; some recurring charges or partial duplicates will be missed. Check your card statement for the real charges and refunds.
- **Tax categories are a reference draft** — they do not decide deductibility or business-use percentage.
- **TAS guide is general information as of its verified date** — rules, figures, addresses, and phone numbers change; re-check official pages before submitting. The app never contacts the IRS or TAS for you.
- **Printing/PDF** uses the browser print dialog (no server-side PDF generation).

---

## Tech

- Static HTML + CSS + vanilla JavaScript. No build step, no dependencies, no server.
- `index.html` — app shell
- `assets/engine.js` — deterministic parsing, analysis, and export engine (pure functions)
- `assets/sample-data.js` — 20 fictional sample receipts
- `assets/tas-guide.js` — TAS / tax correction guide content (EN/KO) and official sources
- `assets/app.js` — UI, i18n (EN default / KO toggle), exports, printing
- `assets/styles.css` — White & Blue responsive + print stylesheet
- No `fetch`, `XMLHttpRequest`, `WebSocket`, or `sendBeacon` calls. No external fonts, CDNs, or analytics.

### Run locally

```bash
python3 -m http.server 8080
# open http://localhost:8080/
```

You can also open `index.html` directly — everything runs locally.

---

## Disclaimer

This project is for general organisation and information only and is not tax, legal, or accounting advice. IRS/TAS procedures and figures were summarised from official documents and may change; always confirm with [IRS](https://www.irs.gov) and [Taxpayer Advocate Service](https://www.taxpayeradvocate.irs.gov) official guidance before filing or submitting.
