/* Receipt Ledger — UI layer
 * Vanilla JS, zero dependencies, zero network. All parsing & analysis runs locally. */
(function () {
  'use strict';

  var E = window.ReceiptEngine;
  var TG = window.TAS_GUIDE;
  var SAMPLE = window.SAMPLE_DOCS || [];

  var LS = { lang: 'rl.lang.v1', tas: 'rl.tas.v1', overrides: 'rl.overrides.v1' };

  // ---------------------------------------------------------------------------
  // i18n
  // ---------------------------------------------------------------------------
  var I18N = {
    ko: {
      brandSub: '숨은 영수증 · 구독 · 세금 증빙 정리',
      privacyBadge: '브라우저 밖 전송 0 · 로그인 불필요',
      addData: '＋ 데이터',
      skip: '본문으로 건너뛰기',
      footerPrivacy: '모든 처리는 이 브라우저 안에서만 이뤄집니다. 파일·텍스트·메모 어느 것도 서버로 전송되지 않습니다.',
      footerDisclaimer: '일반 정보 정리 도구이며 세무·법률·회계 자문이 아닙니다. 실제 신고·제출 전 IRS/TAS 공식 안내 또는 세무 전문가(CPA/EA/LITC)에게 확인하세요.',
      docTitle: 'Receipt Ledger — 숨은 영수증·구독 정리',
      tabs: { dashboard: '대시보드', receipts: '영수증', subs: '구독', alerts: '중복·이상', deadlines: '반품·보증', tax: '세금 증빙', tas: 'TAS 가이드' },
      common: { all: '전체', allYears: '전체 연도', unknownYear: '연도 미확인', noDate: '날짜 미확인', close: '닫기', show: '보기', refDate: '기준일', none: '없음', year: '연도', unitCount: '{n}건', unitItems: '{n}개', perYear: '/년', export: '내보내기', unverified: '확인 불가', estimated: '추정', fieldDate: '날짜', fieldAmount: '금액', fieldMerchant: '판매처', dataRestored: '' },
      onb: {
        eyebrow: 'LOCAL-FIRST · NO SIGN-UP · $0',
        h1: '흩어진 영수증을, 한 권의 <em>장부</em>로.',
        lede: '이메일·다운로드 폴더에 흩어진 영수증, 자동결제 구독, 반품·보증 기한을 연도별로 한 번에 정리합니다. 파일은 브라우저 밖으로 나가지 않고, 로그인도 필요 없습니다.',
        tagFast: '3초 체험',
        c1Title: '샘플로 먼저 둘러보기',
        c1Desc: '2024~2026년 가상 영수증 20건으로 구독 반복 결제, 중복 청구, 합계 불일치, 반품 기한을 바로 체험합니다.',
        c1Btn: '샘플 데이터 불러오기',
        c2Title: '파일 올리기',
        c2Desc: '.eml 이메일 원본, .txt, .csv 주문 내역, .html 영수증을 끌어다 놓으면 브라우저 안에서 즉시 분류합니다.',
        c2Btn: '파일 선택하기',
        c3Title: '본문 붙여넣기',
        c3Desc: '이메일·영수증 본문을 붙여넣으면 제목·날짜·금액·판매처·반품 문구를 자동으로 읽습니다.',
        c3Btn: '붙여넣기 열기',
        p1: '0 바이트 전송', p1s: '파일·텍스트·메모는 서버로 보내지 않습니다.',
        p2: '로그인·이메일 연결 없음', p2s: '계정 권한을 요청하지 않습니다.',
        p3: '확인 불가를 남김', p3s: '읽지 못한 값은 추정하지 않고 “확인 불가”로 표시합니다.',
        heroNote1: '계정 불필요', heroNote2: '100% 브라우저 내 처리', heroNote3: '세무 자문 아님',
        stat1v: '20', stat1l: '가상 샘플 영수증 포함',
        stat2v: '$0', stat2l: '비용 · 로그인 없음',
        stat3v: '0 B', stat3l: '브라우저 밖으로 나가는 데이터',
        stat4v: '32', stat4l: 'TAS · 1040-X 체크리스트 항목',
        hcReceipt: '영수증', chipSub: '구독 감지', chipSubV: '$983.76 / 년', chipDup: '중복 청구', chipDupV: '$14.99 · 2차 청구', chipTax: '세금 증빙 서류 묶음', chipTaxV: '13건 · $556.08',
        howEyebrow: '이용 순서', howTitle: '흩어진 영수증에서 <em>제출 가능한 서류 묶음</em>까지',
        s1t: '영수증 모으기', s1d: '.eml · .csv · .txt · .html 파일을 올리거나 본문을 붙여넣거나, 가상 샘플 20건으로 시작합니다.',
        s2t: '새는 돈 찾기', s2d: '반복 구독, 중복 청구, 합계 불일치, 반품·보증 기한을 규칙으로 감지합니다.',
        s3t: '세금 증빙 묶음', s3d: 'Schedule C 참고 분류로 매핑하고 업무 목적 메모를 남긴 뒤 표지·목차·CSV·감사 JSON으로 내보냅니다.',
        s4t: 'TAS 가이드', s4d: 'IRS Transcript부터 Form 1040-X, Form 911(TAS), LITC/VITA까지 32항목 체크리스트와 공식 링크.',
        pbNote: '일반 정보 안내이며 세무·법률 자문이 아닙니다. 모든 처리는 브라우저 안에서 이뤄지고 아무것도 업로드되지 않습니다.'
      },
      dash: {
        title: '한눈에 보는 장부',
        sub: '연도별 영수증, 숨은 구독, 중복 청구, 반품·보증 기한을 한 화면에 정리했습니다.',
        sampleNote: '샘플 데이터(예시)가 포함되어 있습니다 — 실제 개인 영수증이 아닌 가상 데이터입니다.',
        sampleBadge: '샘플 데이터(예시)',
        kpiRecords: '정리된 영수증', kpiNet: '연도별 순지출', kpiSubs: '숨은 구독 연간 추정', kpiAttention: '주의 항목',
        kpiRecordsSub: '확인 불가 {u}건 포함 · 기준일 {d}',
        kpiNetSub: '총액 {g} · 환불 {r}',
        kpiSubsSub: '{n}개 판매처 · {c}회 결제',
        kpiAttentionSub: '중복 {d} · 기한 임박 {s} · 만료 {e}',
        kpiAttentionNone: '감지된 주의 항목 없음',
        yearTitle: '연도별 정리', yearHint: '연도를 누르면 해당 연도 영수증만 봅니다',
        attentionTitle: '지금 살펴볼 것', attentionHint: '규칙으로 감지된 항목입니다',
        attentionEmpty: '감지된 주의 항목이 없습니다.',
        see: '보기',
        nextTitle: '다음 단계',
        nextTaxTitle: '세금 증빙 서류 묶음',
        nextTaxDesc: 'Schedule C 참고 분류·증빙 메모·제출 준비도를 정리하고 인쇄용 표지와 CSV·JSON으로 내보냅니다.',
        nextTaxBtn: '증빙 패킷 만들기',
        nextTasTitle: 'TAS · 세금 정정 절차 가이드',
        nextTasDesc: 'Transcript 확인부터 Form 1040-X, Form 911(TAS), LITC·VITA까지 단계별 체크리스트로 안내합니다.',
        nextTasBtn: '가이드 열기',
        nonUsdNote: '비USD 영수증 {n}건은 환율 환산 없이 금액 그대로 합산에 포함됩니다.',
        privacyTitle: '프라이버시 약속',
        privacyText: '파일·붙여넣기·메모·체크리스트는 모두 이 브라우저에서만 처리됩니다. 서버 업로드, 이메일 계정 연결, 추적 스크립트가 없습니다.'
      },
      rec: {
        title: '연도별 영수증',
        sub: '연도·분류·플래그·키워드로 걸러 보고 CSV·요약 인쇄로 내보냅니다.',
        filterYear: '연도', filterCat: '분류', filterFlag: '플래그',
        searchPlaceholder: '판매처 · 품목 · 주문번호 · 금액 검색',
        flagAll: '전체', flagDeadline: '기한',
        colDate: '날짜', colMerchant: '판매처 · 내용', colCategory: '분류', colAmount: '금액', colFlags: '플래그 · 기한', colOrder: '주문번호',
        showing: '표시 {n}건 / 전체 {m}건', empty: '조건에 맞는 영수증이 없습니다. 필터를 바꿔 보세요.',
        csvBtn: 'CSV (선택 연도)', printBtn: '연도 요약 인쇄', jsonBtn: '감사 JSON',
        sourceSample: '샘플', sourceFile: '파일', sourcePaste: '붙여넣기'
      },
      subs: {
        title: '숨은 구독 · 자동결제',
        sub: '같은 판매처의 반복 결제 간격과 금액을 분석해 연간 예상 지출(“새는 돈”)을 추정합니다.',
        heroLabel: '연간 예상 지출', heroNote: '최근 반복 결제 패턴 기준 추정치 · 실제 청구와 다를 수 있음',
        merchants: '판매처', charges: '반복 결제', cadence: '결제 주기', lastAmount: '최근 금액', lastDate: '최근 결제일', next: '다음 예상일',
        priceChange: '가격 변동', priceUp: '{from} → {to} (+{pct})', priceSame: '변동 없음',
        chargesList: '결제 내역', empty: '반복 결제 패턴이 감지된 판매처가 없습니다.',
        ruleTitle: '탐지 규칙', ruleText: '최근 결제 구간에서 간격이 주(6~8일)·월(26~35일)·분기(85~97일)·반기(175~190일)·연(350~380일) 중 하나로 2회 이상(연간은 1회) 이어지고, 금액 차이가 35% 이내이면 구독으로 판정합니다. 구독 문구만 있고 반복이 없는 단일 결제는 ‘구독/소프트웨어’ 분류로만 남깁니다. 규칙 버전 {v}.',
        includedNote: '반복 결제로 판정된 {n}회 결제가 연간 추정에 포함됩니다.'
      },
      alerts: {
        title: '중복 청구 · 이상 징후', sub: '같은 판매처·같은 금액·72시간 이내 결제, 소계+세액과 총액 불일치, 구독료 인상을 찾습니다.',
        dupTitle: '중복 청구 의심', dupDesc: '동일 판매처 · 동일 금액 · 72시간 이내',
        dupAtRisk: '추가 청구 금액', dupDates: '결제일', dupOrder: '주문번호', dupPrimary: '원본', dupSecond: '중복 의심',
        dupAction: '카드사·판매처에 중복 청구 취소·환불을 요청할 후보입니다. 원본 영수증과 주문번호를 함께 보관하세요.',
        mmTitle: '합계 불일치', mmFormula: '소계 {s} + 세액 {t}', mmExpected: '계산 기대값 {e}', mmTotal: '청구 총액 {total}', mmDelta: '차이 {d}',
        mmAction: '소계·세액·총액 중 하나가 잘못 기재됐을 수 있습니다. 원본 계산서를 확인하세요.',
        piTitle: '구독료 인상', piDesc: '{date} 결제가 직전 {from}에서 {to}(+{pct})로 올랐습니다.',
        piAction: '가격 인상 통지를 확인하고, 필요 없으면 해지·다운그레이드를 검토하세요.',
        none: '감지된 중복·이상 항목이 없습니다.'
      },
      dl: {
        title: '반품 · 보증 기한', sub: '주문일과 반품·보증 문구에서 계산한 기한입니다. 기한 임박 기준: 반품 7일 이내 · 보증 30일 이내.',
        soon: '기한 임박', expired: '기한 만료', active: '진행 중', unknown: '미확인 (정책 미기재)',
        kindReturn: '반품', kindWarranty: '보증', kindNone: '반품·보증', returnPolicy: '주문일 + {n}일', returnExplicit: '명시된 반품일', warrantyPolicy: '보증 {m}개월', basedOn: '주문일 {d}', noPolicy: '반품·보증 정책 미기재', showingLimited: '전체 {all}건 중 {n}건 표시',
        daysLeft: 'D-{n}', dueToday: '오늘 마감', daysAgo: '{n}일 지남',
        unknownNote: '반품·보증 문구가 없는 영수증입니다. 필요하면 판매처 정책을 확인하세요.',
        empty: '표시할 기한이 없습니다.'
      },
      tax: {
        title: '세금 증빙 서류 묶음 (Tax Evidence Packet)',
        sub: '추출한 영수증을 미국 세금 공제·Schedule C 참고 분류로 매핑하고, 증빙 메모·원본 확인 상태를 붙여 제출용 표지·CSV·JSON으로 내보냅니다.',
        yearLabel: '과세연도 선택', reviewOk: '제출 준비 OK', reviewWarn: '검토 필요 {n}건',
        kpiTotal: '총 건수', kpiIncluded: '포함 금액', kpiExcluded: '제외 금액', kpiReview: '확인 필요',
        kpiTotalSub: '포함 {inc}건 · 제외 {exc}건', kpiIncludedSub: '공제 검토 대상 합계', kpiExcludedSub: '환불 {refund} 포함', kpiReviewSub: '중복 경고 {dup} · 미분류 {unc}',
        disclaimer: '세무·회계·법률 자문이 아닙니다. 분류는 Schedule C 참고용 초안이며, 실제 공제 가능 여부는 IRS 안내 또는 세무 전문가(CPA/EA/LITC)에게 확인하세요.',
        catTitle: '분류별 합계', catHint: '포함된 영수증만 금액 합산',
        readinessTitle: '제출 준비도', readyText: '확인 필요·중복 경고가 없습니다. 표지와 목차를 인쇄해 원본과 함께 보관하세요.', notReadyText: '확인 필요 {n}건 · 중복 경고 {d}건을 먼저 정리하세요.',
        coverTitle: '표지 기입칸 (로컬 전용)', coverHint: '비워 두면 인쇄 후 직접 기입할 수 있습니다. 입력값은 이 브라우저 메모리에만 머물며 CSV·JSON에 포함되지 않습니다.',
        coverName: '납세자 이름', coverYear: '과세연도', coverCase: '사건 번호 / TAS·통지 번호', blankPlaceholder: '인쇄 후 기입 (선택)',
        exportLabel: '내보내기', btnPreview: '인쇄용 표지·목차 미리보기', btnCsv: '분류 포함 CSV', btnJson: '감사 메타 JSON',
        colNo: 'No', colDate: '날짜', colMerchant: '판매처 · 내용', colAmount: '금액', colTax: '세금 분류', colStatus: '원본 확인 상태', colMemo: '증빙 메모 (업무 목적)', colIncluded: '합계 포함',
        includedYes: '포함', includedNo: '제외', memoPlaceholder: '업무 목적 메모',
        hashNote: '감사 해시 {h}… (전체 해시는 JSON·인쇄 목차에 포함)',
        localNote: '분류·확인 상태·메모 변경은 이 브라우저(localStorage)에만 저장됩니다.'
      },
      tas: {
        title: 'TAS · 세금 정정 절차 가이드', sub: '신고 실수 발견 → Transcript 확인 → Form 1040-X → Form 911(TAS) → LITC·VITA/TCE 순서로, IRS 공식 안내를 바탕으로 정리했습니다. 마지막 확인일 {date}.',
        disclaimerTitle: '일반 정보 안내이며 세무·법률 자문이 아닙니다.',
        disclaimerText: '실제 신고·제출 전 IRS/TAS 공식 안내 또는 세무 전문가(CPA/EA/LITC)에게 확인하세요. 공식 페이지는 시간이 지나면 바뀔 수 있으니 제출 전 원문 링크를 다시 확인하세요.',
        seal: 'TAS GUIDE',
        progressTitle: '체크리스트 진행률', progressText: '{done} / {total} 항목 완료', reset: '진행 초기화', resetConfirm: '정말 초기화할까요?',
        sourcesTitle: '공식 출처', verified: '공식 페이지 확인일', sideNextTitle: '다음 단계', sideTax: '세금 증빙 서류 묶음 만들기', sideReceipts: '영수증 정리로 돌아가기', sideNote: '체크박스 상태는 이 브라우저에만 저장됩니다.',
        completed: '완료', links: '공식 링크', itemDone: '{done}/{total}'
      },
      doc: {
        kickerSummary: 'RECEIPT LEDGER · YEARLY SUMMARY', kickerPacket: 'TAX EVIDENCE PACKET · SUPPORT FOR AMENDED RETURN (FORM 1040-X)', kickerIndex: 'RECEIPT INDEX · APPENDIX',
        summaryTitle: '{y} 영수증·구독 요약', summaryAll: '전체 연도 영수증·구독 요약', basis: '기준일 {d} · 브라우저 로컬 처리 · Receipt Ledger v{v}',
        sampleIncluded: '샘플 데이터(예시) 포함',
        fieldTaxpayer: '납세자 이름 (Taxpayer name)', fieldYear: '과세연도 (Tax year)', fieldCase: '사건 번호 (TAS case / IRS notice no.)', fieldPrepared: '작성일 (Prepared on)',
        coverTitle: '세금 정정 첨부 표지', coverSub: '연도별 영수증 목차·분류 요약·증빙 메모를 첨부합니다. 제출 전 납세자가 직접 확인합니다.',
        coverPurposeTitle: '이 패킷의 용도', coverPurpose: 'Form 1040-X(수정 신고) 또는 TAS Form 911 요청에 첨부할 영수증 증빙을 정리한 것입니다. 일반 정보 정리 자료이며 세무·법률 자문이 아닙니다.',
        summaryHeading: '요약', categoriesHeading: '분류별 합계', contentsHeading: '포함 내용', notesHeading: '메모 · 설명 (직접 기입)', signatureHeading: '확인 · 서명',
        contents: '▢ 표지 (이 페이지)<br>▢ 연도별 영수증 목차 ({n}건)<br>▢ 분류별 합계 · 확인 필요 목록<br>▢ 중복·환불 정리 내역',
        sigTaxpayer: '납세자 서명', sigDate: '날짜', sigCase: '사건 번호',
        indexTitle: '연도별 영수증 목차 (Index Sheet)', indexSub: '과세연도 {y} · 총 {n}건 · 포함 {inc}건 ({amt})',
        tblNo: 'No', tblDate: '날짜', tblMerchant: '판매처 / 내용', tblOrder: '주문번호', tblAmount: '금액', tblCat: '분류', tblStatus: '확인 상태', tblMemo: '증빙 메모',
        grandIncluded: '포함 금액', grandExcluded: '제외 금액', grandRefund: '환불 합계', grandCount: '총 건수', grandIncludedCount: '포함 건수', grandNeedsReview: '확인 필요', grandDupWarn: '중복 경고', grandHash: '감사 해시',
        warnDup: '중복 경고', warnReview: '확인 필요 항목', reason: '사유', none: '없음',
        docNote: '본 자료는 일반 정보 정리 목적으로 Receipt Ledger가 브라우저 안에서 생성했습니다. 세무·법률·회계 자문이 아니며, 실제 신고·제출 전 IRS/TAS 공식 안내 또는 세무 전문가(CPA/EA/LITC)에게 확인하세요.',
        pageFoot: 'Receipt Ledger · 로컬 생성 · {d}', pageOf: '{a} / {b}',
        sumRecords: '총 건수', sumNet: '순지출', sumGross: '총액', sumRefunds: '환불', sumSubs: '숨은 구독 연간 추정', sumDupAtRisk: '중복 의심 금액', sumUnverified: '확인 불가', sumSoon: '기한 임박', sumExpired: '기한 만료',
        sumCat: '카테고리', sumCnt: '건수', sumAmt: '금액', sumSub: '판매처', sumCadence: '주기', sumLast: '최근 금액', sumAnnual: '연간 추정', sumNext: '다음 예상',
        sumRecTitle: '영수증 목록', sumFlags: '플래그', sumPeriod: '기간', sumIncluded: '포함 금액', sumExcluded: '제외 금액',
        yearAll: '전체 연도', yearUnknown: '연도 미확인'
      },
      imp: {
        title: '영수증 가져오기', sub: '파일은 이 브라우저에서만 읽힙니다. 업로드·전송 없음.',
        tabSample: '샘플', tabFiles: '파일', tabPaste: '붙여넣기',
        sampleHelp: '2024~2026년 가상 영수증 20건(구독 반복 결제, 중복 청구, 합계 불일치, 환불, 반품·보증 기한 포함)을 불러와 3초 만에 기능을 체험합니다. 실제 개인정보가 아닌 예시 데이터입니다.',
        loadSample: '샘플 데이터 불러오기',
        dropTitle: '영수증 파일을 여기로 끌어다 놓거나', dropSub: '.eml · .txt · .csv · .html · 여러 파일 동시 선택 가능', browseFiles: '파일 선택',
        dropHelp: '이메일 원본(.eml), 텍스트 영수증, 주문 CSV, HTML 영수증을 지원합니다. 암호화된 PDF·이미지 스캔(OCR)은 지원하지 않습니다.',
        pasteLabel: '영수증·이메일 본문 붙여넣기', pasteExample: '예시 넣기', pasteParse: '분석하기',
        pasteHelp: '제목·날짜·금액·판매처·주문번호·반품/보증 문구를 자동으로 읽습니다. 여러 건은 문서 사이에 --- 줄을 넣어 구분하세요.',
        dropOverlay: '여기에 놓으면 즉시 분석합니다',
        previewTitle: '인쇄 표지 · 목차 미리보기', previewSub: '납세자 이름·사건 번호 칸은 비워 두었습니다. 인쇄 후 직접 기입하세요.', printNow: '인쇄 / PDF 저장'
      },
      toast: {
        sampleLoaded: '샘플 영수증 {n}건을 불러왔습니다 — 모두 브라우저 안에서만 처리됩니다.',
        added: '영수증 {n}건을 추가했습니다.', addedSkipped: '영수증 {n}건 추가 · 이미 있던 문서 {k}건 건너뜀.',
        fileEmpty: '파일에서 읽을 수 있는 영수증을 찾지 못했습니다.', pasteEmpty: '붙여넣은 내용이 없습니다.', pasteDone: '붙여넣기에서 {n}건을 분석했습니다.',
        noData: '먼저 영수증을 불러와 주세요.',
        csv: 'CSV 파일을 만들었습니다.', json: '감사 JSON을 만들었습니다.', taxCsv: '세금 분류 CSV를 만들었습니다.', taxJson: '감사 메타 JSON을 만들었습니다.',
        tasReset: 'TAS 체크리스트를 초기화했습니다.', printed: '인쇄 창을 열었습니다.'
      }
    },
    en: {
      brandSub: 'Hidden receipts · subscriptions · tax evidence',
      privacyBadge: '0 bytes leave your browser · no sign-in',
      addData: '＋ Data',
      skip: 'Skip to content',
      footerPrivacy: 'Everything runs inside this browser. Files, text, and notes are never sent to a server.',
      footerDisclaimer: 'General information organiser — not tax, legal, or accounting advice. Confirm with the IRS/TAS or a qualified tax professional (CPA/EA/LITC) before filing or submitting.',
      docTitle: 'Receipt Ledger — hidden receipts & subscriptions',
      tabs: { dashboard: 'Overview', receipts: 'Receipts', subs: 'Subscriptions', alerts: 'Duplicates', deadlines: 'Returns', tax: 'Tax Packet', tas: 'TAS Guide' },
      common: { all: 'All', allYears: 'All years', unknownYear: 'Unknown year', noDate: 'No date', close: 'Close', show: 'View', refDate: 'Reference date', none: 'None', year: 'Year', unitCount: '{n}', unitItems: '{n}', perYear: '/yr', export: 'Export', unverified: 'Unverified', estimated: 'est.', fieldDate: 'date', fieldAmount: 'amount', fieldMerchant: 'merchant', dataRestored: '' },
      onb: {
        eyebrow: 'LOCAL-FIRST · NO SIGN-UP · $0',
        h1: 'Every scattered receipt, in <em>one ledger</em>.',
        lede: 'Organise email and download-folder receipts, recurring subscriptions, and return/warranty windows by year. Files never leave your browser, and no sign-in is required.',
        tagFast: '3-sec demo',
        c1Title: 'Explore with sample data',
        c1Desc: '20 fictional receipts from 2024–2026 covering recurring subscriptions, a duplicate charge, a total mismatch, and return windows.',
        c1Btn: 'Load sample data',
        c2Title: 'Add files',
        c2Desc: 'Drop .eml emails, .txt, .csv order exports, or .html receipts and they are parsed right in your browser.',
        c2Btn: 'Choose files',
        c3Title: 'Paste the text',
        c3Desc: 'Paste an email or receipt body and the title, date, amount, merchant, and return terms are extracted.',
        c3Btn: 'Open paste box',
        p1: '0 bytes transmitted', p1s: 'Files, text, and notes never touch a server.',
        p2: 'No sign-in or mail connection', p2s: 'We never request account access.',
        p3: 'Unverified stays unverified', p3s: 'Values we cannot read are never guessed — they are flagged “Unverified”.',
        heroNote1: 'No account needed', heroNote2: '100% in-browser', heroNote3: 'Not tax advice',
        stat1v: '20', stat1l: 'fictional sample receipts included',
        stat2v: '$0', stat2l: 'cost · no sign-up, ever',
        stat3v: '0 B', stat3l: 'of your data leaves the browser',
        stat4v: '32', stat4l: 'TAS · 1040-X checklist items',
        hcReceipt: 'Receipt', chipSub: 'Subscription detected', chipSubV: '$983.76 / yr', chipDup: 'Duplicate charge', chipDupV: '$14.99 · 2nd charge', chipTax: 'Tax Evidence Packet', chipTaxV: '13 items · $556.08',
        howEyebrow: 'HOW IT WORKS', howTitle: 'From scattered receipts to a <em>filing-ready packet</em>',
        s1t: 'Load receipts', s1d: 'Drop .eml, .csv, .txt or .html files, paste an email body, or start with 20 fictional sample receipts.',
        s2t: 'Spot what leaks', s2d: 'Recurring subscriptions, duplicate charges, total mismatches, and return or warranty deadlines are flagged by deterministic rules.',
        s3t: 'Build the tax packet', s3d: 'Map receipts to Schedule C reference categories, add business-purpose memos, and export a print cover, index sheet, CSV, and audit JSON.',
        s4t: 'Follow the TAS guide', s4d: 'A 32-item checklist walks from IRS transcripts to Form 1040-X, Form 911 (TAS), and LITC/VITA — every link official.',
        pbNote: 'General information only — not tax or legal advice. Everything runs locally in your browser; nothing is uploaded.'
      },
      dash: {
        title: 'Your ledger at a glance',
        sub: 'Receipts by year, hidden subscriptions, duplicate charges, and return/warranty deadlines on one screen.',
        sampleNote: 'Sample data (example) is included — fictional, not real personal receipts.',
        sampleBadge: 'Sample data (example)',
        kpiRecords: 'Receipts organised', kpiNet: 'Net spend by year', kpiSubs: 'Hidden subscriptions / yr', kpiAttention: 'Needs attention',
        kpiRecordsSub: '{u} unverified · reference date {d}',
        kpiNetSub: 'Gross {g} · refunds {r}',
        kpiSubsSub: '{n} merchants · {c} charges',
        kpiAttentionSub: '{d} duplicates · {s} due soon · {e} expired',
        kpiAttentionNone: 'Nothing flagged',
        yearTitle: 'Organised by year', yearHint: 'Click a year to see only that year’s receipts',
        attentionTitle: 'Look at these now', attentionHint: 'Detected by deterministic rules',
        attentionEmpty: 'No alerts detected.',
        see: 'View',
        nextTitle: 'Next steps',
        nextTaxTitle: 'Tax Evidence Packet',
        nextTaxDesc: 'Map receipts to Schedule C reference categories, add evidence memos, and export a print cover sheet, CSV, and JSON.',
        nextTaxBtn: 'Build the packet',
        nextTasTitle: 'TAS · tax correction guide',
        nextTasDesc: 'Step-by-step checklist from transcripts to Form 1040-X, Form 911 (TAS), and LITC/VITA.',
        nextTasBtn: 'Open the guide',
        nonUsdNote: '{n} non-USD receipt(s) are summed as-is without currency conversion.',
        privacyTitle: 'Privacy promise',
        privacyText: 'Files, pasted text, memos, and checklists are processed only in this browser. No server upload, no email account connection, no tracking scripts.'
      },
      rec: {
        title: 'Receipts by year',
        sub: 'Filter by year, category, flag, and keyword; export CSV or a printable yearly summary.',
        filterYear: 'Year', filterCat: 'Category', filterFlag: 'Flag',
        searchPlaceholder: 'Search merchant · item · order no. · amount',
        flagAll: 'All', flagDeadline: 'Deadlines',
        colDate: 'Date', colMerchant: 'Merchant · details', colCategory: 'Category', colAmount: 'Amount', colFlags: 'Flags · deadline', colOrder: 'Order no.',
        showing: 'Showing {n} of {m}', empty: 'No receipts match these filters.',
        csvBtn: 'CSV (selected year)', printBtn: 'Print yearly summary', jsonBtn: 'Audit JSON',
        sourceSample: 'Sample', sourceFile: 'File', sourcePaste: 'Pasted'
      },
      subs: {
        title: 'Hidden subscriptions & auto-pay',
        sub: 'Analyses repeated charges from the same merchant to estimate annual “leaking money”.',
        heroLabel: 'Estimated annual spend', heroNote: 'Estimate from recent recurring charges · actual billing may differ',
        merchants: 'Merchants', charges: 'Recurring charges', cadence: 'Cadence', lastAmount: 'Latest amount', lastDate: 'Latest charge', next: 'Next expected',
        priceChange: 'Price change', priceUp: '{from} → {to} (+{pct})', priceSame: 'No change',
        chargesList: 'Charges', empty: 'No recurring payment pattern detected.',
        ruleTitle: 'Detection rule', ruleText: 'On recent charges, gaps that repeat as weekly (6–8d), monthly (26–35d), quarterly (85–97d), semiannual (175–190d), or annual (350–380d) at least twice (once for annual), with amounts within 35%, are treated as a subscription. One-off charges with only subscription wording stay in the Software/Subscriptions category. Rule version {v}.',
        includedNote: '{n} charges classified as recurring are included in the annual estimate.'
      },
      alerts: {
        title: 'Duplicate charges & anomalies', sub: 'Same merchant, same amount within 72 hours; subtotal + tax ≠ total; subscription price increases.',
        dupTitle: 'Possible duplicate charge', dupDesc: 'Same merchant · same amount · within 72 hours',
        dupAtRisk: 'Extra charge', dupDates: 'Charge dates', dupOrder: 'Order no.', dupPrimary: 'Original', dupSecond: 'Suspected duplicate',
        dupAction: 'Candidate for a cancellation/refund request to your card issuer or the merchant. Keep the original receipt and order number together.',
        mmTitle: 'Total mismatch', mmFormula: 'Subtotal {s} + tax {t}', mmExpected: 'Expected {e}', mmTotal: 'Charged total {total}', mmDelta: 'Difference {d}',
        mmAction: 'One of subtotal, tax, or total may be misstated. Check the original invoice.',
        piTitle: 'Subscription price increase', piDesc: 'The {date} charge rose from {from} to {to} (+{pct}).',
        piAction: 'Check the price-change notice and consider cancelling or downgrading if not needed.',
        none: 'No duplicates or anomalies detected.'
      },
      dl: {
        title: 'Return & warranty deadlines', sub: 'Deadlines calculated from the order date and return/warranty wording. Due soon: returns within 7 days, warranty within 30 days.',
        soon: 'Due soon', expired: 'Expired', active: 'Open', unknown: 'Not stated (no policy found)',
        kindReturn: 'Return', kindWarranty: 'Warranty', kindNone: 'Return / Warranty', returnPolicy: 'Order date + {n} days', returnExplicit: 'Explicit return date', warrantyPolicy: '{m}-month warranty', basedOn: 'Ordered {d}', noPolicy: 'No return/warranty terms found', showingLimited: 'Showing {n} of {all}',
        daysLeft: 'D-{n}', dueToday: 'Due today', daysAgo: '{n}d ago',
        unknownNote: 'No return or warranty wording was found on this receipt. Check the merchant’s policy if needed.',
        empty: 'No deadlines to show.'
      },
      tax: {
        title: 'Tax Evidence Packet',
        sub: 'Map extracted receipts to US tax deduction / Schedule C reference categories, add evidence memos and original-document status, then export a print cover sheet, CSV, and JSON.',
        yearLabel: 'Tax year', reviewOk: 'Ready to file', reviewWarn: '{n} item(s) need review',
        kpiTotal: 'Total items', kpiIncluded: 'Included amount', kpiExcluded: 'Excluded amount', kpiReview: 'Needs review',
        kpiTotalSub: '{inc} included · {exc} excluded', kpiIncludedSub: 'Sum of items in scope', kpiExcludedSub: 'Includes refunds {refund}', kpiReviewSub: '{dup} duplicate warnings · {unc} uncategorised',
        disclaimer: 'Not tax, accounting, or legal advice. Categories are a Schedule C reference draft; confirm deductibility with the IRS or a tax professional (CPA/EA/LITC).',
        catTitle: 'Totals by category', catHint: 'Included receipts only',
        readinessTitle: 'Submission readiness', readyText: 'No items need review and no duplicate warnings. Print the cover sheet and index and keep them with the originals.', notReadyText: 'Resolve {n} item(s) needing review and {d} duplicate warning(s) first.',
        coverTitle: 'Cover-sheet fields (local only)', coverHint: 'Leave blank to fill in by hand after printing. Typed values stay only in this browser tab’s memory and are not included in CSV/JSON.',
        coverName: 'Taxpayer name', coverYear: 'Tax year', coverCase: 'Case no. / TAS or notice no.', blankPlaceholder: 'Fill after printing (optional)',
        exportLabel: 'Export', btnPreview: 'Preview print cover & index', btnCsv: 'CSV with tax categories', btnJson: 'Audit metadata JSON',
        colNo: 'No', colDate: 'Date', colMerchant: 'Merchant · details', colAmount: 'Amount', colTax: 'Tax category', colStatus: 'Original status', colMemo: 'Evidence memo (business purpose)', colIncluded: 'In total',
        includedYes: 'Included', includedNo: 'Excluded', memoPlaceholder: 'Business-purpose memo',
        hashNote: 'Audit hash {h}… (full hash is in the JSON and printed index)',
        localNote: 'Category, status, and memo edits are saved only in this browser (localStorage).'
      },
      tas: {
        title: 'TAS · tax correction guide', sub: 'From spotting a filing mistake to transcripts, Form 1040-X, Form 911 (TAS), and LITC/VITA — based on official IRS guidance. Last verified {date}.',
        disclaimerTitle: 'General information only — not tax or legal advice.',
        disclaimerText: 'Before filing or submitting, confirm with official IRS/TAS guidance or a tax professional (CPA/EA/LITC). Official pages change over time — re-check the source links first.',
        seal: 'TAS GUIDE',
        progressTitle: 'Checklist progress', progressText: '{done} / {total} items done', reset: 'Reset progress', resetConfirm: 'Reset all checklist items?',
        sourcesTitle: 'Official sources', verified: 'Official pages verified', sideNextTitle: 'Next step', sideTax: 'Build the Tax Evidence Packet', sideReceipts: 'Back to receipt organiser', sideNote: 'Checklist state is saved only in this browser.',
        completed: 'Done', links: 'Official links', itemDone: '{done}/{total}'
      },
      doc: {
        kickerSummary: 'RECEIPT LEDGER · YEARLY SUMMARY', kickerPacket: 'TAX EVIDENCE PACKET · SUPPORT FOR AMENDED RETURN (FORM 1040-X)', kickerIndex: 'RECEIPT INDEX · APPENDIX',
        summaryTitle: '{y} receipt & subscription summary', summaryAll: 'Receipt & subscription summary — all years', basis: 'Reference date {d} · processed locally · Receipt Ledger v{v}',
        sampleIncluded: 'Sample data (example) included',
        fieldTaxpayer: 'Taxpayer name', fieldYear: 'Tax year', fieldCase: 'Case no. (TAS case / IRS notice no.)', fieldPrepared: 'Prepared on',
        coverTitle: 'Tax Evidence Packet — Cover Sheet', coverSub: 'Attach the yearly receipt index, category summary, and evidence memos. The taxpayer reviews and signs before submission.',
        coverPurposeTitle: 'Purpose of this packet', coverPurpose: 'Organises receipt evidence to attach to Form 1040-X (amended return) or a TAS Form 911 request. General information only — not tax or legal advice.',
        summaryHeading: 'Summary', categoriesHeading: 'Totals by category', contentsHeading: 'Contents', notesHeading: 'Notes / explanation (write by hand)', signatureHeading: 'Review & signature',
        contents: '▢ Cover sheet (this page)<br>▢ Yearly receipt index ({n} items)<br>▢ Category totals & needs-review list<br>▢ Duplicate / refund notes',
        sigTaxpayer: 'Taxpayer signature', sigDate: 'Date', sigCase: 'Case no.',
        indexTitle: 'Yearly Receipt Index (Index Sheet)', indexSub: 'Tax year {y} · {n} items · {inc} included ({amt})',
        tblNo: 'No', tblDate: 'Date', tblMerchant: 'Merchant / details', tblOrder: 'Order no.', tblAmount: 'Amount', tblCat: 'Category', tblStatus: 'Status', tblMemo: 'Evidence memo',
        grandIncluded: 'Included amount', grandExcluded: 'Excluded amount', grandRefund: 'Refund total', grandCount: 'Total items', grandIncludedCount: 'Included items', grandNeedsReview: 'Needs review', grandDupWarn: 'Duplicate warnings', grandHash: 'Audit hash',
        warnDup: 'Duplicate warnings', warnReview: 'Needs review', reason: 'Reason', none: 'None',
        docNote: 'Generated locally in your browser by Receipt Ledger for organisation purposes. Not tax, legal, or accounting advice. Confirm with official IRS/TAS guidance or a tax professional (CPA/EA/LITC) before filing.',
        pageFoot: 'Receipt Ledger · generated locally · {d}', pageOf: '{a} / {b}',
        sumRecords: 'Total items', sumNet: 'Net spend', sumGross: 'Gross', sumRefunds: 'Refunds', sumSubs: 'Hidden subscriptions / yr', sumDupAtRisk: 'Duplicate suspect amount', sumUnverified: 'Unverified', sumSoon: 'Due soon', sumExpired: 'Expired',
        sumCat: 'Category', sumCnt: 'Count', sumAmt: 'Amount', sumSub: 'Merchant', sumCadence: 'Cadence', sumLast: 'Latest amount', sumAnnual: 'Annual estimate', sumNext: 'Next expected',
        sumRecTitle: 'Receipts', sumFlags: 'Flags', sumPeriod: 'Period', sumIncluded: 'Included amount', sumExcluded: 'Excluded amount',
        yearAll: 'All years', yearUnknown: 'Unknown year'
      },
      imp: {
        title: 'Add receipts', sub: 'Files are read only in this browser. No upload, no transfer.',
        tabSample: 'Sample', tabFiles: 'Files', tabPaste: 'Paste',
        sampleHelp: 'Load 20 fictional receipts from 2024–2026 (recurring subscriptions, a duplicate charge, a total mismatch, a refund, return/warranty windows) to try everything in 3 seconds. Example data, not real personal information.',
        loadSample: 'Load sample data',
        dropTitle: 'Drop receipt files here, or', dropSub: '.eml · .txt · .csv · .html · multiple files allowed', browseFiles: 'Choose files',
        dropHelp: 'Supports raw .eml emails, text receipts, order CSV exports, and HTML receipts. Encrypted PDFs and scanned images (OCR) are not supported.',
        pasteLabel: 'Paste a receipt or email body', pasteExample: 'Insert example', pasteParse: 'Analyse',
        pasteHelp: 'Reads title, date, amount, merchant, order no., and return/warranty wording. Separate multiple documents with a --- line.',
        dropOverlay: 'Drop to analyse right away',
        previewTitle: 'Print cover & index preview', previewSub: 'Taxpayer name and case number are left blank. Fill them in after printing.', printNow: 'Print / Save as PDF'
      },
      toast: {
        sampleLoaded: 'Loaded {n} sample receipts — all processed inside your browser.',
        added: 'Added {n} receipt(s).', addedSkipped: 'Added {n} · skipped {k} already-added document(s).',
        fileEmpty: 'No readable receipts were found in the file(s).', pasteEmpty: 'Nothing was pasted.', pasteDone: 'Analysed {n} receipt(s) from the pasted text.',
        noData: 'Load receipts first.',
        csv: 'CSV file created.', json: 'Audit JSON created.', taxCsv: 'Tax-classified CSV created.', taxJson: 'Audit metadata JSON created.',
        tasReset: 'TAS checklist reset.', printed: 'Print dialog opened.'
      }
    }
  };

  // ---------------------------------------------------------------------------
  // State & helpers
  // ---------------------------------------------------------------------------
  function safeGet(k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } }
  function safeSet(k, v) { try { window.localStorage.setItem(k, v); } catch (e) { /* ignore */ } }

  function detectLang() {
    var saved = safeGet(LS.lang);
    if (saved === 'ko' || saved === 'en') return saved;
    // Public release: English is the default for first-time visitors (KO toggle stays available).
    return 'en';
  }

  var refParam = null;
  try {
    var sp = new URLSearchParams(window.location.search);
    if (sp.get('ref') && /^\d{4}-\d{2}-\d{2}$/.test(sp.get('ref'))) refParam = sp.get('ref');
  } catch (e) { /* ignore */ }

  var state = {
    lang: detectLang(),
    receipts: [],
    analysis: null,
    byId: {},
    tab: 'dashboard',
    filters: { year: 'all', category: 'all', flag: 'all', query: '' },
    taxYear: null,
    taxYearAuto: true,
    overrides: E.deserializeOverrides(safeGet(LS.overrides)),
    tas: E.deserializeTasState(safeGet(LS.tas)),
    cover: { name: '', year: '', caseNo: '' },
    importTab: 'sample',
    lastPacket: null
  };

  function refDate() { return refParam || E.todayISO(); }

  function t(key, vars) {
    var dict = I18N[state.lang] || I18N.en;
    var v = key.split('.').reduce(function (o, k) { return o == null ? undefined : o[k]; }, dict);
    if (v == null) v = key;
    if (vars) {
      Object.keys(vars).forEach(function (k) {
        var re = new RegExp('\\{' + k + '\\}', 'g');
        v = String(v).replace(re, function () { return vars[k]; });
      });
    }
    return v;
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function money(n, currency) {
    if (n == null || isNaN(n)) return '—';
    var cur = currency || 'USD';
    try {
      return new Intl.NumberFormat(state.lang === 'ko' ? 'ko-KR' : 'en-US', { style: 'currency', currency: cur, currencyDisplay: 'narrowSymbol', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n).replace(/\u00a0/g, ' ');
    } catch (e) {
      return (n < 0 ? '-$' : '$') + Math.abs(n).toFixed(2);
    }
  }

  function pctNum(n) { return (Math.round(n * 10) / 10) + '%'; }

  function fmtDate(iso, style) {
    if (!iso) return '—';
    var p = iso.split('-').map(Number);
    if (style === 'long' && state.lang === 'ko') return p[0] + '년 ' + p[1] + '월 ' + p[2] + '일';
    if (style === 'long') {
      var m = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      return m[p[1] - 1] + ' ' + p[2] + ', ' + p[0];
    }
    return p[0] + '.' + (p[1] < 10 ? '0' : '') + p[1] + '.' + (p[2] < 10 ? '0' : '') + p[2];
  }

  function yearLabel(y) {
    if (y === 'all' || y == null) return state.lang === 'ko' ? t('common.allYears') : t('common.allYears');
    if (y === 'unknown') return t('common.unknownYear');
    return String(y);
  }

  function catLabel(k) { return (E.LABELS.category[state.lang] || E.LABELS.category.en)[k] || k; }
  function taxLabel(k) { return (E.LABELS.tax[state.lang] || E.LABELS.tax.en)[k] || k; }
  function statusLabel(k) { return (E.LABELS.status[state.lang] || E.LABELS.status.en)[k] || k; }
  function cadenceLabel(k) { return (E.LABELS.cadence[state.lang] || E.LABELS.cadence.en)[k] || k; }
  function deadlineLabel(k) { return (E.LABELS.deadline[state.lang] || E.LABELS.deadline.en)[k] || k; }
  function flagLabel(k) { return (E.LABELS.flag[state.lang] || E.LABELS.flag.en)[k] || k; }

  var FLAG_CLASS = { subscription: 'flag-emerald', duplicate: 'flag-crimson', math_mismatch: 'flag-amber', price_increase: 'flag-amber', refund: 'flag-blue', unverified: 'flag-neutral', deadline_soon: 'flag-amber', deadline_expired: 'flag-crimson' };

  function flagChips(r) {
    var order = ['deadline_soon', 'deadline_expired', 'duplicate', 'subscription', 'price_increase', 'math_mismatch', 'refund', 'unverified'];
    var flags = order.filter(function (f) { return r.flags.indexOf(f) !== -1; });
    return flags.map(function (f) {
      var label = flagLabel(f);
      if (f === 'duplicate' && r.duplicateRole === 'primary') label = state.lang === 'ko' ? '중복 원본' : 'Duplicate (original)';
      if (f === 'duplicate' && r.duplicateRole === 'duplicate') label = state.lang === 'ko' ? '중복 청구' : 'Duplicate charge';
      return '<span class="flag ' + (FLAG_CLASS[f] || 'flag-neutral') + '">' + esc(label) + '</span>';
    }).join('');
  }

  function toast(msg) {
    var el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { el.hidden = true; }, 3400);
  }

  function recompute() {
    state.analysis = E.analyze(state.receipts, { referenceDate: refDate() });
    state.byId = {};
    state.analysis.receipts.forEach(function (r) { state.byId[r.id] = r; });
    if (!state.taxYear || (state.taxYear === 'all' && state.taxYearAuto)) {
      var ys = state.analysis.years.filter(function (y) { return y.year != null; });
      state.taxYear = ys.length ? String(ys[0].year) : 'all';
    }
    if (state.taxYear !== 'all' && state.taxYear !== 'unknown') {
      var has = state.analysis.years.some(function (y) { return String(y.year) === String(state.taxYear); });
      if (!has) {
        var ys2 = state.analysis.years.filter(function (y) { return y.year != null; });
        state.taxYear = ys2.length ? String(ys2[0].year) : 'all';
      }
    }
  }

  function saveOverrides() { safeSet(LS.overrides, E.serializeOverrides(state.overrides)); }
  function saveTas() { safeSet(LS.tas, E.serializeTasState(state.tas)); }

  // ---------------------------------------------------------------------------
  // Data import
  // ---------------------------------------------------------------------------
  function mergeReceipts(newOnes) {
    var existing = {};
    state.receipts.forEach(function (r) { existing[r.id] = true; });
    var added = 0, skipped = 0;
    newOnes.forEach(function (r) {
      if (existing[r.id]) { skipped++; return; }
      existing[r.id] = true;
      state.receipts.push(r);
      added++;
    });
    recompute();
    return { added: added, skipped: skipped };
  }

  function loadSample() {
    var items = SAMPLE.map(function (d) {
      return { raw: d.raw, meta: { id: d.id, name: d.name, source: 'sample', format: 'eml' } };
    });
    var parsed = E.parseBatch(items);
    var res = mergeReceipts(parsed);
    closeModals();
    state.tab = 'dashboard';
    render();
    toast(t('toast.sampleLoaded', { n: res.added }));
  }

  function handleFiles(fileList) {
    var files = Array.prototype.slice.call(fileList || []);
    if (!files.length) return;
    Promise.all(files.map(function (f) {
      return f.text().then(function (txt) { return { name: f.name, raw: txt }; }).catch(function () { return { name: f.name, raw: '' }; });
    })).then(function (docs) {
      var items = docs.filter(function (d) { return d.raw && d.raw.trim(); }).map(function (d) {
        return { raw: d.raw, meta: { name: d.name, source: 'file' } };
      });
      var parsed = E.parseBatch(items);
      if (!parsed.length) { toast(t('toast.fileEmpty')); return; }
      var res = mergeReceipts(parsed);
      closeModals();
      state.tab = 'receipts';
      render();
      toast(res.skipped ? t('toast.addedSkipped', { n: res.added, k: res.skipped }) : t('toast.added', { n: res.added }));
    });
  }

  function parsePaste() {
    var ta = $('#pasteInput');
    var txt = ta ? ta.value : '';
    if (!txt || !txt.trim()) { toast(t('toast.pasteEmpty')); return; }
    var docs = txt.split(/^\s*---\s*$/m).map(function (s) { return s.trim(); }).filter(Boolean);
    var items = docs.map(function (d, i) {
      return { raw: d, meta: { name: 'pasted-' + (i + 1), source: 'paste', format: E.guessFormat(d, '') } };
    });
    var parsed = E.parseBatch(items);
    if (!parsed.length) { toast(t('toast.fileEmpty')); return; }
    var res = mergeReceipts(parsed);
    if (ta) ta.value = '';
    closeModals();
    state.tab = 'receipts';
    state.filters = { year: 'all', category: 'all', flag: 'all', query: '' };
    render();
    toast(t('toast.pasteDone', { n: res.added + 0 }));
  }

  var PASTE_EXAMPLE = [
    'From: Copper Kettle Coffee <hello@copperkettle.example>',
    'Subject: Receipt — Copper Kettle Coffee',
    'Date: Thu, 10 Dec 2026 08:15:00 -1000',
    '',
    'Copper Kettle Coffee',
    'Merchant: Copper Kettle Coffee',
    'Order #: CK-12210',
    'Date: 2026-12-10',
    'Item: Whole-bean coffee, 2 lb (office pantry)',
    'Subtotal: $13.60',
    'Sales tax: $0.90',
    'Total: $14.50'
  ].join('\n');

  // ---------------------------------------------------------------------------
  // Modals & tabs
  // ---------------------------------------------------------------------------
  function openModal(id) {
    $$('.modal').forEach(function (m) { m.hidden = true; });
    var el = document.getElementById(id);
    if (el) el.hidden = false;
  }

  function closeModals() {
    $$('.modal').forEach(function (m) { m.hidden = true; });
  }

  function setImportTab(tab) {
    state.importTab = tab;
    $$('#importTabs .seg-btn').forEach(function (b) {
      var on = b.getAttribute('data-import-tab') === tab;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    $$('[data-import-panel]').forEach(function (p) { p.hidden = p.getAttribute('data-import-panel') !== tab; });
  }

  function openImport(tab) {
    setImportTab(tab || 'sample');
    openModal('importModal');
  }

  function setTab(tab) {
    state.tab = tab;
    render();
    try { window.scrollTo({ top: 0, behavior: 'auto' }); } catch (e) { window.scrollTo(0, 0); }
  }

  function renderTabs() {
    var nav = $('#tabs');
    if (!nav) return;
    var a = state.analysis;
    var hasData = !!a && a.summary.totalRecords > 0;
    var counts = {
      receipts: hasData ? a.summary.totalRecords : null,
      subs: hasData ? a.summary.subscriptions.merchantCount : null,
      alerts: hasData ? (a.summary.duplicates.groupCount + a.summary.mismatches.count + a.summary.priceIncreases.count) : null,
      deadlines: hasData ? a.summary.deadlines.soon.length : null,
      tax: null
    };
    if (hasData) {
      var yr = state.taxYear || 'all';
      var pkt = E.buildTaxPacket(a, { year: yr, overrides: state.overrides });
      counts.tax = pkt.counts.needsReviewCount;
    }
    var order = [
      { id: 'dashboard', key: 'tabs.dashboard' },
      { id: 'receipts', key: 'tabs.receipts', count: counts.receipts, badge: 'tab-count' },
      { id: 'subscriptions', key: 'tabs.subs', count: counts.subs, badge: 'tab-count' },
      { id: 'alerts', key: 'tabs.alerts', count: counts.alerts, badge: 'tab-count', dot: counts.alerts > 0 },
      { id: 'deadlines', key: 'tabs.deadlines', count: counts.deadlines, badge: 'tab-count', dot: counts.deadlines > 0 },
      { id: 'tax', key: 'tabs.tax', count: counts.tax, badge: 'tab-count', dot: counts.tax > 0 },
      { id: 'tas', key: 'tabs.tas' }
    ];
    nav.innerHTML = order.map(function (x) {
      var selected = state.tab === x.id;
      var extra = '';
      if (x.count != null) extra += '<span class="' + x.badge + '">' + x.count + '</span>';
      if (x.dot) extra += '<span class="tab-dot" aria-hidden="true"></span>';
      return '<button type="button" class="tab-btn" role="tab" data-tab="' + x.id + '" aria-selected="' + (selected ? 'true' : 'false') + '" aria-controls="view">' + esc(t(x.key)) + extra + '</button>';
    }).join('');
  }

  function applyStaticI18n() {
    $$('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      var v = t(key);
      if (v !== key) el.textContent = v;
    });
    document.title = t('docTitle');
    document.documentElement.lang = state.lang;
    $$('.lang-btn').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-lang') === state.lang ? 'true' : 'false'); });
    var badge = $('#privacyBadge');
    if (badge) badge.setAttribute('title', t('dash.privacyText'));
  }

  // ---------------------------------------------------------------------------
  // Render: onboarding & dashboard
  // ---------------------------------------------------------------------------
  function renderOnboarding() {
    return '' +
      '<section class="onboarding">' +
        '<div class="hero">' +
          '<div class="hero-copy">' +
            '<span class="eyebrow">' + esc(t('onb.eyebrow')) + '</span>' +
            '<h1>' + t('onb.h1') + '</h1>' +
            '<p class="onboarding-lede">' + esc(t('onb.lede')) + '</p>' +
            '<div class="hero-cta">' +
              '<button type="button" class="btn btn-primary btn-lg" data-action="load-sample">' + esc(t('onb.c1Btn')) + ' →</button>' +
              '<button type="button" class="btn btn-outline btn-lg" data-action="open-import" data-import="files">' + esc(t('onb.c2Btn')) + '</button>' +
            '</div>' +
            '<div class="hero-note"><span><i></i>' + esc(t('onb.heroNote1')) + '</span><span><i></i>' + esc(t('onb.heroNote2')) + '</span><span><i></i>' + esc(t('onb.heroNote3')) + '</span></div>' +
          '</div>' +
          '<div class="hero-visual" aria-hidden="true">' +
            '<div class="hero-stage">' +
              '<div class="hcard hc-1"><div class="hc-top"><span>' + esc(t('onb.hcReceipt')) + '</span><span class="hc-dot"></span></div><div class="hc-amt">$139.99</div><div class="hc-line w80"></div><div class="hc-line w60"></div><div class="hc-line w40"></div></div>' +
              '<div class="hcard hc-2"><div class="hc-top"><span>' + esc(t('onb.chipSub')) + '</span><span class="hc-dot"></span></div><div class="hc-amt">$11.99 / mo</div><div class="hc-line w60"></div><div class="hc-line w40"></div></div>' +
              '<div class="hcard hc-3"><div class="hc-top"><span>' + esc(t('onb.chipDup')) + '</span><span class="hc-dot"></span></div><div class="hc-amt">$14.99</div><div class="hc-line w80"></div><div class="hc-line w60"></div></div>' +
              '<div class="hcoin hcoin-1"><span class="ic">✓</span><span>' + esc(t('onb.p2')) + '<b>' + esc(t('onb.p1')) + '</b></span></div>' +
              '<div class="hcoin alt hcoin-2"><span class="ic">§</span><span>' + esc(t('onb.chipTax')) + '<b>' + esc(t('onb.chipTaxV')) + '</b></span></div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="stat-strip">' +
          '<div class="stat-cell"><div class="stat-val">' + esc(t('onb.stat1v')) + '</div><div class="stat-lbl">' + esc(t('onb.stat1l')) + '</div></div>' +
          '<div class="stat-cell"><div class="stat-val">' + esc(t('onb.stat2v')) + '</div><div class="stat-lbl">' + esc(t('onb.stat2l')) + '</div></div>' +
          '<div class="stat-cell"><div class="stat-val">' + esc(t('onb.stat3v')) + '</div><div class="stat-lbl">' + esc(t('onb.stat3l')) + '</div></div>' +
          '<div class="stat-cell"><div class="stat-val">' + esc(t('onb.stat4v')) + '</div><div class="stat-lbl">' + esc(t('onb.stat4l')) + '</div></div>' +
        '</div>' +
        '<div class="intake-grid">' +
          '<article class="intake-card is-featured">' +
            '<span class="intake-tag">' + esc(t('onb.tagFast')) + '</span>' +
            '<span class="intake-num">01</span>' +
            '<h2>' + esc(t('onb.c1Title')) + '</h2>' +
            '<p>' + esc(t('onb.c1Desc')) + '</p>' +
            '<button type="button" class="btn btn-primary" data-action="load-sample">' + esc(t('onb.c1Btn')) + '</button>' +
          '</article>' +
          '<article class="intake-card">' +
            '<span class="intake-num">02</span>' +
            '<h2>' + esc(t('onb.c2Title')) + '</h2>' +
            '<p>' + esc(t('onb.c2Desc')) + '</p>' +
            '<button type="button" class="btn btn-outline" data-action="open-import" data-import="files">' + esc(t('onb.c2Btn')) + '</button>' +
          '</article>' +
          '<article class="intake-card">' +
            '<span class="intake-num">03</span>' +
            '<h2>' + esc(t('onb.c3Title')) + '</h2>' +
            '<p>' + esc(t('onb.c3Desc')) + '</p>' +
            '<button type="button" class="btn btn-outline" data-action="open-import" data-import="paste">' + esc(t('onb.c3Btn')) + '</button>' +
          '</article>' +
        '</div>' +
        '<div class="promise-strip">' +
          '<div class="promise-item"><b>' + esc(t('onb.p1')) + '</b><span>' + esc(t('onb.p1s')) + '</span></div>' +
          '<div class="promise-item"><b>' + esc(t('onb.p2')) + '</b><span>' + esc(t('onb.p2s')) + '</span></div>' +
          '<div class="promise-item"><b>' + esc(t('onb.p3')) + '</b><span>' + esc(t('onb.p3s')) + '</span></div>' +
        '</div>' +
        '<section class="process-band">' +
          '<div class="pb-head">' +
            '<div><span class="pb-eyebrow">' + esc(t('onb.howEyebrow')) + '</span><h2>' + t('onb.howTitle') + '</h2></div>' +
            '<div class="pb-cta">' +
              '<button type="button" class="btn btn-primary" data-action="load-sample">' + esc(t('onb.c1Btn')) + ' →</button>' +
              '<button type="button" class="btn btn-outline" data-jump="tas">' + esc(t('tabs.tas')) + '</button>' +
            '</div>' +
          '</div>' +
          '<div class="pb-steps">' +
            '<div class="pb-step"><span class="pb-num">01</span><h3>' + esc(t('onb.s1t')) + '</h3><p>' + esc(t('onb.s1d')) + '</p></div>' +
            '<div class="pb-step"><span class="pb-num">02</span><h3>' + esc(t('onb.s2t')) + '</h3><p>' + esc(t('onb.s2d')) + '</p></div>' +
            '<div class="pb-step"><span class="pb-num">03</span><h3>' + esc(t('onb.s3t')) + '</h3><p>' + esc(t('onb.s3d')) + '</p></div>' +
            '<div class="pb-step"><span class="pb-num">04</span><h3>' + esc(t('onb.s4t')) + '</h3><p>' + esc(t('onb.s4d')) + '</p></div>' +
          '</div>' +
          '<p class="pb-note">' + esc(t('onb.pbNote')) + '</p>' +
        '</section>' +
      '</section>';
  }

  function sampleBanner() {
    var hasSample = state.receipts.some(function (r) { return r.source === 'sample'; });
    if (!hasSample) return '';
    return '<div class="sample-banner"><span><span class="badge-sample">' + esc(t('dash.sampleBadge')) + '</span>' + esc(t('dash.sampleNote')) + '</span>' +
      '<button type="button" class="btn btn-ghost btn-sm" data-action="open-import" data-import="files">' + esc(t('imp.tabFiles')) + ' / ' + esc(t('imp.tabPaste')) + '</button></div>';
  }

  function renderDashboard() {
    var a = state.analysis, s = a.summary;
    var maxYear = Math.max.apply(null, s.byYear.map(function (y) { return Math.abs(y.net); }).concat([1]));
    var yearsHtml = s.byYear.map(function (y) {
      var label = y.year == null ? t('common.unknownYear') : String(y.year);
      var w = Math.max(2, Math.round((Math.abs(y.net) / maxYear) * 100));
      return '<button type="button" class="year-row" data-action="open-year" data-year="' + (y.year == null ? 'unknown' : y.year) + '" style="width:100%;border:0;background:transparent;text-align:left;cursor:pointer">' +
        '<span class="year-label">' + esc(label) + '</span>' +
        '<span class="year-bar-track"><span class="year-bar" style="width:' + w + '%"></span></span>' +
        '<span class="year-meta"><b>' + esc(money(y.net)) + '</b>' + esc(t('common.unitCount', { n: y.count })) + (y.refunds ? ' · -' + esc(money(y.refunds)) : '') + '</span>' +
      '</button>';
    }).join('');

    var actions = [];
    s.deadlines.soon.forEach(function (id) {
      var r = state.byId[id];
      if (!r) return;
      var d = r.deadline.daysLeft;
      actions.push({ tone: 'amber', glyph: '!', title: esc((r.merchant || '—') + ' — ' + t('dl.kindReturn')) + ' D-' + d, desc: esc((r.description || '') + ' · ' + fmtDate(r.deadline.dueDate) + ' · ' + money(r.amount)), tab: 'deadlines' });
    });
    s.duplicates.groups.forEach(function (g) {
      actions.push({ tone: 'crimson', glyph: '2', title: esc((g.merchant || '—') + ' — ' + t('alerts.dupTitle')), desc: esc(g.dates.join(' · ') + ' · ' + money(g.atRiskAmount) + ' ' + (state.lang === 'ko' ? '추가 청구' : 'extra charge')), tab: 'alerts' });
    });
    s.mismatches.items.forEach(function (id) {
      var r = state.byId[id];
      if (!r) return;
      actions.push({ tone: 'amber', glyph: '≠', title: esc((r.merchant || '—') + ' — ' + t('alerts.mmTitle')), desc: esc(t('alerts.mmDelta', { d: (r.mathMismatch.delta > 0 ? '+' : '') + money(r.mathMismatch.delta) }) + ' · ' + t('alerts.mmExpected', { e: money(r.mathMismatch.expected) }) + ' ↔ ' + money(r.mathMismatch.total)), tab: 'alerts' });
    });
    s.priceIncreases.items.forEach(function (id) {
      var r = state.byId[id];
      if (!r || !r.priceIncrease) return;
      actions.push({ tone: 'amber', glyph: '↑', title: esc((r.merchant || '—') + ' — ' + t('alerts.piTitle')), desc: esc(fmtDate(r.date) + ' · ' + money(r.priceIncrease.from) + ' → ' + money(r.priceIncrease.to) + ' (+' + pctNum(r.priceIncrease.pct) + ')'), tab: 'alerts' });
    });
    a.receipts.filter(function (r) { return r.unverified.length; }).forEach(function (r) {
      var fieldMap = { date: t('common.fieldDate'), amount: t('common.fieldAmount'), merchant: t('common.fieldMerchant') };
      actions.push({ tone: 'neutral', glyph: '?', title: esc((r.merchant || '—') + ' — ' + t('common.unverified')), desc: esc(r.unverified.map(function (u) { return fieldMap[u] || u; }).join(', ')), tab: 'receipts' });
    });
    if (s.subscriptions.annualTotal > 0) {
      actions.push({ tone: 'emerald', glyph: '$', title: esc(t('subs.title')), desc: esc(t('dash.kpiSubsSub', { n: s.subscriptions.merchantCount, c: s.subscriptions.chargeCount }) + ' · ' + money(s.subscriptions.annualTotal) + t('common.perYear')), tab: 'subscriptions' });
    }

    var attentionHtml = actions.length
      ? '<div class="action-list">' + actions.slice(0, 6).map(function (x) {
          return '<div class="action-item"><span class="action-icon ' + x.tone + '">' + x.glyph + '</span><div style="flex:1"><div class="action-title">' + x.title + '</div><div class="action-desc">' + x.desc + '</div></div>' +
            '<button type="button" class="link-btn" data-jump="' + x.tab + '">' + esc(t('dash.see')) + '</button></div>';
        }).join('') + '</div>'
      : '<div class="empty-note">' + esc(t('dash.attentionEmpty')) + '</div>';

    return '' +
      '<section class="stack">' +
        sampleBanner() +
        (s.nonUsdCount > 0 ? '<div class="callout callout-amber"><span class="callout-glyph">!</span><div><p>' + esc(t('dash.nonUsdNote', { n: s.nonUsdCount })) + '</p></div></div>' : '') +
        '<div class="section-head">' +
          '<div><h1>' + esc(t('dash.title')) + '</h1><p class="sub">' + esc(t('dash.sub')) + '</p></div>' +
          '<div class="section-actions">' +
            '<button type="button" class="btn btn-outline btn-sm" data-action="print-summary">' + esc(t('rec.printBtn')) + '</button>' +
            '<button type="button" class="btn btn-primary btn-sm" data-action="open-import" data-import="files">' + esc(t('addData')) + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="kpi-grid">' +
          '<div class="kpi kpi-blue"><div class="kpi-label">' + esc(t('dash.kpiRecords')) + '</div><div class="kpi-value">' + s.totalRecords + '</div><div class="kpi-sub">' + esc(t('dash.kpiRecordsSub', { u: s.unverifiedRecords, d: fmtDate(refDate()) })) + '</div></div>' +
          '<div class="kpi kpi-emerald"><div class="kpi-label">' + esc(t('dash.kpiNet')) + '</div><div class="kpi-value">' + esc(money(s.netTotal)) + '</div><div class="kpi-sub">' + esc(t('dash.kpiNetSub', { g: money(s.grossTotal), r: money(s.refundTotal) })) + '</div></div>' +
          '<div class="kpi kpi-amber"><div class="kpi-label">' + esc(t('dash.kpiSubs')) + '</div><div class="kpi-value">' + esc(money(s.subscriptions.annualTotal)) + '</div><div class="kpi-sub">' + esc(t('dash.kpiSubsSub', { n: s.subscriptions.merchantCount, c: s.subscriptions.chargeCount })) + '</div></div>' +
          '<div class="kpi kpi-crimson"><div class="kpi-label">' + esc(t('dash.kpiAttention')) + '</div><div class="kpi-value">' + (s.duplicates.groupCount + s.mismatches.count + s.priceIncreases.count + s.deadlines.soon.length + s.deadlines.expired.length + s.unverifiedRecords) + '</div><div class="kpi-sub">' + esc(t('dash.kpiAttentionSub', { d: s.duplicates.groupCount, s: s.deadlines.soon.length, e: s.deadlines.expired.length })) + '</div></div>' +
        '</div>' +
        '<div class="grid-2">' +
          '<section class="panel"><div class="panel-head"><h2>' + esc(t('dash.yearTitle')) + '</h2><span class="hint">' + esc(t('dash.yearHint')) + '</span></div><div class="panel-body">' + yearsHtml + '</div></section>' +
          '<section class="panel"><div class="panel-head"><h2>' + esc(t('dash.attentionTitle')) + '</h2><span class="hint">' + esc(t('dash.attentionHint')) + '</span></div>' + attentionHtml + '</section>' +
        '</div>' +
        '<section class="panel"><div class="panel-head"><h2>' + esc(t('dash.nextTitle')) + '</h2></div><div class="panel-body"><div class="grid-2-equal">' +
          '<div class="callout callout-emerald"><span class="callout-glyph">§</span><div><h3>' + esc(t('dash.nextTaxTitle')) + '</h3><p>' + esc(t('dash.nextTaxDesc')) + '</p><p style="margin-top:10px"><button type="button" class="btn btn-primary btn-sm" data-jump="tax">' + esc(t('dash.nextTaxBtn')) + '</button></p></div></div>' +
          '<div class="callout callout-amber"><span class="callout-glyph">⚖</span><div><h3>' + esc(t('dash.nextTasTitle')) + '</h3><p>' + esc(t('dash.nextTasDesc')) + '</p><p style="margin-top:10px"><button type="button" class="btn btn-outline btn-sm" data-jump="tas">' + esc(t('dash.nextTasBtn')) + '</button></p></div></div>' +
        '</div></div></section>' +
        '<div class="callout"><span class="callout-glyph">◎</span><div><h3>' + esc(t('dash.privacyTitle')) + '</h3><p>' + esc(t('dash.privacyText')) + '</p></div></div>' +
      '</section>';
  }

  // ---------------------------------------------------------------------------
  // Render: receipts
  // ---------------------------------------------------------------------------
  function filteredReceipts() {
    var a = state.analysis;
    if (!a) return [];
    var f = state.filters;
    var q = (f.query || '').trim().toLowerCase();
    return a.receipts.filter(function (r) {
      if (f.year !== 'all') {
        if (f.year === 'unknown') { if (r.year != null) return false; }
        else if (String(r.year) !== String(f.year)) return false;
      }
      if (f.category !== 'all' && r.category !== f.category) return false;
      if (f.flag !== 'all') {
        if (f.flag === 'deadline') { if (r.deadline.status !== 'soon' && r.deadline.status !== 'expired') return false; }
        else if (r.flags.indexOf(f.flag) === -1) return false;
      }
      if (q) {
        var hay = [r.merchant || '', r.description || '', r.orderId || '', r.amount == null ? '' : String(r.amount), r.amount == null ? '' : r.amount.toFixed(2), catLabel(r.category), flagLabel('refund')].join(' ').toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    }).sort(function (x, y) {
      if (!x.date && !y.date) return x.id < y.id ? -1 : 1;
      if (!x.date) return 1;
      if (!y.date) return -1;
      if (x.date !== y.date) return x.date < y.date ? 1 : -1;
      return x.id < y.id ? -1 : 1;
    });
  }

  function flagCount(flag) {
    var rs = state.analysis.receipts;
    if (flag === 'all') return rs.length;
    if (flag === 'deadline') return rs.filter(function (r) { return r.deadline.status === 'soon' || r.deadline.status === 'expired'; }).length;
    return rs.filter(function (r) { return r.flags.indexOf(flag) !== -1; }).length;
  }

  function renderReceipts() {
    var a = state.analysis;
    var rows = filteredReceipts();
    var f = state.filters;

    var yearChips = '<button type="button" class="chip" data-action="filter-year" data-value="all" aria-pressed="' + (f.year === 'all') + '">' + esc(t('common.allYears')) + '<span class="n">' + a.summary.totalRecords + '</span></button>';
    a.years.forEach(function (y) {
      var key = y.year == null ? 'unknown' : String(y.year);
      yearChips += '<button type="button" class="chip" data-action="filter-year" data-value="' + key + '" aria-pressed="' + (f.year === key) + '">' + esc(y.year == null ? t('common.unknownYear') : y.year) + '<span class="n">' + y.count + '</span></button>';
    });

    var catChips = '<button type="button" class="chip" data-action="filter-cat" data-value="all" aria-pressed="' + (f.category === 'all') + '">' + esc(t('common.all')) + '</button>';
    E.CATEGORIES.forEach(function (c) {
      if (!a.summary.categories[c] || a.summary.categories[c].count === 0) return;
      catChips += '<button type="button" class="chip" data-action="filter-cat" data-value="' + c + '" aria-pressed="' + (f.category === c) + '"><span class="cat-dot cat-' + c + '"></span>' + esc(catLabel(c)) + '<span class="n">' + a.summary.categories[c].count + '</span></button>';
    });

    var flagDefs = ['all', 'subscription', 'duplicate', 'deadline', 'math_mismatch', 'price_increase', 'refund', 'unverified'];
    var flagChipsHtml = flagDefs.map(function (fl) {
      var n = flagCount(fl);
      if (fl !== 'all' && n === 0) return '';
      var label = fl === 'all' ? t('rec.flagAll') : fl === 'deadline' ? t('rec.flagDeadline') : flagLabel(fl);
      return '<button type="button" class="chip" data-action="filter-flag" data-value="' + fl + '" aria-pressed="' + (f.flag === fl) + '">' + esc(label) + '<span class="n">' + n + '</span></button>';
    }).join('');

    var tableRows = rows.map(function (r) {
      var src = r.source === 'sample' ? t('rec.sourceSample') : r.source === 'paste' ? t('rec.sourcePaste') : t('rec.sourceFile');
      return '<tr>' +
        '<td data-label="' + esc(t('rec.colDate')) + '" class="date">' + (r.date ? esc(fmtDate(r.date)) : '<span class="m-off">' + esc(t('common.noDate')) + '</span>') + '</td>' +
        '<td data-label="' + esc(t('rec.colMerchant')) + '" class="merchant-cell"><b>' + esc(r.merchant || '—') + '</b><span>' + esc(r.description || '') + '</span>' + (r.orderId ? '<div class="cell-sub">' + esc(t('rec.colOrder')) + ' ' + esc(r.orderId) + ' · ' + esc(src) + '</div>' : '<div class="cell-sub">' + esc(src) + '</div>') + '</td>' +
        '<td data-label="' + esc(t('rec.colCategory')) + '"><span class="cat-tag"><span class="cat-dot cat-' + r.category + '"></span>' + esc(catLabel(r.category)) + '</span></td>' +
        '<td data-label="' + esc(t('rec.colAmount')) + '" class="num' + (r.amount == null ? ' m-off' : (r.amount < 0 ? ' m-on' : '')) + '">' + (r.amount == null ? esc(t('common.unverified')) : esc(money(r.amount))) + '</td>' +
        '<td data-label="' + esc(t('rec.colFlags')) + '"><span class="cell-wrap">' + flagChips(r) + '</span>' + (r.deadline && r.deadline.dueDate ? '<div class="cell-sub">' + esc(fmtDate(r.deadline.dueDate)) + '</div>' : '') + '</td>' +
      '</tr>';
    }).join('');

    var csvYear = f.year === 'all' ? 'all' : f.year;

    return '' +
      '<section class="stack">' +
        sampleBanner() +
        '<div class="section-head">' +
          '<div><h1>' + esc(t('rec.title')) + '</h1><p class="sub">' + esc(t('rec.sub')) + '</p></div>' +
          '<div class="section-actions">' +
            '<button type="button" class="btn btn-outline btn-sm" data-action="export-csv" data-year="' + esc(csvYear) + '">' + esc(t('rec.csvBtn')) + '</button>' +
            '<button type="button" class="btn btn-outline btn-sm" data-action="export-json">' + esc(t('rec.jsonBtn')) + '</button>' +
            '<button type="button" class="btn btn-outline btn-sm" data-action="print-summary" data-year="' + esc(csvYear) + '">' + esc(t('rec.printBtn')) + '</button>' +
            '<button type="button" class="btn btn-primary btn-sm" data-action="open-import" data-import="files">' + esc(t('addData')) + '</button>' +
          '</div>' +
        '</div>' +
        '<section class="panel">' +
          '<div class="filter-bar">' +
            '<div class="filter-row"><span class="filter-label">' + esc(t('rec.filterYear')) + '</span><div class="chips">' + yearChips + '</div></div>' +
            '<div class="filter-row"><span class="filter-label">' + esc(t('rec.filterCat')) + '</span><div class="chips">' + catChips + '</div></div>' +
            '<div class="filter-row"><span class="filter-label">' + esc(t('rec.filterFlag')) + '</span><div class="chips">' + flagChipsHtml + '</div>' +
              '<div class="search-wrap"><input class="input" id="searchInput" type="search" value="' + esc(f.query) + '" placeholder="' + esc(t('rec.searchPlaceholder')) + '" aria-label="' + esc(t('rec.searchPlaceholder')) + '"></div></div>' +
          '</div>' +
          '<div class="table-scroll">' +
            (rows.length ?
              '<table class="ledger responsive"><thead><tr><th>' + esc(t('rec.colDate')) + '</th><th>' + esc(t('rec.colMerchant')) + '</th><th>' + esc(t('rec.colCategory')) + '</th><th style="text-align:right">' + esc(t('rec.colAmount')) + '</th><th>' + esc(t('rec.colFlags')) + '</th></tr></thead><tbody>' + tableRows + '</tbody></table>'
              : '<div class="empty-note">' + esc(t('rec.empty')) + '</div>') +
          '</div>' +
        '</section>' +
        '<p class="help">' + esc(t('rec.showing', { n: rows.length, m: a.summary.totalRecords })) + '</p>' +
      '</section>';
  }

  // ---------------------------------------------------------------------------
  // Render: subscriptions
  // ---------------------------------------------------------------------------
  function renderSubscriptions() {
    var a = state.analysis, s = a.summary.subscriptions;
    var cards = s.groups.map(function (g) {
      var charges = g.receiptIds.map(function (id) {
        var r = state.byId[id];
        return r ? '<div>' + esc(fmtDate(r.date)) + ' · <b>' + esc(money(r.amount)) + '</b></div>' : '';
      }).join('');
      return '<article class="sub-card">' +
        '<div class="sub-top"><div class="sub-name">' + esc(g.merchant || '—') + '</div><div class="sub-cadence">' + esc(cadenceLabel(g.cadence)) + ' · ' + esc(t('common.unitCount', { n: g.chargeCount })) + '</div></div>' +
        '<div class="sub-figure"><span class="big">' + esc(money(g.annualized)) + '</span><span class="unit">' + esc(t('common.perYear')) + ' · ' + esc(t('common.estimated')) + '</span></div>' +
        '<dl class="sub-rows">' +
          '<dt>' + esc(t('subs.lastAmount')) + '</dt><dd>' + esc(money(g.lastAmount)) + '</dd>' +
          '<dt>' + esc(t('subs.lastDate')) + '</dt><dd>' + esc(fmtDate(g.lastDate)) + '</dd>' +
          '<dt>' + esc(t('subs.next')) + '</dt><dd>' + esc(fmtDate(g.nextExpected)) + '</dd>' +
          '<dt>' + esc(t('subs.priceChange')) + '</dt><dd>' + (g.priceChanged ? esc(t('subs.priceUp', { from: money(g.priceChange.from), to: money(g.priceChange.to), pct: pctNum(g.priceChange.pct) })) : esc(t('subs.priceSame'))) + '</dd>' +
        '</dl>' +
        '<div class="sub-charges"><b>' + esc(t('subs.chargesList')) + '</b><div style="margin-top:4px">' + charges + '</div></div>' +
      '</article>';
    }).join('');

    return '' +
      '<section class="stack">' +
        '<div class="section-head"><div><h1>' + esc(t('subs.title')) + '</h1><p class="sub">' + esc(t('subs.sub')) + '</p></div></div>' +
        '<section class="panel"><div class="panel-body">' +
          '<div class="big-figure-row"><span class="big-figure">' + esc(money(s.annualTotal)) + '</span><span class="big-figure-note">' + esc(t('subs.heroLabel')) + ' ' + esc(t('common.perYear')) + ' · ' + esc(t('subs.heroNote')) + '</span></div>' +
          '<p class="help" style="margin-top:8px">' + esc(t('dash.kpiSubsSub', { n: s.merchantCount, c: s.chargeCount })) + ' · ' + esc(t('subs.includedNote', { n: s.chargeCount })) + '</p>' +
        '</div></section>' +
        (s.groups.length ? '<div class="sub-grid">' + cards + '</div>' : '<div class="panel"><div class="empty-note">' + esc(t('subs.empty')) + '</div></div>') +
        '<div class="callout"><span class="callout-glyph">i</span><div><h3>' + esc(t('subs.ruleTitle')) + '</h3><p>' + esc(t('subs.ruleText', { v: a.ruleVersion })) + '</p></div></div>' +
      '</section>';
  }

  // ---------------------------------------------------------------------------
  // Render: alerts
  // ---------------------------------------------------------------------------
  function renderAlerts() {
    var a = state.analysis, s = a.summary;
    var dupHtml = s.duplicates.groups.map(function (g) {
      var rows = g.receiptIds.map(function (id) {
        var r = state.byId[id];
        if (!r) return '';
        var role = r.duplicateRole === 'primary' ? t('alerts.dupPrimary') : t('alerts.dupSecond');
        return '<div class="alert-line"><span class="k">' + esc(role) + '</span><span class="v">' + esc(fmtDate(r.date)) + ' · ' + esc(money(r.amount)) + (r.orderId ? ' · ' + esc(r.orderId) : '') + '</span></div>';
      }).join('');
      return '<article class="alert-card">' +
        '<div class="alert-head"><div><div class="alert-title">' + esc(g.merchant || '—') + '</div><div class="alert-meta">' + esc(t('alerts.dupDesc')) + '</div></div><div class="alert-amount">' + esc(money(g.atRiskAmount)) + '</div></div>' +
        '<div class="alert-body">' + rows + '<div class="alert-line"><span class="k">' + esc(t('alerts.dupAtRisk')) + '</span><span class="v">' + esc(money(g.atRiskAmount)) + '</span></div></div>' +
        '<div class="alert-foot">' + esc(t('alerts.dupAction')) + '</div>' +
      '</article>';
    }).join('');

    var mmHtml = s.mismatches.items.map(function (id) {
      var r = state.byId[id];
      if (!r || !r.mathMismatch) return '';
      var m = r.mathMismatch;
      return '<article class="alert-card">' +
        '<div class="alert-head"><div><div class="alert-title">' + esc(r.merchant || '—') + ' — ' + esc(t('alerts.mmTitle')) + '</div><div class="alert-meta">' + esc(fmtDate(r.date)) + (r.orderId ? ' · ' + esc(r.orderId) : '') + '</div></div><div class="alert-amount">' + esc((m.delta > 0 ? '+' : '') + money(m.delta)) + '</div></div>' +
        '<div class="alert-body">' +
          '<div class="alert-line"><span class="k">' + esc(t('alerts.mmFormula', { s: money(m.subtotal), t: money(m.tax) })) + '</span><span class="v">' + esc(t('alerts.mmExpected', { e: money(m.expected) })) + '</span></div>' +
          '<div class="alert-line"><span class="k">' + esc(t('alerts.mmTotal', { total: money(m.total) })) + '</span><span class="v">' + esc(t('alerts.mmDelta', { d: (m.delta > 0 ? '+' : '') + money(m.delta) })) + '</span></div>' +
        '</div>' +
        '<div class="alert-foot">' + esc(t('alerts.mmAction')) + '</div>' +
      '</article>';
    }).join('');

    var piHtml = s.priceIncreases.items.map(function (id) {
      var r = state.byId[id];
      if (!r || !r.priceIncrease) return '';
      var p = r.priceIncrease;
      return '<article class="alert-card">' +
        '<div class="alert-head"><div><div class="alert-title">' + esc(r.merchant || '—') + ' — ' + esc(t('alerts.piTitle')) + '</div><div class="alert-meta">' + esc(r.description || '') + '</div></div><div class="alert-amount">+' + esc(pctNum(p.pct)) + '</div></div>' +
        '<div class="alert-body"><div class="alert-line"><span class="k">' + esc(fmtDate(r.date)) + '</span><span class="v">' + esc(money(p.from) + ' → ' + money(p.to)) + '</span></div></div>' +
        '<div class="alert-foot">' + esc(t('alerts.piAction')) + '</div>' +
      '</article>';
    }).join('');

    var hasAny = dupHtml || mmHtml || piHtml;
    return '' +
      '<section class="stack">' +
        '<div class="section-head"><div><h1>' + esc(t('alerts.title')) + '</h1><p class="sub">' + esc(t('alerts.sub')) + '</p></div></div>' +
        (hasAny ? (dupHtml + mmHtml + piHtml) : '<div class="panel"><div class="empty-note">' + esc(t('alerts.none')) + '</div></div>') +
      '</section>';
  }

  // ---------------------------------------------------------------------------
  // Render: deadlines
  // ---------------------------------------------------------------------------
  function daysText(status, daysLeft) {
    if (status === 'expired') return t('dl.daysAgo', { n: Math.abs(daysLeft) });
    if (daysLeft === 0) return t('dl.dueToday');
    return t('dl.daysLeft', { n: daysLeft });
  }

  function deadlineRows(list) {
    return list.map(function (r) {
      var d = r.deadline;
      var kindKnown = d.kind === 'return' || d.kind === 'warranty';
      var isReturn = d.kind === 'return';
      var kindText = isReturn ? t('dl.kindReturn') : (d.kind === 'warranty' ? t('dl.kindWarranty') : t('dl.kindNone'));
      var policyText;
      if (!kindKnown) policyText = t('dl.noPolicy');
      else if (isReturn) policyText = r.returnBy ? t('dl.returnExplicit') + ' · ' + t('dl.basedOn', { d: fmtDate(r.date) }) : t('dl.returnPolicy', { n: r.returnDays }) + ' · ' + t('dl.basedOn', { d: fmtDate(r.date) });
      else policyText = t('dl.warrantyPolicy', { m: r.warrantyMonths }) + ' · ' + t('dl.basedOn', { d: fmtDate(r.date) });
      var cls = d.status === 'soon' ? 'amber' : d.status === 'expired' ? 'crimson' : d.status === 'active' ? 'emerald' : '';
      return '<div class="deadline-row">' +
        '<div class="due">' + (d.dueDate ? esc(fmtDate(d.dueDate)) : '—') + '</div>' +
        '<div class="what"><b>' + esc(r.merchant || '—') + ' · ' + esc(kindText) + '</b><span>' + esc((r.description ? r.description + ' · ' : '') + policyText) + '</span></div>' +
        '<div class="days ' + cls + '">' + (d.dueDate ? esc(daysText(d.status, d.daysLeft)) : esc(deadlineLabel('unknown'))) + '</div>' +
      '</div>';
    }).join('');
  }

  function renderDeadlines() {
    var a = state.analysis, s = a.summary;
    var unknownAll = s.deadlines.unknown.map(function (id) { return state.byId[id]; }).filter(Boolean);
    var unknownShown = unknownAll.slice(0, 10);
    var groups = [
      { key: 'soon', list: s.deadlines.soon.map(function (id) { return state.byId[id]; }).filter(Boolean), total: s.deadlines.soon.length },
      { key: 'expired', list: s.deadlines.expired.map(function (id) { return state.byId[id]; }).filter(Boolean), total: s.deadlines.expired.length },
      { key: 'active', list: s.deadlines.active.map(function (id) { return state.byId[id]; }).filter(Boolean), total: s.deadlines.active.length },
      { key: 'unknown', list: unknownShown, total: unknownAll.length }
    ];
    var html = groups.filter(function (g) { return g.list.length > 0; }).map(function (g) {
      return '<div class="deadline-group"><div class="group-title"><h3>' + esc(deadlineLabel(g.key)) + '</h3><span class="n">' + g.total + '</span></div>' +
        '<section class="panel">' + deadlineRows(g.list) + '</section>' +
        (g.key === 'unknown' ? '<p class="help" style="margin-top:6px">' + esc(t('dl.unknownNote')) + (g.total > g.list.length ? ' · ' + esc(t('dl.showingLimited', { n: g.list.length, all: g.total })) : '') + '</p>' : '') +
      '</div>';
    }).join('');
    return '' +
      '<section class="stack">' +
        '<div class="section-head"><div><h1>' + esc(t('dl.title')) + '</h1><p class="sub">' + esc(t('dl.sub')) + '</p></div></div>' +
        (html || '<div class="panel"><div class="empty-note">' + esc(t('dl.empty')) + '</div></div>') +
      '</section>';
  }

  // ---------------------------------------------------------------------------
  // Render: tax packet
  // ---------------------------------------------------------------------------
  function currentPacket() {
    if (!state.analysis) return null;
    return E.buildTaxPacket(state.analysis, { year: state.taxYear || 'all', overrides: state.overrides, generatedAt: new Date().toISOString() });
  }

  function packetYearOptions() {
    var a = state.analysis;
    var opts = [];
    a.years.forEach(function (y) {
      if (y.year == null) return;
      opts.push('<option value="' + y.year + '"' + (String(state.taxYear) === String(y.year) ? ' selected' : '') + '>' + y.year + ' · ' + y.count + '</option>');
    });
    if (state.analysis.years.some(function (y) { return y.year == null; })) {
      opts.push('<option value="unknown"' + (state.taxYear === 'unknown' ? ' selected' : '') + '>' + esc(t('common.unknownYear')) + '</option>');
    }
    opts.push('<option value="all"' + (state.taxYear === 'all' ? ' selected' : '') + '>' + esc(t('common.allYears')) + '</option>');
    return opts.join('');
  }

  function renderTax() {
    var p = currentPacket();
    state.lastPacket = p;
    var a = state.analysis;
    var reviewPill = (p.counts.needsReviewCount === 0 && p.counts.duplicateWarnings === 0)
      ? '<span class="review-pill ok"><span class="dot"></span>' + esc(t('tax.reviewOk')) + '</span>'
      : '<span class="review-pill warn"><span class="dot"></span>' + esc(t('tax.reviewWarn', { n: p.counts.needsReviewCount + p.counts.duplicateWarnings })) + '</span>';

    var catHtml = p.byCategory.map(function (c) {
      if (c.count === 0) return '';
      return '<div class="tax-cat-row"><span class="lbl"><i></i>' + esc(taxLabel(c.key)) + ' <span style="color:var(--muted)">(' + c.count + ')</span></span><span class="val">' + esc(money(c.includedAmount)) + '</span></div>';
    }).join('');

    var coverFields = '<div class="cover-fields">' +
      '<div><label class="field-label" for="coverName">' + esc(t('tax.coverName')) + '</label><input class="input" id="coverName" data-cover="name" type="text" maxlength="80" value="' + esc(state.cover.name) + '" placeholder="' + esc(t('tax.blankPlaceholder')) + '" autocomplete="off"></div>' +
      '<div><label class="field-label" for="coverYear">' + esc(t('tax.coverYear')) + '</label><input class="input" id="coverYear" data-cover="year" type="text" maxlength="20" value="' + esc(state.cover.year) + '" placeholder="' + esc(t('tax.blankPlaceholder')) + '" autocomplete="off"></div>' +
      '<div style="grid-column:1/-1"><label class="field-label" for="coverCase">' + esc(t('tax.coverCase')) + '</label><input class="input" id="coverCase" data-cover="caseNo" type="text" maxlength="80" value="' + esc(state.cover.caseNo) + '" placeholder="' + esc(t('tax.blankPlaceholder')) + '" autocomplete="off"></div>' +
    '</div><p class="cover-hint">' + esc(t('tax.coverHint')) + '</p>';

    var rowsHtml = p.rows.map(function (r) {
      var optsTax = E.TAX_CATEGORIES.map(function (k) { return '<option value="' + k + '"' + (r.taxCategory === k ? ' selected' : '') + '>' + esc(taxLabel(k)) + '</option>'; }).join('');
      var optsStatus = E.EVIDENCE_STATUSES.map(function (k) { return '<option value="' + k + '"' + (r.evidenceStatus === k ? ' selected' : '') + '>' + esc(statusLabel(k)) + '</option>'; }).join('');
      var flags = r.flags.length ? '<div class="cell-sub">' + flagChipsByKeys(r, ['subscription']) + '</div>' : '';
      return '<tr class="' + (r.included ? '' : 'is-excluded') + '" data-row-id="' + esc(r.id) + '">' +
        '<td data-label="' + esc(t('tax.colNo')) + '" class="date">' + r.index + '</td>' +
        '<td data-label="' + esc(t('tax.colDate')) + '" class="date">' + (r.date ? esc(fmtDate(r.date)) : '<span class="m-off">' + esc(t('common.noDate')) + '</span>') + '</td>' +
        '<td data-label="' + esc(t('tax.colMerchant')) + '" class="merchant-cell"><b>' + esc(r.merchant || '—') + '</b><span>' + esc(r.description || '') + (r.orderId ? ' · ' + esc(r.orderId) : '') + '</span>' + flags + '</td>' +
        '<td data-label="' + esc(t('tax.colAmount')) + '" class="num amount-cell">' + (r.amount == null ? '<span class="m-off">' + esc(t('common.unverified')) + '</span>' : esc(money(r.amount))) + '</td>' +
        '<td data-label="' + esc(t('tax.colTax')) + '"><select class="select tx-select" data-tax-id="' + esc(r.id) + '" data-field="taxCategory" aria-label="' + esc(t('tax.colTax')) + '">' + optsTax + '</select></td>' +
        '<td data-label="' + esc(t('tax.colStatus')) + '"><select class="select tx-status" data-tax-id="' + esc(r.id) + '" data-field="evidenceStatus" aria-label="' + esc(t('tax.colStatus')) + '">' + optsStatus + '</select></td>' +
        '<td data-label="' + esc(t('tax.colMemo')) + '"><input class="input tx-memo" type="text" maxlength="160" data-tax-id="' + esc(r.id) + '" data-field="memo" value="' + esc(r.memo || '') + '" placeholder="' + esc(t('tax.memoPlaceholder')) + '" aria-label="' + esc(t('tax.colMemo')) + '"></td>' +
        '<td data-label="' + esc(t('tax.colIncluded')) + '"><span class="inc-badge ' + (r.included ? 'inc' : 'exc') + '">' + (r.included ? esc(t('tax.includedYes')) : esc(t('tax.includedNo'))) + '</span></td>' +
      '</tr>';
    }).join('');

    var rangeLabel = yearLabel(p.year);
    var rangeText = p.year === 'all' ? t('common.allYears') : p.year === 'unknown' ? t('common.unknownYear') : p.year + ' ' + (state.lang === 'ko' ? '과세연도' : 'tax year');

    return '' +
      '<section class="stack">' +
        sampleBanner() +
        '<div class="section-head"><div><h1>' + esc(t('tax.title')) + '</h1><p class="sub">' + esc(t('tax.sub')) + '</p></div></div>' +
        '<div class="tax-toolbar">' +
          '<div class="tax-year-select"><label for="taxYearSelect">' + esc(t('tax.yearLabel')) + '</label><select class="select" id="taxYearSelect">' + packetYearOptions() + '</select>' + reviewPill + '</div>' +
          '<div class="packet-actions">' +
            '<button type="button" class="btn btn-primary btn-sm" data-action="preview-packet">' + esc(t('tax.btnPreview')) + '</button>' +
            '<button type="button" class="btn btn-outline btn-sm" data-action="export-tax-csv">' + esc(t('tax.btnCsv')) + '</button>' +
            '<button type="button" class="btn btn-outline btn-sm" data-action="export-tax-json">' + esc(t('tax.btnJson')) + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="callout callout-amber"><span class="callout-glyph">!</span><div><p>' + esc(t('tax.disclaimer')) + '</p></div></div>' +
        '<div class="kpi-grid">' +
          '<div class="kpi kpi-blue"><div class="kpi-label">' + esc(t('tax.kpiTotal')) + '</div><div class="kpi-value">' + p.counts.totalCount + '</div><div class="kpi-sub">' + esc(t('tax.kpiTotalSub', { inc: p.counts.includedCount, exc: p.counts.excludedCount })) + '</div></div>' +
          '<div class="kpi kpi-emerald"><div class="kpi-label">' + esc(t('tax.kpiIncluded')) + '</div><div class="kpi-value">' + esc(money(p.totals.includedAmount)) + '</div><div class="kpi-sub">' + esc(t('tax.kpiIncludedSub')) + '</div></div>' +
          '<div class="kpi kpi-amber"><div class="kpi-label">' + esc(t('tax.kpiExcluded')) + '</div><div class="kpi-value">' + esc(money(p.totals.excludedAmount)) + '</div><div class="kpi-sub">' + esc(t('tax.kpiExcludedSub', { refund: money(p.totals.refundAmount) })) + '</div></div>' +
          '<div class="kpi kpi-crimson"><div class="kpi-label">' + esc(t('tax.kpiReview')) + '</div><div class="kpi-value">' + p.counts.needsReviewCount + '</div><div class="kpi-sub">' + esc(t('tax.kpiReviewSub', { dup: p.counts.duplicateWarnings, unc: p.counts.unclassifiedCount })) + '</div></div>' +
        '</div>' +
        '<div class="grid-2">' +
          '<section class="panel"><div class="panel-head"><h2>' + esc(t('tax.catTitle')) + '</h2><span class="hint">' + esc(t('tax.catHint')) + ' · ' + esc(rangeText) + '</span></div><div class="panel-body"><div class="tax-cat-summary">' + (catHtml || '<div class="empty-note" style="grid-column:1/-1">' + esc(t('rec.empty')) + '</div>') + '</div></div></section>' +
          '<section class="panel"><div class="panel-head"><h2>' + esc(t('tax.readinessTitle')) + '</h2><span class="hint">' + esc(rangeLabel) + '</span></div><div class="panel-body stack" style="gap:12px">' +
            '<div class="callout ' + (p.readiness.ready ? 'callout-emerald' : 'callout-amber') + '" style="padding:12px 14px"><span class="callout-glyph">' + (p.readiness.ready ? '✓' : '!') + '</span><div><p>' + esc(p.readiness.ready ? t('tax.readyText') : t('tax.notReadyText', { n: p.counts.needsReviewCount, d: p.counts.duplicateWarnings })) + '</p></div></div>' +
            '<div><div class="field-label">' + esc(t('tax.coverTitle')) + '</div>' + coverFields + '</div>' +
          '</div></section>' +
        '</div>' +
        '<section class="panel">' +
          '<div class="panel-head"><h2>' + esc(state.lang === 'ko' ? '영수증별 분류 · 확인 상태 · 메모' : 'Per-receipt category, status & memo') + '</h2><span class="hint">' + esc(t('tax.localNote')) + '</span></div>' +
          '<div class="table-scroll">' +
            (p.rows.length ?
              '<table class="ledger responsive tax-table"><thead><tr><th>' + esc(t('tax.colNo')) + '</th><th>' + esc(t('tax.colDate')) + '</th><th>' + esc(t('tax.colMerchant')) + '</th><th style="text-align:right">' + esc(t('tax.colAmount')) + '</th><th>' + esc(t('tax.colTax')) + '</th><th>' + esc(t('tax.colStatus')) + '</th><th>' + esc(t('tax.colMemo')) + '</th><th>' + esc(t('tax.colIncluded')) + '</th></tr></thead><tbody>' + rowsHtml + '</tbody></table>'
              : '<div class="empty-note">' + esc(t('rec.empty')) + '</div>') +
          '</div>' +
        '</section>' +
        '<p class="help">' + esc(t('tax.hashNote', { h: p.hash.value.slice(0, 12) })) + '</p>' +
      '</section>';
  }

  function flagChipsByKeys(r, exclude) {
    var flags = r.flags || [];
    var skip = exclude || [];
    var order = ['deadline_soon', 'deadline_expired', 'duplicate', 'subscription', 'price_increase', 'math_mismatch', 'refund', 'unverified'];
    return order.filter(function (f) { return flags.indexOf(f) !== -1 && skip.indexOf(f) === -1; }).map(function (f) {
      return '<span class="flag ' + (FLAG_CLASS[f] || 'flag-neutral') + '">' + esc(flagLabel(f)) + '</span>';
    }).join('');
  }

  // ---------------------------------------------------------------------------
  // Render: TAS guide
  // ---------------------------------------------------------------------------
  function renderTas() {
    var prog = E.tasProgress(state.tas, TG.steps);
    var stepsHtml = TG.steps.map(function (step) {
      var sp = prog.byStep[step.id] || { done: 0, total: 0, pct: 0 };
      var items = step.items.map(function (it) {
        var checked = !!state.tas.checked[it.id];
        return '<label class="tas-item"><input type="checkbox" data-tas-id="' + esc(it.id) + '"' + (checked ? ' checked' : '') + '><span class="txt">' + esc(it.text[state.lang] || it.text.en) + '</span></label>';
      }).join('');
      var links = (step.links || []).map(function (l) {
        return '<a class="tas-link" href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer">' + esc(l.label[state.lang] || l.label.en) + '</a>';
      }).join('');
      return '<article class="tas-step" data-step="' + step.id + '">' +
        '<div class="tas-step-head">' +
          '<span class="step-num' + (sp.done === sp.total && sp.total > 0 ? ' is-done' : '') + '">' + step.num + '</span>' +
          '<div style="flex:1;min-width:0"><h2 class="tas-step-title">' + esc(step.title[state.lang] || step.title.en) + '</h2><p class="tas-step-intro">' + esc(step.intro[state.lang] || step.intro.en) + '</p></div>' +
          '<div class="tas-step-progress"><b>' + sp.done + ' / ' + sp.total + '</b>' + (sp.done === sp.total && sp.total > 0 ? esc(t('tas.completed')) : sp.pct + '%') + '</div>' +
        '</div>' +
        '<div class="tas-items">' + items + '</div>' +
        (step.note ? '<div class="tas-note">' + esc(step.note[state.lang] || step.note.en) + '</div>' : '') +
        '<div class="tas-links">' + links + '</div>' +
      '</article>';
    }).join('');

    var sourcesHtml = TG.sources.map(function (s) {
      return '<li><a href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer">' + esc(s.title) + '</a><span class="upd">' + esc(s.detail || '') + '</span></li>';
    }).join('');

    return '' +
      '<section class="stack">' +
        '<div class="section-head"><div><h1>' + esc(t('tas.title')) + '</h1><p class="sub">' + esc(t('tas.sub', { date: fmtDate(TG.verifiedAt, 'long') })) + '</p></div></div>' +
        '<div class="disclaimer"><span class="seal">TAS<br>GUIDE</span><div><h2>' + esc(t('tas.disclaimerTitle')) + '</h2><p>' + esc(t('tas.disclaimerText')) + '</p></div></div>' +
        '<div class="tas-progress-card">' +
          '<div class="tas-progress-num">' + prog.done + ' / ' + prog.total + ' <small>' + esc(t('tas.progressTitle')) + ' · ' + prog.pct + '%</small></div>' +
          '<div class="progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + prog.pct + '"><div class="progress-fill" style="width:' + prog.pct + '%"></div></div>' +
          '<button type="button" class="btn btn-outline btn-sm" data-action="reset-tas">' + esc(t('tas.reset')) + '</button>' +
        '</div>' +
        '<div class="tas-layout">' +
          '<div class="tas-steps">' + stepsHtml + '</div>' +
          '<aside class="tas-side">' +
            '<section class="panel"><div class="panel-head"><h3>' + esc(t('tas.sideNextTitle')) + '</h3></div><div class="panel-body stack" style="gap:8px">' +
              '<button type="button" class="btn btn-primary btn-sm btn-block" data-jump="tax">' + esc(t('tas.sideTax')) + '</button>' +
              '<button type="button" class="btn btn-outline btn-sm btn-block" data-jump="receipts">' + esc(t('tas.sideReceipts')) + '</button>' +
              '<p class="help">' + esc(t('tas.sideNote')) + '</p>' +
            '</div></section>' +
            '<section class="panel"><div class="panel-head"><h3>' + esc(t('tas.sourcesTitle')) + '</h3></div><div class="panel-body" style="padding-top:10px">' +
              '<p class="verified-stamp">' + esc(t('tas.verified')) + ' <b>' + esc(TG.verifiedAt) + '</b></p>' +
              '<ul class="source-list">' + sourcesHtml + '</ul>' +
            '</div></section>' +
          '</aside>' +
        '</div>' +
      '</section>';
  }

  // ---------------------------------------------------------------------------
  // Main render
  // ---------------------------------------------------------------------------
  function render() {
    applyStaticI18n();
    renderTabs();
    var v = $('#view');
    if (!v) return;
    var html;
    if (state.tab === 'dashboard') {
      html = state.receipts.length ? renderDashboard() : renderOnboarding();
    } else if (state.receipts.length === 0 && state.tab !== 'tas') {
      html = '<section class="stack"><div class="panel"><div class="empty-note" style="padding:40px 20px"><p style="margin-bottom:14px">' + esc(t('dash.attentionEmpty')) + '</p>' +
        '<button type="button" class="btn btn-primary" data-action="load-sample">' + esc(t('imp.loadSample')) + '</button></div></div></section>';
    } else if (state.tab === 'receipts') html = renderReceipts();
    else if (state.tab === 'subscriptions') html = renderSubscriptions();
    else if (state.tab === 'alerts') html = renderAlerts();
    else if (state.tab === 'deadlines') html = renderDeadlines();
    else if (state.tab === 'tax') html = renderTax();
    else if (state.tab === 'tas') html = renderTas();
    else html = '';
    v.innerHTML = html;
  }

  function rerenderKeep() {
    var sx = window.scrollX, sy = window.scrollY;
    var active = document.activeElement;
    var focusSel = null;
    if (active && active.getAttribute) {
      if (active.id) focusSel = '#' + active.id;
      else if (active.getAttribute('data-tax-id') && active.getAttribute('data-field')) {
        focusSel = '[data-tax-id="' + active.getAttribute('data-tax-id') + '"][data-field="' + active.getAttribute('data-field') + '"]';
      } else if (active.getAttribute('data-tas-id')) {
        focusSel = '[data-tas-id="' + active.getAttribute('data-tas-id') + '"]';
      }
    }
    render();
    window.scrollTo(sx, sy);
    if (focusSel) {
      var el = document.querySelector(focusSel);
      if (el) el.focus({ preventScroll: true });
    }
  }

  // ---------------------------------------------------------------------------
  // Exports
  // ---------------------------------------------------------------------------
  function download(filename, content, mime) {
    var blob = new Blob([content], { type: mime || 'text/plain;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { document.body.removeChild(a); URL.revokeObjectURL(url); }, 800);
  }

  function yearSuffix(year) {
    if (!year || year === 'all') return 'all-years';
    if (year === 'unknown') return 'unknown-year';
    return String(year);
  }

  function exportCSV(year) {
    if (!state.analysis) return;
    var y = year || state.filters.year || 'all';
    var csv = E.toCSV(state.analysis, { year: y });
    download('receipt-ledger-' + yearSuffix(y) + '.csv', csv, 'text/csv;charset=utf-8');
    toast(t('toast.csv'));
  }

  function exportAuditJSON() {
    if (!state.analysis) return;
    var obj = E.buildAuditJSON(state.analysis, { generatedAt: new Date().toISOString() });
    download('receipt-ledger-audit.json', JSON.stringify(obj, null, 2), 'application/json;charset=utf-8');
    toast(t('toast.json'));
  }

  function exportTaxCSV() {
    var p = currentPacket();
    if (!p) { toast(t('toast.noData')); return; }
    download('tax-evidence-packet-' + yearSuffix(p.year) + '.csv', E.taxPacketCSV(p, { lang: state.lang }), 'text/csv;charset=utf-8');
    toast(t('toast.taxCsv'));
  }

  function exportTaxJSON() {
    var p = currentPacket();
    if (!p) { toast(t('toast.noData')); return; }
    var obj = E.taxPacketJSON(p, { generatedAt: new Date().toISOString() });
    download('tax-evidence-packet-' + yearSuffix(p.year) + '.json', JSON.stringify(obj, null, 2), 'application/json;charset=utf-8');
    toast(t('toast.taxJson'));
  }

  // ---------------------------------------------------------------------------
  // Print documents
  // ---------------------------------------------------------------------------
  function blankLine(value) {
    return value ? '<span>' + esc(value) + '</span>' : '&nbsp;';
  }

  function fieldBlock(caption, value) {
    return '<div><div class="field-cap">' + esc(caption) + '</div><div class="field-line">' + blankLine(value) + '</div></div>';
  }

  function docKicker(left, right) {
    return '<div class="doc-kicker"><span>' + esc(left) + '</span><span>' + esc(right) + '</span></div>';
  }

  function buildSummaryDoc(year) {
    var a = state.analysis;
    var y = year || (state.filters.year || 'all');
    var hasSample = state.receipts.some(function (r) { return r.source === 'sample'; });
    var rows = a.receipts.filter(function (r) {
      if (y === 'all') return true;
      if (y === 'unknown') return r.year == null;
      return String(r.year) === y;
    }).sort(function (x, y2) {
      if (!x.date && !y2.date) return x.id < y2.id ? -1 : 1;
      if (!x.date) return 1;
      if (!y2.date) return -1;
      return x.date < y2.date ? -1 : x.date > y2.date ? 1 : (x.id < y2.id ? -1 : 1);
    });
    var gross = 0, refunds = 0, unverified = 0;
    rows.forEach(function (r) {
      if (r.amount == null) unverified++;
      else if (r.amount < 0) refunds += Math.abs(r.amount);
      else gross += r.amount;
    });
    var net = gross - refunds;
    var subs = a.summary.subscriptions.groups.filter(function (g) { return g.receiptIds.some(function (id) { var r = state.byId[id]; return r && (y === 'all' ? true : y === 'unknown' ? r.year == null : String(r.year) === y); }); });
    var subsAnnual = subs.reduce(function (s2, g) { return s2 + g.annualized; }, 0);
    var dups = a.summary.duplicates.groups.filter(function (g) { return g.receiptIds.some(function (id) { var r = state.byId[id]; return r && (y === 'all' ? true : y === 'unknown' ? r.year == null : String(r.year) === y); }); });
    var dupAtRisk = dups.reduce(function (s2, g) { return s2 + g.atRiskAmount; }, 0);
    var cats = {};
    rows.forEach(function (r) {
      if (!cats[r.category]) cats[r.category] = { count: 0, total: 0 };
      cats[r.category].count++;
      cats[r.category].total += (r.amount || 0);
    });
    var catRows = E.CATEGORIES.filter(function (c) { return cats[c]; }).map(function (c) {
      return '<tr><td>' + esc(catLabel(c)) + '</td><td class="num">' + cats[c].count + '</td><td class="num">' + esc(money(cats[c].total)) + '</td></tr>';
    }).join('');
    var subRows = subs.map(function (g) {
      return '<tr><td>' + esc(g.merchant) + '</td><td>' + esc(cadenceLabel(g.cadence)) + '</td><td class="num">' + esc(money(g.lastAmount)) + '</td><td class="num">' + esc(money(g.annualized)) + '</td><td>' + esc(fmtDate(g.nextExpected)) + '</td></tr>';
    }).join('');
    var soon = rows.filter(function (r) { return r.deadline.status === 'soon'; });
    var expired = rows.filter(function (r) { return r.deadline.status === 'expired'; });
    var dlRows = soon.concat(expired).map(function (r) {
      return '<tr><td>' + esc(r.merchant || '—') + '</td><td>' + esc(r.deadline.kind === 'return' ? t('dl.kindReturn') : t('dl.kindWarranty')) + '</td><td>' + esc(fmtDate(r.deadline.dueDate)) + '</td><td>' + esc(deadlineLabel(r.deadline.status)) + '</td></tr>';
    }).join('');
    var recRows = rows.map(function (r) {
      return '<tr><td>' + esc(r.date ? fmtDate(r.date) : '—') + '</td><td><span class="idx-merchant">' + esc(r.merchant || '—') + '</span><div class="idx-desc">' + esc(r.description || '') + '</div></td><td>' + esc(catLabel(r.category)) + '</td><td class="num">' + (r.amount == null ? esc(t('common.unverified')) : esc(money(r.amount))) + '</td><td>' + esc((r.flags || []).map(flagLabel).join(', ')) + '</td></tr>';
    }).join('');
    var title = y === 'all' ? t('doc.summaryAll') : t('doc.summaryTitle', { y: y === 'unknown' ? t('common.unknownYear') : y });

    return '<article class="paper">' +
      docKicker(t('doc.kickerSummary'), fmtDate(a.referenceDate)) +
      '<h1>' + esc(title) + '</h1>' +
      '<p class="doc-sub">' + esc(t('doc.basis', { d: fmtDate(a.referenceDate), v: a.ruleVersion })) + (hasSample ? ' · ' + esc(t('doc.sampleIncluded')) : '') + '</p>' +
      '<h2>' + esc(t('doc.summaryHeading')) + '</h2>' +
      '<table>' +
        '<tr><td>' + esc(t('doc.sumRecords')) + '</td><td class="num">' + rows.length + '</td><td>' + esc(t('doc.sumUnverified')) + '</td><td class="num">' + unverified + '</td></tr>' +
        '<tr><td>' + esc(t('doc.sumGross')) + '</td><td class="num">' + esc(money(gross)) + '</td><td>' + esc(t('doc.sumRefunds')) + '</td><td class="num">' + esc(money(refunds)) + '</td></tr>' +
        '<tr><td>' + esc(t('doc.sumNet')) + '</td><td class="num"><b>' + esc(money(net)) + '</b></td><td>' + esc(t('doc.sumDupAtRisk')) + '</td><td class="num">' + esc(money(dupAtRisk)) + '</td></tr>' +
        '<tr><td>' + esc(t('doc.sumSubs')) + '</td><td class="num">' + esc(money(subsAnnual)) + '</td><td>' + esc(t('doc.sumSoon')) + ' / ' + esc(t('doc.sumExpired')) + '</td><td class="num">' + soon.length + ' / ' + expired.length + '</td></tr>' +
      '</table>' +
      '<h2>' + esc(t('doc.sumCat')) + '</h2>' +
      '<table><thead><tr><th>' + esc(t('doc.sumCat')) + '</th><th class="num">' + esc(t('doc.sumCnt')) + '</th><th class="num">' + esc(t('doc.sumAmt')) + '</th></tr></thead><tbody>' + catRows + '</tbody></table>' +
      (subs.length ? '<h2>' + esc(t('subs.title')) + '</h2><table><thead><tr><th>' + esc(t('doc.sumSub')) + '</th><th>' + esc(t('doc.sumCadence')) + '</th><th class="num">' + esc(t('doc.sumLast')) + '</th><th class="num">' + esc(t('doc.sumAnnual')) + '</th><th>' + esc(t('doc.sumNext')) + '</th></tr></thead><tbody>' + subRows + '</tbody></table>' : '') +
      (dlRows ? '<h2>' + esc(t('dl.title')) + '</h2><table><thead><tr><th>' + esc(t('doc.sumSub')) + '</th><th>' + esc(t('dl.kindReturn')) + ' / ' + esc(t('dl.kindWarranty')) + '</th><th>' + esc(t('doc.tblDate')) + '</th><th>' + esc(t('doc.tblStatus')) + '</th></tr></thead><tbody>' + dlRows + '</tbody></table>' : '') +
      '<h2>' + esc(t('doc.sumRecTitle')) + ' (' + rows.length + ')</h2>' +
      '<table><thead><tr><th>' + esc(t('doc.tblDate')) + '</th><th>' + esc(t('doc.tblMerchant')) + '</th><th>' + esc(t('doc.tblCat')) + '</th><th class="num">' + esc(t('doc.tblAmount')) + '</th><th>' + esc(t('doc.sumFlags')) + '</th></tr></thead><tbody>' + recRows + '</tbody></table>' +
      '<div class="doc-note">' + esc(t('doc.docNote')) + '</div>' +
      '<div class="page-foot"><span>' + esc(t('doc.pageFoot', { d: fmtDate(a.referenceDate) })) + '</span><span>' + esc(t('doc.pageOf', { a: 1, b: 1 })) + '</span></div>' +
    '</article>';
  }

  function buildPacketDocs(packet) {
    var a = state.analysis;
    var p = packet;
    var hasSample = state.receipts.some(function (r) { return r.source === 'sample'; });
    var yearText = p.year === 'all' ? t('doc.yearAll') : p.year === 'unknown' ? t('doc.yearUnknown') : String(p.year);
    var catRows = p.byCategory.filter(function (c) { return c.count > 0; }).map(function (c) {
      return '<tr><td>' + esc(taxLabel(c.key)) + '</td><td class="num">' + c.includedCount + ' / ' + c.count + '</td><td class="num">' + esc(money(c.includedAmount)) + '</td></tr>';
    }).join('');

    var cover = '<article class="paper">' +
      docKicker(t('doc.kickerPacket'), fmtDate(a.referenceDate)) +
      '<h1>' + esc(t('doc.coverTitle')) + '</h1>' +
      '<p class="doc-sub">' + esc(t('doc.coverSub')) + (hasSample ? ' · ' + esc(t('doc.sampleIncluded')) : '') + '</p>' +
      '<div class="field-grid">' +
        fieldBlock(t('doc.fieldTaxpayer'), state.cover.name) +
        fieldBlock(t('doc.fieldYear'), state.cover.year) +
        fieldBlock(t('doc.fieldCase'), state.cover.caseNo) +
        fieldBlock(t('doc.fieldPrepared'), '') +
      '</div>' +
      '<h2>' + esc(t('doc.coverPurposeTitle')) + '</h2>' +
      '<p>' + esc(t('doc.coverPurpose')) + '</p>' +
      '<h2>' + esc(t('doc.contentsHeading')) + '</h2>' +
      '<p>' + t('doc.contents', { n: p.counts.totalCount }) + '</p>' +
      '<h2>' + esc(t('doc.summaryHeading')) + '</h2>' +
      '<table>' +
        '<tr><td>' + esc(t('doc.sumPeriod')) + '</td><td class="num">' + esc(yearText) + '</td><td>' + esc(t('doc.grandCount')) + '</td><td class="num">' + p.counts.totalCount + '</td></tr>' +
        '<tr><td>' + esc(t('doc.grandIncludedCount')) + '</td><td class="num">' + p.counts.includedCount + '</td><td>' + esc(t('doc.grandNeedsReview')) + '</td><td class="num">' + p.counts.needsReviewCount + '</td></tr>' +
        '<tr><td>' + esc(t('doc.sumIncluded')) + '</td><td class="num"><b>' + esc(money(p.totals.includedAmount)) + '</b></td><td>' + esc(t('doc.grandDupWarn')) + '</td><td class="num">' + p.counts.duplicateWarnings + '</td></tr>' +
        '<tr><td>' + esc(t('doc.grandExcluded')) + '</td><td class="num">' + esc(money(p.totals.excludedAmount)) + '</td><td>' + esc(t('doc.grandRefund')) + '</td><td class="num">' + esc(money(p.totals.refundAmount)) + '</td></tr>' +
      '</table>' +
      '<h2>' + esc(t('doc.categoriesHeading')) + '</h2>' +
      '<table><thead><tr><th>' + esc(t('doc.tblCat')) + '</th><th class="num">' + esc(t('doc.sumIncluded')) + ' (in/total)</th><th class="num">' + esc(t('doc.sumAmt')) + '</th></tr></thead><tbody>' + (catRows || '<tr><td colspan="3">' + esc(t('doc.none')) + '</td></tr>') + '</tbody></table>' +
      '<h2>' + esc(t('doc.notesHeading')) + '</h2>' +
      '<div class="field-line" style="margin-top:10px"></div><div class="field-line" style="margin-top:18px"></div><div class="field-line" style="margin-top:18px"></div>' +
      '<h2>' + esc(t('doc.signatureHeading')) + '</h2>' +
      '<div class="signature-grid">' + fieldBlock(t('doc.sigTaxpayer'), '') + fieldBlock(t('doc.sigDate'), '') + fieldBlock(t('doc.sigCase'), '') + '</div>' +
      '<div class="doc-note">' + esc(t('doc.docNote')) + '</div>' +
      '<div class="page-foot"><span>' + esc(t('doc.pageFoot', { d: fmtDate(a.referenceDate) })) + '</span><span>' + esc(t('doc.grandHash')) + ': ' + esc(p.hash.value.slice(0, 16)) + '…</span></div>' +
    '</article>';

    var idxRows = p.rows.map(function (r) {
      return '<tr>' +
        '<td class="num">' + r.index + '</td>' +
        '<td>' + (r.date ? esc(fmtDate(r.date)) : '—') + '</td>' +
        '<td><span class="idx-merchant">' + esc(r.merchant || '—') + '</span><div class="idx-desc">' + esc(r.description || '') + (r.orderId ? ' · ' + esc(r.orderId) : '') + '</div>' + (r.flags.length ? '<div class="idx-desc">' + esc(r.flags.map(flagLabel).join(', ')) + '</div>' : '') + '</td>' +
        '<td class="num">' + (r.amount == null ? '—' : esc(money(r.amount))) + '</td>' +
        '<td>' + esc(taxLabel(r.taxCategory)) + '</td>' +
        '<td>' + esc(statusLabel(r.evidenceStatus)) + '</td>' +
        '<td>' + esc(r.memo || '') + '</td>' +
        '<td>' + (r.included ? '✓' : '—') + '</td>' +
      '</tr>';
    }).join('');

    var dupWarnRows = p.duplicateWarnings.map(function (d) {
      return '<tr><td>' + d.index + '</td><td>' + esc(d.date ? fmtDate(d.date) : '—') + '</td><td>' + esc(d.merchant) + '</td><td class="num">' + esc(money(d.amount)) + '</td><td>' + esc(statusLabel(d.evidenceStatus)) + '</td></tr>';
    }).join('');
    var reviewRows = p.needsReview.map(function (d) {
      return '<tr><td>' + d.index + '</td><td>' + esc(d.date ? fmtDate(d.date) : '—') + '</td><td>' + esc(d.merchant) + '</td><td class="num">' + (d.amount == null ? '—' : esc(money(d.amount))) + '</td><td>' + esc(d.reasons.join(', ')) + '</td></tr>';
    }).join('');

    var index = '<article class="paper">' +
      docKicker(t('doc.kickerIndex'), yearText) +
      '<h1>' + esc(t('doc.indexTitle')) + '</h1>' +
      '<p class="doc-sub">' + esc(t('doc.indexSub', { y: yearText, n: p.counts.totalCount, inc: p.counts.includedCount, amt: money(p.totals.includedAmount) })) + '</p>' +
      '<table><thead><tr><th class="num">' + esc(t('doc.tblNo')) + '</th><th>' + esc(t('doc.tblDate')) + '</th><th>' + esc(t('doc.tblMerchant')) + '</th><th class="num">' + esc(t('doc.tblAmount')) + '</th><th>' + esc(t('doc.tblCat')) + '</th><th>' + esc(t('doc.tblStatus')) + '</th><th>' + esc(t('doc.tblMemo')) + '</th><th>' + esc(t('tax.colIncluded')) + '</th></tr></thead><tbody>' + idxRows + '</tbody></table>' +
      '<table class="totals"><tr class="grand"><td>' + esc(t('doc.grandIncluded')) + '</td><td class="num">' + esc(money(p.totals.includedAmount)) + '</td></tr>' +
        '<tr><td>' + esc(t('doc.grandExcluded')) + '</td><td class="num">' + esc(money(p.totals.excludedAmount)) + '</td></tr>' +
        '<tr><td>' + esc(t('doc.grandRefund')) + '</td><td class="num">' + esc(money(p.totals.refundAmount)) + '</td></tr></table>' +
      (p.duplicateWarnings.length ? '<h2>' + esc(t('doc.warnDup')) + ' (' + p.duplicateWarnings.length + ')</h2><table><thead><tr><th class="num">' + esc(t('doc.tblNo')) + '</th><th>' + esc(t('doc.tblDate')) + '</th><th>' + esc(t('doc.tblMerchant')) + '</th><th class="num">' + esc(t('doc.tblAmount')) + '</th><th>' + esc(t('doc.tblStatus')) + '</th></tr></thead><tbody>' + dupWarnRows + '</tbody></table>' : '') +
      (p.needsReview.length ? '<h2>' + esc(t('doc.warnReview')) + ' (' + p.needsReview.length + ')</h2><table><thead><tr><th class="num">' + esc(t('doc.tblNo')) + '</th><th>' + esc(t('doc.tblDate')) + '</th><th>' + esc(t('doc.tblMerchant')) + '</th><th class="num">' + esc(t('doc.tblAmount')) + '</th><th>' + esc(t('doc.reason')) + '</th></tr></thead><tbody>' + reviewRows + '</tbody></table>' : '<p style="margin-top:10px">' + esc(t('doc.warnReview')) + ': ' + esc(t('doc.none')) + ' · ' + esc(t('doc.warnDup')) + ': ' + esc(t('doc.none')) + '</p>') +
      '<div class="doc-note">' + esc(t('doc.docNote')) + '<br>' + esc(t('doc.grandHash')) + ' (SHA-256): ' + esc(p.hash.value) + '</div>' +
      '<div class="page-foot"><span>' + esc(t('doc.pageFoot', { d: fmtDate(a.referenceDate) })) + '</span><span>' + esc(t('doc.pageOf', { a: 2, b: 2 })) + '</span></div>' +
    '</article>';

    return cover + index;
  }

  function openPacketPreview() {
    var p = currentPacket();
    if (!p) return;
    state.lastPacket = p;
    var body = $('#previewBody');
    if (body) body.innerHTML = buildPacketDocs(p);
    openModal('previewModal');
  }

  function doPrint(html) {
    var area = $('#printArea');
    if (!area) return;
    area.innerHTML = html;
    try { window.print(); } catch (e) { /* ignore */ }
  }

  function printSummary(year) {
    if (!state.analysis) return;
    doPrint(buildSummaryDoc(year || state.filters.year || 'all'));
    toast(t('toast.printed'));
  }

  function printPacket() {
    var p = currentPacket();
    if (!p) return;
    doPrint(buildPacketDocs(p));
    toast(t('toast.printed'));
  }

  // ---------------------------------------------------------------------------
  // Event handling
  // ---------------------------------------------------------------------------
  document.addEventListener('click', function (ev) {
    var el = ev.target.closest ? ev.target.closest('[data-tab],[data-lang],[data-jump],[data-action],[data-close-modal]') : null;
    if (!el) return;

    if (el.hasAttribute('data-close-modal')) {
      var modal = el.closest('.modal');
      if (modal) modal.hidden = true;
      return;
    }
    var tab = el.getAttribute('data-tab');
    if (tab) { setTab(tab); return; }
    var lang = el.getAttribute('data-lang');
    if (lang) {
      state.lang = lang;
      safeSet(LS.lang, lang);
      render();
      if (state.lastPacket && !$('#previewModal').hidden) {
        var p = currentPacket();
        if (p) $('#previewBody').innerHTML = buildPacketDocs(p);
      }
      return;
    }
    var jump = el.getAttribute('data-jump');
    if (jump) { setTab(jump); return; }
    var action = el.getAttribute('data-action');
    if (!action) return;

    switch (action) {
      case 'load-sample': loadSample(); break;
      case 'open-import': openImport(el.getAttribute('data-import') || 'sample'); break;
      case 'import-tab': setImportTab(el.getAttribute('data-import-tab')); break;
      case 'browse-files': { var fi = $('#fileInput'); if (fi) fi.click(); break; }
      case 'paste-example': { var ta = $('#pasteInput'); if (ta) ta.value = PASTE_EXAMPLE; break; }
      case 'paste-parse': parsePaste(); break;
      case 'filter-year': state.filters.year = el.getAttribute('data-value'); rerenderKeep(); break;
      case 'filter-cat': state.filters.category = el.getAttribute('data-value'); rerenderKeep(); break;
      case 'filter-flag': state.filters.flag = el.getAttribute('data-value'); rerenderKeep(); break;
      case 'open-year': state.filters.year = el.getAttribute('data-year'); state.filters.category = 'all'; state.filters.flag = 'all'; state.filters.query = ''; setTab('receipts'); break;
      case 'export-csv': exportCSV(el.getAttribute('data-year')); break;
      case 'export-json': exportAuditJSON(); break;
      case 'export-tax-csv': exportTaxCSV(); break;
      case 'export-tax-json': exportTaxJSON(); break;
      case 'preview-packet': openPacketPreview(); break;
      case 'print-packet': printPacket(); break;
      case 'print-summary': printSummary(el.getAttribute('data-year')); break;
      case 'reset-tas': {
        if (window.confirm && !window.confirm(t('tas.resetConfirm'))) break;
        state.tas = E.defaultTasState();
        saveTas();
        rerenderKeep();
        toast(t('toast.tasReset'));
        break;
      }
      default: break;
    }
  });

  document.addEventListener('change', function (ev) {
    var el = ev.target;
    if (!el || !el.matches) return;
    if (el.id === 'taxYearSelect') {
      state.taxYear = el.value;
      state.taxYearAuto = false;
      rerenderKeep();
      return;
    }
    if (el.matches('[data-tax-id][data-field]')) {
      var id = el.getAttribute('data-tax-id');
      var field = el.getAttribute('data-field');
      var cur = Object.assign({}, state.overrides[id] || {});
      if (field === 'memo') {
        if (el.value.trim()) cur.memo = el.value.trim(); else delete cur.memo;
      } else {
        cur[field] = el.value;
      }
      state.overrides[id] = cur;
      saveOverrides();
      rerenderKeep();
      return;
    }
    if (el.matches('[data-tas-id]')) {
      state.tas = E.toggleTasItem(state.tas, el.getAttribute('data-tas-id'));
      saveTas();
      rerenderKeep();
      return;
    }
    if (el.id === 'fileInput') {
      handleFiles(el.files);
      el.value = '';
      return;
    }
  });

  document.addEventListener('input', function (ev) {
    var el = ev.target;
    if (!el) return;
    if (el.id === 'searchInput') {
      state.filters.query = el.value;
      rerenderKeep();
      var s = document.getElementById('searchInput');
      if (s) { s.focus(); var v = s.value; s.value = ''; s.value = v; }
      return;
    }
    if (el.matches && el.matches('[data-cover]')) {
      state.cover[el.getAttribute('data-cover')] = el.value;
    }
  });

  // drag & drop (anywhere)
  var dragDepth = 0;
  window.addEventListener('dragenter', function (ev) {
    if (!ev.dataTransfer || Array.prototype.indexOf.call(ev.dataTransfer.types || [], 'Files') === -1) return;
    ev.preventDefault();
    dragDepth++;
    var ov = $('#dropOverlay');
    if (ov) ov.hidden = false;
  });
  window.addEventListener('dragover', function (ev) {
    if (!ev.dataTransfer || Array.prototype.indexOf.call(ev.dataTransfer.types || [], 'Files') === -1) return;
    ev.preventDefault();
  });
  window.addEventListener('dragleave', function (ev) {
    if (!ev.dataTransfer) return;
    dragDepth = Math.max(0, dragDepth - 1);
    if (dragDepth === 0) { var ov = $('#dropOverlay'); if (ov) ov.hidden = true; }
  });
  window.addEventListener('drop', function (ev) {
    if (!ev.dataTransfer || !ev.dataTransfer.files || !ev.dataTransfer.files.length) return;
    ev.preventDefault();
    dragDepth = 0;
    var ov = $('#dropOverlay');
    if (ov) ov.hidden = true;
    handleFiles(ev.dataTransfer.files);
  });

  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape') {
      var open = $$('.modal').filter(function (m) { return !m.hidden; });
      if (open.length) { open.forEach(function (m) { m.hidden = true; }); return; }
    }
    if ((ev.ctrlKey || ev.metaKey) && ev.key === 'Enter' && ev.target && ev.target.id === 'pasteInput') {
      ev.preventDefault();
      parsePaste();
    }
  });

  // dropzone keyboard
  document.addEventListener('keydown', function (ev) {
    if ((ev.key === 'Enter' || ev.key === ' ') && ev.target && ev.target.id === 'dropzone') {
      ev.preventDefault();
      var fi = $('#fileInput');
      if (fi) fi.click();
    }
  });

  // ---------------------------------------------------------------------------
  // Boot
  // ---------------------------------------------------------------------------
  function boot() {
    applyStaticI18n();
    recompute();
    render();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  // expose a tiny read-only hook for automated verification
  window.__rl = {
    getState: function () { return state; },
    currentPacket: currentPacket,
    switchTab: setTab
  };
})();
