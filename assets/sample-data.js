/* Fictional sample dataset — clearly labeled "샘플 데이터(예시)".
 * 20 made-up email receipts (2024–2026) covering subscriptions, a duplicate charge,
 * a total mismatch, a refund, and return/warranty windows. Contains no real person's data. */
(function (root) {
  root.SAMPLE_DOCS = [
    {
      id: 'sample-01',
      name: 'quickbooks-2024-09-03.eml',
      raw: [
        'From: QuickBooks <billing@quickbooks.intuit.com>',
        'Subject: Your QuickBooks Solopreneur subscription receipt',
        'Date: Tue, 3 Sep 2024 09:12:00 -0700',
        '',
        'QUICKBOOKS',
        'Receipt for your subscription',
        'Merchant: QuickBooks',
        'Order #: QB-2024-0903-4471',
        'Date: Sep 3, 2024',
        'Plan: QuickBooks Solopreneur — Annual subscription',
        'Amount: $120.00',
        'Payment: Visa ending 4412',
        'Your subscription renews automatically each year.'
      ].join('\n')
    },
    {
      id: 'sample-02',
      name: 'blueridge-2024-11-20.eml',
      raw: [
        'From: BlueRidge Office Outlet <orders@blueridgeoffice.example>',
        'Subject: Receipt BR-88213 — Ergonomic desk chair',
        'Date: Wed, 20 Nov 2024 14:05:00 -0500',
        '',
        'BlueRidge Office Outlet',
        'Thank you for your order.',
        'Order #: BR-88213',
        'Order date: 2024-11-20',
        'Item: Ergonomic mesh desk chair (home office)',
        'Subtotal: $79.95',
        'Sales tax: $6.50',
        'Total: $86.45'
      ].join('\n')
    },
    {
      id: 'sample-03',
      name: 'cloudvault-2025-02-02.eml',
      raw: [
        'From: CloudVault Storage <billing@cloudvault.example>',
        'Subject: Your CloudVault Storage monthly subscription receipt',
        'Date: Sun, 2 Feb 2025 08:00:00 -0800',
        '',
        'CloudVault Storage',
        'Receipt',
        'Merchant: CloudVault Storage',
        'Order #: CV-2502-0102',
        'Date: Feb 2, 2025',
        'Plan: CloudVault Plus — 200 GB (monthly subscription)',
        'Amount: $9.99',
        'This subscription renews monthly.'
      ].join('\n')
    },
    {
      id: 'sample-04',
      name: 'techgear-2025-05-02.eml',
      raw: [
        'From: TechGear Direct <billing@techgeardirect.example>',
        'Subject: Order TD-55021 confirmed — Docking station & laptop stand',
        'Date: Fri, 2 May 2025 10:41:00 -0700',
        '',
        'TechGear Direct',
        'Order #: TD-55021',
        'Order date: 2025-05-02',
        'Item: USB-C docking station & aluminum laptop stand',
        'Subtotal: $231.10',
        'Sales tax: $17.90',
        'Total: $249.00',
        'Warranty: 24 months limited warranty included',
        'Returns: Return by 2025-05-31 (30-day return window).'
      ].join('\n')
    },
    {
      id: 'sample-05',
      name: 'quickbooks-2025-09-03.eml',
      raw: [
        'From: QuickBooks <billing@quickbooks.intuit.com>',
        'Subject: Your QuickBooks Solopreneur subscription receipt',
        'Date: Wed, 3 Sep 2025 09:14:00 -0700',
        '',
        'QUICKBOOKS',
        'Receipt for your subscription',
        'Merchant: QuickBooks',
        'Order #: QB-2025-0903-5512',
        'Date: Sep 3, 2025',
        'Plan: QuickBooks Solopreneur — Annual subscription',
        'Amount: $120.00',
        'Payment: Visa ending 4412',
        'Your subscription renews automatically each year.'
      ].join('\n')
    },
    {
      id: 'sample-06',
      name: 'cascadeair-2025-10-12.eml',
      raw: [
        'From: Cascade Air <receipts@cascadeair.example>',
        'Subject: Your e-ticket receipt — Cascade Air',
        'Date: Sun, 12 Oct 2025 16:22:00 -0700',
        '',
        'Cascade Air',
        'E-ticket receipt',
        'Merchant: Cascade Air',
        'Order #: CA-7LQ2X9',
        'Date: Oct 12, 2025',
        'Item: Round-trip flight HNL to SEA',
        'Total: $318.40'
      ].join('\n')
    },
    {
      id: 'sample-07',
      name: 'cloudvault-2025-12-02.eml',
      raw: [
        'From: CloudVault Storage <billing@cloudvault.example>',
        'Subject: Your CloudVault Storage monthly subscription receipt',
        'Date: Tue, 2 Dec 2025 08:00:00 -0800',
        '',
        'CloudVault Storage',
        'Receipt',
        'Merchant: CloudVault Storage',
        'Order #: CV-2512-0101',
        'Date: Dec 2, 2025',
        'Plan: CloudVault Plus — 200 GB (monthly subscription)',
        'Amount: $9.99',
        'This subscription renews monthly.'
      ].join('\n')
    },
    {
      id: 'sample-08',
      name: 'cloudvault-2026-01-02.eml',
      raw: [
        'From: CloudVault Storage <billing@cloudvault.example>',
        'Subject: Your CloudVault Storage monthly subscription receipt',
        'Date: Fri, 2 Jan 2026 08:00:00 -0800',
        '',
        'CloudVault Storage',
        'Receipt',
        'Merchant: CloudVault Storage',
        'Order #: CV-2601-0102',
        'Date: Jan 2, 2026',
        'Plan: CloudVault Plus — 200 GB (monthly subscription)',
        'Amount: $11.99',
        'This subscription renews monthly.'
      ].join('\n')
    },
    {
      id: 'sample-09',
      name: 'cloudvault-2026-02-02.eml',
      raw: [
        'From: CloudVault Storage <billing@cloudvault.example>',
        'Subject: Your CloudVault Storage monthly subscription receipt',
        'Date: Mon, 2 Feb 2026 08:00:00 -0800',
        '',
        'CloudVault Storage',
        'Receipt',
        'Merchant: CloudVault Storage',
        'Order #: CV-2602-0102',
        'Date: Feb 2, 2026',
        'Plan: CloudVault Plus — 200 GB (monthly subscription)',
        'Amount: $11.99',
        'This subscription renews monthly.'
      ].join('\n')
    },
    {
      id: 'sample-10',
      name: 'adobe-2026-03-08.eml',
      raw: [
        'From: Adobe <mail@adobe.com>',
        'Subject: Your Adobe Creative Cloud receipt',
        'Date: Sun, 8 Mar 2026 07:15:00 -0800',
        '',
        'Adobe',
        'Receipt',
        'Merchant: Adobe',
        'Order #: AD-2026-0308-7741',
        'Date: Mar 8, 2026',
        'Plan: Adobe Creative Cloud Pro — Monthly subscription',
        'Amount: $59.99',
        'This subscription renews monthly.'
      ].join('\n')
    },
    {
      id: 'sample-11',
      name: 'adobe-2026-04-08.eml',
      raw: [
        'From: Adobe <mail@adobe.com>',
        'Subject: Your Adobe Creative Cloud receipt',
        'Date: Wed, 8 Apr 2026 07:15:00 -0800',
        '',
        'Adobe',
        'Receipt',
        'Merchant: Adobe',
        'Order #: AD-2026-0408-7812',
        'Date: Apr 8, 2026',
        'Plan: Adobe Creative Cloud Pro — Monthly subscription',
        'Amount: $59.99',
        'This subscription renews monthly.'
      ].join('\n')
    },
    {
      id: 'sample-12',
      name: 'adobe-2026-05-08.eml',
      raw: [
        'From: Adobe <mail@adobe.com>',
        'Subject: Your Adobe Creative Cloud receipt',
        'Date: Fri, 8 May 2026 07:15:00 -0800',
        '',
        'Adobe',
        'Receipt',
        'Merchant: Adobe',
        'Order #: AD-2026-0508-7903',
        'Date: May 8, 2026',
        'Plan: Adobe Creative Cloud Pro — Monthly subscription',
        'Amount: $59.99',
        'This subscription renews monthly.'
      ].join('\n')
    },
    {
      id: 'sample-13',
      name: 'cornercafe-2026-08-22.eml',
      raw: [
        'From: Corner Cafe <hello@cornercafe.example>',
        'Subject: Receipt — Corner Cafe',
        'Date: Sat, 22 Aug 2026 12:03:00 -1000',
        '',
        'Corner Cafe',
        'Thank you!',
        'Date: Aug 22, 2026',
        'Item: Lunch combo & drip coffee',
        'Subtotal: $17.20',
        'Tax: $1.20',
        'Total: $18.40'
      ].join('\n')
    },
    {
      id: 'sample-14',
      name: 'quickbooks-2026-09-03.eml',
      raw: [
        'From: QuickBooks <billing@quickbooks.intuit.com>',
        'Subject: Your QuickBooks Solopreneur subscription receipt',
        'Date: Thu, 3 Sep 2026 09:11:00 -0700',
        '',
        'QUICKBOOKS',
        'Receipt for your subscription',
        'Merchant: QuickBooks',
        'Order #: QB-2026-0903-6608',
        'Date: Sep 3, 2026',
        'Plan: QuickBooks Solopreneur — Annual subscription',
        'Amount: $120.00',
        'Payment: Visa ending 4412',
        'Your subscription renews automatically each year.'
      ].join('\n')
    },
    {
      id: 'sample-15',
      name: 'northwesttools-2026-10-15.eml',
      raw: [
        'From: Northwest Tools Depot <orders@northwesttools.example>',
        'Subject: Receipt NW-31077 — Cordless drill kit',
        'Date: Thu, 15 Oct 2026 11:18:00 -0700',
        '',
        'Northwest Tools Depot',
        'Order #: NW-31077',
        'Order date: 2026-10-15',
        'Item: 20V cordless drill kit & bit set',
        'Subtotal: $129.00',
        'Sales tax: $10.32',
        'Total: $139.99'
      ].join('\n')
    },
    {
      id: 'sample-16',
      name: 'northwesttools-2026-11-02-refund.eml',
      raw: [
        'From: Northwest Tools Depot <support@northwesttools.example>',
        'Subject: Refund confirmation — Order NW-31077',
        'Date: Mon, 2 Nov 2026 09:44:00 -0800',
        '',
        'Northwest Tools Depot',
        'Refund confirmation',
        'Order #: NW-31077-R1',
        'Date: 2026-11-02',
        'Item: Refund — extra drill bits set (returned)',
        'Amount refunded: -$29.99'
      ].join('\n')
    },
    {
      id: 'sample-17',
      name: 'megahost-2026-11-20.eml',
      raw: [
        'From: MegaHost Web Hosting <billing@megahost.example>',
        'Subject: Invoice MH-90211 paid — Web hosting plan',
        'Date: Fri, 20 Nov 2026 06:30:00 -0500',
        '',
        'MegaHost Web Hosting',
        'Invoice #: MH-90211',
        'Date: 2026-11-20',
        'Item: Starter shared web hosting — monthly plan',
        'Amount: $14.99'
      ].join('\n')
    },
    {
      id: 'sample-18',
      name: 'megahost-2026-11-21.eml',
      raw: [
        'From: MegaHost Web Hosting <billing@megahost.example>',
        'Subject: Invoice MH-90214 paid — Web hosting plan',
        'Date: Sat, 21 Nov 2026 06:30:00 -0500',
        '',
        'MegaHost Web Hosting',
        'Invoice #: MH-90214',
        'Date: 2026-11-21',
        'Item: Starter shared web hosting — monthly plan',
        'Amount: $14.99'
      ].join('\n')
    },
    {
      id: 'sample-19',
      name: 'harborhome-2026-12-01.eml',
      raw: [
        'From: Harbor Home Supply <orders@harborhome.example>',
        'Subject: Receipt HH-44018 — Packing supplies',
        'Date: Tue, 1 Dec 2026 13:27:00 -0800',
        '',
        'Harbor Home Supply',
        'Order #: HH-44018',
        'Order date: 2026-12-01',
        'Item: Packing tape, shipping labels & bubble mailers (packing supplies)',
        'Subtotal: $54.40',
        'Sales tax: $4.35',
        'Total: $58.75',
        'Returns: 30-day return window from order date.'
      ].join('\n')
    },
    {
      id: 'sample-20',
      name: 'pacificmobile-2026-12-05.eml',
      raw: [
        'From: Pacific Mobile <billing@pacificmobile.example>',
        'Subject: Your December statement is ready',
        'Date: Sat, 5 Dec 2026 07:30:00 -1000',
        '',
        'Pacific Mobile',
        'Monthly wireless statement',
        'Account: PM-8842-1190',
        'Statement date: 2026-12-05',
        'Billing period: Nov 5 – Dec 4, 2026',
        'The amount due could not be read from this exported message. Sign in to view your statement.'
      ].join('\n')
    }
  ];
})(typeof self !== 'undefined' ? self : this);
