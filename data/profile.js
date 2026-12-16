/* =====================================================================
   PROFILE — contact details, photos, links, career, observerships.
   Multilingual fields use { tr, en, az, ru }. English is the fallback.
   PRIVACY: never publish personal phone numbers or private e-mail here.
   ===================================================================== */
window.PROFILE = {
  siteUrl: "https://USERNAME.github.io/fidan-khalilova/",   // ← replace USERNAME after deployment
  name:      { tr: "Uzm. Dr. Fidan Khalilova", en: "Dr. Fidan Khalilova, MD", az: "Dr. Fidan Xəlilova", ru: "Доктор Фидан Халилова" },
  shortName: { tr: "Dr. Fidan Khalilova", en: "Dr. Fidan Khalilova", az: "Dr. Fidan Xəlilova", ru: "Фидан Халилова" },
  title:     { tr: "Çocuk Sağlığı ve Hastalıkları Uzmanı", en: "Pediatrician", az: "Pediatr", ru: "Врач-педиатр" },
  city:      { tr: "İstanbul, Türkiye", en: "Istanbul, Türkiye", az: "İstanbul, Türkiyə", ru: "Стамбул, Турция" },

  hospital: {
    name: { tr: "Başkent Üniversitesi İstanbul Hastanesi", en: "Başkent University Istanbul Hospital", az: "Başkent Universiteti İstanbul Xəstəxanası", ru: "Больница Университета Башкент в Стамбуле" },
    address: "Altunizade Mah., Kısıklı Cad., Oymacı Sok. No:7, 34662 Üsküdar / İstanbul",
    phone: "+90 216 554 15 00",
    tel: "+902165541500",
    website: "https://istanbulbaskentuniversitesi.com/",
    pediatricsUnit: "https://istanbulbaskentuniversitesi.com/tibbi-birim/cocuk-sagligi-ve-hastaliklari",
    directions: "https://www.google.com/maps/search/?api=1&query=Ba%C5%9Fkent+%C3%9Cniversitesi+%C4%B0stanbul+Hastanesi",
    mapEmbed: ""   // optional: Google Maps embed URL (adds a third-party map; empty = privacy-friendly illustrated map)
  },
  /* Official appointment link — replace with the hospital's online appointment page if preferred */
  appointmentUrl: "https://istanbulbaskentuniversitesi.com/doktorlarimiz/uzm-dr-fidan-khalilova",
  profileUrl: "https://istanbulbaskentuniversitesi.com/doktorlarimiz/uzm-dr-fidan-khalilova",
  linkedin: "https://www.linkedin.com/in/fidan-khalilova-897594108/",
  researchgate: "https://www.researchgate.net/profile/Fidan-Khalilova",
  orcid: "https://orcid.org/0000-0002-4413-0320",
  scholar: "https://scholar.google.com/citations?user=WxZYgvoAAAAJ",
  email: "",            // approved professional e-mail → shows "Academic collaboration enquiry"
  appointmentEmail: "", // optional official appointment e-mail → shows "Send request by e-mail" in the planner
  cvUrl: "",            // e.g. "assets/images/cv-fidan-khalilova.pdf" (remove personal phone/e-mail from the PDF first)

  /* Photos — only authorised photographs. Empty = elegant illustration. */
  photos: { hero: "", about: "" },
  gallery: [ /* { src: "assets/images/niger-2019-1.jpg", alt: { en: "…", tr: "…" } } */ ],

  /* Map places (approximate coordinates). dy = label offset */
  places: {
    baku:     { lon: 49.87, lat: 40.41, label: { tr: "Bakü", en: "Baku", az: "Bakı", ru: "Баку" } },
    shirvan:  { lon: 48.93, lat: 39.93, dy: 24, label: { tr: "Şirvan", en: "Shirvan", az: "Şirvan", ru: "Ширван" } },
    istanbul: { lon: 28.98, lat: 41.01, label: { tr: "İstanbul", en: "Istanbul", az: "İstanbul", ru: "Стамбул" } },
    kahramanmaras: { lon: 36.93, lat: 37.58, dy: 26, label: { tr: "Kahramanmaraş", en: "Kahramanmaraş", az: "Kahramanmaraş", ru: "Кахраманмараш" } },
    graz:     { lon: 15.44, lat: 47.07, label: { tr: "Graz", en: "Graz", az: "Qrats", ru: "Грац" } },
    salzburg: { lon: 13.05, lat: 47.80, hideLabel: true, label: { tr: "Salzburg", en: "Salzburg", az: "Salzburq", ru: "Зальцбург" } },
    taormina: { lon: 15.29, lat: 37.85, dy: 26, label: { tr: "Taormina", en: "Taormina", az: "Taormina", ru: "Таормина" } },
    niger:    { lon: 8.08, lat: 17.61, region: true, label: { tr: "Nijer", en: "Niger", az: "Niger", ru: "Нигер" } },
    newyork:  { lon: -73.87, lat: 40.85, label: { tr: "New York", en: "New York", az: "Nyu-York", ru: "Нью-Йорк" } },
    chicago:  { lon: -87.60, lat: 41.79, dy: 26, label: { tr: "Chicago", en: "Chicago", az: "Çikaqo", ru: "Чикаго" } },
    losangeles: { lon: -118.44, lat: 34.07, label: { tr: "Los Angeles", en: "Los Angeles", az: "Los-Anceles", ru: "Лос-Анджелес" } }
  },

  /* Career timeline (source: CV) */
  timeline: [
    { year: "2004", place: "baku",
      t: { tr: "Tıp Doktorluğu (MD)", en: "Doctor of Medicine (MD)", az: "Tibb doktoru (MD)", ru: "Доктор медицины (MD)" },
      d: { tr: "Azerbaycan Tıp Üniversitesi, Bakü · 2004–2011", en: "Azerbaijan Medical University, Baku · 2004–2011", az: "Azərbaycan Tibb Universiteti, Bakı · 2004–2011", ru: "Азербайджанский медицинский университет, Баку · 2004–2011" } },
    { year: "2010", place: "shirvan",
      t: { tr: "Klinik internlik", en: "Clinical internship", az: "Klinik internatura", ru: "Клиническая интернатура" },
      d: { tr: "Şirvan Şehir Hastanesi · Ağu 2010 – Tem 2011", en: "Shirvan City Hospital · Aug 2010 – Jul 2011", az: "Şirvan Şəhər Xəstəxanası · avq 2010 – iyl 2011", ru: "Городская больница Ширвана · авг 2010 – июл 2011" } },
    { year: "2012", place: "istanbul",
      t: { tr: "Pediatri uzmanlık eğitimi", en: "Pediatrics residency", az: "Pediatriya rezidenturası", ru: "Ординатура по педиатрии" },
      d: { tr: "İstanbul Üniversitesi İstanbul Tıp Fakültesi · Eyl 2012 – Oca 2017. Tez: genel pediatride vücut kompozisyonu analizi ve D vitamini düzeyi.", en: "Istanbul University, Istanbul Faculty of Medicine · Sep 2012 – Jan 2017. Thesis: body composition analysis and vitamin D levels in general pediatrics.", az: "İstanbul Universiteti, İstanbul Tibb Fakültəsi · sen 2012 – yan 2017. Dissertasiya: ümumi pediatriyada bədən tərkibinin analizi və D vitamini səviyyəsi.", ru: "Стамбульский университет, Стамбульский медицинский факультет · сен 2012 – янв 2017. Диссертация: анализ состава тела и уровень витамина D в общей педиатрии." } },
    { year: "2017", place: "istanbul",
      t: { tr: "Yenidoğan yoğun bakım", en: "Neonatal intensive care", az: "Yenidoğulmuşların intensiv terapiyası", ru: "Неонатальная интенсивная терапия" },
      d: { tr: "Uzman hekim, YYBÜ — Tekden Hastanesi · May – Eki 2017", en: "Staff Pediatrician, NICU — Tekden Hospital · May – Oct 2017", az: "Pediatr, NICU — Tekden Xəstəxanası · may – okt 2017", ru: "Педиатр ОРИТН — больница Tekden · май – окт 2017" } },
    { year: "2018", place: "istanbul",
      t: { tr: "Koç Üniversitesi Hastanesi", en: "Koç University Hospital", az: "Koç Universiteti Xəstəxanası", ru: "Больница Университета Коч" },
      d: { tr: "Uzman hekim · Haz 2018 – May 2021", en: "Staff Pediatrician · Jun 2018 – May 2021", az: "Pediatr · iyn 2018 – may 2021", ru: "Педиатр · июн 2018 – май 2021" } },
    { year: "2019", place: "niger",
      t: { tr: "Nijer'de gönüllü çocuk doktoru", en: "Volunteer pediatrician in Niger", az: "Nigerdə könüllü pediatr", ru: "Педиатр-волонтёр в Нигере" },
      d: { tr: "Uluslararası tıbbi misyon (TİKA ve paydaşları) · Haz – Tem 2019", en: "International medical mission (TİKA and partners) · Jun – Jul 2019", az: "Beynəlxalq tibbi missiya (TİKA və tərəfdaşlar) · iyn – iyl 2019", ru: "Международная медицинская миссия (TİKA и партнёры) · июн – июл 2019" } },
    { year: "2021", place: "istanbul",
      t: { tr: "Başkent Üniversitesi İstanbul Hastanesi", en: "Başkent University Istanbul Hospital", az: "Başkent Universiteti İstanbul Xəstəxanası", ru: "Больница Университета Башкент в Стамбуле" },
      d: { tr: "Uzman hekim · Tem 2021 – günümüz", en: "Staff Pediatrician · Jul 2021 – present", az: "Pediatr · iyl 2021 – hazırda", ru: "Педиатр · с июл 2021 по настоящее время" } },
    { year: "2023", place: "kahramanmaras",
      t: { tr: "Deprem bölgesinde gönüllü hekim", en: "Volunteer physician, earthquake response", az: "Zəlzələ bölgəsində könüllü həkim", ru: "Врач-волонтёр после землетрясения" },
      d: { tr: "Kahramanmaraş · Şub 2023", en: "Kahramanmaraş, Türkiye · Feb 2023", az: "Kahramanmaraş, Türkiyə · fev 2023", ru: "Кахраманмараш, Турция · фев 2023" } },
    { year: "2023", place: "graz",
      t: { tr: "Çocuk nefrolojisi gözlemciliği", en: "Pediatric nephrology observership", az: "Uşaq nefrologiyası müşahidəçiliyi", ru: "Стажировка-наблюдение по детской нефрологии" },
      d: { tr: "Graz Tıp Üniversitesi, Avusturya · Eki – Kas 2023", en: "Medical University of Graz, Austria · Oct – Nov 2023", az: "Qrats Tibb Universiteti, Avstriya · okt – noy 2023", ru: "Медицинский университет Граца, Австрия · окт – ноя 2023" } },
    { year: "2024", place: "newyork",
      t: { tr: "Çocuk enfeksiyon hastalıkları gözlemciliği", en: "Pediatric infectious diseases observership", az: "Uşaq infeksion xəstəlikləri müşahidəçiliyi", ru: "Стажировка-наблюдение по детским инфекциям" },
      d: { tr: "Children's Hospital at Montefiore / Albert Einstein College of Medicine, New York · Haz – Tem 2024", en: "Children's Hospital at Montefiore / Albert Einstein College of Medicine, Bronx, NY · Jun – Jul 2024", az: "Children's Hospital at Montefiore / Albert Einstein College of Medicine, Nyu-York · iyn – iyl 2024", ru: "Children's Hospital at Montefiore / Albert Einstein College of Medicine, Нью-Йорк · июн – июл 2024" } },
    { year: "2024", place: "chicago",
      t: { tr: "Çocuk romatolojisi gözlemciliği", en: "Pediatric rheumatology observership", az: "Uşaq revmatologiyası müşahidəçiliyi", ru: "Стажировка-наблюдение по детской ревматологии" },
      d: { tr: "University of Chicago Medicine, Comer Children's Hospital · Tem – Ağu 2024", en: "University of Chicago Medicine, Comer Children's Hospital · Jul – Aug 2024", az: "University of Chicago Medicine, Comer Children's Hospital · iyl – avq 2024", ru: "University of Chicago Medicine, Comer Children's Hospital · июл – авг 2024" } },
    { year: "2025", place: "istanbul",
      t: { tr: "ECFMG sertifikası", en: "ECFMG certification", az: "ECFMG sertifikatı", ru: "Сертификат ECFMG" },
      d: { tr: "Eki 2025 · Turkish Archives of Pediatrics'te ilk yazarlı makale (çevrim içi: Ara 2025).", en: "Oct 2025 · first-author paper in Turkish Archives of Pediatrics (online Dec 2025).", az: "okt 2025 · Turkish Archives of Pediatrics jurnalında birinci müəllif olduğu məqalə (onlayn: dek 2025).", ru: "окт 2025 · статья в Turkish Archives of Pediatrics в роли первого автора (онлайн: дек 2025)." } },
    { year: "2026", place: "losangeles",
      t: { tr: "Çocuk alerji ve immünoloji gözlemciliği", en: "Pediatric allergy & immunology observership", az: "Uşaq allergiyası və immunologiyası müşahidəçiliyi", ru: "Стажировка-наблюдение по детской аллергологии и иммунологии" },
      d: { tr: "David Geffen School of Medicine at UCLA, Los Angeles · Eyl 2026", en: "David Geffen School of Medicine at UCLA, Los Angeles · Sep 2026", az: "David Geffen School of Medicine at UCLA, Los-Anceles · sen 2026", ru: "David Geffen School of Medicine at UCLA, Лос-Анджелес · сен 2026" } }
  ],

  /* U.S. & European clinical observerships (source: CV) */
  observerships: [
    { place: "losangeles", when: "Sep 2026", region: "us", inst: "David Geffen School of Medicine at UCLA", city: "Los Angeles, CA",
      field: { tr: "Çocuk Alerji ve İmmünoloji", en: "Pediatric Allergy & Immunology", az: "Uşaq allergiyası və immunologiyası", ru: "Детская аллергология и иммунология" },
      d: { tr: "Ayaktan alerji/immünoloji değerlendirmeleri, astım, besin ve ilaç alerjisi bakımı, oral immünoterapi, tanısal testler ve multidisipliner eğitim etkinlikleri.", en: "Outpatient allergy/immunology evaluations, asthma and food/drug allergy care, oral immunotherapy, diagnostic testing and multidisciplinary teaching.", az: "Ambulator allergiya/immunologiya müayinələri, astma, qida və dərman allergiyası, oral immunoterapiya, diaqnostik testlər və multidissiplinar tədris.", ru: "Амбулаторные консультации по аллергологии и иммунологии, астма, пищевая и лекарственная аллергия, оральная иммунотерапия, диагностика и междисциплинарное обучение." } },
    { place: "chicago", when: "Jul – Aug 2024", region: "us", inst: "University of Chicago Medicine — Comer Children's Hospital", city: "Chicago, IL",
      field: { tr: "Çocuk Romatolojisi", en: "Pediatric Rheumatology", az: "Uşaq revmatologiyası", ru: "Детская ревматология" },
      d: { tr: "Juvenil idiyopatik artrit, lupus, vaskülit ve multidisipliner lupus bakımı.", en: "Juvenile idiopathic arthritis, lupus, vasculitis and multidisciplinary lupus care.", az: "Juvenil idiopatik artrit, lupus, vaskulit və multidissiplinar lupus qayğısı.", ru: "Ювенильный идиопатический артрит, волчанка, васкулиты и междисциплинарное ведение волчанки." } },
    { place: "newyork", when: "Jun – Jul 2024", region: "us", inst: "Children's Hospital at Montefiore / Albert Einstein College of Medicine", city: "Bronx, NY",
      field: { tr: "Çocuk Enfeksiyon Hastalıkları", en: "Pediatric Infectious Diseases", az: "Uşaq infeksion xəstəlikləri", ru: "Детские инфекционные болезни" },
      d: { tr: "Yatan ve ayaktan hasta eğitim etkinlikleri, enfeksiyon poliklinikleri ve olgu tartışmaları.", en: "Inpatient and outpatient teaching activities, infectious-disease clinics and case discussions.", az: "Stasionar və ambulator tədris fəaliyyəti, infeksion xəstəliklər klinikaları və klinik halların müzakirəsi.", ru: "Стационарные и амбулаторные учебные мероприятия, инфекционные клиники и клинические разборы." } },
    { place: "graz", when: "Oct – Nov 2023", region: "eu", inst: "Medical University of Graz", city: "Graz, Austria",
      field: { tr: "Çocuk Nefrolojisi", en: "Pediatric Nephrology", az: "Uşaq nefrologiyası", ru: "Детская нефрология" },
      d: { tr: "Çocuk böbrek nakli, diyaliz ve karmaşık nefroloji bakımı.", en: "Pediatric kidney transplantation, dialysis and complex nephrology care.", az: "Uşaq böyrək transplantasiyası, dializ və mürəkkəb nefroloji qayğı.", ru: "Трансплантация почки у детей, диализ и сложные нефрологические случаи." } }
  ],

  /* Certifications (source: CV). Exam scores intentionally not shown. */
  certifications: [
    { when: "Oct 2025", name: "ECFMG Certified", d: { tr: "Educational Commission for Foreign Medical Graduates (ABD)", en: "Educational Commission for Foreign Medical Graduates (USA)", az: "Educational Commission for Foreign Medical Graduates (ABŞ)", ru: "Educational Commission for Foreign Medical Graduates (США)" } },
    { when: "Aug 2025", name: "OET Medicine", d: { tr: "Başarılı — sağlık alanında İngilizce", en: "Passed — English for healthcare", az: "Uğurla verilib — tibbi ingilis dili", ru: "Сдан — английский для медицины" } },
    { when: "Sep 2023", name: "USMLE Step 2 CK", d: { tr: "Başarılı", en: "Passed", az: "Uğurla verilib", ru: "Сдан" } },
    { when: "May 2022", name: "USMLE Step 1", d: { tr: "Başarılı", en: "Passed", az: "Uğurla verilib", ru: "Сдан" } }
  ],
  languagesSpoken: { tr: "Azerbaycanca · Türkçe · İngilizce · Rusça", en: "Azerbaijani · Turkish · English · Russian", az: "Azərbaycan · türk · ingilis · rus", ru: "Азербайджанский · турецкий · английский · русский" },

  /* Professional memberships (source: CV) */
  associations: [
    { name: "Türk Pediatri Kurumu", en: "Turkish Pediatrics Association", since: "2022" },
    { name: "EPNS", en: "European Paediatric Neurology Society", since: "2020" },
    { name: "EAP", en: "European Academy of Paediatrics", since: "2020" },
    { name: "EAACI", en: "European Academy of Allergy and Clinical Immunology", since: "2019" },
    { name: "Türk Tabipleri Birliği", en: "Turkish Medical Association", since: "2017" }
  ]
};
