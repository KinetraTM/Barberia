import { ReactLenis } from "lenis/react";
import PageShell from "@/components/layout/PageShell/PageShell";
import SiteFooter from "@/components/layout/SiteFooter/SiteFooter";
import MotionProvider from "@/components/ui/MotionProvider/MotionProvider";
import { navLinks } from "@/content/navigation";
import { services } from "@/content/services";
import { site } from "@/content/site.config";

import LandingPage from "@/features/landing/LandingPage";

const footerServices = services.items.slice(0, 4);

// Excepción acordada: el smooth scroll se aplica siempre, aunque el sistema pida movimiento reducido.
const lenisOptions = {
  lerp: 0.1,
  smoothWheel: true,
  syncTouch: false,
  anchors: { offset: -72 },
};

export default function App() {
  return (
    <MotionProvider>
      <ReactLenis root options={lenisOptions}>
        <PageShell>
          <main id="contenido">
            <LandingPage />
          </main>

          <SiteFooter site={site} links={navLinks} services={footerServices} />
        </PageShell>
      </ReactLenis>
    </MotionProvider>
  );
}
