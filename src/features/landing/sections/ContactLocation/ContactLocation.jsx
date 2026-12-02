import { site } from '@/content/site.config'
import { location } from '@/content/location'
import Container from '@/components/ui/Container/Container'
import { LocationMap } from '@/components/ui/LocationMap/LocationMap'
import Icon from '@/components/ui/Icon/Icon'
import Reveal, { Stagger, StaggerItem } from '@/components/ui/Reveal/Reveal'
import Section from '@/components/ui/Section/Section'
import SectionHeading from '@/components/ui/SectionHeading/SectionHeading'
import styles from './ContactLocation.module.css'

export default function ContactLocation() {
  const { address } = site.contact

  const fullAddress = [
    address.street,
    address.area,
    address.city,
    address.postalCode,
    address.country,
  ]
    .filter(Boolean)
    .join(', ')

  return (
    <Section id="ubicacion">
      <Container>
        <Reveal>
          <SectionHeading title={location.title} subtitle={location.subtitle} />
        </Reveal>

        <Stagger className={styles.layout}>
          <StaggerItem className={styles.address}>
            <p className={styles.street}>{address.street}</p>
            <p className={styles.city}>
              {address.area}, {address.city} · {address.postalCode}
            </p>
            <p className={styles.notes}>{site.contact.notes}</p>

            <a
              className={styles.directions}
              href={site.contact.mapsUrl}
              target="_blank"
              rel="noreferrer noopener"
            >
              <Icon name="pin" size={18} />
              {location.mapCta}
            </a>
          </StaggerItem>

          <StaggerItem className={styles.map}>
            <LocationMap address={fullAddress} />
          </StaggerItem>
        </Stagger>
      </Container>
    </Section>
  )
}
