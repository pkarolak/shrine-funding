export const parish = {
  name: "Parafia pw. Ścięcia św. Jana Chrzciciela",
  place: "Poznań-Morasko",
  url: "https://www.parafiamorasko.pl/",
};

export const campaign = {
  goal: 45_000,
  raised: 18_640,
  donors: 163,
  jubileeStart: "2027-06-27T00:00:00+02:00",
  jubileeEnd: "2027-09-16T00:00:00+02:00",
};

export const bank = {
  recipient: "Parafia Rzymskokatolicka pw. Ścięcia św. Jana Chrzciciela",
  address: "Poznań-Morasko",
  account: "00 0000 0000 0000 0000 0000 0000",
  title: "Darowizna na kapliczkę MB Gietrzwałdzkiej",
};

export const fundraiserUrl = "https://zrzutka.pl/";

export type TalentCategory =
  | "Ogród"
  | "Nauka"
  | "Rękodzieło"
  | "Pomoc w domu"
  | "Muzyka"
  | "Kuchnia"
  | "Transport";

export const talentCategories: TalentCategory[] = [
  "Ogród",
  "Nauka",
  "Rękodzieło",
  "Pomoc w domu",
  "Muzyka",
  "Kuchnia",
  "Transport",
];

export type Talent = {
  code: string;
  title: string;
  category: TalentCategory;
  author: string;
  area: string;
  suggested: number;
  unit: string;
  form: "jednorazowo" | "wielokrotnie" | "limit miejsc";
  spots?: number;
  raised: number;
  summary: string;
  description: string[];
};

export const talents: Talent[] = [
  {
    code: "TAL-001",
    title: "Koszenie trawnika i przycięcie żywopłotu",
    category: "Ogród",
    author: "Marek W.",
    area: "Morasko, Radojewo",
    suggested: 80,
    unit: "za trawnik do 500 m²",
    form: "wielokrotnie",
    raised: 560,
    summary:
      "Mam własną kosiarkę i nożyce. Przyjadę w sobotę przed południem, skoszę i zgrabię.",
    description: [
      "Od lat dbam o ogród przy domu, a w tym roku chcę swoją pracą dołożyć się do kapliczki.",
      "Koszę trawniki do ok. 500 m², przycinam żywopłoty do 1,8 m wysokości i zabieram skoszoną trawę. Terminy: soboty od kwietnia do października.",
    ],
  },
  {
    code: "TAL-002",
    title: "Korepetycje z matematyki — szkoła podstawowa i matura",
    category: "Nauka",
    author: "Anna K.",
    area: "Morasko lub online",
    suggested: 60,
    unit: "za 60 minut",
    form: "wielokrotnie",
    raised: 1_170,
    summary:
      "Nauczycielka z 15-letnim stażem. Przygotowanie do egzaminu ósmoklasisty i matury podstawowej.",
    description: [
      "Uczę matematyki w liceum. Popołudniami chętnie pomogę uczniom, którzy potrzebują nadrobić materiał albo przygotować się do egzaminu.",
      "Zajęcia u mnie w domu na Morasku albo przez internet. Pierwsza lekcja to rozpoznanie, czego najbardziej potrzeba.",
    ],
  },
  {
    code: "TAL-003",
    title: "Domowe ciasto drożdżowe na niedzielę",
    category: "Kuchnia",
    author: "Pani Halina",
    area: "odbiór przy kościele",
    suggested: 40,
    unit: "za blachę",
    form: "limit miejsc",
    spots: 6,
    raised: 380,
    summary:
      "Drożdżowe z kruszonką według przepisu mojej mamy. Do odbioru po Mszy o 10:30.",
    description: [
      "Piekę co tydzień dla rodziny, więc mogę upiec trochę więcej dla Was.",
      "Co tydzień 6 blach — z kruszonką, ze śliwkami albo z rabarbarem, zależnie od pory roku. Zamówienia do czwartku.",
    ],
  },
  {
    code: "TAL-004",
    title: "Nauka gry na gitarze dla początkujących",
    category: "Muzyka",
    author: "Kuba S.",
    area: "salka parafialna",
    suggested: 50,
    unit: "za 45 minut",
    form: "wielokrotnie",
    raised: 240,
    summary:
      "Gram w scholi od 10 lat. Nauczę akordów i kilku pieśni na ognisko i do kościoła.",
    description: [
      "Dla dzieci od 10 lat, młodzieży i dorosłych. Wystarczy własna gitara, choć jedną mogę pożyczyć na zajęcia.",
      "Po kilku spotkaniach zagrasz pierwsze pieśni z naszego śpiewnika.",
    ],
  },
  {
    code: "TAL-005",
    title: "Drobne naprawy w domu — złota rączka",
    category: "Pomoc w domu",
    author: "Pan Zbigniew",
    area: "Morasko, Umultowo, Piątkowo",
    suggested: 100,
    unit: "za wizytę do 2 godzin",
    form: "wielokrotnie",
    raised: 950,
    summary:
      "Kapiący kran, karnisz, półka, regulacja drzwi. Emeryt z pełną skrzynką narzędzi.",
    description: [
      "Jestem na emeryturze i mam czas oraz narzędzia. Szczególnie chętnie pomogę osobom starszym i samotnym.",
      "Nie wykonuję prac elektrycznych wymagających uprawnień ani gazowych.",
    ],
  },
  {
    code: "TAL-006",
    title: "Różańce wykonane ręcznie",
    category: "Rękodzieło",
    author: "Siostry z Koła Różańcowego",
    area: "odbiór w kancelarii",
    suggested: 70,
    unit: "za różaniec",
    form: "limit miejsc",
    spots: 20,
    raised: 660,
    summary:
      "Różańce z drewnianych i szklanych paciorków, z medalikiem Matki Bożej Gietrzwałdzkiej.",
    description: [
      "Każdy różaniec jest robiony ręcznie i poświęcony przed przekazaniem.",
      "W nawiązaniu do wezwania z Gietrzwałdu: „Życzę sobie, abyście codziennie odmawiali różaniec”.",
    ],
  },
  {
    code: "TAL-007",
    title: "Podwiezienie na zakupy lub do lekarza",
    category: "Transport",
    author: "Ewa i Tomasz N.",
    area: "Poznań",
    suggested: 30,
    unit: "za kurs",
    form: "wielokrotnie",
    raised: 190,
    summary:
      "Dla seniorów i osób bez samochodu. Poczekamy pod przychodnią i odwieziemy do domu.",
    description: [
      "Mamy wygodny samochód i trochę wolnego czasu w tygodniu.",
      "Kurs w obrębie Poznania. Prosimy o kontakt z dwudniowym wyprzedzeniem.",
    ],
  },
  {
    code: "TAL-008",
    title: "Opieka nad psem podczas wyjazdu",
    category: "Pomoc w domu",
    author: "Ola M.",
    area: "Morasko",
    suggested: 40,
    unit: "za dobę",
    form: "wielokrotnie",
    raised: 140,
    summary: "Spacery, karmienie, dużo uwagi. Mam ogrodzony ogród.",
    description: [
      "Kocham psy i mam doświadczenie z dużymi rasami.",
      "Przed pierwszym pobytem zapraszam na zapoznawczy spacer.",
    ],
  },
  {
    code: "TAL-009",
    title: "Sadzenie i pielęgnacja róż",
    category: "Ogród",
    author: "Pani Krystyna",
    area: "Morasko i okolice",
    suggested: 60,
    unit: "za godzinę",
    form: "jednorazowo",
    raised: 0,
    summary:
      "Doradzę odmiany, posadzę, przytnę. Róże to kwiaty Maryi — niech kwitną w Waszych ogrodach.",
    description: [
      "Zajmuję się różami od ponad 30 lat.",
      "Wiosenne cięcie, sadzenie nowych krzewów i porada, jak przygotować je do zimy.",
    ],
  },
];


