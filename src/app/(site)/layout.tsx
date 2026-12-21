import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <div className="bg-royal-deep px-4 py-2 text-center text-[0.8125rem] text-gilt-light/85">
        Wersja pokazowa: kwoty, talenty i wpisy są przykładowe, a formularze niczego nie wysyłają.
      </div>
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </>
  );
}
