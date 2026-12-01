import SiteHeader from '@/components/layout/SiteHeader/SiteHeader'
import Container from '@/components/ui/Container/Container'
import { navLinks } from '@/content/navigation'
import { site } from '@/content/site.config'
import ContactLocation from './sections/ContactLocation/ContactLocation'
import Faq from './sections/Faq/Faq'
import FeaturedCuts from './sections/FeaturedCuts/FeaturedCuts'
import Hero, { BarberAbout } from './sections/Hero/Hero'
import Hours from './sections/Hours/Hours'
import Services from './sections/Services/Services'

const [brandName, ...brandRest] = site.name.split(' ')
const brand = {
  name: brandName,
  sub: brandRest.join(' '),
  tagline: site.tagline,
}

/**
 * Composición de la landing. Acá vive el orden de las secciones y nada más.
 * El banner va primero, el nav debajo y recién después el resto del contenido.
 */
export default function LandingPage() {
  return (
    <>
      <Hero />
      <SiteHeader links={navLinks} brand={brand} />
      <Container>
        <BarberAbout />
      </Container>
      <FeaturedCuts />
      <Services />
      <Faq />
      <Hours />
      <ContactLocation />
    </>
  )
}
