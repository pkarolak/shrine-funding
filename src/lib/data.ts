export const parish = {
  name: "Parafia pw. Ścięcia św. Jana Chrzciciela",
  place: "Poznań-Morasko",
  url: "https://www.parafiamorasko.pl/",
};

export const campaign = {
  goal: 650_000,
  raised: 187_430,
  donors: 412,
  jubileeStart: "2027-06-27T00:00:00+02:00",
  jubileeEnd: "2027-09-16T00:00:00+02:00",
};

export const bank = {
  recipient: "Parafia Rzymskokatolicka pw. Ścięcia św. Jana Chrzciciela",
  address: "Poznań-Morasko",
  account: "00 0000 0000 0000 0000 0000 0000",
  title: "Darowizna na budowę kaplicy MB Gietrzwałdzkiej",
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
    raised: 1_120,
    summary:
      "Mam własną kosiarkę i nożyce. Przyjadę w sobotę przed południem, skoszę i zgrabię.",
    description: [
      "Od lat dbam o ogród przy domu, a w tym roku chcę swoją pracą dołożyć cegiełkę do kaplicy.",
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
    raised: 2_340,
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
    raised: 760,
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
    raised: 450,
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
    raised: 1_900,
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
    raised: 1_330,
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
    raised: 390,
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
    raised: 280,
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
  tone: "lapis" | "brick" | "gold";
};

export const posts: Post[] = [
  {
    slug: "pierwsze-100-cegielek",
    title: "Pierwsze 100 cegiełek na murze!",
    date: "2026-12-06",
    excerpt:
      "W niespełna miesiąc od startu zbiórki na wirtualnym murze kaplicy pojawiła się setna cegiełka. Dziękujemy!",
    body: [
      "W niespełna miesiąc od startu zbiórki na wirtualnym murze kaplicy pojawiła się setna cegiełka. Część z Was dopisała imiona bliskich i intencje — czytamy je wszystkie i pamiętamy o nich w modlitwie.",
      "Szczególnie cieszą nas talenty: pani Halina upiekła już kilkanaście blach drożdżowego, a pan Zbigniew odwiedził z narzędziami ośmiu sąsiadów.",
      "W grudniu zbieramy na dokumentację projektową. Każda cegiełka przybliża nas do pozwolenia na budowę.",
    ],
    tone: "brick",
  },
  {
    slug: "projekt-koncepcyjny-kaplicy",
    title: "Znamy koncepcję kaplicy",
    date: "2026-11-22",
    milestone: "Projekt koncepcyjny",
    excerpt:
      "Architekt przedstawił koncepcję: ceglana, neogotycka bryła nawiązująca do bazyliki w Gietrzwałdzie, z ostrołukowym portalem i rozetą.",
    body: [
      "Architekt przedstawił radzie parafialnej koncepcję kaplicy. Ceglana, neogotycka bryła ma nawiązywać do bazyliki w Gietrzwałdzie: ostrołukowy portal, rozeta nad wejściem i smukła sygnaturka.",
      "Wewnątrz znajdzie się kopia koronowanego obrazu Matki Bożej Gietrzwałdzkiej i miejsce na kilkanaście osób do cichej modlitwy różańcowej.",
      "Teraz projekt czeka na uzgodnienia z kurią i konserwatorem.",
    ],
    tone: "lapis",
  },
  {
    slug: "startujemy-ze-zbiorka",
    title: "Startujemy! Kaplica na 150-lecie objawień",
    date: "2026-11-08",
    milestone: "Start zbiórki",
    excerpt:
      "Ogłosiliśmy zbiórkę na budowę kaplicy. Można wpłacać datki, kupować cegiełki i oferować swoje talenty.",
    body: [
      "W niedzielę 8 listopada ogłosiliśmy zbiórkę na budowę kaplicy Matki Bożej Gietrzwałdzkiej przy naszym kościele.",
      "Chcemy, żeby kaplica powstała na jubileusz 150-lecia objawień, który przypada latem 2027 roku.",
      "Pomóc można na trzy sposoby: wpłacić datek, kupić symboliczną cegiełkę albo zaoferować swój talent innym parafianom.",
    ],
    tone: "gold",
  },
  {
    slug: "pielgrzymka-do-gietrzwaldu",
    title: "Wróciliśmy z pielgrzymki do Gietrzwałdu",
    date: "2026-09-12",
    excerpt:
      "Czterdzieści osób z naszej parafii modliło się przy źródełku i w bazylice. Tam narodził się pomysł kaplicy.",
    body: [
      "Czterdzieści osób z naszej parafii pojechało do sanktuarium na zakończenie wakacji. Modliliśmy się przy źródełku pobłogosławionym przez Maryję i w bazylice przed koronowanym obrazem.",
      "W drodze powrotnej ktoś zapytał: a gdyby tak mieć cząstkę Gietrzwałdu u siebie na Morasku? Tak narodził się pomysł kaplicy.",
    ],
    tone: "lapis",
  },
];

export const milestones = [
  { label: "Pielgrzymka i pomysł", date: "wrzesień 2026", done: true },
  { label: "Start zbiórki", date: "listopad 2026", done: true },
  { label: "Projekt koncepcyjny", date: "listopad 2026", done: true },
  { label: "Pozwolenie na budowę", date: "wiosna 2027", done: false },
  { label: "Wmurowanie kamienia węgielnego", date: "maj 2027", done: false },
  { label: "Poświęcenie kaplicy", date: "wrzesień 2027", done: false },
];

export type BrickSize = 50 | 100 | 250 | 1000;

export type Brick = {
  id: string;
  amount: BrickSize;
  signature: string;
  intention?: string;
  pending?: boolean;
};

const signatures = [
  "Rodzina Nowaków",
  "Anonimowo",
  "Maria i Jan",
  "Krystyna",
  "Za śp. dziadków Stanisława i Helenę",
  "Schola parafialna",
  "Anonimowo",
  "Kowalscy z Moraska",
  "Basia, lat 9",
  "Koło Różańcowe",
  "Piotr",
  "Wspólnota Domowego Kościoła",
  "Anonimowo",
  "Zofia z rodziną",
  "Ministranci",
  "Teresa i Andrzej",
  "Anonimowo",
  "Za mamę",
  "Rodzina Wiśniewskich",
  "Marta",
  "Anonimowo",
  "Józef",
  "Państwo Lewandowscy",
  "W podziękowaniu za zdrowie",
  "Anonimowo",
  "Kasia i Michał",
  "Helena",
  "Anonimowo",
  "Rada Parafialna",
  "Agnieszka",
];

const intentions = [
  "O zdrowie dla całej rodziny",
  "W intencji naszych dzieci",
  "Za dusze w czyśćcu cierpiące",
  "O pokój w rodzinie",
  "W podziękowaniu za 50 lat małżeństwa",
  "O dobrą pracę dla syna",
  "Za parafię i księży",
  undefined,
  undefined,
  undefined,
];

function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

const rand = seeded(1877);
const pickSize = (r: number): BrickSize => (r < 0.6 ? 50 : r < 0.86 ? 100 : r < 0.97 ? 250 : 1000);

export const bricks: Brick[] = Array.from({ length: 118 }, (_, i) => ({
  id: `CEG-${String(i + 1).padStart(4, "0")}`,
  amount: pickSize(rand()),
  signature: signatures[Math.floor(rand() * signatures.length)],
  intention: intentions[Math.floor(rand() * intentions.length)],
}));

export const brickOptions: { amount: BrickSize; name: string; note: string }[] = [
  { amount: 50, name: "Cegiełka", note: "jedna cegła w murze" },
  { amount: 100, name: "Cegła podwójna", note: "fragment ściany" },
  { amount: 250, name: "Cegła złota", note: "obramienie okna" },
  { amount: 1000, name: "Kamień węgielny", note: "fundament kaplicy" },
];

export const formatPLN = (value: number) =>
  new Intl.NumberFormat("pl-PL", {
    style: "currency",
    currency: "PLN",
    maximumFractionDigits: 0,
  }).format(value);

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("pl-PL", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(iso));
