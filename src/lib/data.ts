export const parish = {
  name: "Parafia pw. Ścięcia św. Jana Chrzciciela",
  place: "Poznań-Morasko",
  url: "https://www.parafiamorasko.pl/",
};

export const bank = {
  recipient: "Parafia Rzymskokatolicka pw. Ścięcia św. Jana Chrzciciela",
  address: "ul. Sióstr Misjonarek 8, 61-680 Poznań",
  account: "22 1020 4027 0000 1902 1266 5271",
  title: "Na Kapliczkę Matki Bożej",
};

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

/* filled in with the talent exchange */
export const talents: Talent[] = [];

export const photoCredits = [
  { author: "Krzysztof Popławski", license: "CC BY 4.0 / CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Bazylika_Narodzenia_Naj%C5%9Bwi%C4%99tszej_Maryi_Panny_w_Gietrzwa%C5%82dzie,_2025,_KsP_007.jpg" },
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
