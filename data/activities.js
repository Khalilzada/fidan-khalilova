/* =====================================================================
   ACTIVITIES — volunteer medicine, training, observerships, presentations
   (source: CV). type: observership | training | presentation | volunteer
   ===================================================================== */
window.ACTIVITIES = [
  { year: "2026", type: "observership", place: "losangeles",
    t: { en: "Pediatric Allergy & Immunology — UCLA", tr: "Çocuk Alerji ve İmmünoloji — UCLA", az: "Uşaq allergiyası və immunologiyası — UCLA", ru: "Детская аллергология и иммунология — UCLA" },
    d: { en: "David Geffen School of Medicine at UCLA, Los Angeles, CA · Sep 2026", tr: "David Geffen School of Medicine at UCLA, Los Angeles · Eyl 2026", az: "David Geffen School of Medicine at UCLA, Los-Anceles · sen 2026", ru: "David Geffen School of Medicine at UCLA, Лос-Анджелес · сен 2026" } },
  { year: "2024", type: "observership", place: "chicago",
    t: { en: "Pediatric Rheumatology — University of Chicago", tr: "Çocuk Romatolojisi — University of Chicago", az: "Uşaq revmatologiyası — University of Chicago", ru: "Детская ревматология — University of Chicago" },
    d: { en: "Comer Children's Hospital, Chicago, IL · Jul – Aug 2024", tr: "Comer Children's Hospital, Chicago · Tem – Ağu 2024", az: "Comer Children's Hospital, Çikaqo · iyl – avq 2024", ru: "Comer Children's Hospital, Чикаго · июл – авг 2024" } },
  { year: "2024", type: "observership", place: "newyork",
    t: { en: "Pediatric Infectious Diseases — Montefiore / Einstein", tr: "Çocuk Enfeksiyon Hastalıkları — Montefiore / Einstein", az: "Uşaq infeksion xəstəlikləri — Montefiore / Einstein", ru: "Детские инфекционные болезни — Montefiore / Einstein" },
    d: { en: "Children's Hospital at Montefiore, Bronx, NY · Jun – Jul 2024", tr: "Children's Hospital at Montefiore, New York · Haz – Tem 2024", az: "Children's Hospital at Montefiore, Nyu-York · iyn – iyl 2024", ru: "Children's Hospital at Montefiore, Нью-Йорк · июн – июл 2024" } },
  { year: "2023", type: "observership", place: "graz",
    t: { en: "Pediatric Nephrology — Medical University of Graz", tr: "Çocuk Nefrolojisi — Graz Tıp Üniversitesi", az: "Uşaq nefrologiyası — Qrats Tibb Universiteti", ru: "Детская нефрология — Медицинский университет Граца" },
    d: { en: "Graz, Austria · Oct – Nov 2023", tr: "Graz, Avusturya · Eki – Kas 2023", az: "Qrats, Avstriya · okt – noy 2023", ru: "Грац, Австрия · окт – ноя 2023" } },
  { year: "2023", type: "training", place: "taormina",
    t: { en: "EAACI Allergy School", tr: "EAACI Alerji Okulu", az: "EAACI Allergiya Məktəbi", ru: "Школа аллергологии EAACI" },
    d: { en: "Taormina, Italy · 2023 — with a poster on urticaria multiforme associated with Mycoplasma pneumoniae", tr: "Taormina, İtalya · 2023 — Mycoplasma pneumoniae ile ilişkili ürtiker multiforme posteriyle", az: "Taormina, İtaliya · 2023 — Mycoplasma pneumoniae ilə əlaqəli multiform övrə üzrə posterlə", ru: "Таормина, Италия · 2023 — с постером о мультиформной крапивнице, связанной с Mycoplasma pneumoniae" } },
  { year: "2023", type: "volunteer", place: "kahramanmaras",
    t: { en: "Earthquake disaster response", tr: "Deprem afet müdahalesi", az: "Zəlzələ fəlakətinə müdaxilə", ru: "Помощь после землетрясения" },
    d: { en: "Volunteer physician · Kahramanmaraş, Türkiye · Feb 2023", tr: "Gönüllü hekim · Kahramanmaraş · Şub 2023", az: "Könüllü həkim · Kahramanmaraş, Türkiyə · fev 2023", ru: "Врач-волонтёр · Кахраманмараш, Турция · фев 2023" } },
  { year: "2019", type: "volunteer", place: "niger",
    t: { en: "International medical mission in Niger", tr: "Nijer'de uluslararası tıbbi misyon", az: "Nigerdə beynəlxalq tibbi missiya", ru: "Международная медицинская миссия в Нигере" },
    d: { en: "Volunteer pediatrician with TİKA and partners · Jun – Jul 2019", tr: "TİKA ve paydaşlarıyla gönüllü çocuk doktoru · Haz – Tem 2019", az: "TİKA və tərəfdaşlarla könüllü pediatr · iyn – iyl 2019", ru: "Педиатр-волонтёр с TİKA и партнёрами · июн – июл 2019" } },
  { year: "—", type: "training", place: "salzburg",
    t: { en: "Developmental-behavioral pediatrics — OMI Salzburg", tr: "Gelişimsel-davranışsal pediatri — OMI Salzburg", az: "İnkişaf-davranış pediatriyası — OMI Salzburg", ru: "Педиатрия развития и поведения — OMI Salzburg" },
    d: { en: "Professional training programme, Salzburg, Austria", tr: "Mesleki eğitim programı, Salzburg, Avusturya", az: "Peşəkar təlim proqramı, Salzburq, Avstriya", ru: "Программа профессионального обучения, Зальцбург, Австрия" } },
  { year: "—", type: "training", place: "istanbul",
    t: { en: "GMCD workshop", tr: "GMCD çalıştayı", az: "GMCD seminarı", ru: "Семинар GMCD" },
    d: { en: "Guide for Monitoring Child Development · Istanbul", tr: "Çocuk Gelişimini İzleme Kılavuzu · İstanbul", az: "Uşaq inkişafının monitorinqi bələdçisi · İstanbul", ru: "Руководство по мониторингу развития ребёнка · Стамбул" } },
  { year: "2015", type: "presentation", place: "istanbul",
    t: { en: "Poster — Hirayama Disease", tr: "Poster — Hirayama Hastalığı", az: "Poster — Hirayama xəstəliyi", ru: "Постер — болезнь Хираямы" },
    d: { en: "37th Pediatric Days, Istanbul · Apr 2015", tr: "37. Pediatri Günleri, İstanbul · Nis 2015", az: "37-ci Pediatriya Günləri, İstanbul · apr 2015", ru: "37-е Дни педиатрии, Стамбул · апр 2015" } }
];
