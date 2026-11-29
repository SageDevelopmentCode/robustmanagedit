import { MegaHeader } from "@/components/shared/MegaHeader";
import { SiteFooter } from "@/components/shared/SiteFooter";
import { UtilityBar } from "@/components/shared/UtilityBar";
import { footerTheme, headerTheme } from "@/components/site/theme";

/** Chrome shared by every page: breach-hotline bar, mega-menu header, footer. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <UtilityBar className="bg-black text-neutral-400" alertClassName="text-white hover:text-brand-coral" linkClassName="hover:text-white" />
      <MegaHeader theme={headerTheme} />
      <main id="main">{children}</main>
      <SiteFooter theme={footerTheme} />
    </>
  );
}