export type Post = {
  slug: string;
  title: string;
  date: string;
  milestone?: string;
  excerpt: string;
  body: string[];
  image: string;
  imageAlt: string;
};

export const posts: Post[] = [
  {
    slug: "talenty-przyniosly-ponad-4-tysiace",
    title: "Talenty przyniosły już ponad 4 tysiące złotych",
    date: "2026-12-06",
    excerpt:
      "Drożdżowe pani Haliny, korepetycje i wizyty złotej rączki: w miesiąc talenty parafian dały prawie jedną czwartą zebranej kwoty.",
    body: [
      "Kiedy ogłaszaliśmy giełdę talentów, nie wiedzieliśmy, czy ktoś się zgłosi. Dziś w katalogu jest dziewięć ofert, a talenty przyniosły na kapliczkę 4\u00a0290\u00a0zł.",
      "Pani Halina upiekła już kilkanaście blach drożdżowego, pan Zbigniew odwiedził z narzędziami ośmiu sąsiadów, a Koło Różańcowe przygotowało pierwsze różańce z medalikiem Matki Bożej Gietrzwałdzkiej.",
      "Dziękujemy wszystkim, którzy dzielą się czasem i umiejętnościami. Jeśli masz pomysł na własny talent, zgłoś go przez stronę.",
    ],
    image: "/images/swiece-wotywne.webp",
    imageAlt: "Zapalone świece wotywne w ciemnym wnętrzu kościoła",
  },
  {
    slug: "jak-bedzie-wygladac-kapliczka",
    title: "Jak będzie wyglądać nasza kapliczka?",
    date: "2026-11-22",
    milestone: "Pierwsze szkice",
    excerpt:
      "Rada parafialna obejrzała pierwsze propozycje: kapliczka szafkowa na słupie albo murowany słupek z wnęką, w środku kopia obrazu za szybą.",
    body: [
      "Rada parafialna obejrzała pierwsze propozycje przydrożnej kapliczki. Rozważamy dwie formy, dobrze znane w Wielkopolsce: drewnianą kapliczkę szafkową na słupie albo niewielki słupek z wnęką i daszkiem.",
      "W obu wariantach w środku, za szybą, znajdzie się ręcznie malowana kopia obrazu Matki Bożej Gietrzwałdzkiej. Przed kapliczką chcemy postawić ławkę i posadzić róże, żeby można było przystanąć na dziesiątek różańca.",
      "Ostateczny kształt i miejsce ustalimy z księdzem proboszczem. Jeśli znasz piękną kapliczkę w okolicy, przyślij nam jej zdjęcie.",
    ],
    image: "/images/kapliczka-obraz.webp",
    imageAlt: "Przydrożna kapliczka z obrazem Matki Bożej za szybą, wśród drzew",
  },
  {
    slug: "startujemy-ze-zbiorka",
    title: "Startujemy! Kapliczka na 150-lecie objawień",
    date: "2026-11-08",
    milestone: "Start zbiórki",
    excerpt:
      "Ogłosiliśmy zbiórkę na przydrożną kapliczkę z kopią obrazu Matki Bożej. Można wpłacić datek albo podzielić się talentem.",
    body: [
      "W niedzielę 8 listopada ogłosiliśmy zbiórkę na przydrożną kapliczkę Matki Bożej Gietrzwałdzkiej na Morasku.",
      "Chcemy, żeby kapliczka stanęła na jubileusz 150-lecia objawień, który przypada latem 2027 roku. Potrzebujemy około 45\u00a0000\u00a0zł: na kopię obrazu, samą kapliczkę, oświetlenie i zieleń wokół.",
      "Pomóc można na dwa sposoby: wpłacić datek albo zaoferować swój talent innym parafianom.",
    ],
    image: "/images/bazylika-nawa.webp",
    imageAlt: "Wnętrze bazyliki w Gietrzwałdzie z wiernymi w ławkach",
  },
  {
    slug: "pielgrzymka-do-gietrzwaldu",
    title: "Wróciliśmy z pielgrzymki do Gietrzwałdu",
    date: "2026-09-12",
    excerpt:
      "Czterdzieści osób z naszej parafii modliło się przy źródełku i w bazylice. Tam narodził się pomysł kapliczki.",
    body: [
      "Czterdzieści osób z naszej parafii pojechało do sanktuarium na zakończenie wakacji. Modliliśmy się przy źródełku pobłogosławionym przez Maryję i w bazylice przed koronowanym obrazem.",
      "W drodze powrotnej ktoś zapytał: a gdyby tak mieć cząstkę Gietrzwałdu u siebie na Morasku, przy drodze, którą codziennie chodzimy? Tak narodził się pomysł kapliczki.",
    ],
    image: "/images/bazylika-zewnatrz.webp",
    imageAlt: "Ceglana neogotycka bazylika w Gietrzwałdzie",
  },
];

