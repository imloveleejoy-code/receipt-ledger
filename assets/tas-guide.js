/* TAS · Tax correction procedure guide — content data (EN/KO/ZH/HI/FR/ES)
 * Facts verified against irs.gov / taxpayeradvocate.irs.gov on 2026-12-24.
 * General information only — not tax, legal, or accounting advice. */
(function (root) {
  root.TAS_GUIDE = {
  "verifiedAt": "2026-12-24",
  "steps": [
    {
      "id": "step1",
      "num": 1,
      "title": {
        "ko": "문제 진단 & IRS Transcript 확인",
        "en": "Diagnose the issue & pull IRS transcripts",
        "zh": "问题诊断与 IRS Transcript 查询",
        "hi": "समस्या की पहचान और IRS Transcript निकालें",
        "fr": "Diagnostiquer le problème et obtenir les transcriptions de l’IRS",
        "es": "Diagnosticar el problema y obtener las transcripciones del IRS"
      },
      "intro": {
        "ko": "먼저 “내가 제출한 신고서에는 뭐라고 적었는지”, “IRS 장부에는 어떻게 잡혀 있는지”를 나란히 놓고 차이를 확인하세요. Transcript는 무료입니다.",
        "en": "Start by lining up what you filed against what the IRS has on record. Transcripts are free.",
        "zh": "先把“我申报时写了什么”和“IRS 记录里怎么记的”并排对照，找出差异。Transcript 免费。",
        "hi": "सबसे पहले “मैंने जो दाख़िल किया” और “IRS के रिकॉर्ड में क्या है” को साथ रखकर अंतर देखें। Transcript मुफ़्त हैं।",
        "fr": "Commencez par comparer ce que vous avez déclaré à ce que l’IRS a enregistré. Les transcriptions sont gratuites.",
        "es": "Empieza comparando lo que declaraste con lo que el IRS tiene registrado. Las transcripciones son gratuitas."
      },
      "items": [
        {
          "id": "s1-1",
          "text": {
            "ko": "IRS 개인 온라인 계정(Individual Online Account)에 가입·로그인해 Transcript를 무료로 열람·인쇄·다운로드한다.",
            "en": "Sign in to your IRS Individual Online Account to view, print, or download transcripts for free.",
            "zh": "登录 IRS 个人在线账户（Individual Online Account），免费查看、打印或下载 Transcript。",
            "hi": "IRS व्यक्तिगत ऑनलाइन खाते (Individual Online Account) में साइन इन करके Transcript मुफ़्त में देखें, प्रिंट करें या डाउनलोड करें।",
            "fr": "Connectez-vous à votre compte en ligne individuel de l’IRS (Individual Online Account) pour consulter, imprimer ou télécharger gratuitement vos transcriptions.",
            "es": "Inicia sesión en tu cuenta en línea individual del IRS (Individual Online Account) para ver, imprimir o descargar transcripciones gratis."
          }
        },
        {
          "id": "s1-2",
          "text": {
            "ko": "Tax Return Transcript(신고서 원본 내용)를 받아 제출했던 신고서 사본과 줄별로 대조한다. 원본 제출 이후 변경은 반영되지 않으며, 현재·직전 3개 과세연도까지 제공된다.",
            "en": "Compare the Tax Return Transcript (line items from your original return) with the copy you filed. It does not show later changes and covers the current and three prior tax years.",
            "zh": "取得 Tax Return Transcript（申报表原文内容），与自己留存的申报表副本逐行对照。原始申报之后的变更不会反映在其中，涵盖当前及前 3 个纳税年度。",
            "hi": "Tax Return Transcript (दाख़िल की गई रिटर्न की मूल पंक्तियाँ) लेकर अपनी रखी हुई प्रति से पंक्ति-दर-पंक्ति मिलाएँ। इसमें दाख़िला के बाद के बदलाव नहीं दिखते और यह वर्तमान व पिछले 3 कर वर्षों तक मिलता है।",
            "fr": "Comparez la Tax Return Transcript (lignes de votre déclaration d’origine) avec la copie que vous avez déposée, ligne par ligne. Elle ne montre pas les modifications ultérieures et couvre l’année en cours et les trois années précédentes.",
            "es": "Compara la Tax Return Transcript (las líneas de tu declaración original) con la copia que presentaste, línea por línea. No refleja cambios posteriores y cubre el año en curso y los tres años fiscales anteriores."
          }
        },
        {
          "id": "s1-3",
          "text": {
            "ko": "Tax Account Transcript(계정 기록)에서 IRS가 사후에 조정한 내용·납부·잔액·통지 내역을 확인한다. 온라인은 현재·직전 9개 과세연도, 우편·전화는 현재·직전 3개 과세연도까지.",
            "en": "Check the Tax Account Transcript for changes made after filing, payments, balances, and notices. Online covers the current and nine prior years; mail/phone covers the current and three prior years.",
            "zh": "在 Tax Account Transcript（账户记录）中查看 IRS 事后调整、缴款、余额和通知记录。在线可查当前及前 9 个纳税年度，邮寄或电话为当前及前 3 个纳税年度。",
            "hi": "Tax Account Transcript (खाता रिकॉर्ड) में IRS द्वारा बाद में किए गए बदलाव, भुगतान, बकाया और नोटिस की जानकारी देखें। ऑनलाइन वर्तमान व पिछले 9 कर वर्ष, डाक/फ़ोन से वर्तमान व पिछले 3 कर वर्ष।",
            "fr": "Consultez la Tax Account Transcript pour les ajustements faits après le dépôt, les paiements, les soldes et les avis. En ligne : année en cours et neuf années précédentes ; par courrier/téléphone : année en cours et trois années précédentes.",
            "es": "Revisa la Tax Account Transcript para ver ajustes hechos después de declarar, pagos, saldos y avisos. En línea cubre el año en curso y los nueve anteriores; por correo o teléfono, el año en curso y los tres anteriores."
          }
        },
        {
          "id": "s1-4",
          "text": {
            "ko": "Wage and Income Transcript로 W-2·1098·1099·5498 등 정보신고서를 실제 수령 서류와 맞춰 본다. IRS에 제출되지 않은 정보신고서는 표시되지 않을 수 있다(현재·직전 9개 과세연도).",
            "en": "Use the Wage and Income Transcript to match Forms W-2, 1098, 1099, and 5498 against what you actually received. It only shows information returns filed with the IRS (current and nine prior years).",
            "zh": "用 Wage and Income Transcript 把 W-2、1098、1099、5498 等信息申报表与实际收到的文件核对。未提交给 IRS 的信息申报表可能不会显示（当前及前 9 个纳税年度）。",
            "hi": "Wage and Income Transcript से W-2, 1098, 1099, 5498 जैसी सूचना-रिटर्न आपको मिली असली दस्तावेज़ों से मिलाएँ। IRS को न दी गई सूचना-रिटर्न दिख नहीं सकतीं (वर्तमान व पिछले 9 कर वर्ष)।",
            "fr": "Utilisez la Wage and Income Transcript pour confronter les formulaires W-2, 1098, 1099 et 5498 aux documents réellement reçus. Elle ne montre que les déclarations d’information déposées auprès de l’IRS (année en cours et neuf précédentes).",
            "es": "Usa la Wage and Income Transcript para comparar los Formularios W-2, 1098, 1099 y 5498 con lo que realmente recibiste. Solo muestra declaraciones informativas presentadas al IRS (año en curso y nueve anteriores)."
          }
        },
        {
          "id": "s1-5",
          "text": {
            "ko": "온라인 가입이 어려우면 Get Transcript by Mail 또는 자동전화 800-908-9946(우편 5~10일 소요), 또는 Form 4506-T로 요청한다. 신고서 자체의 사본이 필요하면 Form 4506을 제출한다.",
            "en": "If you cannot register online, use Get Transcript by Mail, the automated phone service at 800-908-9946 (5–10 days by mail), or Form 4506-T. For a photocopy of the return itself, submit Form 4506.",
            "zh": "若无法在线注册，可用 Get Transcript by Mail、自动电话 800-908-9946（邮寄约 5–10 天）或 Form 4506-T 申请。需要申报表本身的复印件时提交 Form 4506。",
            "hi": "ऑनलाइन पंजीकरण कठिन हो तो Get Transcript by Mail, ऑटोमेटेड फ़ोन 800-908-9946 (डाक से 5–10 दिन), या Form 4506-T का उपयोग करें। रिटर्न की प्रतिलिपि ही चाहिए तो Form 4506 जमा करें।",
            "fr": "Si l’inscription en ligne est difficile, utilisez Get Transcript by Mail, le service téléphonique automatisé 800-908-9946 (5–10 jours par courrier) ou le Form 4506-T. Pour une photocopie de la déclaration elle-même, déposez le Form 4506.",
            "es": "Si no puedes registrarte en línea, usa Get Transcript by Mail, el servicio telefónico automatizado 800-908-9946 (5–10 días por correo) o el Form 4506-T. Para una fotocopia de la declaración en sí, presenta el Form 4506."
          }
        },
        {
          "id": "s1-6",
          "text": {
            "ko": "차이가 있는 항목(누락 소득, 빠진 비용·공제, 잘못된 신고 상태 등)을 날짜·금액·근거 서류와 함께 메모한다. Transcript는 일부 개인정보가 가려져 발송된다.",
            "en": "Write down each discrepancy (missing income, missed expenses or deductions, wrong filing status) with dates, amounts, and supporting documents. Transcripts partially mask personally identifiable information.",
            "zh": "把有差异的项目（漏报收入、遗漏费用或扣除、申报身份错误等）连同日期、金额和依据文件一起记下来。Transcript 会遮盖部分个人身份信息。",
            "hi": "जहाँ अंतर है (छूटी आय, छूटे खर्च/कटौती, गलत फ़ाइलिंग स्थिति आदि), उन्हें तारीख़, राशि और सहायक दस्तावेज़ों के साथ नोट करें। Transcript में कुछ व्यक्तिगत जानकारी छिपाकर भेजी जाती है।",
            "fr": "Notez chaque écart (revenu omis, dépenses ou déductions manquées, statut de déclaration erroné) avec dates, montants et justificatifs. Les transcriptions masquent partiellement les données personnelles.",
            "es": "Anota cada discrepancia (ingreso omitido, gastos o deducciones no incluidos, estado de declaración incorrecto) con fechas, importes y documentos de respaldo. Las transcripciones ocultan parcialmente datos personales."
          }
        }
      ],
      "note": {
        "ko": "IRS는 이메일·문자·SNS로 먼저 연락해 개인정보를 요구하지 않습니다. 의심스러운 연락은 피싱으로 신고하세요.",
        "en": "The IRS does not initiate contact by email, text, or social media to request personal information. Report suspected phishing.",
        "zh": "IRS 不会通过电子邮件、短信或社交媒体先联系您索取个人信息。可疑联系请按钓鱼举报。",
        "hi": "IRS व्यक्तिगत जानकारी माँगने के लिए पहले ईमेल, टेक्स्ट या सोशल मीडिया से संपर्क नहीं करता। संदिग्ध संपर्क को फ़िशिंग के रूप में रिपोर्ट करें।",
        "fr": "L’IRS ne prend pas l’initiative de vous contacter par e-mail, SMS ou réseaux sociaux pour demander des informations personnelles. Signalez tout contact suspect comme hameçonnage.",
        "es": "El IRS no inicia el contacto por correo electrónico, mensaje de texto o redes sociales para pedir información personal. Denuncia los contactos sospechosos como phishing."
      },
      "links": [
        {
          "label": {
            "ko": "IRS 개인 온라인 계정",
            "en": "IRS Individual Online Account",
            "zh": "IRS 个人在线账户",
            "hi": "IRS Individual Online Account",
            "fr": "Compte en ligne individuel de l’IRS",
            "es": "Cuenta en línea individual del IRS"
          },
          "url": "https://www.irs.gov/payments/online-account-for-individuals"
        },
        {
          "label": {
            "ko": "Transcript 받는 방법",
            "en": "Get your tax records and transcripts",
            "zh": "如何获取报税记录与 Transcript",
            "hi": "टैक्स रिकॉर्ड और Transcript कैसे पाएँ",
            "fr": "Obtenir vos dossiers et transcriptions fiscales",
            "es": "Cómo obtener tus registros y transcripciones"
          },
          "url": "https://www.irs.gov/individuals/get-transcript"
        },
        {
          "label": {
            "ko": "Transcript 종류별 안내",
            "en": "Transcript types & ways to order",
            "zh": "Transcript 种类与申请方式",
            "hi": "Transcript के प्रकार और मँगाने के तरीके",
            "fr": "Types de transcriptions et façons de les commander",
            "es": "Tipos de transcripciones y cómo solicitarlas"
          },
          "url": "https://www.irs.gov/individuals/transcript-types-for-individuals-and-ways-to-order-them"
        },
        {
          "label": {
            "ko": "Form 4506-T 안내",
            "en": "About Form 4506-T",
            "zh": "Form 4506-T 说明",
            "hi": "Form 4506-T के बारे में",
            "fr": "À propos du Form 4506-T",
            "es": "Acerca del Form 4506-T"
          },
          "url": "https://www.irs.gov/forms-pubs/about-form-4506-t"
        }
      ]
    },
    {
      "id": "step2",
      "num": 2,
      "title": {
        "ko": "세금 정정 신고 — Form 1040-X",
        "en": "Amend the return — Form 1040-X",
        "zh": "更正申报 — Form 1040-X",
        "hi": "रिटर्न सुधारें — Form 1040-X",
        "fr": "Rectifier la déclaration — Form 1040-X",
        "es": "Corregir la declaración — Form 1040-X"
      },
      "intro": {
        "ko": "신고 상태·소득·공제·세액공제·세액이 달라졌다면 Form 1040-X, Amended U.S. Individual Income Tax Return으로 정정합니다. IRS가 단순 오류를 스스로 바로잡는 경우에는 수정 신고가 필요 없을 수 있습니다.",
        "en": "File Form 1040-X, Amended U.S. Individual Income Tax Return, if filing status, income, deductions, credits, or tax liability changed. The IRS may correct certain simple errors itself, so an amendment is not always required.",
        "zh": "如果申报身份、收入、扣除、税额抵免或税额发生变化，就用 Form 1040-X（Amended U.S. Individual Income Tax Return）更正。IRS 能自行纠正的简单错误，可能无需更正申报。",
        "hi": "फ़ाइलिंग स्थिति, आय, कटौती, क्रेडिट या कर दायित्व बदला हो तो Form 1040-X (Amended U.S. Individual Income Tax Return) से सुधार करें। IRS कुछ सरल गलतियाँ स्वयं ठीक कर सकता है, इसलिए हर बार सुधार ज़रूरी नहीं।",
        "fr": "Déposez le Form 1040-X (Amended U.S. Individual Income Tax Return) si le statut de déclaration, le revenu, les déductions, les crédits ou l’impôt dû ont changé. L’IRS peut corriger lui-même certaines erreurs simples ; une rectification n’est donc pas toujours nécessaire.",
        "es": "Presenta el Form 1040-X (Amended U.S. Individual Income Tax Return) si cambió tu estado de declaración, ingreso, deducciones, créditos o impuesto a pagar. El IRS puede corregir por sí mismo ciertos errores simples, así que no siempre hace falta enmendar."
      },
      "items": [
        {
          "id": "s2-1",
          "text": {
            "ko": "정정 대상인지 판단: 신고 상태·소득·공제·세액공제·세액의 변경이 있으면 1040-X 대상. IRS가 처리하는 단순 오류(예: 산술 오류)는 수정 없이 IRS가 조정할 수 있다.",
            "en": "Decide whether to amend: a change in filing status, income, deductions, credits, or tax liability calls for Form 1040-X. The IRS may correct some simple errors without an amendment.",
            "zh": "判断是否属于更正范围：申报身份、收入、扣除、税额抵免或税额有任何变更即需提交 1040-X。IRS 可自行处理的简单错误（如算术错误）无需更正。",
            "hi": "तय करें कि सुधार चाहिए या नहीं: फ़ाइलिंग स्थिति, आय, कटौती, क्रेडिट या कर दायित्व में बदलाव हो तो Form 1040-X। IRS कुछ सरल गलतियाँ (जैसे गणितीय) बिना सुधार के ठीक कर सकता है।",
            "fr": "Déterminer s’il faut rectifier : tout changement de statut de déclaration, de revenu, de déduction, de crédit ou d’impôt dû appelle un Form 1040-X. L’IRS peut corriger certaines erreurs simples (ex. arithmétiques) sans rectification.",
            "es": "Decide si debes enmendar: un cambio en estado de declaración, ingreso, deducciones, créditos o impuesto exige Form 1040-X. El IRS puede corregir algunos errores simples (p. ej., aritméticos) sin enmienda."
          }
        },
        {
          "id": "s2-2",
          "text": {
            "ko": "환급 청구 기한 확인: 원래 신고서를 제출한 날부터 3년 이내 또는 세금을 납부한 날부터 2년 이내 중 늦은 날까지. 기한 전에 제출한 신고서는 정상 제출기한에 제출한 것으로 간주한다.",
            "en": "Check the refund deadline: within 3 years after filing the original return or 2 years after paying the tax, whichever is later. Returns filed early are treated as filed on the due date.",
            "zh": "确认退税申领期限：自提交原始申报表之日起 3 年内，或自缴纳税款之日起 2 年内，以较晚者为准。提前提交的申报表视为在正常截止日提交。",
            "hi": "रिफ़ंड की समय-सीमा देखें: मूल रिटर्न दाख़िल करने के 3 वर्ष के भीतर या कर भुगतान के 2 वर्ष के भीतर, जो बाद में हो। समय से पहले दाख़िल रिटर्न नियत तारीख़ पर दाख़िल मानी जाती है।",
            "fr": "Vérifier le délai de remboursement : dans les 3 ans suivant le dépôt de la déclaration d’origine ou les 2 ans suivant le paiement de l’impôt, le plus tardif des deux. Une déclaration déposée en avance est réputée déposée à l’échéance.",
            "es": "Revisa el plazo de reembolso: dentro de 3 años tras presentar la declaración original o 2 años tras pagar el impuesto, lo que sea más tarde. Las declaraciones presentadas antes de tiempo se consideran presentadas en la fecha límite."
          }
        },
        {
          "id": "s2-3",
          "text": {
            "ko": "전자 제출(e-file): 현재 또는 직전 2개 과세연도만 세무 소프트웨어로 전자 제출 가능. 과세연도당 최대 3건까지. 그보다 오래된 연도이거나 올해 종이로 제출한 원본을 정정할 때는 종이 제출.",
            "en": "E-file: you can amend electronically for the current or two prior tax periods using tax software, up to three amended returns per tax year. Older years, or a return originally filed on paper this processing year, must be filed on paper.",
            "zh": "电子提交（e-file）：仅当前或之前 2 个纳税年度可用报税软件电子提交，每个纳税年度最多 3 份。更早年度，或本年度纸质提交的原件更正，须纸质提交。",
            "hi": "ई-फ़ाइल: वर्तमान या पिछले 2 कर वर्षों के लिए टैक्स सॉफ़्टवेयर से इलेक्ट्रॉनिक सुधार संभव; प्रति कर वर्ष अधिकतम 3 सुधारित रिटर्न। उससे पुराने वर्ष या इस वर्ष कागज़ पर दाख़िल मूल रिटर्न के सुधार कागज़ से जमा करें।",
            "fr": "Dépôt électronique (e-file) : rectification possible par logiciel pour l’année en cours ou les deux années précédentes, jusqu’à trois déclarations rectificatives par année fiscale. Les années plus anciennes, ou une déclaration d’origine déposée sur papier cette année, doivent être envoyées sur papier.",
            "es": "Presentación electrónica (e-file): puedes enmendar electrónicamente el año en curso o los dos periodos fiscales anteriores con software, hasta tres declaraciones enmendadas por año fiscal. Los años más antiguos, o una declaración original presentada en papel este año, deben enviarse en papel."
          }
        },
        {
          "id": "s2-4",
          "text": {
            "ko": "종이 제출: Form 1040-X PDF와 Instructions를 내려받아 작성하고, 안내에 적힌 거주 주(州)별 주소로 발송한다. 사본을 보관하고 인증우편 등 추적 가능한 방법을 권장한다.",
            "en": "Paper filing: complete Form 1040-X and its instructions, then mail it to the address listed for your state in the instructions. Keep a copy and use trackable mail (e.g., certified mail).",
            "zh": "纸质提交：下载并填写 Form 1040-X PDF 及 Instructions，寄往说明中列出的所在州地址。请保留副本，建议使用挂号信等可追踪方式。",
            "hi": "कागज़ से दाख़िला: Form 1040-X PDF और Instructions भरें और निर्देशों में आपके राज्य के लिए दिए पते पर भेजें। प्रति रखें और सर्टिफ़ाइड मेल जैसी ट्रैक करने योग्य विधि अपनाएँ।",
            "fr": "Dépôt papier : remplissez le Form 1040-X PDF et ses instructions, puis envoyez-le à l’adresse indiquée pour votre État dans les instructions. Gardez une copie et utilisez un envoi suivi (ex. recommandé).",
            "es": "En papel: completa el Form 1040-X PDF y sus instrucciones y envíalo a la dirección indicada para tu estado en las instrucciones. Conserva una copia y usa correo con seguimiento (p. ej., certificado)."
          }
        },
        {
          "id": "s2-5",
          "text": {
            "ko": "원 신고서처럼 필요한 모든 서식·부속서류를 첨부한다(예: Schedule C, 수정된 1099, 영수증 색인표). 전자 제출 시 Form 8879 재서명이 필요하다.",
            "en": "Attach all necessary forms and schedules as if it were the original filing (e.g., Schedule C, corrected 1099s, a receipt index sheet). E-filing requires a new Form 8879 each time.",
            "zh": "像原始申报一样附上所有必需的表单和附表（如 Schedule C、更正后的 1099、收据索引表）。电子提交时需重新签署 Form 8879。",
            "hi": "मूल रिटर्न की तरह सभी ज़रूरी फ़ॉर्म व अनुलग्नक लगाएँ (जैसे Schedule C, सुधरे 1099, रसीद सूची पत्र)। ई-फ़ाइल पर हर बार नए Form 8879 के हस्ताक्षर चाहिए।",
            "fr": "Joignez tous les formulaires et annexes nécessaires comme pour la déclaration d’origine (ex. Schedule C, 1099 corrigés, feuille d’index des reçus). L’e-file exige une nouvelle signature Form 8879 à chaque fois.",
            "es": "Adjunta todos los formularios y anexos necesarios como si fuera la declaración original (p. ej., Schedule C, 1099 corregidos, hoja de índice de recibos). La presentación electrónica exige firmar un Form 8879 nuevo cada vez."
          }
        },
        {
          "id": "s2-6",
          "text": {
            "ko": "추가 납부할 세액이 있으면 해당 연도 신고 기한(연장 제외)까지 납부해 벌금·이자를 줄인다. 1040-X에는 이자·벌금을 직접 적지 않는다(IRS가 조정).",
            "en": "If you owe more, pay by that year’s filing due date (without extensions) to avoid penalties and interest. Do not add interest or penalties on Form 1040-X; the IRS adjusts them.",
            "zh": "如有额外应缴税款，请在该年度申报截止日（不含延期）前缴纳，以减少罚款和利息。不要在 1040-X 上自行填写利息或罚款（由 IRS 调整）。",
            "hi": "अतिरिक्त कर देना हो तो उस वर्ष की नियत तारीख़ (एक्सटेंशन के बिना) तक भुगतान करें ताकि जुर्माना व ब्याज कम हो। 1040-X पर ब्याज/जुर्माना स्वयं न लिखें (IRS समायोजित करता है)।",
            "fr": "Si vous devez payer davantage, payez avant l’échéance de déclaration de cette année (sans prolongation) pour réduire pénalités et intérêts. N’ajoutez ni intérêts ni pénalités sur le Form 1040-X ; l’IRS les ajuste.",
            "es": "Si debes más, paga antes de la fecha límite de declaración de ese año (sin prórroga) para reducir multas e intereses. No sumes intereses ni multas en el Form 1040-X; el IRS los ajusta."
          }
        },
        {
          "id": "s2-7",
          "text": {
            "ko": "처리는 보통 8~12주, 일부는 최대 16주. 제출 3주 후부터 “Where’s My Amended Return?” 또는 866-464-2050으로 상태를 확인한다(현재·직전 3개 과세연도).",
            "en": "Processing generally takes 8–12 weeks, sometimes up to 16 weeks. Starting 3 weeks after filing, check “Where’s My Amended Return?” or call 866-464-2050 (current and up to three prior tax years).",
            "zh": "处理通常需 8–12 周，部分最长 16 周。提交 3 周后可用“Where’s My Amended Return?”或致电 866-464-2050 查询状态（当前及前 3 个纳税年度）。",
            "hi": "प्रोसेसिंग में सामान्यतः 8–12 सप्ताह, कुछ मामलों में 16 सप्ताह तक। दाख़िला के 3 सप्ताह बाद “Where’s My Amended Return?” या 866-464-2050 पर स्थिति देखें (वर्तमान व पिछले 3 कर वर्ष)।",
            "fr": "Le traitement prend généralement 8 à 12 semaines, parfois jusqu’à 16 semaines. À partir de 3 semaines après le dépôt, vérifiez « Where’s My Amended Return? » ou appelez le 866-464-2050 (année en cours et jusqu’à trois années précédentes).",
            "es": "El procesamiento suele tardar 8–12 semanas, a veces hasta 16. A partir de 3 semanas después de presentar, consulta «Where’s My Amended Return?» o llama al 866-464-2050 (año en curso y hasta tres años anteriores)."
          }
        },
        {
          "id": "s2-8",
          "text": {
            "ko": "연방 수정이 주(州) 세금에 영향을 줄 수 있으므로 해당 주 세무 당국에도 수정 절차를 확인한다.",
            "en": "A federal change may affect your state return — check your state tax agency’s amendment procedure.",
            "zh": "联邦更正可能影响州税，请同时查看所在州税务部门的更正流程。",
            "hi": "संघीय सुधार राज्य कर को प्रभावित कर सकता है — अपने राज्य कर विभाग की सुधार प्रक्रिया भी देखें।",
            "fr": "Une rectification fédérale peut affecter votre impôt d’État : vérifiez aussi la procédure de rectification de votre administration fiscale d’État.",
            "es": "Una corrección federal puede afectar el impuesto estatal: revisa también el procedimiento de enmienda de tu agencia tributaria estatal."
          }
        }
      ],
      "links": [
        {
          "label": {
            "ko": "Form 1040-X 안내·PDF",
            "en": "About Form 1040-X (PDF)",
            "zh": "Form 1040-X 说明与 PDF",
            "hi": "Form 1040-X के बारे में (PDF)",
            "fr": "À propos du Form 1040-X (PDF)",
            "es": "Acerca del Form 1040-X (PDF)"
          },
          "url": "https://www.irs.gov/forms-pubs/about-form-1040x"
        },
        {
          "label": {
            "ko": "Form 1040-X 작성 안내(Instructions)",
            "en": "Instructions for Form 1040-X",
            "zh": "Form 1040-X 填写说明（Instructions）",
            "hi": "Form 1040-X निर्देश (Instructions)",
            "fr": "Instructions du Form 1040-X",
            "es": "Instrucciones del Form 1040-X"
          },
          "url": "https://www.irs.gov/instructions/i1040x"
        },
        {
          "label": {
            "ko": "Topic 308 — 수정 신고",
            "en": "Topic No. 308 — Amended returns",
            "zh": "Topic 308 — 更正申报",
            "hi": "Topic 308 — सुधारित रिटर्न",
            "fr": "Topic 308 — Déclarations rectificatives",
            "es": "Topic 308 — Declaraciones enmendadas"
          },
          "url": "https://www.irs.gov/taxtopics/tc308"
        },
        {
          "label": {
            "ko": "수정 신고 FAQ (e-file·처리기간)",
            "en": "Amended return FAQ",
            "zh": "更正申报常见问题（e-file·处理时长）",
            "hi": "सुधारित रिटर्न FAQ (ई-फ़ाइल·प्रोसेसिंग समय)",
            "fr": "FAQ déclarations rectificatives (e-file, délais)",
            "es": "Preguntas frecuentes de enmiendas (e-file, plazos)"
          },
          "url": "https://www.irs.gov/filing/amended-return-frequently-asked-questions"
        },
        {
          "label": {
            "ko": "Where’s My Amended Return?",
            "en": "Where’s My Amended Return?",
            "zh": "Where’s My Amended Return?",
            "hi": "Where’s My Amended Return?",
            "fr": "Where’s My Amended Return?",
            "es": "Where’s My Amended Return?"
          },
          "url": "https://www.irs.gov/filing/wheres-my-amended-return"
        }
      ]
    },
    {
      "id": "step3",
      "num": 3,
      "title": {
        "ko": "TAS 도움 요청 — Form 911",
        "en": "Request TAS help — Form 911",
        "zh": "请求 TAS 协助 — Form 911",
        "hi": "TAS से मदद माँगें — Form 911",
        "fr": "Demander l’aide du TAS — Form 911",
        "es": "Pedir ayuda al TAS — Form 911"
      },
      "intro": {
        "ko": "TAS(Taxpayer Advocate Service)는 IRS 내부의 독립 조직으로, 정상 경로로 해결되지 않는 세금 문제를 무료로 돕습니다. 자격이 되는지 점검한 뒤 Form 911(Request for Taxpayer Advocate Service Assistance)로 요청합니다.",
        "en": "The Taxpayer Advocate Service (TAS) is an independent organization within the IRS that helps taxpayers resolve federal tax issues, free of charge. Check whether you qualify, then request help with Form 911 (Request for Taxpayer Advocate Service Assistance).",
        "zh": "TAS（Taxpayer Advocate Service，纳税人权益维护服务）是 IRS 内部的独立机构，免费帮助解决通过正常渠道无法解决的税务问题。先检查是否符合条件，再用 Form 911（Request for Taxpayer Advocate Service Assistance）提出请求。",
        "hi": "TAS (Taxpayer Advocate Service) IRS के भीतर एक स्वतंत्र संगठन है जो सामान्य मार्ग से न सुलझे कर मुद्दों में मुफ़्त मदद करता है। पहले पात्रता जाँचें, फिर Form 911 (Request for Taxpayer Advocate Service Assistance) से अनुरोध करें।",
        "fr": "Le Taxpayer Advocate Service (TAS) est une organisation indépendante au sein de l’IRS qui aide gratuitement à résoudre les problèmes fiscaux non réglés par la filière normale. Vérifiez votre éligibilité, puis faites une demande avec le Form 911 (Request for Taxpayer Advocate Service Assistance).",
        "es": "El Taxpayer Advocate Service (TAS) es una organización independiente dentro del IRS que ayuda gratis a resolver problemas fiscales no resueltos por la vía normal. Verifica si cumples los requisitos y solicita ayuda con el Form 911 (Request for Taxpayer Advocate Service Assistance)."
      },
      "items": [
        {
          "id": "s3-1",
          "text": {
            "ko": "자격 점검: ▢ 재정적 어려움(주거·식비·공과금·통근 위험, 큰 비용, 소득·신용 훼손 등) ▢ 즉각적인 불이익 위험 ▢ 정상 처리기간 후 30일 이상 지연 ▢ IRS가 약속한 날짜까지 응답·해결 없음 ▢ IRS 시스템·절차 오작동. 정상 채널을 먼저 시도하지 않았거나 세무 자문·불복 결정 번복 요청은 대상이 아닐 수 있고, 최종 판단은 담당 Advocate가 합니다.",
            "en": "Check eligibility: financial hardship; immediate threat of adverse action; a delay of more than 30 days after regular processing time; no response or resolution by the date the IRS promised; or an IRS system or procedure that failed to operate as intended. Unexhausted normal channels, tax advice requests, or appeals reversals generally do not qualify. An Advocate makes the final determination.",
            "zh": "资格检查：▢ 经济困难（住房、饮食、水电、通勤受威胁，重大费用，收入或信用受损等）▢ 面临立即的不利行动风险 ▢ 正常处理时间后延误超过 30 天 ▢ 到 IRS 承诺的日期仍无回应或未解决 ▢ IRS 系统或流程发生故障。未先尝试正常渠道、仅求税务建议或要求推翻上诉裁决一般不符合条件，最终由负责的 Advocate 判定。",
            "hi": "पात्रता जाँच: ▢ आर्थिक कठिनाई (आवास·भोजन·उपयोगिता·यात्रा पर संकट, बड़ा खर्च, आय/क्रेडिट को नुकसान आदि) ▢ तुरंत प्रतिकूल कार्रवाई का ख़तरा ▢ सामान्य प्रोसेसिंग समय के बाद 30 दिन से अधिक देरी ▢ IRS द्वारा वादे की तारीख़ तक कोई जवाब या समाधान नहीं ▢ IRS प्रणाली/प्रक्रिया की गड़बड़ी। सामान्य माध्यम पहले न आज़माना, कर सलाह या अपील के फ़ैसले पलटने का अनुरोध आम तौर पर पात्र नहीं; अंतिम निर्णय Advocate करता है।",
            "fr": "Vérifier l’éligibilité : ▢ difficulté financière (logement, nourriture, services, trajet menacés ; dépense importante ; perte de revenu ou de crédit) ▢ menace imminente d’action défavorable ▢ retard de plus de 30 jours après le délai normal ▢ aucun retour ni solution à la date promise par l’IRS ▢ défaillance d’un système ou d’une procédure de l’IRS. Les filières normales non épuisées, les demandes de conseil fiscal ou les demandes d’annulation d’une décision d’appel ne sont généralement pas éligibles. Un Advocate tranche en dernier.",
            "es": "Verifica los requisitos: ▢ dificultad económica (vivienda, comida, servicios o transporte en riesgo; gasto importante; pérdida de ingresos o crédito) ▢ amenaza inmediata de acción adversa ▢ retraso de más de 30 días tras el plazo normal ▢ sin respuesta ni solución en la fecha prometida por el IRS ▢ fallo de un sistema o procedimiento del IRS. Las vías normales no agotadas, las solicitudes de asesoría fiscal o las peticiones de revertir una apelación generalmente no califican. Un Advocate decide al final."
          }
        },
        {
          "id": "s3-2",
          "text": {
            "ko": "Form 911 최신본(Rev. 6-2026)을 내려받아 작성: 10번 세금 서식(예: 1040), 11번 과세연도, 12a 문제·지연·어려움(IRS에 처음 연락한 날짜 포함), 12b 원하는 구제 내용. 공동 요청이면 배우자도 서명한다.",
            "en": "Download the current Form 911 (Rev. 6-2026) and complete it: line 10 tax form (e.g., 1040), line 11 tax year(s), line 12a the issue, delay, and hardship (include the date you first contacted the IRS), line 12b the relief you are requesting. Both spouses sign if requesting jointly.",
            "zh": "下载最新版 Form 911 (Rev. 6-2026) 并填写：第 10 行税表（如 1040）、第 11 行纳税年度、第 12a 行问题·延误·困难（含首次联系 IRS 的日期）、第 12b 行希望获得的救济。联合申请时配偶也要签名。",
            "hi": "मौजूदा Form 911 (Rev. 6-2026) डाउनलोड कर भरें: पंक्ति 10 कर फ़ॉर्म (जैसे 1040), पंक्ति 11 कर वर्ष, पंक्ति 12a समस्या·देरी·कठिनाई (IRS से पहली बार संपर्क की तारीख़ सहित), पंक्ति 12b चाही गई राहत। संयुक्त अनुरोध में जीवनसाथी भी हस्ताक्षर करे।",
            "fr": "Téléchargez le Form 911 (Rev. 6-2026) actuel et remplissez-le : ligne 10 formulaire fiscal (ex. 1040), ligne 11 année(s) fiscale(s), ligne 12a le problème, le retard et la difficulté (avec la date du premier contact avec l’IRS), ligne 12b l’aide demandée. Les deux époux signent pour une demande conjointe.",
            "es": "Descarga el Form 911 (Rev. 6-2026) actual y complétalo: línea 10 formulario fiscal (p. ej., 1040), línea 11 año(s) fiscal(es), línea 12a el problema, el retraso y la dificultad (incluye la fecha del primer contacto con el IRS), línea 12b la ayuda solicitada. Ambos cónyuges firman si la solicitud es conjunta."
          }
        },
        {
          "id": "s3-3",
          "text": {
            "ko": "제출 전 확인: Form 911 본문만 제출하고 다른 IRS 서식·통지는 동봉하지 않는다. 같은 문제로 Form 911을 여러 번 제출하지 않는다(처리 지연 원인).",
            "en": "Before submitting: send Form 911 itself only — do not include other IRS forms or notices. Do not submit multiple Form 911s for the same issue, which can delay processing.",
            "zh": "提交前确认：只提交 Form 911 本身，不要附上其他 IRS 表格或通知。同一问题不要多次提交 Form 911（会造成处理延误）。",
            "hi": "जमा करने से पहले: केवल Form 911 ही भेजें — अन्य IRS फ़ॉर्म या नोटिस संलग्न न करें। एक ही मुद्दे पर कई Form 911 न भेजें (इससे प्रोसेसिंग धीमी होती है)।",
            "fr": "Avant d’envoyer : n’envoyez que le Form 911 lui-même — ne joignez pas d’autres formulaires ou avis de l’IRS. Ne déposez pas plusieurs Form 911 pour le même problème (cela retarde le traitement).",
            "es": "Antes de enviar: envía solo el Form 911 — no adjuntes otros formularios ni avisos del IRS. No presentes varios Form 911 por el mismo asunto (retrasa el procesamiento)."
          }
        },
        {
          "id": "s3-4",
          "text": {
            "ko": "제출 방법: 이메일 TAS.Form.911.Request.for.Assistance@irs.gov (이메일은 암호화되지 않으므로 유의) · 우편 Taxpayer Advocate Service, 7940 Kentucky Dr., Stop MS 11-G, Florence, KY 41042 · 팩스 (855) 828-2723 · 지역 TAS 사무소 · 전화 1-877-777-4778. 해외 거주자는 TAS 페이지의 해외 팩스·우편 안내를 참고한다.",
            "en": "Submit by email to TAS.Form.911.Request.for.Assistance@irs.gov (email is not encrypted); by mail to Taxpayer Advocate Service, 7940 Kentucky Dr., Stop MS 11-G, Florence, KY 41042; by fax to (855) 828-2723; through your local TAS office; or by phone at 1-877-777-4778. If you live abroad, see the overseas fax/mail instructions on the TAS site.",
            "zh": "提交方式：电子邮件 TAS.Form.911.Request.for.Assistance@irs.gov（邮件未加密，请注意）· 邮寄 Taxpayer Advocate Service, 7940 Kentucky Dr., Stop MS 11-G, Florence, KY 41042 · 传真 (855) 828-2723 · 当地 TAS 办公室 · 电话 1-877-777-4778。海外居民请查看 TAS 页面的海外传真·邮寄说明。",
            "hi": "जमा करने के तरीके: ईमेल TAS.Form.911.Request.for.Assistance@irs.gov (ईमेल एन्क्रिप्टेड नहीं होता, ध्यान रखें) · डाक Taxpayer Advocate Service, 7940 Kentucky Dr., Stop MS 11-G, Florence, KY 41042 · फ़ैक्स (855) 828-2723 · स्थानीय TAS कार्यालय · फ़ोन 1-877-777-4778। विदेश में रहने वाले TAS पृष्ठ पर विदेशी फ़ैक्स/डाक निर्देश देखें।",
            "fr": "Mode d’envoi : e-mail TAS.Form.911.Request.for.Assistance@irs.gov (l’e-mail n’est pas chiffré) · courrier Taxpayer Advocate Service, 7940 Kentucky Dr., Stop MS 11-G, Florence, KY 41042 · fax (855) 828-2723 · bureau TAS local · téléphone 1-877-777-4778. Si vous résidez à l’étranger, consultez les consignes fax/courrier internationales sur le site du TAS.",
            "es": "Formas de envío: correo electrónico a TAS.Form.911.Request.for.Assistance@irs.gov (el correo no está cifrado) · correo postal a Taxpayer Advocate Service, 7940 Kentucky Dr., Stop MS 11-G, Florence, KY 41042 · fax (855) 828-2723 · oficina local del TAS · teléfono 1-877-777-4778. Si vives en el extranjero, consulta las instrucciones de fax/correo internacional en el sitio del TAS."
          }
        },
        {
          "id": "s3-5",
          "text": {
            "ko": "제출 후 30일 이내 연락이 없으면 같은 이메일 주소로 제목을 “No Response”로 하여 후속 문의한다. 접수되면 케이스 Advocate가 배정되어 30일 이내 연락하며, 해결까지 수 주~수 개월이 걸릴 수 있다.",
            "en": "If you do not hear back within 30 days, email the same address with “No Response” in the subject line. If accepted, a case advocate is assigned and should contact you within 30 days; resolution can take weeks to months.",
            "zh": "提交后 30 天内未收到联系，请向同一邮箱发送主题为“No Response”的跟进邮件。受理后会分配案件 Advocate，并在 30 天内联系您；解决可能需要数周至数月。",
            "hi": "जमा करने के 30 दिनों में संपर्क न आए तो उसी ईमेल पते पर “No Response” विषय के साथ फ़ॉलो-अप करें। स्वीकार होने पर केस Advocate नियुक्त होता है जो 30 दिनों में संपर्क करता है; समाधान में कई सप्ताह से महीने लग सकते हैं।",
            "fr": "Sans réponse sous 30 jours, renvoyez un e-mail à la même adresse avec « No Response » en objet. Si la demande est acceptée, un case advocate est désigné et doit vous contacter sous 30 jours ; la résolution peut prendre des semaines à des mois.",
            "es": "Si no tienes respuesta en 30 días, escribe al mismo correo con «No Response» en el asunto. Si se acepta, se asigna un case advocate que debe contactarte en 30 días; la resolución puede tardar de semanas a meses."
          }
        },
        {
          "id": "s3-6",
          "text": {
            "ko": "TAS는 ‘궤변적 주장’을 다루지 않으며, 그런 주장을 Form 911에 적으면 최대 $5,000 벌금 대상이 될 수 있다. 사실과 날짜, 요청 내용을 구체적으로 적는다.",
            "en": "TAS will not consider frivolous arguments; raising them on Form 911 can carry a penalty of up to $5,000. State facts, dates, and the relief you want concretely.",
            "zh": "TAS 不受理“无理取闹的主张”（frivolous arguments），在 Form 911 中提出此类主张可能被处以最高 $5,000 罚款。请具体写明事实、日期和请求。",
            "hi": "TAS “तुच्छ/निरर्थक तर्क” (frivolous arguments) नहीं सुनता; Form 911 में ऐसे तर्क लिखने पर $5,000 तक जुर्माना हो सकता है। तथ्य, तारीख़ें और चाही गई राहत स्पष्ट लिखें।",
            "fr": "Le TAS n’examine pas les arguments frivoles ; les présenter sur le Form 911 peut entraîner une pénalité pouvant atteindre 5 000 $. Énoncez concrètement les faits, les dates et l’aide demandée.",
            "es": "El TAS no considera argumentos frívolos; plantearlos en el Form 911 puede conllevar una multa de hasta $5,000. Expón con concreción los hechos, las fechas y la ayuda que pides."
          }
        }
      ],
      "note": {
        "ko": "주소·팩스는 TAS 페이지에 “7490”/“7940” 표기가 섞여 보이는 곳이 있습니다. 제출 전에 최신 Form 911 PDF(현재 7940 Kentucky Dr.)와 TAS 연락처 페이지에서 한 번 더 확인하세요.",
        "en": "You may see the street number written as both “7490” and “7940” on TAS pages. Re-check the current Form 911 PDF (now 7940 Kentucky Dr.) and the TAS contact page before sending.",
        "zh": "TAS 页面上同一门牌号有时写作“7490”，有时写作“7940”。寄出前请在最新的 Form 911 PDF（现为 7940 Kentucky Dr.）和 TAS 联系方式页面再核对一次。",
        "hi": "TAS पृष्ठों पर सड़क का नंबर कहीं “7490” और कहीं “7940” दिखता है। भेजने से पहले मौजूदा Form 911 PDF (अब 7940 Kentucky Dr.) और TAS संपर्क पृष्ठ पर एक बार फिर जाँचें।",
        "fr": "Le numéro de rue apparaît tantôt « 7490 », tantôt « 7940 » sur les pages du TAS. Revérifiez le Form 911 PDF actuel (aujourd’hui 7940 Kentucky Dr.) et la page contact du TAS avant l’envoi.",
        "es": "El número de la calle aparece a veces como «7490» y a veces como «7940» en páginas del TAS. Vuelve a revisar el Form 911 PDF actual (hoy 7940 Kentucky Dr.) y la página de contacto del TAS antes de enviarlo."
      },
      "links": [
        {
          "label": {
            "ko": "TAS 도움 요청·제출 방법",
            "en": "Submit a request for assistance (TAS)",
            "zh": "TAS 请求协助·提交方式",
            "hi": "TAS सहायता अनुरोध·जमा करने का तरीका",
            "fr": "Soumettre une demande d’assistance (TAS)",
            "es": "Enviar una solicitud de asistencia (TAS)"
          },
          "url": "https://www.taxpayeradvocate.irs.gov/contact-us/submit-a-request-for-assistance/"
        },
        {
          "label": {
            "ko": "Form 911 PDF (Rev. 6-2026)",
            "en": "Form 911 PDF (Rev. 6-2026)",
            "zh": "Form 911 PDF (Rev. 6-2026)",
            "hi": "Form 911 PDF (Rev. 6-2026)",
            "fr": "Form 911 PDF (Rev. 6-2026)",
            "es": "Form 911 PDF (Rev. 6-2026)"
          },
          "url": "https://www.irs.gov/pub/irs-pdf/f911.pdf"
        },
        {
          "label": {
            "ko": "TAS 연락처·지역 사무소 찾기",
            "en": "Contact TAS / find a local office",
            "zh": "TAS 联系方式·查找当地办公室",
            "hi": "TAS संपर्क·स्थानीय कार्यालय खोजें",
            "fr": "Contacter le TAS / trouver un bureau local",
            "es": "Contactar al TAS / buscar oficina local"
          },
          "url": "https://www.taxpayeradvocate.irs.gov/contact-us/"
        },
        {
          "label": {
            "ko": "TAS 자격 점검(Qualifier Tool)",
            "en": "TAS Qualifier Tool",
            "zh": "TAS 资格自检（Qualifier Tool）",
            "hi": "TAS पात्रता जाँच (Qualifier Tool)",
            "fr": "Outil d’éligibilité TAS (Qualifier Tool)",
            "es": "Herramienta de elegibilidad TAS (Qualifier Tool)"
          },
          "url": "https://www.taxpayeradvocate.irs.gov/can-tas-help-me-with-my-tax-issue/"
        },
        {
          "label": {
            "ko": "Publication 1546 — TAS 안내",
            "en": "Publication 1546 — TAS guide",
            "zh": "Publication 1546 — TAS 指南",
            "hi": "Publication 1546 — TAS गाइड",
            "fr": "Publication 1546 — guide TAS",
            "es": "Publication 1546 — guía del TAS"
          },
          "url": "https://www.irs.gov/pub/irs-pdf/p1546.pdf"
        }
      ]
    },
    {
      "id": "step4",
      "num": 4,
      "title": {
        "ko": "무료·저비용 도움 — LITC & VITA/TCE",
        "en": "Free or low-cost help — LITC & VITA/TCE",
        "zh": "免费·低成本帮助 — LITC 与 VITA/TCE",
        "hi": "मुफ़्त·कम लागत मदद — LITC और VITA/TCE",
        "fr": "Aide gratuite ou à faible coût — LITC et VITA/TCE",
        "es": "Ayuda gratuita o de bajo costo — LITC y VITA/TCE"
      },
      "intro": {
        "ko": "혼자 감당하기 어렵다면 세무 분쟁 대리와 무료 신고 도움을 받을 수 있습니다. LITC는 IRS·TAS와 독립된 기관입니다.",
        "en": "If this is too much to handle alone, you can get representation in tax disputes and free return-preparation help. LITCs are independent of the IRS and TAS.",
        "zh": "如果难以独自应对，可以在税务争议中获得代理，并获得免费申报协助。LITC 独立于 IRS 和 TAS。",
        "hi": "अकेले संभालना कठिन हो तो कर विवाद में प्रतिनिधित्व और मुफ़्त रिटर्न तैयारी की मदद ले सकते हैं। LITC IRS और TAS से स्वतंत्र है।",
        "fr": "Si c’est trop lourd à gérer seul, vous pouvez obtenir une représentation dans les litiges fiscaux et une aide gratuite à la préparation. Les LITC sont indépendants de l’IRS et du TAS.",
        "es": "Si te resulta demasiado, puedes obtener representación en disputas fiscales y ayuda gratuita para preparar la declaración. Los LITC son independientes del IRS y del TAS."
      },
      "items": [
        {
          "id": "s4-1",
          "text": {
            "ko": "LITC(저소득 납세자 클리닉): 무료 또는 소액의 봉사. 감사·불복·징수 분쟁에서 IRS와 법원 앞에서 대리할 수 있고, IRS 통지 대응과 계좌 오류 정정을 돕는다. 일반적으로 소득이 연방 빈곤선의 250% 이하이고 분쟁액이 보통 5만 달러 미만인 경우 대상.",
            "en": "Low Income Taxpayer Clinics (LITCs): free or low-cost help. They can represent you before the IRS and in court on audits, appeals, and collection disputes, help you respond to IRS notices, and correct account problems. Generally, income must be below a threshold (250% of federal poverty guidelines) and the amount in dispute usually under $50,000.",
            "zh": "LITC（低收入纳税人诊所）：免费或低价服务。可在审计、上诉和征收争议中代表您面对 IRS 和法院，协助回应 IRS 通知并纠正账户错误。一般要求收入不超过联邦贫困线的 250%，争议金额通常低于 5 万美元。",
            "hi": "LITC (Low Income Taxpayer Clinics): मुफ़्त या कम शुल्क। ऑडिट, अपील और वसूली विवादों में IRS व अदालत के सामने प्रतिनिधित्व कर सकते हैं, IRS नोटिस का जवाब देने और खाता त्रुटियाँ ठीक करने में मदद करते हैं। आम तौर पर आय संघीय गरीबी रेखा के 250% से कम और विवादित राशि सामान्यतः $50,000 से कम होनी चाहिए।",
            "fr": "Low Income Taxpayer Clinics (LITC) : aide gratuite ou à faible coût. Elles peuvent vous représenter devant l’IRS et en justice dans les contrôles, appels et recouvrements, vous aider à répondre aux avis de l’IRS et à corriger les erreurs de compte. En général, le revenu doit être inférieur au seuil (250 % des seuils de pauvreté fédéraux) et le montant en litige souvent inférieur à 50 000 $.",
            "es": "Low Income Taxpayer Clinics (LITC): ayuda gratuita o de bajo costo. Pueden representarte ante el IRS y en tribunales en auditorías, apelaciones y cobros, ayudarte a responder avisos del IRS y corregir errores de cuenta. Por lo general, el ingreso debe estar por debajo de un umbral (250 % de las guías federales de pobreza) y el monto en disputa suele ser inferior a $50,000."
          }
        },
        {
          "id": "s4-2",
          "text": {
            "ko": "2026년 LITC 소득 상한 예시(250% 기준): 1인 가구 $39,900(하와이 $45,900, 알래스카 $49,875) · 4인 가구 $82,500(하와이 $94,875, 알래스카 $103,125). 최종 자격은 클리닉이 결정한다.",
            "en": "2026 LITC income ceilings (250% of poverty guidelines), examples: 1 person $39,900 (Hawaii $45,900, Alaska $49,875); family of 4 $82,500 (Hawaii $94,875, Alaska $103,125). Each clinic decides whether you qualify.",
            "zh": "2026 年 LITC 收入上限示例（250% 标准）：1 人家庭 $39,900（夏威夷 $45,900，阿拉斯加 $49,875）· 4 人家庭 $82,500（夏威夷 $94,875，阿拉斯加 $103,125）。最终资格由诊所判定。",
            "hi": "2026 LITC आय सीमा के उदाहरण (250% मानक): 1 व्यक्ति $39,900 (हवाई $45,900, अलास्का $49,875) · 4 लोगों का परिवार $82,500 (हवाई $94,875, अलास्का $103,125)। अंतिम पात्रता क्लिनिक तय करता है।",
            "fr": "Plafonds de revenu LITC 2026 (250 %), exemples : 1 personne 39 900 $ (Hawaï 45 900 $, Alaska 49 875 $) · famille de 4 82 500 $ (Hawaï 94 875 $, Alaska 103 125 $). Chaque clinique décide de l’éligibilité.",
            "es": "Límites de ingreso LITC 2026 (250 %), ejemplos: 1 persona $39,900 (Hawái $45,900, Alaska $49,875) · familia de 4 $82,500 (Hawái $94,875, Alaska $103,125). Cada clínica decide si calificas."
          }
        },
        {
          "id": "s4-3",
          "text": {
            "ko": "LITC 찾기: taxpayeradvocate.irs.gov/litc 의 클리닉 찾기 또는 Publication 4134(클리닉 목록, 제공 언어 포함). IRS 무료 전화 800-829-3676으로도 받을 수 있다.",
            "en": "Find an LITC using the clinic finder at taxpayeradvocate.irs.gov/litc or Publication 4134 (clinic list, including languages served). Also available at 800-829-3676.",
            "zh": "查找 LITC：使用 taxpayeradvocate.irs.gov/litc 的诊所查找，或 Publication 4134（诊所名单，含服务语言）。也可拨打 IRS 免费电话 800-829-3676 索取。",
            "hi": "LITC खोजें: taxpayeradvocate.irs.gov/litc पर क्लिनिक फ़ाइंडर, या Publication 4134 (क्लिनिक सूची, सेवा की भाषाओं सहित)। IRS के मुफ़्त नंबर 800-829-3676 से भी मिल सकता है।",
            "fr": "Trouver un LITC : outil de recherche de cliniques sur taxpayeradvocate.irs.gov/litc, ou Publication 4134 (liste des cliniques, langues servies comprises). Également au 800-829-3676.",
            "es": "Busca un LITC con el buscador de clínicas en taxpayeradvocate.irs.gov/litc o la Publication 4134 (lista de clínicas, incluidos idiomas atendidos). También al 800-829-3676."
          }
        },
        {
          "id": "s4-4",
          "text": {
            "ko": "VITA(Volunteer Income Tax Assistance): 대체로 연소득 약 $70,244 이하, 장애인, 제한적 영어 사용자에게 무료 기본 신고서 작성을 제공. TCE(Tax Counseling for the Elderly): 주로 60세 이상, 연금·퇴직 관련 상담. IRS는 프로그램 전체 소득 한도를 따로 정하지 않으며 사이트별로 다를 수 있다.",
            "en": "VITA offers free basic return preparation, generally for people who make about $70,244 or less, persons with disabilities, and limited English-speaking taxpayers. TCE focuses on people 60 and older and pension/retirement questions. The IRS sets no program-wide income limit; individual sites may vary.",
            "zh": "VITA（Volunteer Income Tax Assistance）：一般面向年收入约 $70,244 以下者、残障人士和英语能力有限者，提供免费基础申报。TCE（Tax Counseling for the Elderly）：主要面向 60 岁以上，咨询养老金·退休问题。IRS 未设全项目统一收入上限，各服务点可能不同。",
            "hi": "VITA (Volunteer Income Tax Assistance): आम तौर पर लगभग $70,244 या कम वार्षिक आय वालों, दिव्यांगजनों और सीमित अंग्रेज़ी बोलने वाले करदाताओं को मुफ़्त बुनियादी रिटर्न सहायता। TCE (Tax Counseling for the Elderly): मुख्यतः 60 वर्ष से अधिक आयु और पेंशन/सेवानिवृत्ति प्रश्नों के लिए। IRS ने पूरे कार्यक्रम की अलग आय सीमा नहीं रखी; साइट के अनुसार अंतर हो सकता है।",
            "fr": "VITA (Volunteer Income Tax Assistance) offre une préparation de base gratuite, généralement pour les revenus d’environ 70 244 $ ou moins, les personnes en situation de handicap et les contribuables à maîtrise limitée de l’anglais. TCE (Tax Counseling for the Elderly) s’adresse surtout aux 60 ans et plus et aux questions de retraite/pension. L’IRS ne fixe pas de plafond de revenu pour tout le programme ; chaque site peut varier.",
            "es": "VITA (Volunteer Income Tax Assistance) ofrece preparación básica gratuita, en general para ingresos de unos $70,244 o menos, personas con discapacidad y contribuyentes con dominio limitado del inglés. TCE (Tax Counseling for the Elderly) se enfoca en mayores de 60 años y temas de pensiones/jubilación. El IRS no fija un límite de ingresos para todo el programa; cada sitio puede variar."
          }
        },
        {
          "id": "s4-5",
          "text": {
            "ko": "사이트 찾기: VITA/TCE Locator 또는 800-906-9887. 1~4월 TCE는 대부분 AARP Foundation Tax-Aide가 운영하므로 888-227-7669 또는 AARP 사이트 찾기를 이용한다.",
            "en": "Find a site: VITA/TCE Locator or 800-906-9887. Between January and April, most TCE sites are run by AARP Foundation Tax-Aide — call 888-227-7669 or use the AARP site locator.",
            "zh": "查找服务点：VITA/TCE Locator 或 800-906-9887。1–4 月 TCE 大多由 AARP Foundation Tax-Aide 运营，可致电 888-227-7669 或使用 AARP 服务点查找。",
            "hi": "साइट खोजें: VITA/TCE Locator या 800-906-9887। जनवरी–अप्रैल में अधिकांश TCE साइटें AARP Foundation Tax-Aide चलाती हैं — 888-227-7669 या AARP साइट लोकेटर का उपयोग करें।",
            "fr": "Trouver un site : VITA/TCE Locator ou 800-906-9887. De janvier à avril, la plupart des sites TCE sont tenus par AARP Foundation Tax-Aide — appelez le 888-227-7669 ou utilisez le locateeur AARP.",
            "es": "Busca un sitio: VITA/TCE Locator o 800-906-9887. De enero a abril, la mayoría de sitios TCE los opera AARP Foundation Tax-Aide — llama al 888-227-7669 o usa el localizador de AARP."
          }
        },
        {
          "id": "s4-6",
          "text": {
            "ko": "한계: VITA/TCE는 손실·감가상각·주거 일부 사업 사용이 있는 Schedule C 등 복잡한 신고서는 준비하지 못할 수 있다(Publication 3676-B 참고).",
            "en": "Limits: VITA/TCE may not prepare complicated returns such as a Schedule C with a loss, depreciation, or business use of home (see Publication 3676-B).",
            "zh": "局限：VITA/TCE 可能无法准备复杂申报，例如含亏损、折旧或住宅部分商用的 Schedule C（参见 Publication 3676-B）。",
            "hi": "सीमाएँ: VITA/TCE जटिल रिटर्न नहीं बना सकते, जैसे घाटा, मूल्यह्रास या घर के आंशिक व्यावसायिक उपयोग वाला Schedule C (Publication 3676-B देखें)।",
            "fr": "Limites : VITA/TCE peut ne pas préparer les déclarations complexes, comme un Schedule C avec perte, amortissement ou usage professionnel partiel du domicile (voir Publication 3676-B).",
            "es": "Límites: VITA/TCE puede no preparar declaraciones complejas, como un Schedule C con pérdida, depreciación o uso comercial parcial de la vivienda (ver Publication 3676-B)."
          }
        }
      ],
      "links": [
        {
          "label": {
            "ko": "LITC 안내·클리닉 찾기 (TAS)",
            "en": "LITC — find a clinic (TAS)",
            "zh": "LITC 说明·查找诊所（TAS）",
            "hi": "LITC जानकारी·क्लिनिक खोजें (TAS)",
            "fr": "LITC — trouver une clinique (TAS)",
            "es": "LITC — buscar una clínica (TAS)"
          },
          "url": "https://www.taxpayeradvocate.irs.gov/litc/"
        },
        {
          "label": {
            "ko": "Publication 4134 — LITC 목록",
            "en": "Publication 4134 — LITC list",
            "zh": "Publication 4134 — LITC 名单",
            "hi": "Publication 4134 — LITC सूची",
            "fr": "Publication 4134 — liste des LITC",
            "es": "Publication 4134 — lista de LITC"
          },
          "url": "https://www.irs.gov/pub/irs-pdf/p4134.pdf"
        },
        {
          "label": {
            "ko": "IRS LITC 안내",
            "en": "IRS — Low Income Taxpayer Clinics",
            "zh": "IRS LITC 说明",
            "hi": "IRS LITC जानकारी",
            "fr": "IRS — Low Income Taxpayer Clinics",
            "es": "IRS — Low Income Taxpayer Clinics"
          },
          "url": "https://www.irs.gov/advocate/low-income-taxpayer-clinics"
        },
        {
          "label": {
            "ko": "VITA/TCE 무료 신고 도움",
            "en": "Free tax return preparation (VITA/TCE)",
            "zh": "VITA/TCE 免费申报协助",
            "hi": "VITA/TCE मुफ़्त रिटर्न सहायता",
            "fr": "Préparation gratuite (VITA/TCE)",
            "es": "Preparación gratuita (VITA/TCE)"
          },
          "url": "https://www.irs.gov/individuals/free-tax-return-preparation-for-qualifying-taxpayers"
        },
        {
          "label": {
            "ko": "VITA 사이트 찾기",
            "en": "VITA/TCE site locator",
            "zh": "查找 VITA 服务点",
            "hi": "VITA साइट खोजें",
            "fr": "Localisateur de sites VITA/TCE",
            "es": "Localizador de sitios VITA/TCE"
          },
          "url": "https://freetaxassistance.for.irs.gov/s/sitelocator"
        }
      ]
    },
    {
      "id": "step5",
      "num": 5,
      "title": {
        "ko": "제출 전 증빙 서류 정리·보관 원칙",
        "en": "Organize & keep your evidence before submitting",
        "zh": "提交前的证明材料整理与保存原则",
        "hi": "जमा करने से पहले प्रमाण व्यवस्थित करें और सुरक्षित रखें",
        "fr": "Organiser et conserver les justificatifs avant de soumettre",
        "es": "Organizar y conservar la evidencia antes de enviar"
      },
      "intro": {
        "ko": "정정 신고와 TAS 요청 모두 “날짜·금액·목적이 맞는 서류”가 핵심입니다. 이 앱의 ‘세금 증빙 서류 묶음’ 탭에서 색인표·분류·메모를 만들 수 있습니다.",
        "en": "For both an amended return and a TAS request, what matters is documents that tie out by date, amount, and purpose. Use the Tax Evidence Packet tab to build an index, categories, and memos.",
        "zh": "无论更正申报还是 TAS 请求，关键都是“日期·金额·用途对得上的材料”。可在本应用的“美国税务”标签中制作索引表、分类和备注。",
        "hi": "सुधारित रिटर्न और TAS अनुरोध, दोनों में मुख्य बात है “तारीख़·राशि·उद्देश्य से मेल खाते दस्तावेज़”। इस ऐप के “अमेरिकी कर” टैब में सूची, श्रेणी और मेमो बना सकते हैं।",
        "fr": "Pour une déclaration rectificative comme pour une demande TAS, l’essentiel est d’avoir des documents qui concordent par date, montant et objet. Utilisez l’onglet « Fiscal US » pour créer un index, des catégories et des notes.",
        "es": "Tanto para una declaración enmendada como para una solicitud al TAS, lo clave son documentos que cuadren en fecha, importe y propósito. Usa la pestaña «Fiscal EE. UU.» para crear índice, categorías y notas."
      },
      "items": [
        {
          "id": "s5-1",
          "text": {
            "ko": "원본 보존: 종이 영수증·통지·계약서는 원본 그대로, 디지털 파일은 수정하지 않은 원본과 PDF 사본을 함께 보관한다.",
            "en": "Keep originals: paper receipts, notices, and contracts as-is; for digital files, keep the unmodified original plus a PDF copy.",
            "zh": "保存原件：纸质收据·通知·合同保持原样；电子文件同时保存未修改的原件和 PDF 副本。",
            "hi": "मूल दस्तावेज़ रखें: कागज़ी रसीद·नोटिस·अनुबंध जैसे हैं वैसे; डिजिटल फ़ाइलों की अनबदली मूल प्रति और PDF प्रति दोनों रखें।",
            "fr": "Conserver les originaux : reçus papier, avis et contrats tels quels ; pour les fichiers numériques, gardez l’original non modifié et une copie PDF.",
            "es": "Conserva los originales: recibos, avisos y contratos en papel tal cual; en archivos digitales, guarda el original sin modificar y una copia en PDF."
          }
        },
        {
          "id": "s5-2",
          "text": {
            "ko": "각 지출에 날짜·금액·지급 목적(업무 목적) 메모를 남긴다. 애매한 지출은 ‘확인 필요’로 표시해 두고 나중에 결정한다.",
            "en": "Add a memo with date, amount, and business purpose for each expense. Flag ambiguous items as “Needs Review” and decide later.",
            "zh": "为每笔支出记下日期·金额·支付用途（业务目的）备注。含糊的支出先标为“需要核对”，以后再定。",
            "hi": "हर खर्च पर तारीख़·राशि·भुगतान का उद्देश्य (व्यावसायिक उद्देश्य) नोट करें। अस्पष्ट खर्चों को पहले “समीक्षा आवश्यक” चिह्नित करें और बाद में तय करें।",
            "fr": "Ajoutez pour chaque dépense une note avec date, montant et objet professionnel. Marquez les dépenses ambiguës « À vérifier » et tranchez plus tard.",
            "es": "Añade a cada gasto una nota con fecha, importe y propósito comercial. Marca los gastos ambiguos como «Por revisar» y decídelos después."
          }
        },
        {
          "id": "s5-3",
          "text": {
            "ko": "중복 청구와 환불·반품 차감을 확인해 순액으로 정리한다(같은 판매처·같은 금액·근접 날짜, 환불 영수증). 중복으로 제외한 항목은 이유를 남긴다.",
            "en": "Check duplicate charges and refunds/returns so the totals are net (same merchant, same amount, close dates; refund receipts). Note why an item was excluded as a duplicate.",
            "zh": "核对重复扣款与退款·退货抵扣，按净额整理（同一商家·同一金额·相近日期，退款收据）。因重复而排除的项目要写明原因。",
            "hi": "डुप्लिकेट शुल्क और रिफ़ंड·वापसी की कटौती जाँचकर शुद्ध राशि निकालें (वही व्यापारी·वही राशि·नज़दीकी तारीख़ें, रिफ़ंड रसीदें)। डुप्लिकेट के कारण छोड़ी गई प्रविष्टि का कारण लिखें।",
            "fr": "Vérifiez les doublons et les remboursements/retours pour obtenir des totaux nets (même marchand, même montant, dates proches ; reçus de remboursement). Notez pourquoi un élément a été exclu comme doublon.",
            "es": "Revisa cargos duplicados y reembolsos/devoluciones para que los totales sean netos (mismo comercio, mismo importe, fechas cercanas; recibos de reembolso). Anota por qué excluiste un elemento como duplicado."
          }
        },
        {
          "id": "s5-4",
          "text": {
            "ko": "보관 기간: 신고서를 뒷받침하는 기록은 해당 신고서의 제척기간이 끝날 때까지 보관한다. 일반적으로 부과 제척기간은 제출일부터 3년(소득 25% 초과 누락 등은 6년), 환급 청구는 제출일 3년 또는 납부일 2년 중 늦은 날.",
            "en": "How long to keep records: keep records that support a return as long as they may become material — generally until the period of limitations expires. Assessment is generally 3 years from filing (6 years for omissions over 25% of gross income); refund claims are the later of 3 years from filing or 2 years after payment.",
            "zh": "保存期限：支持申报表的记录应保存至该申报表的追诉期结束。一般评税追诉期为提交日起 3 年（漏报收入超过 25% 等为 6 年），退税申领为提交日起 3 年或缴款日起 2 年中较晚者。",
            "hi": "रखने की अवधि: रिटर्न का समर्थन करने वाले रिकॉर्ड तब तक रखें जब तक उनकी समय-सीमा (period of limitations) ख़त्म न हो। आम तौर पर मूल्यांकन सीमा दाख़िला से 3 वर्ष (सकल आय का 25% से अधिक छूटा हो तो 6 वर्ष); रिफ़ंड दावे के लिए दाख़िला से 3 वर्ष या भुगतान के 2 वर्ष, जो बाद में हो।",
            "fr": "Durée de conservation : gardez les justificatifs d’une déclaration tant qu’ils peuvent être utiles — généralement jusqu’à l’expiration du délai de prescription. La reprise est généralement de 3 ans après le dépôt (6 ans pour les omissions supérieures à 25 % du revenu brut) ; les demandes de remboursement : le plus tardif de 3 ans après le dépôt ou 2 ans après le paiement.",
            "es": "Cuánto tiempo conservar: guarda los registros que respaldan una declaración mientras puedan ser materiales, en general hasta que venza el plazo de prescripción. La evaluación es de 3 años desde la presentación (6 años si se omitió más del 25 % del ingreso bruto); los reclamos de reembolso: lo más tardío entre 3 años desde la presentación o 2 años tras el pago."
          }
        },
        {
          "id": "s5-5",
          "text": {
            "ko": "제출 증거를 모은다: 우편물은 인증우편 영수증, 팩스는 전송 확인서, e-file은 접수 확인번호, Form 911 사본과 제출 이메일/우편 기록, 영수증 색인표 사본.",
            "en": "Keep proof of submission: certified-mail receipts, fax confirmations, e-file acceptance numbers, copies of Form 911 with email/mail records, and a copy of the receipt index sheet.",
            "zh": "收集提交凭证：挂号信回执、传真发送确认、e-file 受理编号、Form 911 副本与提交邮件/邮寄记录、收据索引表副本。",
            "hi": "जमा करने के प्रमाण जुटाएँ: सर्टिफ़ाइड मेल रसीद, फ़ैक्स पुष्टि, ई-फ़ाइल स्वीकृति नंबर, Form 911 की प्रति व ईमेल/डाक रिकॉर्ड, रसीद सूची की प्रति।",
            "fr": "Conservez les preuves d’envoi : accusés de recommandé, confirmations de fax, numéros d’acceptation e-file, copies du Form 911 avec traces e-mail/courrier, copie de la feuille d’index des reçus.",
            "es": "Conserva pruebas de envío: recibos de correo certificado, confirmaciones de fax, números de aceptación de e-file, copias del Form 911 con registros de correo/e-mail y copia de la hoja de índice de recibos."
          }
        },
        {
          "id": "s5-6",
          "text": {
            "ko": "사칭 주의: IRS는 이메일·문자·SNS로 먼저 연락해 개인정보를 요구하지 않는다. 의심되면 Report phishing 절차를 따른다.",
            "en": "Watch for impersonation: the IRS does not initiate contact by email, text, or social media to request personal information. Follow the Report phishing guidance if in doubt.",
            "zh": "防范冒充：IRS 不会通过电子邮件·短信·社交媒体先联系并索取个人信息。如有怀疑，按 Report phishing 流程处理。",
            "hi": "पहचान की धोखाधड़ी से सावधान: IRS ईमेल·टेक्स्ट·सोशल मीडिया से पहले संपर्क कर व्यक्तिगत जानकारी नहीं माँगता। संदेह हो तो Report phishing प्रक्रिया अपनाएँ।",
            "fr": "Attention à l’usurpation : l’IRS ne prend pas l’initiative de contacter par e-mail, SMS ou réseaux sociaux pour demander des informations personnelles. En cas de doute, suivez la procédure Report phishing.",
            "es": "Cuidado con la suplantación: el IRS no inicia el contacto por correo electrónico, mensaje de texto o redes sociales para pedir información personal. Si dudas, sigue la guía Report phishing."
          }
        }
      ],
      "links": [
        {
          "label": {
            "ko": "Topic 305 — 기록 보관",
            "en": "Topic No. 305 — Recordkeeping",
            "zh": "Topic 305 — 记录保存",
            "hi": "Topic 305 — रिकॉर्ड रखना",
            "fr": "Topic 305 — Conservation des documents",
            "es": "Topic 305 — Conservación de registros"
          },
          "url": "https://www.irs.gov/taxtopics/tc305"
        },
        {
          "label": {
            "ko": "납세자 권리장전 (Taxpayer Bill of Rights)",
            "en": "Taxpayer Bill of Rights",
            "zh": "纳税人权利法案（Taxpayer Bill of Rights）",
            "hi": "करदाता अधिकार विधेयक (Taxpayer Bill of Rights)",
            "fr": "Déclaration des droits des contribuables (Taxpayer Bill of Rights)",
            "es": "Carta de Derechos del Contribuyente (Taxpayer Bill of Rights)"
          },
          "url": "https://www.taxpayeradvocate.irs.gov/get-help/taxpayer-rights/"
        },
        {
          "label": {
            "ko": "IRS 피싱 신고",
            "en": "Report phishing",
            "zh": "IRS 钓鱼举报",
            "hi": "IRS फ़िशिंग रिपोर्ट करें",
            "fr": "Signaler un hameçonnage à l’IRS",
            "es": "Denunciar phishing al IRS"
          },
          "url": "https://www.irs.gov/help/report-fraud/report-fake-irs-treasury-or-tax-related-emails-and-messages"
        }
      ]
    }
  ],
  "sources": [
    {
      "id": "src-1040x",
      "title": "IRS — About Form 1040-X, Amended U.S. Individual Income Tax Return",
      "detail": "Page last updated 19-May-2026",
      "url": "https://www.irs.gov/forms-pubs/about-form-1040x"
    },
    {
      "id": "src-tc308",
      "title": "IRS — Topic No. 308, Amended returns",
      "detail": "Page last updated 18-Dec-2026",
      "url": "https://www.irs.gov/taxtopics/tc308"
    },
    {
      "id": "src-amendfaq",
      "title": "IRS — Amended return frequently asked questions",
      "detail": "Page last updated 02-Sep-2026",
      "url": "https://www.irs.gov/filing/amended-return-frequently-asked-questions"
    },
    {
      "id": "src-transcripts",
      "title": "IRS — Get your tax records and transcripts",
      "detail": "Page last updated 27-Jun-2026",
      "url": "https://www.irs.gov/individuals/get-transcript"
    },
    {
      "id": "src-transcript-types",
      "title": "IRS — Transcript types for individuals and ways to order them",
      "detail": "Page last updated 08-Dec-2026",
      "url": "https://www.irs.gov/individuals/transcript-types-for-individuals-and-ways-to-order-them"
    },
    {
      "id": "src-tc305",
      "title": "IRS — Topic No. 305, Recordkeeping",
      "detail": "Page last updated 22-Nov-2026",
      "url": "https://www.irs.gov/taxtopics/tc305"
    },
    {
      "id": "src-submit911",
      "title": "TAS — Submit a request for assistance",
      "detail": "Submitted via tas.form.911.request.for.assistance@irs.gov · fax (855) 828-2723",
      "url": "https://www.taxpayeradvocate.irs.gov/contact-us/submit-a-request-for-assistance/"
    },
    {
      "id": "src-f911",
      "title": "IRS — Form 911, Request for Taxpayer Advocate Service Assistance (Rev. 6-2026)",
      "detail": "Mail: 7940 Kentucky Dr., Stop MS 11-G, Florence, KY 41042",
      "url": "https://www.irs.gov/pub/irs-pdf/f911.pdf"
    },
    {
      "id": "src-tascontact",
      "title": "TAS — Contact TAS (1-877-777-4778 · find a local TAS office)",
      "detail": "Toll-free case line 1-877-777-4778",
      "url": "https://www.taxpayeradvocate.irs.gov/contact-us/"
    },
    {
      "id": "src-taskqualify",
      "title": "TAS — Can TAS help me with my tax issue? (qualifying reasons 1–9)",
      "detail": "Final determination is made by a TAS Advocate",
      "url": "https://www.taxpayeradvocate.irs.gov/can-tas-help-me-with-my-tax-issue/"
    },
    {
      "id": "src-litc",
      "title": "TAS — Low Income Taxpayer Clinics (2026 income ceilings, clinic finder)",
      "detail": "250% of federal poverty guidelines · disputes usually under $50,000",
      "url": "https://www.taxpayeradvocate.irs.gov/litc/"
    },
    {
      "id": "src-irs-litc",
      "title": "IRS — Low Income Taxpayer Clinics",
      "detail": "Page last updated 20-Nov-2026",
      "url": "https://www.irs.gov/advocate/low-income-taxpayer-clinics"
    },
    {
      "id": "src-vita",
      "title": "IRS — Free tax return preparation for qualifying taxpayers (VITA/TCE)",
      "detail": "Page last updated 19-Oct-2026",
      "url": "https://www.irs.gov/individuals/free-tax-return-preparation-for-qualifying-taxpayers"
    },
    {
      "id": "src-rights",
      "title": "TAS — Taxpayer Bill of Rights",
      "detail": "Ten rights every taxpayer has",
      "url": "https://www.taxpayeradvocate.irs.gov/get-help/taxpayer-rights/"
    },
    {
      "id": "src-phishing",
      "title": "IRS — Report fake IRS, Treasury or tax-related emails and messages",
      "detail": "The IRS does not initiate contact by email, text, or social media",
      "url": "https://www.irs.gov/help/report-fraud/report-fake-irs-treasury-or-tax-related-emails-and-messages"
    }
  ]
};
})(typeof self !== 'undefined' ? self : this);
