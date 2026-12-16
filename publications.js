/* =====================================================================
   PUBLICATIONS — peer-reviewed records (source: CV, checked against DOIs).
   To add one: copy an object, give it a unique id, fill the fields.
   type: "article" | "letter" | "preprint"   topics: infectious, covid, nutrition, vitd
   ===================================================================== */
window.PUBLICATIONS = [
  { id: "septic-arthritis-2025", year: 2025, type: "letter", first: true, topics: ["infectious"],
    title: "Staphylococcal septic arthritis following influenza A infection",
    authors: "Khalilova F, Yiğit MH, Günerbüyük C, Aktürk H",
    journal: "Turkish Archives of Pediatrics", cite: "Turk Arch Pediatr. Published online 30 Dec 2025.",
    doi: "10.5152/TurkArchPediatr.2025.25361",
    summary: { en: "A pediatric case describing septic arthritis caused by Staphylococcus following influenza A infection — a reminder that a secondary bacterial infection can follow a viral illness.", tr: "İnfluenza A enfeksiyonu sonrası gelişen stafilokokal septik artrit olgusu — viral hastalığı ikincil bakteriyel enfeksiyonun izleyebileceğini hatırlatıyor.", az: "A qripi infeksiyasından sonra inkişaf edən stafilokok septik artriti halı — virus xəstəliyindən sonra ikincili bakterial infeksiyanın yarana biləcəyini xatırladır.", ru: "Клинический случай стафилококкового септического артрита после гриппа A — напоминание о том, что за вирусной инфекцией может последовать вторичная бактериальная." } },
  { id: "roseola-2022", year: 2022, type: "letter", first: false, topics: ["infectious", "covid"],
    title: "Roseola infantum during the COVID-19 pandemic",
    authors: "Aktürk H, Bağci MS, Yiğit MH, Khalilova F, Ünlügedik Ö, Asarcikli F",
    journal: "Journal of Pediatric Hematology/Oncology", cite: "J Pediatr Hematol Oncol. 2022;44(1):e296–e298.",
    doi: "10.1097/MPH.0000000000002163",
    summary: { en: "Observations on roseola infantum, a common viral illness of early childhood, seen during the COVID-19 pandemic.", tr: "COVID-19 pandemisi sırasında görülen, erken çocukluğun sık viral hastalığı roseola infantum üzerine gözlemler.", az: "COVID-19 pandemiyası dövründə erkən uşaqlığın geniş yayılmış virus xəstəliyi olan roseola infantum üzrə müşahidələr.", ru: "Наблюдения за внезапной экзантемой (roseola infantum) — частой вирусной инфекцией раннего детства — в период пандемии COVID-19." } },
  { id: "covid-turkey-2021", year: 2021, type: "article", first: false, topics: ["covid", "infectious"],
    title: "Epidemiological, clinical, and laboratory features of children with COVID-19 in Turkey",
    authors: "Karbuz A, Akkoc G, Bedir Demirdag T, Khalilova F, et al.",
    journal: "Frontiers in Pediatrics", cite: "Front Pediatr. 2021;9:631547.",
    doi: "10.3389/fped.2021.631547",
    summary: { en: "A multicentre national study describing the epidemiological, clinical and laboratory characteristics of children with COVID-19 in Türkiye.", tr: "Türkiye'de COVID-19 tanılı çocukların epidemiyolojik, klinik ve laboratuvar özelliklerini tanımlayan çok merkezli ulusal çalışma.", az: "Türkiyədə COVID-19 olan uşaqların epidemioloji, klinik və laborator xüsusiyyətlərini təsvir edən çoxmərkəzli milli tədqiqat.", ru: "Многоцентровое национальное исследование эпидемиологических, клинических и лабораторных особенностей COVID-19 у детей в Турции." } },
  { id: "vitd-bia-2019", year: 2019, type: "article", first: true, topics: ["nutrition", "vitd"],
    title: "Vitamin D and nutritional status of children evaluated via bioelectric impedance analysis",
    authors: "Khalilova F, Ozcetin M, Kilic A, et al.",
    journal: "Hong Kong Journal of Paediatrics (New Series)", cite: "HK J Paediatr (New Series). 2019;24:9–15.",
    doi: "", url: "https://www.hkjpaed.org/",
    summary: { en: "Explores the relationship between vitamin D levels and nutritional status in children, using bioelectrical impedance analysis (BIA) to assess body composition — work rooted in her residency thesis.", tr: "Çocuklarda D vitamini düzeyi ile beslenme durumu arasındaki ilişkiyi, vücut kompozisyonunu biyoelektrik impedans analiziyle (BİA) değerlendirerek inceler — uzmanlık tezine dayanan bir çalışma.", az: "Uşaqlarda D vitamini səviyyəsi ilə qidalanma vəziyyəti arasındakı əlaqəni bioelektrik impedans analizi (BİA) ilə bədən tərkibini qiymətləndirərək araşdırır — rezidentura dissertasiyasına əsaslanır.", ru: "Изучает связь уровня витамина D и нутритивного статуса у детей с оценкой состава тела методом биоимпедансного анализа — работа на основе диссертации ординатуры." } },
  { id: "bia-2017", year: 2017, type: "article", first: false, topics: ["nutrition"],
    title: "An uncommon method of evaluating nutritional status: BIA",
    authors: "Ozcetin M, Khalilova F, Kilic A",
    journal: "Çocuk Dergisi (Journal of Child)", cite: "Çocuk Dergisi. 2017;17(2):61–66.",
    doi: "10.5222/j.child.2017.06",
    summary: { en: "Reviews bioelectrical impedance analysis as a practical, non-invasive way to evaluate body composition and nutritional status in children.", tr: "Çocuklarda vücut kompozisyonu ve beslenme durumunu değerlendirmede pratik ve girişimsel olmayan bir yöntem olarak biyoelektrik impedans analizini ele alır.", az: "Uşaqlarda bədən tərkibi və qidalanma vəziyyətinin qiymətləndirilməsində praktik və qeyri-invaziv üsul kimi bioelektrik impedans analizini nəzərdən keçirir.", ru: "Обзор биоимпедансного анализа как практичного неинвазивного метода оценки состава тела и питания у детей." } }
];

/* Work in progress, preprints, conference abstracts and posters — NOT counted as peer-reviewed */
window.RESEARCH_EXTRA = [
  { kind: "prep", year: 2026, title: "The Clinical and Laboratory Spectrum of Adenovirus Infection in Children: Insights from a Single Center", authors: "Khalilova F, Kuscu B, Akturk H", where: "Manuscript in preparation" },
  { kind: "preprint", year: 2020, title: "Infectivity of Adult and Pediatric COVID-19 Patients", authors: "Kapmaz M, Dogan O, Akturk H, Khalilova F, et al.", where: "Research Square preprint, Dec 2020", doi: "10.21203/rs.3.rs-114148/v1" },
  { kind: "abstract", year: null, title: "Liver involvement is rare during COVID-19 infection in children", authors: "Arikan C, Polat E, Akturk H, Guven S, Khalilova F", where: "Journal of Hepatology — conference abstract, pp. S691–S692" },
  { kind: "poster", year: 2023, title: "Urticaria multiforme associated with Mycoplasma pneumoniae in a 2-year-old girl", authors: "Khalilova F, Kocatürk E, Akturk H", where: "EAACI Allergy School · Taormina, Italy · Mar 2023" },
  { kind: "poster", year: 2015, title: "Hirayama Disease", authors: "Khalilova F, Yildiz EP, Tatli B, et al.", where: "37th Pediatric Days · Istanbul · Apr 2015" }
];
