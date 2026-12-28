import { media } from './media';

export const journalArticles = [
  {
    slug: 'morning-ice-counter-ritual',
    categoryEn: 'Market Secrets',
    categorySq: 'Sekretet e Tregut',
    dateEn: 'November 18, 2026',
    dateSq: '18 Nëntor 2026',
    readTimeEn: '4 Min Read',
    readTimeSq: '4 Min Lexim',
    featured: true,
    titleEn: 'How To Choose Wild Fish From Our Morning Ice Counter',
    titleSq: 'Si Të Zgjidhni Peshkun e Egër Nga Banaku Ynë i Mëngjesit',
    excerptEn:
      'Clear eyes, sea-spray aroma, and firm crimson gills — inside Enea’s 7:30 AM ritual before the Tirana dining room opens.',
    excerptSq:
      'Sy të kthjellët, aromë deti dhe branhë të kuqe — brenda ritualit të orës 07:30 para se të hapet salla në Tiranë.',
    author: "Enea's Editorial Table",
    image: media.fishCounter,
    sectionsEn: [
      {
        heading: 'Reading Freshness At First Glance',
        body: 'Great seafood never hides behind heavy marinades. When wild sea bass or bream arrives on our crushed ice every morning at 08:00, the clearest sign is brightness: crystalline eyes, moist iridescent scales, and a scent like clean Adriatic breeze rather than fish.',
      },
      {
        heading: 'Market Counter To Glowing Embers',
        body: 'Guests at Enea’s Fish & Wine walk straight up to the glass display on Rruga Fadil Deliu, pick the exact fish for their table, and choose how they want it prepared — butterflied over wood charcoal, roasted with cherry tomatoes, or steamed in white wine.',
      },
      {
        heading: 'The Final Drizzle',
        body: 'Once off the flame, only three finishes touch the plate: flaky coastal sea salt, freshly squeezed lemon, and cold-pressed Albanian olive oil. Everything else stays out of the way.',
      },
    ],
    sectionsSq: [
      {
        heading: 'Si Njihet Freskia Që në Shikim të Parë',
        body: 'Peshku i vërtetë nuk fshihet pas salcave të rënda. Kur levreku apo koca e egër mbërrin mbi akull çdo mëngjes në orën 08:00, shenja më e qartë është shkëlqimi: sy të pastër, luspa të njoma dhe aromë flladi Adriatiku.',
      },
      {
        heading: 'Nga Banaku Drejt e në Prush',
        body: 'Tek Enea’s Fish & Wine në Rrugën Fadil Deliu, mysafirët zgjedhin peshkun direkt në vitrinë dhe vendosin mënyrën e gatimit — në prush druri, me domate qershi apo në verë të bardhë.',
      },
      {
        heading: 'Prekja e Fundit',
        body: 'Pasi largohet nga zjarri, në pjatë shtohen vetëm tre gjëra: kripë deti, limon i freskët dhe vaj ulliri shqiptar i presuar në të ftohtë.',
      },
    ],
  },
  {
    slug: 'albanian-whites-and-grilled-sea-bass',
    categoryEn: 'Wine Cellar',
    categorySq: 'Kantina e Verës',
    dateEn: 'November 5, 2026',
    dateSq: '5 Nëntor 2026',
    readTimeEn: '5 Min Read',
    readTimeSq: '5 Min Lexim',
    featured: false,
    titleEn: 'Why Shesh i Bardhë & Pulës Love Charcoal-Grilled Fish',
    titleSq: 'Pse Shesh i Bardhë & Pulës Shkojnë Përsosmërisht Me Peshkun në Skarë',
    excerptEn:
      'Indigenous Albanian grapes carry limestone tension and citrus lift that slice effortlessly through warm olive oil and flaky white fish.',
    excerptSq:
      'Varietetet autoktone shqiptare sjellin mineralitet gëlqeror dhe freski agrumesh që balancojnë vajin e ullirit dhe peshkun e pjekur.',
    author: "Enea's Sommelier Desk",
    image: media.winePour,
    sectionsEn: [
      {
        heading: 'Native Grapes Of The Hills',
        body: 'Just hours south of Tirana, terraced limestone vineyards in Berat cultivate Pulës and Shesh i Bardhë — grapes shaped by sun-drenched hillsides and cool evening drafts.',
      },
      {
        heading: 'Acidity Meets Olive Oil',
        body: 'Grilled Adriatic sea bass carries natural coastal sweetness and rich olive oil. A 9°C glass of Shesh i Bardhë cleanses the palate with crisp white peach and flinty acidity, making the next bite taste like the very first.',
      },
    ],
    sectionsSq: [
      {
        heading: 'Rrusht Autokton të Kodrave',
        body: 'Vetëm pak orë në jug të Tiranës, vreshtat gëlqerore të Beratit rrisin varietetet Pulës dhe Shesh i Bardhë — të modeluara nga dielli dhe flladi i mbrëmjeve.',
      },
      {
        heading: 'Aciditeti Takon Vajin e Ullirit',
        body: 'Levreku i pjekur ka ëmbëlsi natyrale dhe vaj ulliri të ngrohtë. Një gotë Shesh i Bardhë në 9°C pastron shijen me freski pjeshke dhe mineralitet të pastër.',
      },
    ],
  },
  {
    slug: 'art-of-seafood-linguine',
    categoryEn: 'Kitchen Craft',
    categorySq: 'Kuzhina Jonë',
    dateEn: 'October 22, 2026',
    dateSq: '22 Tetor 2026',
    readTimeEn: '3 Min Read',
    readTimeSq: '3 Min Lexim',
    featured: false,
    titleEn: 'The Secret Emulsion Behind Our Signature Seafood Linguine',
    titleSq: 'Emulsioni Sekret Pas Linguine-s Tonë Me Fruta Deti',
    excerptEn:
      'Starchy pasta water, cold white wine, and sweet clam liquor marry into a glossy sauce without a single drop of cream.',
    excerptSq:
      'Uji i pastës, vera e ftohtë e bardhë dhe lëngu i vongoleve krijojnë një salcë të shkëlqyeshme pa asnjë pikë pana.',
    author: 'Chef Enea',
    image: media.seafoodLinguine,
    sectionsEn: [
      {
        heading: 'No Cream, Ever',
        body: 'True coastal seafood pasta builds richness strictly from natural shellfish liquor released as clams and mussels pop open in hot olive oil and garlic.',
      },
      {
        heading: 'Finishing In The Pan',
        body: 'We pull bronze-die linguine three minutes early and toss it briskly inside the seafood skillet so every ribbon absorbs briny sweetness.',
      },
    ],
    sectionsSq: [
      {
        heading: 'Asnjëherë Pana',
        body: 'Pasta e vërtetë me fruta deti e ndërton kremin e saj vetëm nga lëngu natyral që lëshojnë midhjet dhe vongolet në vaj ulliri të nxehtë.',
      },
      {
        heading: 'Përfundimi në Tigan',
        body: 'E heqim pastën tre minuta më herët dhe e përziejmë në tigan që çdo fije të thithë aromën e detit.',
      },
    ],
  },
  {
    slug: 'evening-around-tirana-bunkart',
    categoryEn: 'Tirana Guide',
    categorySq: 'Guida e Tiranës',
    dateEn: 'October 9, 2026',
    dateSq: '9 Tetor 2026',
    readTimeEn: '4 Min Read',
    readTimeSq: '4 Min Lexim',
    featured: false,
    titleEn: 'An Unhurried Evening After Bunk’Art 1 & Mount Dajt',
    titleSq: 'Një Mbrëmje e Qetë Pas Bunk’Art 1 & Malit të Dajtit',
    excerptEn:
      'Why travelers and Tirana neighbors turn onto Rruga Fadil Deliu for sunset wine and wood-grilled prawns.',
    excerptSq:
      'Pse udhëtarët dhe banorët kthejnë në Rrugën Fadil Deliu për verë në perëndim dhe karkaleca në skarë.',
    author: "Enea's Editorial Table",
    image: media.diningRoom,
    sectionsEn: [
      {
        heading: 'From Mountain Air To Coastal Table',
        body: 'After riding the Dajti Ekspres cable car or walking through history at Bunk’Art 1, Rruga Fadil Deliu offers a quiet neighborhood table illuminated by candles and warm hospitality.',
      },
    ],
    sectionsSq: [
      {
        heading: 'Nga Ajri i Malit Te Tavolina e Detit',
        body: 'Pas zbritjes nga Dajti Ekspres ose vizitës në Bunk’Art 1, Rruga Fadil Deliu ofron qetësi, qirinj dhe shije të freskëta deti.',
      },
    ],
  },
  {
    slug: 'charcoal-octopus-tenderness',
    categoryEn: 'Kitchen Craft',
    categorySq: 'Kuzhina Jonë',
    dateEn: 'September 28, 2026',
    dateSq: '28 Shtator 2026',
    readTimeEn: '3 Min Read',
    readTimeSq: '3 Min Lexim',
    featured: false,
    titleEn: 'Patience & Fire: Making Grilled Octopus Tender Every Time',
    titleSq: 'Durim & Zjarr: Si Bëhet Oktapodi i Butë Çdo Herë',
    excerptEn:
      'Gentle simmering in bay leaf and wine followed by a blisteringly hot two-minute char gives tender texture with smoky crunch.',
    excerptSq:
      'Zierja e ngadaltë me dafinë dhe verë, e ndjekur nga dy minuta skarë e nxehtë, jep butësi perfekte.',
    author: 'Chef Enea',
    image: media.grilledOctopus,
    sectionsEn: [
      {
        heading: 'Two Temperatures, One Plate',
        body: 'Rushing octopus ruins it. Gentle simmering breaks down fibers slowly before intense oak heat crisps the outside.',
      },
    ],
    sectionsSq: [
      {
        heading: 'Dy Temperatura, Një Pjatë',
        body: 'Nxitimi e prish oktapodin. Zierja e ngadaltë i jep butësinë, ndërsa prushi i nxehtë shtresën krokante.',
      },
    ],
  },
  {
    slug: 'citrus-and-cold-pressed-olive-oil',
    categoryEn: 'Ingredients',
    categorySq: 'Përbërësit',
    dateEn: 'September 14, 2026',
    dateSq: '14 Shtator 2026',
    readTimeEn: '4 Min Read',
    readTimeSq: '4 Min Lexim',
    featured: false,
    titleEn: 'Olive Oil, Sea Salt & Lemon: Our Three Coastal Pillars',
    titleSq: 'Vaj Ulliri, Kripë Deti & Limon: Tre Shtyllat Tona',
    excerptEn:
      'Why Albanian hillside olive oil and sun-ripened coastal lemons do more for fresh fish than any elaborate glaze.',
    excerptSq:
      'Pse vaji i ullirit i kodrave shqiptare dhe limoni i pjekur në diell bëjnë më shumë se çdo salcë e komplikuar.',
    author: "Enea's Kitchen Team",
    image: media.chefPlating,
    sectionsEn: [
      {
        heading: 'Respecting Natural Sweetness',
        body: 'Peppery green oil and bright lemon juice awaken sea-mineral character without ever masking wild fish.',
      },
    ],
    sectionsSq: [
      {
        heading: 'Respekti Për Shijen Natyrale',
        body: 'Vaji pikant jeshil dhe limoni i freskët zgjojnë shijen minerale të peshkut të egër.',
      },
    ],
  },
];
