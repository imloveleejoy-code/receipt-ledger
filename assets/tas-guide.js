/* TAS · Tax correction procedure guide — content data (EN/KO)
 * Facts verified against irs.gov / taxpayeradvocate.irs.gov on 2026-12-24.
 * General information only — not tax, legal, or accounting advice. */
(function (root) {
  root.TAS_GUIDE = {
    verifiedAt: '2026-12-24',
    steps: [
      {
        id: 'step1',
        num: 1,
        title: { ko: '문제 진단 & IRS Transcript 확인', en: 'Diagnose the issue & pull IRS transcripts' },
        intro: {
          ko: '먼저 “내가 제출한 신고서에는 뭐라고 적었는지”, “IRS 장부에는 어떻게 잡혀 있는지”를 나란히 놓고 차이를 확인하세요. Transcript는 무료입니다.',
          en: 'Start by lining up what you filed against what the IRS has on record. Transcripts are free.'
        },
        items: [
          { id: 's1-1', text: { ko: 'IRS 개인 온라인 계정(Individual Online Account)에 가입·로그인해 Transcript를 무료로 열람·인쇄·다운로드한다.', en: 'Sign in to your IRS Individual Online Account to view, print, or download transcripts for free.' } },
          { id: 's1-2', text: { ko: 'Tax Return Transcript(신고서 원본 내용)를 받아 제출했던 신고서 사본과 줄별로 대조한다. 원본 제출 이후 변경은 반영되지 않으며, 현재·직전 3개 과세연도까지 제공된다.', en: 'Compare the Tax Return Transcript (line items from your original return) with the copy you filed. It does not show later changes and covers the current and three prior tax years.' } },
          { id: 's1-3', text: { ko: 'Tax Account Transcript(계정 기록)에서 IRS가 사후에 조정한 내용·납부·잔액·통지 내역을 확인한다. 온라인은 현재·직전 9개 과세연도, 우편·전화는 현재·직전 3개 과세연도까지.', en: 'Check the Tax Account Transcript for changes made after filing, payments, balances, and notices. Online covers the current and nine prior years; mail/phone covers the current and three prior years.' } },
          { id: 's1-4', text: { ko: 'Wage and Income Transcript로 W-2·1098·1099·5498 등 정보신고서를 실제 수령 서류와 맞춰 본다. IRS에 제출되지 않은 정보신고서는 표시되지 않을 수 있다(현재·직전 9개 과세연도).', en: 'Use the Wage and Income Transcript to match Forms W-2, 1098, 1099, and 5498 against what you actually received. It only shows information returns filed with the IRS (current and nine prior years).' } },
          { id: 's1-5', text: { ko: '온라인 가입이 어려우면 Get Transcript by Mail 또는 자동전화 800-908-9946(우편 5~10일 소요), 또는 Form 4506-T로 요청한다. 신고서 자체의 사본이 필요하면 Form 4506을 제출한다.', en: 'If you cannot register online, use Get Transcript by Mail, the automated phone service at 800-908-9946 (5–10 days by mail), or Form 4506-T. For a photocopy of the return itself, submit Form 4506.' } },
          { id: 's1-6', text: { ko: '차이가 있는 항목(누락 소득, 빠진 비용·공제, 잘못된 신고 상태 등)을 날짜·금액·근거 서류와 함께 메모한다. Transcript는 일부 개인정보가 가려져 발송된다.', en: 'Write down each discrepancy (missing income, missed expenses or deductions, wrong filing status) with dates, amounts, and supporting documents. Transcripts partially mask personally identifiable information.' } }
        ],
        note: {
          ko: 'IRS는 이메일·문자·SNS로 먼저 연락해 개인정보를 요구하지 않습니다. 의심스러운 연락은 피싱으로 신고하세요.',
          en: 'The IRS does not initiate contact by email, text, or social media to request personal information. Report suspected phishing.'
        },
        links: [
          { label: { ko: 'IRS 개인 온라인 계정', en: 'IRS Individual Online Account' }, url: 'https://www.irs.gov/payments/online-account-for-individuals' },
          { label: { ko: 'Transcript 받는 방법', en: 'Get your tax records and transcripts' }, url: 'https://www.irs.gov/individuals/get-transcript' },
          { label: { ko: 'Transcript 종류별 안내', en: 'Transcript types & ways to order' }, url: 'https://www.irs.gov/individuals/transcript-types-for-individuals-and-ways-to-order-them' },
          { label: { ko: 'Form 4506-T 안내', en: 'About Form 4506-T' }, url: 'https://www.irs.gov/forms-pubs/about-form-4506-t' }
        ]
      },
      {
        id: 'step2',
        num: 2,
        title: { ko: '세금 정정 신고 — Form 1040-X', en: 'Amend the return — Form 1040-X' },
        intro: {
          ko: '신고 상태·소득·공제·세액공제·세액이 달라졌다면 Form 1040-X, Amended U.S. Individual Income Tax Return으로 정정합니다. IRS가 단순 오류를 스스로 바로잡는 경우에는 수정 신고가 필요 없을 수 있습니다.',
          en: 'File Form 1040-X, Amended U.S. Individual Income Tax Return, if filing status, income, deductions, credits, or tax liability changed. The IRS may correct certain simple errors itself, so an amendment is not always required.'
        },
        items: [
          { id: 's2-1', text: { ko: '정정 대상인지 판단: 신고 상태·소득·공제·세액공제·세액의 변경이 있으면 1040-X 대상. IRS가 처리하는 단순 오류(예: 산술 오류)는 수정 없이 IRS가 조정할 수 있다.', en: 'Decide whether to amend: a change in filing status, income, deductions, credits, or tax liability calls for Form 1040-X. The IRS may correct some simple errors without an amendment.' } },
          { id: 's2-2', text: { ko: '환급 청구 기한 확인: 원래 신고서를 제출한 날부터 3년 이내 또는 세금을 납부한 날부터 2년 이내 중 늦은 날까지. 기한 전에 제출한 신고서는 정상 제출기한에 제출한 것으로 간주한다.', en: 'Check the refund deadline: within 3 years after filing the original return or 2 years after paying the tax, whichever is later. Returns filed early are treated as filed on the due date.' } },
          { id: 's2-3', text: { ko: '전자 제출(e-file): 현재 또는 직전 2개 과세연도만 세무 소프트웨어로 전자 제출 가능. 과세연도당 최대 3건까지. 그보다 오래된 연도이거나 올해 종이로 제출한 원본을 정정할 때는 종이 제출.', en: 'E-file: you can amend electronically for the current or two prior tax periods using tax software, up to three amended returns per tax year. Older years, or a return originally filed on paper this processing year, must be filed on paper.' } },
          { id: 's2-4', text: { ko: '종이 제출: Form 1040-X PDF와 Instructions를 내려받아 작성하고, 안내에 적힌 거주 주(州)별 주소로 발송한다. 사본을 보관하고 인증우편 등 추적 가능한 방법을 권장한다.', en: 'Paper filing: complete Form 1040-X and its instructions, then mail it to the address listed for your state in the instructions. Keep a copy and use trackable mail (e.g., certified mail).' } },
          { id: 's2-5', text: { ko: '원 신고서처럼 필요한 모든 서식·부속서류를 첨부한다(예: Schedule C, 수정된 1099, 영수증 색인표). 전자 제출 시 Form 8879 재서명이 필요하다.', en: 'Attach all necessary forms and schedules as if it were the original filing (e.g., Schedule C, corrected 1099s, a receipt index sheet). E-filing requires a new Form 8879 each time.' } },
          { id: 's2-6', text: { ko: '추가 납부할 세액이 있으면 해당 연도 신고 기한(연장 제외)까지 납부해 벌금·이자를 줄인다. 1040-X에는 이자·벌금을 직접 적지 않는다(IRS가 조정).', en: 'If you owe more, pay by that year’s filing due date (without extensions) to avoid penalties and interest. Do not add interest or penalties on Form 1040-X; the IRS adjusts them.' } },
          { id: 's2-7', text: { ko: '처리는 보통 8~12주, 일부는 최대 16주. 제출 3주 후부터 “Where’s My Amended Return?” 또는 866-464-2050으로 상태를 확인한다(현재·직전 3개 과세연도).', en: 'Processing generally takes 8–12 weeks, sometimes up to 16 weeks. Starting 3 weeks after filing, check “Where’s My Amended Return?” or call 866-464-2050 (current and up to three prior tax years).' } },
          { id: 's2-8', text: { ko: '연방 수정이 주(州) 세금에 영향을 줄 수 있으므로 해당 주 세무 당국에도 수정 절차를 확인한다.', en: 'A federal change may affect your state return — check your state tax agency’s amendment procedure.' } }
        ],
        links: [
          { label: { ko: 'Form 1040-X 안내·PDF', en: 'About Form 1040-X (PDF)' }, url: 'https://www.irs.gov/forms-pubs/about-form-1040x' },
          { label: { ko: 'Form 1040-X 작성 안내(Instructions)', en: 'Instructions for Form 1040-X' }, url: 'https://www.irs.gov/instructions/i1040x' },
          { label: { ko: 'Topic 308 — 수정 신고', en: 'Topic No. 308 — Amended returns' }, url: 'https://www.irs.gov/taxtopics/tc308' },
          { label: { ko: '수정 신고 FAQ (e-file·처리기간)', en: 'Amended return FAQ' }, url: 'https://www.irs.gov/filing/amended-return-frequently-asked-questions' },
          { label: { ko: 'Where’s My Amended Return?', en: 'Where’s My Amended Return?' }, url: 'https://www.irs.gov/filing/wheres-my-amended-return' }
        ]
      },
      {
        id: 'step3',
        num: 3,
        title: { ko: 'TAS 도움 요청 — Form 911', en: 'Request TAS help — Form 911' },
        intro: {
          ko: 'TAS(Taxpayer Advocate Service)는 IRS 내부의 독립 조직으로, 정상 경로로 해결되지 않는 세금 문제를 무료로 돕습니다. 자격이 되는지 점검한 뒤 Form 911(Request for Taxpayer Advocate Service Assistance)로 요청합니다.',
          en: 'The Taxpayer Advocate Service (TAS) is an independent organization within the IRS that helps taxpayers resolve federal tax issues, free of charge. Check whether you qualify, then request help with Form 911 (Request for Taxpayer Advocate Service Assistance).'
        },
        items: [
          { id: 's3-1', text: { ko: '자격 점검: ▢ 재정적 어려움(주거·식비·공과금·통근 위험, 큰 비용, 소득·신용 훼손 등) ▢ 즉각적인 불이익 위험 ▢ 정상 처리기간 후 30일 이상 지연 ▢ IRS가 약속한 날짜까지 응답·해결 없음 ▢ IRS 시스템·절차 오작동. 정상 채널을 먼저 시도하지 않았거나 세무 자문·불복 결정 번복 요청은 대상이 아닐 수 있고, 최종 판단은 담당 Advocate가 합니다.', en: 'Check eligibility: financial hardship; immediate threat of adverse action; a delay of more than 30 days after regular processing time; no response or resolution by the date the IRS promised; or an IRS system or procedure that failed to operate as intended. Unexhausted normal channels, tax advice requests, or appeals reversals generally do not qualify. An Advocate makes the final determination.' } },
          { id: 's3-2', text: { ko: 'Form 911 최신본(Rev. 6-2026)을 내려받아 작성: 10번 세금 서식(예: 1040), 11번 과세연도, 12a 문제·지연·어려움(IRS에 처음 연락한 날짜 포함), 12b 원하는 구제 내용. 공동 요청이면 배우자도 서명한다.', en: 'Download the current Form 911 (Rev. 6-2026) and complete it: line 10 tax form (e.g., 1040), line 11 tax year(s), line 12a the issue, delay, and hardship (include the date you first contacted the IRS), line 12b the relief you are requesting. Both spouses sign if requesting jointly.' } },
          { id: 's3-3', text: { ko: '제출 전 확인: Form 911 본문만 제출하고 다른 IRS 서식·통지는 동봉하지 않는다. 같은 문제로 Form 911을 여러 번 제출하지 않는다(처리 지연 원인).', en: 'Before submitting: send Form 911 itself only — do not include other IRS forms or notices. Do not submit multiple Form 911s for the same issue, which can delay processing.' } },
          { id: 's3-4', text: { ko: '제출 방법: 이메일 TAS.Form.911.Request.for.Assistance@irs.gov (이메일은 암호화되지 않으므로 유의) · 우편 Taxpayer Advocate Service, 7940 Kentucky Dr., Stop MS 11-G, Florence, KY 41042 · 팩스 (855) 828-2723 · 지역 TAS 사무소 · 전화 1-877-777-4778. 해외 거주자는 TAS 페이지의 해외 팩스·우편 안내를 참고한다.', en: 'Submit by email to TAS.Form.911.Request.for.Assistance@irs.gov (email is not encrypted); by mail to Taxpayer Advocate Service, 7940 Kentucky Dr., Stop MS 11-G, Florence, KY 41042; by fax to (855) 828-2723; through your local TAS office; or by phone at 1-877-777-4778. If you live abroad, see the overseas fax/mail instructions on the TAS site.' } },
          { id: 's3-5', text: { ko: '제출 후 30일 이내 연락이 없으면 같은 이메일 주소로 제목을 “No Response”로 하여 후속 문의한다. 접수되면 케이스 Advocate가 배정되어 30일 이내 연락하며, 해결까지 수 주~수 개월이 걸릴 수 있다.', en: 'If you do not hear back within 30 days, email the same address with “No Response” in the subject line. If accepted, a case advocate is assigned and should contact you within 30 days; resolution can take weeks to months.' } },
          { id: 's3-6', text: { ko: 'TAS는 ‘궤변적 주장’을 다루지 않으며, 그런 주장을 Form 911에 적으면 최대 $5,000 벌금 대상이 될 수 있다. 사실과 날짜, 요청 내용을 구체적으로 적는다.', en: 'TAS will not consider frivolous arguments; raising them on Form 911 can carry a penalty of up to $5,000. State facts, dates, and the relief you want concretely.' } }
        ],
        note: {
          ko: '주소·팩스는 TAS 페이지에 “7490”/“7940” 표기가 섞여 보이는 곳이 있습니다. 제출 전에 최신 Form 911 PDF(현재 7940 Kentucky Dr.)와 TAS 연락처 페이지에서 한 번 더 확인하세요.',
          en: 'You may see the street number written as both “7490” and “7940” on TAS pages. Re-check the current Form 911 PDF (now 7940 Kentucky Dr.) and the TAS contact page before sending.'
        },
        links: [
          { label: { ko: 'TAS 도움 요청·제출 방법', en: 'Submit a request for assistance (TAS)' }, url: 'https://www.taxpayeradvocate.irs.gov/contact-us/submit-a-request-for-assistance/' },
          { label: { ko: 'Form 911 PDF (Rev. 6-2026)', en: 'Form 911 PDF (Rev. 6-2026)' }, url: 'https://www.irs.gov/pub/irs-pdf/f911.pdf' },
          { label: { ko: 'TAS 연락처·지역 사무소 찾기', en: 'Contact TAS / find a local office' }, url: 'https://www.taxpayeradvocate.irs.gov/contact-us/' },
          { label: { ko: 'TAS 자격 점검(Qualifier Tool)', en: 'TAS Qualifier Tool' }, url: 'https://www.taxpayeradvocate.irs.gov/can-tas-help-me-with-my-tax-issue/' },
          { label: { ko: 'Publication 1546 — TAS 안내', en: 'Publication 1546 — TAS guide' }, url: 'https://www.irs.gov/pub/irs-pdf/p1546.pdf' }
        ]
      },
      {
        id: 'step4',
        num: 4,
        title: { ko: '무료·저비용 도움 — LITC & VITA/TCE', en: 'Free or low-cost help — LITC & VITA/TCE' },
        intro: {
          ko: '혼자 감당하기 어렵다면 세무 분쟁 대리와 무료 신고 도움을 받을 수 있습니다. LITC는 IRS·TAS와 독립된 기관입니다.',
          en: 'If this is too much to handle alone, you can get representation in tax disputes and free return-preparation help. LITCs are independent of the IRS and TAS.'
        },
        items: [
          { id: 's4-1', text: { ko: 'LITC(저소득 납세자 클리닉): 무료 또는 소액의 봉사. 감사·불복·징수 분쟁에서 IRS와 법원 앞에서 대리할 수 있고, IRS 통지 대응과 계좌 오류 정정을 돕는다. 일반적으로 소득이 연방 빈곤선의 250% 이하이고 분쟁액이 보통 5만 달러 미만인 경우 대상.', en: 'Low Income Taxpayer Clinics (LITCs): free or low-cost help. They can represent you before the IRS and in court on audits, appeals, and collection disputes, help you respond to IRS notices, and correct account problems. Generally, income must be below a threshold (250% of federal poverty guidelines) and the amount in dispute usually under $50,000.' } },
          { id: 's4-2', text: { ko: '2026년 LITC 소득 상한 예시(250% 기준): 1인 가구 $39,900(하와이 $45,900, 알래스카 $49,875) · 4인 가구 $82,500(하와이 $94,875, 알래스카 $103,125). 최종 자격은 클리닉이 결정한다.', en: '2026 LITC income ceilings (250% of poverty guidelines), examples: 1 person $39,900 (Hawaii $45,900, Alaska $49,875); family of 4 $82,500 (Hawaii $94,875, Alaska $103,125). Each clinic decides whether you qualify.' } },
          { id: 's4-3', text: { ko: 'LITC 찾기: taxpayeradvocate.irs.gov/litc 의 클리닉 찾기 또는 Publication 4134(클리닉 목록, 제공 언어 포함). IRS 무료 전화 800-829-3676으로도 받을 수 있다.', en: 'Find an LITC using the clinic finder at taxpayeradvocate.irs.gov/litc or Publication 4134 (clinic list, including languages served). Also available at 800-829-3676.' } },
          { id: 's4-4', text: { ko: 'VITA(Volunteer Income Tax Assistance): 대체로 연소득 약 $70,244 이하, 장애인, 제한적 영어 사용자에게 무료 기본 신고서 작성을 제공. TCE(Tax Counseling for the Elderly): 주로 60세 이상, 연금·퇴직 관련 상담. IRS는 프로그램 전체 소득 한도를 따로 정하지 않으며 사이트별로 다를 수 있다.', en: 'VITA offers free basic return preparation, generally for people who make about $70,244 or less, persons with disabilities, and limited English-speaking taxpayers. TCE focuses on people 60 and older and pension/retirement questions. The IRS sets no program-wide income limit; individual sites may vary.' } },
          { id: 's4-5', text: { ko: '사이트 찾기: VITA/TCE Locator 또는 800-906-9887. 1~4월 TCE는 대부분 AARP Foundation Tax-Aide가 운영하므로 888-227-7669 또는 AARP 사이트 찾기를 이용한다.', en: 'Find a site: VITA/TCE Locator or 800-906-9887. Between January and April, most TCE sites are run by AARP Foundation Tax-Aide — call 888-227-7669 or use the AARP site locator.' } },
          { id: 's4-6', text: { ko: '한계: VITA/TCE는 손실·감가상각·주거 일부 사업 사용이 있는 Schedule C 등 복잡한 신고서는 준비하지 못할 수 있다(Publication 3676-B 참고).', en: 'Limits: VITA/TCE may not prepare complicated returns such as a Schedule C with a loss, depreciation, or business use of home (see Publication 3676-B).' } }
        ],
        links: [
          { label: { ko: 'LITC 안내·클리닉 찾기 (TAS)', en: 'LITC — find a clinic (TAS)' }, url: 'https://www.taxpayeradvocate.irs.gov/litc/' },
          { label: { ko: 'Publication 4134 — LITC 목록', en: 'Publication 4134 — LITC list' }, url: 'https://www.irs.gov/pub/irs-pdf/p4134.pdf' },
          { label: { ko: 'IRS LITC 안내', en: 'IRS — Low Income Taxpayer Clinics' }, url: 'https://www.irs.gov/advocate/low-income-taxpayer-clinics' },
          { label: { ko: 'VITA/TCE 무료 신고 도움', en: 'Free tax return preparation (VITA/TCE)' }, url: 'https://www.irs.gov/individuals/free-tax-return-preparation-for-qualifying-taxpayers' },
          { label: { ko: 'VITA 사이트 찾기', en: 'VITA/TCE site locator' }, url: 'https://freetaxassistance.for.irs.gov/s/sitelocator' }
        ]
      },
      {
        id: 'step5',
        num: 5,
        title: { ko: '제출 전 증빙 서류 정리·보관 원칙', en: 'Organize & keep your evidence before submitting' },
        intro: {
          ko: '정정 신고와 TAS 요청 모두 “날짜·금액·목적이 맞는 서류”가 핵심입니다. 이 앱의 ‘세금 증빙 서류 묶음’ 탭에서 색인표·분류·메모를 만들 수 있습니다.',
          en: 'For both an amended return and a TAS request, what matters is documents that tie out by date, amount, and purpose. Use the Tax Evidence Packet tab to build an index, categories, and memos.'
        },
        items: [
          { id: 's5-1', text: { ko: '원본 보존: 종이 영수증·통지·계약서는 원본 그대로, 디지털 파일은 수정하지 않은 원본과 PDF 사본을 함께 보관한다.', en: 'Keep originals: paper receipts, notices, and contracts as-is; for digital files, keep the unmodified original plus a PDF copy.' } },
          { id: 's5-2', text: { ko: '각 지출에 날짜·금액·지급 목적(업무 목적) 메모를 남긴다. 애매한 지출은 ‘확인 필요’로 표시해 두고 나중에 결정한다.', en: 'Add a memo with date, amount, and business purpose for each expense. Flag ambiguous items as “Needs Review” and decide later.' } },
          { id: 's5-3', text: { ko: '중복 청구와 환불·반품 차감을 확인해 순액으로 정리한다(같은 판매처·같은 금액·근접 날짜, 환불 영수증). 중복으로 제외한 항목은 이유를 남긴다.', en: 'Check duplicate charges and refunds/returns so the totals are net (same merchant, same amount, close dates; refund receipts). Note why an item was excluded as a duplicate.' } },
          { id: 's5-4', text: { ko: '보관 기간: 신고서를 뒷받침하는 기록은 해당 신고서의 제척기간이 끝날 때까지 보관한다. 일반적으로 부과 제척기간은 제출일부터 3년(소득 25% 초과 누락 등은 6년), 환급 청구는 제출일 3년 또는 납부일 2년 중 늦은 날.', en: 'How long to keep records: keep records that support a return as long as they may become material — generally until the period of limitations expires. Assessment is generally 3 years from filing (6 years for omissions over 25% of gross income); refund claims are the later of 3 years from filing or 2 years after payment.' } },
          { id: 's5-5', text: { ko: '제출 증거를 모은다: 우편물은 인증우편 영수증, 팩스는 전송 확인서, e-file은 접수 확인번호, Form 911 사본과 제출 이메일/우편 기록, 영수증 색인표 사본.', en: 'Keep proof of submission: certified-mail receipts, fax confirmations, e-file acceptance numbers, copies of Form 911 with email/mail records, and a copy of the receipt index sheet.' } },
          { id: 's5-6', text: { ko: '사칭 주의: IRS는 이메일·문자·SNS로 먼저 연락해 개인정보를 요구하지 않는다. 의심되면 Report phishing 절차를 따른다.', en: 'Watch for impersonation: the IRS does not initiate contact by email, text, or social media to request personal information. Follow the Report phishing guidance if in doubt.' } }
        ],
        links: [
          { label: { ko: 'Topic 305 — 기록 보관', en: 'Topic No. 305 — Recordkeeping' }, url: 'https://www.irs.gov/taxtopics/tc305' },
          { label: { ko: '납세자 권리장전 (Taxpayer Bill of Rights)', en: 'Taxpayer Bill of Rights' }, url: 'https://www.taxpayeradvocate.irs.gov/get-help/taxpayer-rights/' },
          { label: { ko: 'IRS 피싱 신고', en: 'Report phishing' }, url: 'https://www.irs.gov/help/report-fraud/report-fake-irs-treasury-or-tax-related-emails-and-messages' }
        ]
      }
    ],
    sources: [
      { id: 'src-1040x', title: 'IRS — About Form 1040-X, Amended U.S. Individual Income Tax Return', detail: 'Page last updated 19-May-2026', url: 'https://www.irs.gov/forms-pubs/about-form-1040x' },
      { id: 'src-tc308', title: 'IRS — Topic No. 308, Amended returns', detail: 'Page last updated 18-Dec-2026', url: 'https://www.irs.gov/taxtopics/tc308' },
      { id: 'src-amendfaq', title: 'IRS — Amended return frequently asked questions', detail: 'Page last updated 02-Sep-2026', url: 'https://www.irs.gov/filing/amended-return-frequently-asked-questions' },
      { id: 'src-transcripts', title: 'IRS — Get your tax records and transcripts', detail: 'Page last updated 27-Jun-2026', url: 'https://www.irs.gov/individuals/get-transcript' },
      { id: 'src-transcript-types', title: 'IRS — Transcript types for individuals and ways to order them', detail: 'Page last updated 08-Dec-2026', url: 'https://www.irs.gov/individuals/transcript-types-for-individuals-and-ways-to-order-them' },
      { id: 'src-tc305', title: 'IRS — Topic No. 305, Recordkeeping', detail: 'Page last updated 22-Nov-2026', url: 'https://www.irs.gov/taxtopics/tc305' },
      { id: 'src-submit911', title: 'TAS — Submit a request for assistance', detail: 'Submitted via tas.form.911.request.for.assistance@irs.gov · fax (855) 828-2723', url: 'https://www.taxpayeradvocate.irs.gov/contact-us/submit-a-request-for-assistance/' },
      { id: 'src-f911', title: 'IRS — Form 911, Request for Taxpayer Advocate Service Assistance (Rev. 6-2026)', detail: 'Mail: 7940 Kentucky Dr., Stop MS 11-G, Florence, KY 41042', url: 'https://www.irs.gov/pub/irs-pdf/f911.pdf' },
      { id: 'src-tascontact', title: 'TAS — Contact TAS (1-877-777-4778 · find a local TAS office)', detail: 'Toll-free case line 1-877-777-4778', url: 'https://www.taxpayeradvocate.irs.gov/contact-us/' },
      { id: 'src-taskqualify', title: 'TAS — Can TAS help me with my tax issue? (qualifying reasons 1–9)', detail: 'Final determination is made by a TAS Advocate', url: 'https://www.taxpayeradvocate.irs.gov/can-tas-help-me-with-my-tax-issue/' },
      { id: 'src-litc', title: 'TAS — Low Income Taxpayer Clinics (2026 income ceilings, clinic finder)', detail: '250% of federal poverty guidelines · disputes usually under $50,000', url: 'https://www.taxpayeradvocate.irs.gov/litc/' },
      { id: 'src-irs-litc', title: 'IRS — Low Income Taxpayer Clinics', detail: 'Page last updated 20-Nov-2026', url: 'https://www.irs.gov/advocate/low-income-taxpayer-clinics' },
      { id: 'src-vita', title: 'IRS — Free tax return preparation for qualifying taxpayers (VITA/TCE)', detail: 'Page last updated 19-Oct-2026', url: 'https://www.irs.gov/individuals/free-tax-return-preparation-for-qualifying-taxpayers' },
      { id: 'src-rights', title: 'TAS — Taxpayer Bill of Rights', detail: 'Ten rights every taxpayer has', url: 'https://www.taxpayeradvocate.irs.gov/get-help/taxpayer-rights/' },
      { id: 'src-phishing', title: 'IRS — Report fake IRS, Treasury or tax-related emails and messages', detail: 'The IRS does not initiate contact by email, text, or social media', url: 'https://www.irs.gov/help/report-fraud/report-fake-irs-treasury-or-tax-related-emails-and-messages' }
    ]
  };
})(typeof self !== 'undefined' ? self : this);
