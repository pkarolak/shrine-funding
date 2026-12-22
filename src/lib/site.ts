export const siteUrl = "https://kapliczkamorasko.pl";

/* SITE_MODE=zapowiedz publishes only the sign-up landing page; anything else serves the full site */
export const isLaunchMode = () => process.env.SITE_MODE === "zapowiedz";

/* a page's own openGraph replaces the layout's entirely, so pages spread this in */
export const baseOpenGraph = { type: "website", locale: "pl_PL", siteName: "Kapliczka Matki Bożej Gietrzwałdzkiej na Morasku" } as const;
