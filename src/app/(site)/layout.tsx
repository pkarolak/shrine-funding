import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { isLaunchMode } from "@/lib/site";

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      {/* in launch mode only the password preview (/podglad) reaches these pages */}
      {isLaunchMode() && (
        <form action="/api/podglad" method="post" className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 bg-royal-deep px-4 py-2 text-[0.8125rem] text-gilt-light">
          <span>Podgląd, strona jeszcze niepubliczna</span>
          <button name="wyjdz" value="1" className="underline underline-offset-4 hover:text-paper">
            Wyjdź
          </button>
        </form>
      )}
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </>
  );
}
