import PageShell from "@/components/layout/PageShell/PageShell";
import SiteFooter from "@/components/layout/SiteFooter/SiteFooter";
import { navLinks } from "@/content/navigation";
import { services } from "@/content/services";
import { site } from "@/content/site.config";

import LandingPage from "@/features/landing/LandingPage";

const footerServices = services.items.slice(0, 4);

export default function App() {
  return (
    <PageShell>
      <main id="contenido">
        <LandingPage />
      </main>

      <SiteFooter site={site} links={navLinks} services={footerServices} />
    </PageShell>
  );
}
