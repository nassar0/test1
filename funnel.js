(() => {
  "use strict";

  const SALLA_PAYMENT_URL = "https://withnourah.com/payment/p711841340";
  const SALLA_PDP_URL = "https://withnourah.com/%D9%83%D8%AA%D8%A7%D8%A8-%D9%81%D9%88%D8%B6%D9%89-%D8%A7%D9%84%D8%B9%D9%84%D8%A7%D9%82%D8%A7%D8%AA/p711841340";
  const WHATSAPP_RESCUE_BASE = "https://wa.me/966535650491";
  const STORAGE_STATE_KEY = "noura_quiz_state_v1";
  const STORAGE_CLICKED_KEY = "noura_clicked_checkout";
  const LOADING_CTA_LABEL = "جاري تجهيز صفحة الدفع الآمنة في سلة";

  const PROFILE_WA_LABELS = {
    high_manipulation: "قلب الطاولة والتلاعب الخفي",
    high_drain: "الاستنزاف الصامت والمجاملة",
    boundary_guilt: "تآكل الحدود وعقدة الذنب",
    moderate_preventive: "ضغوط متفرقة وترتيب حدود"
  };

  const RELATIONS = {
    partner: {
      label: "شريك الحياة أو الخطيب",
      phrase: "مع شريك حياتك",
      possessive: "شريك حياتك"
    },
    family: {
      label: "أحد أفراد الأهل والقرابة",
      phrase: "مع أهلك وقرابتك",
      possessive: "الشخص القريب من أهلك"
    },
    friend: {
      label: "صديقة قريبة",
      phrase: "مع صديقتك القريبة",
      possessive: "صديقتك"
    },
    work: {
      label: "بيئة الدوام والعمل",
      phrase: "في بيئة دوامك",
      possessive: "الطرف الثاني في الدوام"
    }
  };

  const QUESTIONS = [
    {
      id: "relation",
      axis: "context",
      axisLabel: "تحديد نوع العلاقة",
      title: "أي علاقة في حياتك الحين تاخذ أكبر جزء من تفكيرك وطاقتك؟",
      hint: "اختيارك هنا يضبط التشخيص والردود الجاهزة على نفس الموقف اللي تعيشينه.",
      options: [
        { value: "partner", text: "شريك الحياة أو الخطيب", score: 0 },
        { value: "family", text: "أحد أفراد الأهل والقرابة", score: 0 },
        { value: "friend", text: "صديقة قريبة", score: 0 },
        { value: "work", text: "بيئة الدوام والعمل", score: 0 }
      ]
    },
    {
      id: "q2",
      axis: "drain",
      axisLabel: "مؤشر استنزاف الطاقة",
      title: "بعد ما تخلصين مكالمة أو جلسة مع هالشخص، وش أول شعور يجيك في الغالب؟",
      hint: "اختاري الأقرب لإحساسك الفعلي في آخر شهر.",
      options: [
        { value: "heavy", text: "ثقل وتعب كأني كنت في امتحان أو أدافع عن نفسي", score: 3 },
        { value: "replay", text: "أعيد الكلام في راسي وأفكر هل قلت شي يزعل", score: 2 },
        { value: "calm", text: "أحس براحة أغلب الوقت والتوتر يصير بس وقت الخلاف", score: 1 }
      ]
    },
    {
      id: "q3",
      axis: "drain",
      axisLabel: "مؤشر استنزاف الطاقة",
      title: "لما يطلب منك شي فوق طاقتك أو وقتك ما يسمح، وش تسوين في العادة؟",
      hint: "ما فيه إجابة صح أو خطأ، الصدق هنا يطلع لك نتيجة أدق.",
      options: [
        { value: "yes_burn", text: "أوافق وأقول عادي وأضغط على نفسي عشان ما يصير زعل", score: 3 },
        { value: "long_excuse", text: "أعتذر بس أكتب تبرير طويل وأشيل هم ردة الفعل", score: 2 },
        { value: "clear_no", text: "أعتذر بهدوء ووضوح بدون ما أشيل هم", score: 1 }
      ]
    },
    {
      id: "q4",
      axis: "manipulation",
      axisLabel: "مؤشر قلب الطاولة والتلاعب",
      title: "لو فتحتي موضوع ضايقك بهدوء، كيف يمشي النقاش بينكم؟",
      hint: "فكري في آخر موقف صارحتيه فيه بشي يزعجك.",
      options: [
        { value: "flip", text: "ينقلب الموضوع علي وأطلع أنا الحساسة أو الغلطانة وأعتذر بالنهاية", score: 3 },
        { value: "silent", text: "يقابلني بصمت عقابي أو تجاهل لين أتنازل وأقفل السالفة", score: 2 },
        { value: "resolve", text: "نختلف في البداية بس نسمع بعض ونتفاهم", score: 1 }
      ]
    },
    {
      id: "q5",
      axis: "manipulation",
      axisLabel: "مؤشر قلب الطاولة والتلاعب",
      title: "كيف توصفين استقرار التعامل معك بين يوم ويوم؟",
      hint: "انتبهي لنمط التقلب مو لموقف عابر مرة وحدة.",
      options: [
        { value: "hot_cold", text: "اهتمام قريب يوم، وجفاف أو نقد جارح اليوم اللي بعده بدون سبب واضح", score: 3 },
        { value: "eggshells", text: "هدوء حذر وأحس إني أحسب حساب كل كلمة عشان ما يتعكر الجو", score: 2 },
        { value: "steady", text: "تعامل واضح ومستقر في أغلب الأوقات", score: 1 }
      ]
    },
    {
      id: "q6",
      axis: "boundaries",
      axisLabel: "مؤشر وضوح الحدود",
      title: "أي جانب من حدودك تحسينه أكثر شي مستباح في هالعلاقة؟",
      hint: "الحدود تشمل مشاعرك ووقتك ومساحتك وفلوسك وخصوصيتك.",
      options: [
        { value: "emotional", text: "مشاعري وطاقتي — أشيل هم مزاج الطرف الثاني طول اليوم", score: 3 },
        { value: "time_space", text: "وقتي ومساحتي وخصوصيتي — توقعات إني متاحة دايم وتدخل في قراراتي", score: 3 },
        { value: "obligations", text: "التزاماتي وفلوسي — عطاء وخدمات مستمرة بدون تقدير متبادل", score: 2 },
        { value: "mild", text: "حدودي واضحة إلى حد كبير بس أحتاج أثبتها بهدوء وقت الضغوط", score: 1 }
      ]
    },
    {
      id: "q7",
      axis: "boundaries",
      axisLabel: "العائق الأكبر وقت الموقف",
      title: "وش أكثر شي يوقفك لما تقررين تحطين حد واضح وتحمين راحتك؟",
      hint: "هالسؤال يحدد الأداة اللي بتفيدك أكثر شي الليلة.",
      options: [
        { value: "words", text: "ما تحضرني الجملة المناسبة وقت الموقف فأسكت ثم أندم بعدها", score: 3 },
        { value: "guilt", text: "تأنيب الضمير وخوفي أطلع قاسية أو أخسر العلاقة", score: 3 },
        { value: "conflict", text: "خوفي يكبر الموضوع ويتحول لصدام ما لي طاقة عليه", score: 2 }
      ]
    }
  ];

  const BLOCKER_EXPLANATIONS = {
    words: "واللي يزيد الضغط عليك أكثر إن الجملة الهادية ما تحضرك لحظة التوتر، فتختارين السكوت عشان تعدي الموقف، وبعدها ترجعين تعيدين السالفة في راسك وتندمين.",
    guilt: "واللي يخليك تتراجعين عن حدك كل مرة هو تأنيب الضمير، مع إن قول لا بأدب وهدوء مو قسوة ولا قطيعة، بالعكس هو اللي يحفظ العلاقة من التراكم والانفجار.",
    conflict: "واللي يربكك أكثر هو خوفك إن أي مصارحة تتحول لصدام متعب، فتسكتين على أشياء صغيرة لين تصير ثقيلة على صدرك وتستنزف طاقتك."
  };

  const BOOK_SECTIONS = [
    {
      num: "01",
      title: "ليش نستنزف في العلاقات؟",
      desc: "فهم جذور الاستنزاف العاطفي وكيف يتكرر النمط بدون ما تنتبهين."
    },
    {
      num: "02",
      title: "اختبار علاقتك وجدول المقارنة",
      desc: "أداة تطبيقية تفرق بوضوح بين العلاقة اللي تشحنك والعلاقة اللي تستنزفك."
    },
    {
      num: "03",
      title: "علامات التلاعب النفسي",
      desc: "كشف 6 أساليب شائعة للتلاعب مثل التلاعب بالواقع والقصف بالحب والمعاملة الصامتة."
    },
    {
      num: "04",
      title: "أنواع الحدود الستة ومستوياتها",
      desc: "خريطة عملية لحدود مشاعرك ومساحتك ووقتك وفلوسك وخصوصيتك وعلاقاتك."
    },
    {
      num: "05",
      title: "سيناريوهات وردود جاهزة",
      desc: "جمل عملية للمواقف الصعبة مع الشريك والأهل والصديقات وفي الدوام مع تمارين."
    },
    {
      num: "06",
      title: "التطبيق والتتبع",
      desc: "خطة أسبوع تبدين فيها بحد واحد ومتتبع شهري لطاقتك وقائمة مراجعة هادية."
    }
  ];

  const PROFILES = {
    high_manipulation: {
      headline: "نتيجتك تشير لنمط قلب الطاولة والتلاعب الخفي",
      summary: (rel) =>
        `في علاقتك ${rel.phrase}، التعب مو بس من ضغط عادي، التعب من دورة متكررة تخليك تشكين في مشاعرك: كل ما حاولتي تشرحين شي ضايقك بهدوء، يتغير مسار الكلام أو يدخل الصمت العقابي لين تضطرين أنتي تعتذرين عشان يرجع الهدوء.`,
      bridge:
        "الردان اللي فوق يوقفون قلب الطاولة في موقف الليلة، لكن الشخص المعتاد على التلاعب يغير أسلوبه من لوم لصمت عقابي ثم لقصف بالحب. عشان ما تنجرفين مرة ثانية، تحتاجين تعرفين الأساليب الستة للتلاعب وتقرين الردود الجاهزة لها كلها في مكان واحد.",
      prioritySections: ["03", "05"],
      exerciseTitle: "تمرين الـ 24 ساعة الجاية: قاعدة توقيف التبرير",
      exerciseBody:
        "في أول موقف يحاول فيه الطرف الثاني يحول نقاشك إلى دفاع عن نفسك، كرري جملتك الهادية مرة وحدة بس بدون ما تدخلين في شرح طويل أو اعتذار عن مشاعرك، واتركي المساحة تهدأ.",
      scripts: {
        partner: [
          {
            situation: "لما ينقلب النقاش وتطلعين أنتي الغلطانة",
            quote: "أنا ما فتحت الموضوع عشان ألومك، أنا أتكلم عن الموقف اللي ضايقني اليوم. خلنا نركز عليه لحاله ولما نخلص أسمعك في أي موضوع ثاني.",
            tip: "نبرة هادية وصوت منخفض بدون إعادة شرح"
          },
          {
            situation: "وقت الصمت العقابي أو التجاهل بعد المصارحة",
            quote: "أحترم إنك تحتاج وقت تهدأ، أنا موجودة نتفاهم بهدوء متى ما كنت جاهز، بس ما أقدر أمشي الموضوع كأنه ما صار شي.",
            tip: "تثبيت للحد بدون ملاحقة أو تنازل"
          }
        ],
        family: [
          {
            situation: "لما يتحول عتابك الهادئ إلى اتهام إنك حساسة",
            quote: "مكانتكم محفوظة عندي، بس هالأسلوب يجرحني وما أرتاح فيه. أقولك هالكلام بهدوء لأني أبي علاقتنا تبقى طيبة بدون تراكم.",
            tip: "تقدير واضح + حد ثابت في نفس الجملة"
          },
          {
            situation: "وقت التدخل في قراراتك مع تحميلك الذنب",
            quote: "أقدر خوفكم وحرصكم علي، والقرار هذا درسته ورتبته بنفسي، وأتمنى تدعموني فيه براحة.",
            tip: "شكر مختصر بدون فتح باب التبرير"
          }
        ],
        friend: [
          {
            situation: "لما تلومك صديقتك إنك مقصرة رغم ضغطك",
            quote: "معزتك عندي معروفة وما تتقاس بكثرة الردود، هالفترة مضغوطة وأحتاج مساحة أرتاح فيها، ولما أروق نتواصل.",
            tip: "وضوح هادئ بدون اعتذار مبالغ"
          },
          {
            situation: "لما ينقلب كلامك الصريح لزعل مفاجئ",
            quote: "أحب نكون صريحين بدون ما نخسر بعض، كلامي كان عن هالموقف بالتحديد مو تقليل فيك، خلينا نأجل النقاش لين يهدأ الجو.",
            tip: "إرجاع الكلام لحجمه الطبيعي"
          }
        ],
        work: [
          {
            situation: "لما يتحمل عليك تقصير مو من مسؤوليتك",
            quote: "خلنا نرجع لتوزيع المهام المكتوب عشان نكون دقيقين: هالجزء سلمته في وقته، والجزء الثاني ما كان ضمن نطاقي، نقدر نرتب أولويته الحين لو حاب.",
            tip: "العودة للحقائق المكتوبة بهدوء مهني"
          },
          {
            situation: "وقت الضغط العاطفي عشان تقبلين شغل إضافي",
            quote: "أحرص أطلع شغلي بأفضل جودة، والوقت المتاح عندي اليوم مغطى بالمهام الحالية. أقدر أستلم الطلب الجديد يوم الأحد أو نعيد ترتيب الأولويات.",
            tip: "خيار عملي واضح بدل القبول تحت الضغط"
          }
        ]
      }
    },
    high_drain: {
      headline: "نتيجتك تشير لنمط الاستنزاف الصامت والمجاملة على حساب نفسك",
      summary: (rel) =>
        `في علاقتك ${rel.phrase}، المشكلة الأكبر إنك تعطين وتقولين عادي وأنتي من داخلك متعبة. جسمك وأعصابك يدفعون فاتورة المجاملة بعد كل مكالمة أو لقاء، ومع الوقت يتحول العطاء لثقل صامت يسرق راحتك.`,
      bridge:
        "الجملتان اللي فوق يوقفون النزيف في أول موقف جاي، بس كسر عادة المجاملة اللي تعودتي عليها سنين يحتاج جدول واضح يفرق بين العلاقة اللي تشحنك واللي تستنزفك، وخطة أسبوع تبدين فيها بحد واحد بدون ما تشيلين هم الزعل.",
      prioritySections: ["01", "02"],
      exerciseTitle: "تمرين الـ 24 ساعة الجاية: مهلة العشر ثواني قبل كلمة عادي",
      exerciseBody:
        "في أي طلب يجيك خلال اليوم الجاي، لا تردين بكلمة عادي أو أبشر على طول. خذي نفس وقولي: بشوف جدولي وأرد عليك بعد شوي. هالمهلة الصغيرة تكسر الرد التلقائي وتعطيك وقت تقيسين طاقتك بصدق.",
      scripts: {
        partner: [
          {
            situation: "لما ينطلب منك شي فوق طاقتك اليوم",
            quote: "ودي أساعدك، بس طاقتي اليوم خلصت وما أقدر أسوي هالشي الحين. نقدر نأجله لبكرة أو نشوف حل ثاني يناسبنا.",
            tip: "صدق هادئ بدون تبرير طويل"
          },
          {
            situation: "لما تحسين إنك دايم شايلة هم الجو لحالك",
            quote: "أحتاج هالساعة أرتاح فيها بهدوء عشان أرجع لك بطاقة زينة، خلنا نكمل كلامنا بعد ما أرتاح شوي.",
            tip: "طلب المساحة كاحتياج طبيعي مو هروب"
          }
        ],
        family: [
          {
            situation: "لما تكثر الطلبات والمجاملات على حساب راحتك",
            quote: "الله يعطيكم العافية، اليوم عندي التزامات وما أقدر أجي أو أخلص هالمشوار، إن شاء الله أرتب لها وقت ثاني يناسبني.",
            tip: "أدب ووضوح في سطرين بدون سرد أعذار"
          },
          {
            situation: "لما تنحطين في دور المنقذ لكل مشكلة",
            quote: "أتفهم إن الموضوع متعب ومقدرة ثقتكم فيني، بس هالمرة ما عندي الطاقة أتابعه بنفسي، تقدرون تشوفون خيار ثاني يسهلها عليكم.",
            tip: "تعاطف بدون حمل المسؤولية عن الكل"
          }
        ],
        friend: [
          {
            situation: "لما تتحول المكالمات لشكوى مستمرة تستنزفك",
            quote: "يا غالية أنا معك وأتمنى لك الخير، بس اليوم ذهني مرهق وما أقدر أسمع بتركيز. خلينا نتكلم في شي خفيف أو نكمل بكرة.",
            tip: "حماية طاقتك مع الحفاظ على الود"
          },
          {
            situation: "لما تجيك عزيمة أو طلب في وقت تحتاجين فيه راحة",
            quote: "كان ودي أشوفك، بس هالأسبوع محتاجة أرتاح في البيت وأشحن طاقتي، نعوضها الأسبوع الجاي على رواقة.",
            tip: "الراحة سبب كافي وما تحتاج عذر مختلق"
          }
        ],
        work: [
          {
            situation: "لما تطلب منك مهام خارج وقت الدوام",
            quote: "وصلتني رسالتك، أنا الحين خارج ساعات العمل وببدأ فيها أول شي بكرة الصباح عشان تاخذ حقها من التركيز.",
            tip: "حفظ وقتك المهني بأسلوب راقي وحازم"
          },
          {
            situation: "لما يعتمدون عليك في شغل غيرك لأنك ما ترفضين",
            quote: "جدولي هالأسبوع مكتمل بالمهام المسندة لي، فما أقدر أغطي هالجزء الإضافي بدون ما يتأثر تسليم شغلي الأساسي.",
            tip: "ربط الاعتذار بجودة العمل"
          }
        ]
      }
    },
    boundary_guilt: {
      headline: "نتيجتك تشير لنمط تآكل الحدود وعقدة الذنب",
      summary: (rel) =>
        `في علاقتك ${rel.phrase}، أنتي واعية بالكامل وين المشكلة، لكن كل ما جيتي تحطين حد واضح يشتغل صوت الذنب جواك ويخليك تتراجعين أو تبررين زيادة، فيوصل للطرف الثاني إن حدودك قابلة للتراجع مع شوية ضغط.`,
      bridge:
        "الجملتان اللي فوق يعطونك بداية ثابتة الليلة، لكن الثبات على حدودك الستة (مشاعرك، وقتك، مساحتك، فلوسك، خصوصيتك وعلاقاتك) بدون ما يغلبك تأنيب الضمير يحتاج خريطة واضحة ومواقف تطبيقية وتمارين تتابعين فيها تقدمك كل أسبوع.",
      prioritySections: ["04", "06"],
      exerciseTitle: "تمرين الـ 24 ساعة الجاية: قاعدة الجملة الواحدة بدون تبرير",
      exerciseBody:
        "اختاري حد واحد بسيط اليوم — مثل وقت ردك أو مساحتك الخاصة — وقوليه في جملة وحدة مهذبة بدون كلمة لأن أو سرد تفاصيل. تحملي أول دقيقتين من شعور الذنب، والشعور يهدأ أول ما يثبت الحد.",
      scripts: {
        partner: [
          {
            situation: "لحماية مساحتك وخصوصيتك بدون برود",
            quote: "أحب نكون قريبين من بعض، وبنفس الوقت هالجانب يخصني وأرتاح أرتبه بطريقتي، ومقدرة تفهمك لهالشي.",
            tip: "قرب وحد واضح في نفس الوقت"
          },
          {
            situation: "لما تحسين بتأنيب ضمير بعد ما قلتي لا",
            quote: "أعرف إنك كنت تتمنى أوافق اليوم، ومقدرة زعلك، بس قراري هذا عشان أكون مرتاحة وصادقة معك بدون ضغط.",
            tip: "تقدير مشاعره بدون التراجع عن قرارك"
          }
        ],
        family: [
          {
            situation: "لما يصير فيه تدخل في خصوصيتك أو قراراتك",
            quote: "أحترم رأيكم وأعرف إنه من محبة، بس هالموضوع يخصني وأرتاح إني ما أفتحه للنقاش هالفترة.",
            tip: "حد واضح ومهذب يقفل الباب بهدوء"
          },
          {
            situation: "لحماية حدودك المالية أو التزاماتك بدون حرج",
            quote: "أحب أساعد باللي أقدر عليه، بس ميزانيتي والتزاماتي هالشهر مرتبة وما تسمح لي أشارك بهالمبلغ.",
            tip: "وضوح مباشر بدون كشف تفاصيل راتبك"
          }
        ],
        friend: [
          {
            situation: "لما تتعدى الصديقة على خصوصيتك بأسئلة محرجة",
            quote: "أقدر اهتمامك يا غالية، بس هالموضوع أفضل أحتفظ بتفاصيله لنفسي الحين، خلينا نغير السالفة.",
            tip: "إغلاق لطيف وحازم بدون توتر"
          },
          {
            situation: "لما تطلب خدمة مستمرة تتعدى استطاعتك",
            quote: "أحب أوقف معك، بس هالخدمة صعبة علي الحين وما أقدر ألتزم فيها عشان ما أضغط نفسي ولا أقصر معك.",
            tip: "الصراحة تمنع التراكم وتبقي الصداقة نظيفة"
          }
        ],
        work: [
          {
            situation: "لما يطلب منك شي خارج صلاحيتك أو وقتك",
            quote: "مقدرة ثقتكم، لكن هالطلب خارج نطاق مهامي الحالية، الأفضل نرجعه للشخص المختص عشان ينجز بالشكل الصح.",
            tip: "ثبات مهني بدون اعتذار زائد"
          },
          {
            situation: "لحماية تركيزك من المقاطعات المستمرة",
            quote: "عندي تسليم مهم أحتاج أركز عليه الساعة الجاية، برجع أتواصل معك على الساعة ثنتين ونرتب موضوعك.",
            tip: "تحديد موعد بديل يثبت حدك بلطف"
          }
        ]
      }
    },
    moderate_preventive: {
      headline: "علاقتك فيها ضغوط متفرقة تحتاج ترتيب حدود هادئ",
      summary: (rel) =>
        `الخبر المطمئن إن إجاباتك ${rel.phrase} ما تظهر تلاعب حاد أو استنزاف مزمن، وهذا شي إيجابي. التوتر اللي تحسين فيه يظهر في الغالب في لحظات الضغط أو سوء الفهم، وترتيب حدودك مبكر يمنع أي تراكم مستقبلي.`,
      bridge:
        "ما تحتاجين خطوات طوارئ الحين، لكن لو تحبين يكون عندك مرجع عملي مرتب في جوالك يرجع لك وقت المواقف المحرجة ويعطيك ردود جاهزة وخطة أسبوع هادية تحافظ على توازنك، دليل فوضى العلاقات بيكون إضافة مريحة لك.",
      prioritySections: ["04", "05"],
      exerciseTitle: "تمرين الـ 24 ساعة الجاية: توضيح توقع واحد قبل ما يصير خلاف",
      exerciseBody:
        "اختاري تفصيل صغير يتكرر ويضايقك بهدوء — مثل وقت التواصل أو طريقة الطلب — وعبري عنه في وقت رايق قبل ما يحصل الموقف. الحدود اللي تنقال وقت الهدوء تنقبل بسهولة أكبر بكثير.",
      scripts: {
        partner: [
          {
            situation: "لتوضيح احتياجك في وقت رايق قبل أي زعل",
            quote: "أحب علاقتنا تبقى مريحة دايم، وعشان كذا بقولك شي صغير يفرق معي: لما أكون مضغوطة أحتاج أسمع منك تفهم قبل أي حلول.",
            tip: "تعبير وقائي يبني قرب ووضوح"
          },
          {
            situation: "عند اختلاف بسيط قبل ما يكبر",
            quote: "أنا فاهمة وجهة نظرك، خلني أشرح لك وش حسيت فيه بهدوء عشان نطلع بحل يريحنا الاثنين.",
            tip: "تسمية الشعور بدون اتهام"
          }
        ],
        family: [
          {
            situation: "لتنظيم وقتك وتواصلك بدون حساسية",
            quote: "أحب جمعتنا وأحرص عليها، وهالفترة وقتي مضغوط شوي فبكون متواجدة في الأوقات اللي تناسبني بطاقة حلوة.",
            tip: "توقع واضح يريح الطرفين"
          },
          {
            situation: "عند تعليق عابر يضايقك",
            quote: "أدري نيتكم طيبة، بس هالتعليق يضايقني شوي وأفضل ما نكرره عشان نجلس مرتاحين.",
            tip: "تنبيه خفيف وسريع في وقته"
          }
        ],
        friend: [
          {
            situation: "لتنظيم مساحة التواصل بينكم",
            quote: "مرات أتأخر في الرد لما أكون مشغولة، بس حبيت أقولك إن معزتك ثابتة وأرد عليك دايم أول ما أفضى.",
            tip: "طمأنة تحفظ وقتك بدون سوء فهم"
          },
          {
            situation: "للاعتذار اللطيف عن طلعة بدون حرج",
            quote: "اليوم مالي طاقة للطلعة، خلينا نخليها نهاية الأسبوع عشان أنبسط معك صح.",
            tip: "صراحة بسيطة تعزز الثقة"
          }
        ],
        work: [
          {
            situation: "لتثبيت توقعات واضحة من بداية الأسبوع",
            quote: "عشان نضمن أفضل نتيجة، هذي الأولويات اللي بركز عليها هالأسبوع وأي طلب جديد نرتبه في جدول الأسبوع الجاي.",
            tip: "تنظيم استباقي يمنع الضغط"
          },
          {
            situation: "لطلب وضوح أكثر في المهام",
            quote: "ممكن نحدد المخرج المطلوب والوقت النهائي بالضبط عشان أرتب شغلي عليه بدون ما يصير تعارض؟",
            tip: "الوضوح المهني يحمي طاقتك"
          }
        ]
      }
    }
  };

  // DOM References
  const topBar = document.querySelector(".top-bar");
  const appMain = document.getElementById("app-main");
  const headerStep = document.getElementById("header-step");
  const progressRail = document.getElementById("progress-rail");
  const progressFill = document.getElementById("progress-fill");

  const screenEntry = document.getElementById("screen-entry");
  const screenQuiz = document.getElementById("screen-quiz");
  const screenAnalyzing = document.getElementById("screen-analyzing");
  const screenResult = document.getElementById("screen-result");

  const btnStart = document.getElementById("btn-start");
  const btnBack = document.getElementById("btn-back");
  const btnBackLabel = document.getElementById("btn-back-label");
  const quizProgressText = document.getElementById("quiz-progress-text");
  const questionTitle = document.getElementById("question-title");
  const questionHint = document.getElementById("question-hint");
  const optionsStack = document.getElementById("options-stack");

  const analyzingTitle = document.getElementById("analyzing-title");
  const analysisSteps = [...document.querySelectorAll("#analysis-steps li")];

  const resultHeadline = document.getElementById("result-headline");
  const resultContextLine = document.getElementById("result-context-line");
  const axisTable = document.getElementById("axis-table");
  const diagnosisCopy = document.getElementById("diagnosis-copy");
  const btnRestart = document.getElementById("btn-restart");

  const scriptsIntro = document.getElementById("scripts-intro");
  const scriptsStack = document.getElementById("scripts-stack");
  const exerciseTitle = document.getElementById("exercise-title");
  const exerciseBody = document.getElementById("exercise-body");
  const bridgeExplanation = document.getElementById("bridge-explanation");

  const bookToc = document.getElementById("book-toc");
  const igHelper = document.getElementById("ig-helper");
  const scriptsHeading = document.getElementById("scripts-heading");
  const ctaBuyFast = document.getElementById("cta-buy-fast");
  const fastMeta = document.getElementById("fast-meta");
  const fastSallaNote = document.getElementById("fast-salla-note");
  const ctaSafariFast = document.getElementById("cta-safari-fast");
  const ctaSafariFastLabel = document.getElementById("cta-safari-fast-label");
  const safariFallback = document.getElementById("safari-fallback");
  const safariFallbackText = document.getElementById("safari-fallback-text");
  const btnCopyCheckoutFallback = document.getElementById("btn-copy-checkout-fallback");
  const fallbackCopyStatus = document.getElementById("fallback-copy-status");
  const bounceRescue = document.getElementById("bounce-rescue");
  const bounceCopyRow = document.getElementById("bounce-copy-row");
  const btnCopyCheckoutBounce = document.getElementById("btn-copy-checkout-bounce");
  const bounceCopyStatus = document.getElementById("bounce-copy-status");
  const waRescueBounce = document.getElementById("wa-rescue-bounce");
  const waRescueOffer = document.getElementById("wa-rescue-offer");
  const ctaBuyMain = document.getElementById("cta-buy-main");
  const ctaBuySticky = document.getElementById("cta-buy-sticky");
  const ctaStorePdp = document.getElementById("cta-store-pdp");
  const stickyBar = document.getElementById("sticky-bar");

  // Audio references
  const audioEl = document.getElementById("noura-audio");
  const voiceToggle = document.getElementById("voice-toggle");
  const iconPlay = document.getElementById("icon-play");
  const iconPause = document.getElementById("icon-pause");
  const voiceRange = document.getElementById("voice-range");
  const voiceTime = document.getElementById("voice-time");

  // State
  let currentIndex = 0;
  const answers = {};
  let advanceTimer = null;
  let activeProfileKey = null;
  let screen9EnvSent = false;
  let safariWatchdogTimer = null;
  let safariBreakoutPending = false;
  let lastAnnouncement = "";
  const copyResetTimers = new WeakMap();

  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function trackMeta(eventName, params) {
    try {
      if (typeof window.fbq === "function") {
        window.fbq("track", eventName, params || {});
      }
    } catch (_) {}
    try {
      if (typeof window.gtag === "function") {
        window.gtag("event", eventName, params || {});
      }
    } catch (_) {}
  }

  function trackCustomMeta(eventName, params) {
    try {
      if (typeof window.fbq === "function") {
        window.fbq("trackCustom", eventName, params || {});
      }
    } catch (_) {}
    try {
      if (typeof window.gtag === "function") {
        window.gtag("event", eventName, params || {});
      }
    } catch (_) {}
  }

  function buildTrackedUrl(baseUrl, profileKey) {
    try {
      const target = new URL(baseUrl);
      const current = new URLSearchParams(window.location.search);
      ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid"].forEach((key) => {
        const val = current.get(key);
        if (val) target.searchParams.set(key, val);
      });
      if (profileKey) {
        target.searchParams.set("quiz_profile", profileKey);
      }
      return target.toString();
    } catch (_) {
      return baseUrl;
    }
  }

  function buildWhatsAppRescueUrl(profileKey) {
    const label = PROFILE_WA_LABELS[profileKey] || "تشخيص العلاقة";
    const text = `السلام عليكم، خلصت تشخيص العلاقة (نمط: ${label}) وأبي أطلب كتاب فوضى العلاقات (64 ريال)، واجهتني مشكلة في صفحة الدفع.`;
    return `${WHATSAPP_RESCUE_BASE}?text=${encodeURIComponent(text)}`;
  }

  function detectBrowserEnv() {
    const params = new URLSearchParams(window.location.search);
    const previewUa = params.get("preview_ua");
    const valid = ["ig_ios", "fb_ios", "ig_android", "safari_ios", "other"];
    if (previewUa && valid.includes(previewUa)) {
      return { uaBucket: previewUa, apNative: previewUa === "safari_ios", isPreview: true };
    }
    if (params.get("preview_ig") === "1") {
      return { uaBucket: "ig_ios", apNative: false, isPreview: true };
    }

    const ua = navigator.userAgent || "";
    const isIos = /iPhone|iPad|iPod/i.test(ua);
    const isAndroid = /Android/i.test(ua);
    const isInstagram = /Instagram/i.test(ua);
    const isFacebook = /FBAN|FBAV|FBIOS|FB_IAB|Messenger/i.test(ua);

    let apNative = false;
    try {
      apNative = !!(
        typeof window.ApplePaySession === "function" &&
        typeof window.ApplePaySession.canMakePayments === "function" &&
        window.ApplePaySession.canMakePayments()
      );
    } catch (_) {
      apNative = false;
    }

    if (isIos && isInstagram) return { uaBucket: "ig_ios", apNative, isPreview: false };
    if (isIos && isFacebook) return { uaBucket: "fb_ios", apNative, isPreview: false };
    if (isAndroid && (isInstagram || isFacebook)) return { uaBucket: "ig_android", apNative: false, isPreview: false };
    if (isIos && !/CriOS|FxiOS|EdgiOS/i.test(ua)) return { uaBucket: "safari_ios", apNative, isPreview: false };
    return { uaBucket: "other", apNative, isPreview: false };
  }

  const browserEnv = detectBrowserEnv();

  function encodeAnswersCode() {
    let code = "";
    for (let i = 0; i < QUESTIONS.length; i += 1) {
      const q = QUESTIONS[i];
      const val = answers[q.id]?.value;
      const idx = q.options.findIndex((o) => o.value === val);
      if (idx < 0) return null;
      code += String(idx);
    }
    return code;
  }

  function decodeAnswersCode(code) {
    if (!code || !/^[0-3]{7}$/.test(code)) return false;
    const next = {};
    for (let i = 0; i < QUESTIONS.length; i += 1) {
      const q = QUESTIONS[i];
      const idx = Number(code[i]);
      const opt = q.options[idx];
      if (!opt) return false;
      next[q.id] = { value: opt.value, score: opt.score, text: opt.text };
    }
    Object.keys(answers).forEach((k) => delete answers[k]);
    Object.assign(answers, next);
    return true;
  }

  function persistQuizResult() {
    const code = encodeAnswersCode();
    if (!code) return;
    try {
      window.sessionStorage.setItem(STORAGE_STATE_KEY, code);
    } catch (_) {}
    try {
      const cleanUrl = `${window.location.pathname}${window.location.search}#r=${code}`;
      window.history.replaceState(null, "", cleanUrl);
    } catch (_) {}
  }

  function clearPersistedQuizResult() {
    try {
      window.sessionStorage.removeItem(STORAGE_STATE_KEY);
      window.sessionStorage.removeItem(STORAGE_CLICKED_KEY);
    } catch (_) {}
    try {
      const cleanUrl = `${window.location.pathname}${window.location.search}`;
      window.history.replaceState(null, "", cleanUrl);
    } catch (_) {}
  }

  function hasClickedCheckout() {
    try {
      return window.sessionStorage.getItem(STORAGE_CLICKED_KEY) === "1";
    } catch (_) {
      return false;
    }
  }

  function markCheckoutClicked() {
    try {
      window.sessionStorage.setItem(STORAGE_CLICKED_KEY, "1");
    } catch (_) {}
  }

  function resetBuyButtonLabels() {
    [ctaBuyFast, ctaBuyMain, ctaBuySticky].forEach((link) => {
      if (!link) return;
      link.classList.remove("is-loading");
      const labelEl = link.querySelector(".btn-label");
      if (labelEl && link.dataset.origLabel) {
        labelEl.textContent = link.dataset.origLabel;
      }
    });
  }

  function syncBounceRescue() {
    if (!bounceRescue) return;
    const show = !screenResult.hidden && hasClickedCheckout();
    bounceRescue.hidden = !show;
    if (show && bounceCopyRow) {
      const showSafariCopy = browserEnv.uaBucket === "ig_ios" || browserEnv.uaBucket === "fb_ios";
      bounceCopyRow.hidden = !showSafariCopy;
    }
    if (show) {
      updateStickyVisibility();
    }
  }

  function cancelSafariWatchdog() {
    safariBreakoutPending = false;
    if (safariWatchdogTimer) {
      clearTimeout(safariWatchdogTimer);
      safariWatchdogTimer = null;
    }
  }

  function showScreen(target) {
    [screenEntry, screenQuiz, screenAnalyzing, screenResult].forEach((s) => {
      s.hidden = s !== target;
    });
    const inQuiz = target === screenQuiz;
    topBar.classList.toggle("is-quiz-mode", inQuiz);
    appMain.classList.toggle("is-result", target === screenResult);
    headerStep.hidden = !inQuiz;
    progressRail.hidden = !inQuiz;
    if (target !== screenResult) {
      stickyBar.hidden = true;
      appMain.classList.remove("has-sticky-pad");
    }
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }

  function renderQuestion(index) {
    if (advanceTimer) {
      clearTimeout(advanceTimer);
      advanceTimer = null;
    }
    currentIndex = index;
    const q = QUESTIONS[index];
    const stepNum = index + 1;

    headerStep.textContent = `السؤال ${stepNum} من ${QUESTIONS.length}`;
    progressFill.style.transform = `scaleX(${(stepNum / QUESTIONS.length).toFixed(4)})`;
    quizProgressText.textContent = q.axisLabel;
    btnBackLabel.textContent = index === 0 ? "البداية" : "رجوع للسؤال السابق";

    questionTitle.textContent = q.title;
    questionHint.textContent = q.hint;

    const selectedVal = answers[q.id]?.value || null;
    optionsStack.innerHTML = "";

    q.options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.setAttribute("aria-pressed", selectedVal === opt.value ? "true" : "false");

      const textSpan = document.createElement("span");
      textSpan.textContent = opt.text;

      const indicator = document.createElement("span");
      indicator.className = "option-indicator";
      indicator.setAttribute("aria-hidden", "true");
      indicator.innerHTML =
        '<svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.2 8.2l3.1 3.1 6.5-6.5"/></svg>';

      btn.appendChild(textSpan);
      btn.appendChild(indicator);

      btn.addEventListener("click", () => handleAnswer(q, opt, btn));
      optionsStack.appendChild(btn);
    });

    showScreen(screenQuiz);
    questionTitle.focus({ preventScroll: true });
  }

  function handleAnswer(question, option, clickedBtn) {
    answers[question.id] = {
      value: option.value,
      score: option.score,
      text: option.text
    };

    // Visual selection state immediately
    [...optionsStack.querySelectorAll(".option-btn")].forEach((b) => {
      b.setAttribute("aria-pressed", b === clickedBtn ? "true" : "false");
    });

    const delay = prefersReducedMotion() ? 0 : 200;
    if (advanceTimer) clearTimeout(advanceTimer);
    advanceTimer = setTimeout(() => {
      if (currentIndex < QUESTIONS.length - 1) {
        renderQuestion(currentIndex + 1);
      } else {
        runSynthesis();
      }
    }, delay);
  }

  function computeScores() {
    const drain = (answers.q2?.score || 1) + (answers.q3?.score || 1);
    const manipulation = (answers.q4?.score || 1) + (answers.q5?.score || 1);
    const boundaries = (answers.q6?.score || 1) + (answers.q7?.score || 1);
    const total = drain + manipulation + boundaries;
    const relationKey = answers.relation?.value || "partner";
    const blockerKey = answers.q7?.value || "words";

    let profileKey = "moderate_preventive";
    if (total <= 9) {
      profileKey = "moderate_preventive";
    } else if (manipulation >= 5 || (total >= 12 && manipulation >= drain && manipulation >= boundaries)) {
      profileKey = "high_manipulation";
    } else if (drain >= manipulation && drain >= boundaries && total >= 11) {
      profileKey = "high_drain";
    } else {
      profileKey = "boundary_guilt";
    }

    return { drain, manipulation, boundaries, total, relationKey, blockerKey, profileKey };
  }

  function runSynthesis() {
    const scores = computeScores();
    if (prefersReducedMotion()) {
      renderResult(scores);
      return;
    }

    analysisSteps.forEach((li) => li.classList.remove("is-done"));
    showScreen(screenAnalyzing);
    analyzingTitle.focus({ preventScroll: true });

    setTimeout(() => analysisSteps[0]?.classList.add("is-done"), 250);
    setTimeout(() => analysisSteps[1]?.classList.add("is-done"), 620);
    setTimeout(() => analysisSteps[2]?.classList.add("is-done"), 980);
    setTimeout(() => renderResult(scores), 1250);
  }

  function renderResult(scores, opts = {}) {
    const rel = RELATIONS[scores.relationKey] || RELATIONS.partner;
    const profile = PROFILES[scores.profileKey];
    activeProfileKey = scores.profileKey;

    persistQuizResult();

    if (!opts.restored) {
      trackMeta("Lead", {
        content_name: "fawda_relationship_diagnostic",
        content_category: scores.profileKey,
        relation: scores.relationKey
      });
    }

    if (!screen9EnvSent) {
      screen9EnvSent = true;
      try {
        if (typeof window.gtag === "function") {
          window.gtag("event", "screen9_env", {
            ua_bucket: browserEnv.uaBucket,
            ap_native: browserEnv.apNative
          });
        }
      } catch (_) {}
    }

    resultHeadline.textContent = profile.headline;
    resultContextLine.textContent = `العلاقة التي تم تقييمها: ${rel.label}`;

    // 3-Axis Editorial Score Rows
    const axes = [
      { label: "استنزاف الطاقة والمجاملة", val: scores.drain, max: 6 },
      { label: "قلب الطاولة والتلاعب الخفي", val: scores.manipulation, max: 6 },
      { label: "تآكل الحدود وعقدة الذنب", val: scores.boundaries, max: 6 }
    ];

    axisTable.innerHTML = "";
    axes.forEach((ax) => {
      const ratio = (ax.val / ax.max).toFixed(4);
      const isHigh = ax.val >= 5;
      const row = document.createElement("div");
      row.className = "axis-row";
      row.innerHTML = `
        <div class="axis-head">
          <span class="axis-label">${ax.label}</span>
          <span class="axis-score num ${isHigh ? "is-high" : ""}">${ax.val} من ${ax.max}</span>
        </div>
        <div class="axis-track" role="progressbar" aria-valuenow="${ax.val}" aria-valuemin="0" aria-valuemax="${ax.max}" aria-label="${ax.label}">
          <div class="axis-bar ${isHigh ? "is-high" : ""}" style="transform: scaleX(${ratio})"></div>
        </div>
      `;
      axisTable.appendChild(row);
    });

    // Clinical explanation
    diagnosisCopy.innerHTML = "";
    const p1 = document.createElement("p");
    p1.textContent = profile.summary(rel);
    const p2 = document.createElement("p");
    p2.textContent = BLOCKER_EXPLANATIONS[scores.blockerKey] || BLOCKER_EXPLANATIONS.words;
    diagnosisCopy.appendChild(p1);
    diagnosisCopy.appendChild(p2);

    // Tailored Free Scripts
    scriptsIntro.textContent = `هالجملتين مفصلتين لوضعك ${rel.phrase} عشان تحفظين حدودك بهدوء وتوقفين الاستنزاف من الليلة بدون انفعال:`;
    const pair = profile.scripts[scores.relationKey] || profile.scripts.partner;
    scriptsStack.innerHTML = "";

    pair.forEach((item) => {
      const card = document.createElement("div");
      card.className = "script-item";

      const sit = document.createElement("p");
      sit.className = "script-situation";
      sit.textContent = item.situation;

      const quote = document.createElement("p");
      quote.className = "script-quote";
      quote.textContent = `«${item.quote}»`;

      const actions = document.createElement("div");
      actions.className = "script-actions";

      const tip = document.createElement("span");
      tip.className = "script-tip";
      tip.textContent = item.tip;

      const copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.className = "btn-copy";
      copyBtn.innerHTML =
        '<svg viewBox="0 0 18 18" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="6" width="9" height="9" rx="1.5"/><path d="M12 6V4.5A1.5 1.5 0 0 0 10.5 3H4.5A1.5 1.5 0 0 0 3 4.5v6A1.5 1.5 0 0 0 4.5 12H6"/></svg><span>انسخي الجملة</span>';

      copyBtn.addEventListener("click", () => copyQuote(item.quote, copyBtn));

      actions.appendChild(tip);
      actions.appendChild(copyBtn);
      card.appendChild(sit);
      card.appendChild(quote);
      card.appendChild(actions);
      scriptsStack.appendChild(card);
    });

    // 24-Hour Reset Exercise
    exerciseTitle.textContent = profile.exerciseTitle;
    exerciseBody.textContent = profile.exerciseBody;

    // Clinical Bridge
    bridgeExplanation.textContent = profile.bridge;

    // Book Verbatim TOC with Dynamic Priority Highlight
    bookToc.innerHTML = "";
    BOOK_SECTIONS.forEach((sec) => {
      const isPrio = profile.prioritySections.includes(sec.num);
      const li = document.createElement("li");
      if (isPrio) li.className = "is-priority";
      li.innerHTML = `
        <span class="toc-num num" aria-hidden="true">${sec.num}</span>
        <div class="toc-body">
          <div class="toc-head">
            <strong>${sec.title}</strong>
            ${isPrio ? '<span class="toc-priority-note">الأولوية لحالتك</span>' : ""}
          </div>
          <p>${sec.desc}</p>
        </div>
      `;
      bookToc.appendChild(li);
    });

    // Checkout URLs with UTM + Profile Passthrough
    const paymentUrl = buildTrackedUrl(SALLA_PAYMENT_URL, scores.profileKey);
    const pdpUrl = buildTrackedUrl(SALLA_PDP_URL, scores.profileKey);
    const cleanPaymentUrl = paymentUrl.replace(/^https?:\/\//i, "");
    const waRescueUrl = buildWhatsAppRescueUrl(scores.profileKey);

    if (ctaBuyFast) ctaBuyFast.href = paymentUrl;
    ctaBuyMain.href = paymentUrl;
    ctaBuySticky.href = paymentUrl;
    ctaStorePdp.href = pdpUrl;
    if (waRescueBounce) waRescueBounce.href = waRescueUrl;
    if (waRescueOffer) waRescueOffer.href = waRescueUrl;

    // 3-UA Adaptive Promise-Continuity Meta, Salla Pre-Frame & Guarded Breakout CTA
    const ua = browserEnv.uaBucket;
    if (fastMeta) {
      if (ua === "safari_ios" && browserEnv.apNative) {
        fastMeta.innerHTML =
          '<span class="num">31</span> صفحة <bdi dir="ltr">PDF</bdi> &bull; تحميل على طول بعد الدفع &bull; <bdi dir="ltr">Apple Pay</bdi> ومدى';
      } else if (ua === "ig_ios" || ua === "fb_ios") {
        fastMeta.innerHTML =
          '<span class="num">31</span> صفحة <bdi dir="ltr">PDF</bdi> &bull; تحميل على طول بعد الدفع &bull; مدى و<bdi dir="ltr">STC Pay</bdi>';
      } else {
        fastMeta.innerHTML =
          '<span class="num">31</span> صفحة <bdi dir="ltr">PDF</bdi> &bull; تحميل على طول بعد الدفع &bull; مدى و<bdi dir="ltr">STC Pay</bdi> والبطاقة';
      }
    }
    if (fastSallaNote) {
      fastSallaNote.textContent =
        "خطوة سريعة في سلة: تكتبين بريدك ورمز التحقق عشان ينحفظ ملف الكتاب وتفتح طرق الدفع.";
    }

    if (ctaSafariFast) {
      if (ua === "ig_ios") {
        ctaSafariFast.hidden = false;
        ctaSafariFast.href = `instagram://extbrowser/?url=${encodeURIComponent(paymentUrl)}`;
        if (ctaSafariFastLabel) {
          ctaSafariFastLabel.innerHTML = 'افتحي الدفع في <bdi dir="ltr">Safari</bdi> لدفع <bdi dir="ltr">Apple Pay</bdi>';
        }
        if (safariFallbackText) {
          safariFallbackText.innerHTML =
            'لو ما فتح معك، اضغطي النقاط الثلاث أعلى الشاشة واختاري الفتح في <bdi dir="ltr">Safari</bdi> أو انسخي رابط الدفع.';
        }
      } else if (ua === "fb_ios") {
        ctaSafariFast.hidden = false;
        ctaSafariFast.href = `x-safari-https://${cleanPaymentUrl}`;
        if (ctaSafariFastLabel) {
          ctaSafariFastLabel.innerHTML = 'افتحي الدفع في <bdi dir="ltr">Safari</bdi> لدفع <bdi dir="ltr">Apple Pay</bdi>';
        }
        if (safariFallbackText) {
          safariFallbackText.innerHTML =
            'لو ما فتح معك، اضغطي النقاط الثلاث أعلى الشاشة واختاري الفتح في <bdi dir="ltr">Safari</bdi> أو انسخي رابط الدفع.';
        }
      } else if (ua === "ig_android") {
        ctaSafariFast.hidden = false;
        ctaSafariFast.href = `intent://${cleanPaymentUrl}#Intent;scheme=https;S.browser_fallback_url=${encodeURIComponent(paymentUrl)};end`;
        if (ctaSafariFastLabel) ctaSafariFastLabel.textContent = "افتحي الدفع في المتصفح الخارجي";
        if (safariFallbackText) {
          safariFallbackText.textContent =
            "لو ما فتح معك، اضغطي النقاط الثلاث أعلى الشاشة واختاري الفتح في المتصفح أو انسخي رابط الدفع.";
        }
      } else {
        ctaSafariFast.hidden = true;
      }
    }

    if (safariFallback) safariFallback.hidden = true;
    resetBuyButtonLabels();

    // Ensure Noura 28s audio metadata loads immediately once Screen 9 reveals
    if (audioEl.readyState < 1) {
      try {
        audioEl.load();
      } catch (_) {}
    } else if (Number.isFinite(audioEl.duration) && audioEl.duration > 0) {
      voiceTime.innerHTML = `<bdi dir="ltr">${formatTime(audioEl.duration)}</bdi>`;
    }

    // Conditional IG/FB iOS WebView Helper in lower offer section
    igHelper.hidden = !(ua === "ig_ios" || ua === "fb_ios");

    showScreen(screenResult);
    appMain.classList.add("has-sticky-pad");
    syncBounceRescue();
    resultHeadline.focus({ preventScroll: true });
    setupStickyObserver();
  }

  async function writeClipboard(text) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (_) {}

    // Non-readonly input fallback for iOS WebKit
    const previousFocus = document.activeElement;
    const input = document.createElement("input");
    input.type = "text";
    input.value = text;
    input.setAttribute("aria-hidden", "true");
    input.style.cssText =
      "position:fixed;inset-block-start:0;inset-inline-start:0;opacity:0;font-size:16px;pointer-events:none;";
    document.body.appendChild(input);
    try {
      input.focus({ preventScroll: true });
      input.select();
      input.setSelectionRange(0, text.length);
      return document.execCommand("copy");
    } catch (_) {
      return false;
    } finally {
      input.remove();
      if (previousFocus && typeof previousFocus.focus === "function") {
        previousFocus.focus({ preventScroll: true });
      }
    }
  }

  async function copyWithFeedback(text, btn, statusEl, successLabel, defaultLabel) {
    const ok = await writeClipboard(text);
    const label = btn.querySelector("span");
    const prevTimer = copyResetTimers.get(btn);
    if (prevTimer) clearTimeout(prevTimer);

    if (ok) {
      btn.classList.add("is-copied");
      btn.setAttribute("data-copied", "");
      if (label) label.textContent = successLabel;
      if (statusEl) {
        let msg = successLabel;
        if (msg === lastAnnouncement) msg += "\u00A0";
        lastAnnouncement = msg;
        statusEl.textContent = msg;
      }
      copyResetTimers.set(
        btn,
        setTimeout(() => {
          btn.classList.remove("is-copied");
          btn.removeAttribute("data-copied");
          if (label) label.textContent = defaultLabel;
          if (statusEl) statusEl.textContent = "";
        }, 2500)
      );
    }
    return ok;
  }

  async function copyQuote(text, btn) {
    await copyWithFeedback(text, btn, null, "تم النسخ", "انسخي الجملة");
  }

  // Delayed Sticky Mobile CTA Bar — appears ONLY after scrolling past Buy CTA #1 into scripts/book,
  // and ALWAYS hides whenever EITHER Buy CTA #1 OR Buy CTA #2 is visible in viewport.
  let scrollHandlerBound = false;
  let ctaObserver = null;

  function isElementInViewport(el) {
    if (!el || el.hidden) return false;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 && rect.height === 0) return false;
    return rect.bottom > 0 && rect.top < window.innerHeight;
  }

  function updateStickyVisibility() {
    if (screenResult.hidden) {
      stickyBar.hidden = true;
      return;
    }
    if (isElementInViewport(ctaBuyFast) || isElementInViewport(ctaBuyMain)) {
      stickyBar.hidden = true;
      return;
    }
    const fastRect = ctaBuyFast ? ctaBuyFast.getBoundingClientRect() : null;
    const passedFastCta = !!(fastRect && fastRect.bottom <= 0);
    const triggerTop = scriptsHeading ? scriptsHeading.getBoundingClientRect().top : 9999;
    stickyBar.hidden = !(passedFastCta && triggerTop <= window.innerHeight * 0.85);
  }

  function setupStickyObserver() {
    if (ctaObserver) {
      ctaObserver.disconnect();
      ctaObserver = null;
    }
    stickyBar.hidden = true;

    if ("IntersectionObserver" in window) {
      ctaObserver = new IntersectionObserver(
        () => {
          updateStickyVisibility();
        },
        { threshold: [0, 0.05] }
      );
      if (ctaBuyFast) ctaObserver.observe(ctaBuyFast);
      if (ctaBuyMain) ctaObserver.observe(ctaBuyMain);
    }

    if (!scrollHandlerBound) {
      window.addEventListener("scroll", updateStickyVisibility, { passive: true });
      window.addEventListener("resize", updateStickyVisibility, { passive: true });
      scrollHandlerBound = true;
    }
    updateStickyVisibility();
  }

  // Real Noura 28s Voice Preview Player
  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "0:28";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  }

  function syncAudioUi() {
    const playing = !audioEl.paused && !audioEl.ended;
    voiceToggle.setAttribute("aria-pressed", playing ? "true" : "false");
    voiceToggle.setAttribute(
      "aria-label",
      playing ? "إيقاف المقطع الصوتي" : "تشغيل المقطع الصوتي للأخصائية نوره محمد"
    );
    iconPlay.hidden = playing;
    iconPause.hidden = !playing;
  }

  voiceToggle.addEventListener("click", () => {
    if (audioEl.paused) {
      audioEl.play().catch(() => {});
    } else {
      audioEl.pause();
    }
  });

  audioEl.addEventListener("play", syncAudioUi);
  audioEl.addEventListener("pause", syncAudioUi);
  audioEl.addEventListener("ended", () => {
    syncAudioUi();
    voiceRange.value = "0";
    voiceTime.innerHTML = `<bdi dir="ltr">${formatTime(audioEl.duration || 28)}</bdi>`;
  });

  audioEl.addEventListener("loadedmetadata", () => {
    voiceTime.innerHTML = `<bdi dir="ltr">${formatTime(audioEl.duration)}</bdi>`;
  });

  audioEl.addEventListener("timeupdate", () => {
    if (!audioEl.duration) return;
    const pct = (audioEl.currentTime / audioEl.duration) * 100;
    voiceRange.value = String(Math.round(pct));
    const rem = Math.max(0, audioEl.duration - audioEl.currentTime);
    voiceTime.innerHTML = `<bdi dir="ltr">${formatTime(rem)}</bdi>`;
  });

  voiceRange.addEventListener("input", () => {
    if (!audioEl.duration) return;
    audioEl.currentTime = (Number(voiceRange.value) / 100) * audioEl.duration;
  });

  // Navigation Events
  btnStart.addEventListener("click", () => {
    trackMeta("ViewContent", {
      content_name: "fawda_diagnostic_started",
      content_ids: ["711841340"],
      content_type: "product",
      value: 64.0,
      currency: "SAR"
    });
    renderQuestion(0);
  });

  btnBack.addEventListener("click", () => {
    if (currentIndex === 0) {
      showScreen(screenEntry);
      btnStart.focus({ preventScroll: true });
    } else {
      renderQuestion(currentIndex - 1);
    }
  });

  btnRestart.addEventListener("click", () => {
    audioEl.pause();
    cancelSafariWatchdog();
    clearPersistedQuizResult();
    if (bounceRescue) bounceRescue.hidden = true;
    if (safariFallback) safariFallback.hidden = true;
    Object.keys(answers).forEach((k) => delete answers[k]);
    renderQuestion(0);
  });

  [
    { el: ctaBuyFast, slot: "fast_upper" },
    { el: ctaBuyMain, slot: "offer_lower" },
    { el: ctaBuySticky, slot: "sticky_bar" }
  ].forEach(({ el, slot }) => {
    if (!el) return;
    const labelEl = el.querySelector(".btn-label");
    if (labelEl) el.dataset.origLabel = labelEl.textContent;
    el.addEventListener("click", () => {
      markCheckoutClicked();
      el.classList.add("is-loading");
      if (labelEl) labelEl.textContent = LOADING_CTA_LABEL;
      trackMeta("InitiateCheckout", {
        content_name: "كتاب فوضى العلاقات",
        content_ids: ["711841340"],
        content_type: "product",
        value: 64.0,
        currency: "SAR",
        quiz_profile: activeProfileKey || "unknown",
        cta_slot: slot,
        ua_bucket: browserEnv.uaBucket
      });
    });
  });

  if (ctaSafariFast) {
    ctaSafariFast.addEventListener("click", (e) => {
      const paymentUrl = ctaBuyFast ? ctaBuyFast.href : SALLA_PAYMENT_URL;
      const cleanPaymentUrl = paymentUrl.replace(/^https?:\/\//i, "");

      markCheckoutClicked();
      trackCustomMeta("SafariBreakoutTap", {
        quiz_profile: activeProfileKey || "unknown",
        ua_bucket: browserEnv.uaBucket
      });

      if (browserEnv.uaBucket === "fb_ios") {
        e.preventDefault();
        try {
          window.open(`x-safari-https://${cleanPaymentUrl}`, "_blank", "noopener");
        } catch (_) {}
      }

      cancelSafariWatchdog();
      safariBreakoutPending = true;
      safariWatchdogTimer = setTimeout(() => {
        if (safariBreakoutPending && document.visibilityState === "visible" && safariFallback) {
          safariFallback.hidden = false;
          updateStickyVisibility();
        }
        safariBreakoutPending = false;
      }, 2500);
    });
  }

  if (btnCopyCheckoutFallback) {
    btnCopyCheckoutFallback.addEventListener("click", () => {
      const url = ctaBuyFast ? ctaBuyFast.href : SALLA_PAYMENT_URL;
      copyWithFeedback(url, btnCopyCheckoutFallback, fallbackCopyStatus, "تم نسخ الرابط", "انسخي رابط الدفع");
      trackCustomMeta("CopyCheckoutForSafari", {
        quiz_profile: activeProfileKey || "unknown",
        ua_bucket: browserEnv.uaBucket,
        trigger: "safari_fallback"
      });
    });
  }

  if (btnCopyCheckoutBounce) {
    btnCopyCheckoutBounce.addEventListener("click", () => {
      const url = ctaBuyFast ? ctaBuyFast.href : SALLA_PAYMENT_URL;
      copyWithFeedback(
        url,
        btnCopyCheckoutBounce,
        bounceCopyStatus,
        "تم نسخ الرابط",
        "انسخي رابط الدفع لفتحه في Safari"
      );
      trackCustomMeta("CopyCheckoutForSafari", {
        quiz_profile: activeProfileKey || "unknown",
        ua_bucket: browserEnv.uaBucket,
        trigger: "bounce_rescue"
      });
    });
  }

  [
    { el: waRescueBounce, trigger: "bounce_back" },
    { el: waRescueOffer, trigger: "offer_footer" }
  ].forEach(({ el, trigger }) => {
    if (!el) return;
    el.addEventListener("click", () => {
      trackCustomMeta("WhatsAppCheckoutRescue", {
        quiz_profile: activeProfileKey || "unknown",
        ua_bucket: browserEnv.uaBucket,
        trigger,
        value: 64.0,
        currency: "SAR"
      });
    });
  });

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") {
      cancelSafariWatchdog();
    } else if (document.visibilityState === "visible") {
      resetBuyButtonLabels();
      syncBounceRescue();
    }
  });

  window.addEventListener("pagehide", cancelSafariWatchdog);

  window.addEventListener("pageshow", () => {
    resetBuyButtonLabels();
    syncBounceRescue();
  });

  // Restore Screen 9 on load from URL hash (#r=...) or sessionStorage (fixes IG WKWebView eviction & Safari handoff!)
  (function restoreSavedResult() {
    const hashMatch = (window.location.hash || "").match(/^#r=([0-3]{7})$/);
    let savedCode = hashMatch ? hashMatch[1] : null;
    if (!savedCode) {
      try {
        savedCode = window.sessionStorage.getItem(STORAGE_STATE_KEY);
      } catch (_) {
        savedCode = null;
      }
    }
    if (savedCode && decodeAnswersCode(savedCode)) {
      renderResult(computeScores(), { restored: true });
    }
  })();
})();