export const milestones = [
  { label: "Pielgrzymka i pomysł", date: "wrzesień 2026", done: true },
  { label: "Start zbiórki", date: "listopad 2026", done: true },
  { label: "Wybór miejsca i formy", date: "luty 2027", done: false },
  { label: "Kopia obrazu u malarza", date: "marzec 2027", done: false },
  { label: "Ustawienie kapliczki", date: "czerwiec 2027", done: false },
  { label: "Poświęcenie", date: "lato 2027", done: false },
];

export const budget = [
  { label: "Ręcznie malowana kopia obrazu", amount: 14_000 },
  { label: "Kapliczka od rzemieślnika", amount: 21_000 },
  { label: "Oświetlenie i tabliczka", amount: 4_000 },
  { label: "Ławka, róże i zieleń", amount: 6_000 },
];

export const photoCredits = [
  { author: "Krzysztof Popławski", license: "CC BY 4.0 / CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Bazylika_Narodzenia_Naj%C5%9Bwi%C4%99tszej_Maryi_Panny_w_Gietrzwa%C5%82dzie,_2025,_KsP_007.jpg" },
  { author: "Almondox", license: "CC BY 3.0", url: "https://commons.wikimedia.org/wiki/File:Wejherowo,_kapliczka_MB_Swarzewskiej_-_panoramio.jpg" },
  { author: "Dietmar Rabich", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:D%C3%BClmen,_St.-Viktor-Kirche,_Innenansicht,_Opferkerzen_--_2018_--_0626.jpg" },
];

export const formatPLN = (value: number) =>
  new Intl.NumberFormat("pl-PL", {
    style: "currency",
    currency: "PLN",
    maximumFractionDigits: 0,
    // pl-PL skips grouping for four-digit amounts by default
    useGrouping: "always",
  }).format(value);

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("pl-PL", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(iso));
