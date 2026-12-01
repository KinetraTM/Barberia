import { useState } from "react";
import { site } from "@/content/site.config";
import { hero } from "@/content/hero";
import { bookingHref } from "@/content/booking";
import Button from "@/components/ui/Button/Button";
import Container from "@/components/ui/Container/Container";
import Icon from "@/components/ui/Icon/Icon";
import styles from "./Hero.module.css";

const { address } = site.contact;
const addressLine = `${address.street}, ${address.area} · ${address.city}`;
const scheduleLine = site.hours
  .filter((slot) => !slot.closed)
  .map((slot) => `${slot.day}, ${slot.open} a ${slot.close}`)
  .join(" · ");

function HeroMedia() {
  const [failed, setFailed] = useState(false);
  const { image } = hero;

  return (
    <div className={styles.banner}>
      <div className={styles.bannerMedia}>
        {failed || !image.src ? (
          <div className={styles.placeholder} aria-hidden="true">
            <span className={styles.monogram}>{site.monogram}</span>
          </div>
        ) : (
          <img
            src={image.src}
            alt={image.alt}
            onError={() => setFailed(true)}
          />
        )}
      </div>

      <div className={styles.shade} aria-hidden="true" />

      <Container className={styles.bannerInner}>
        <div className={styles.bannerContent}>
          <p className={styles.eyebrow}>{hero.eyebrow}</p>

          <h1 id="hero-title" className={styles.title}>
            {hero.titleLines.map((line) => (
              <span key={line} className={styles.line}>
                {line}
              </span>
            ))}
          </h1>

          <p className={styles.bannerLead}>{hero.lead}</p>

          <div className={styles.actions}>
            <Button
              href={bookingHref}
              target="_blank"
              rel="noreferrer noopener"
              size="lg"
            >
              {hero.primaryCta.label}
            </Button>
            <Button
              href={hero.secondaryCta.href}
              variant="secondary"
              size="lg"
            >
              {hero.secondaryCta.label}
            </Button>
          </div>
        </div>

        <div className={styles.bannerMeta}>
          <p className={styles.overlayEyebrow}>{image.eyebrow}</p>
          <ul className={styles.overlayMeta}>
            <li>
              <Icon name="pin" size={16} />
              {addressLine}
            </li>
            <li>
              <Icon name="clock" size={16} />
              {scheduleLine}
            </li>
          </ul>
        </div>
      </Container>
    </div>
  );
}

export function BarberAbout() {
  const [failed, setFailed] = useState(false);
  const { barber } = site;
  const { image } = hero.about;
  const initials = `${barber.name.charAt(0)}${barber.surname.charAt(0)}`;

  return (
    <div className={styles.about}>
      <div className={styles.aboutMedia}>
        {failed ? (
          <span className={styles.aboutMonogram} aria-hidden="true">
            {initials}
          </span>
        ) : (
          <img
            src={image.src}
            alt={`${barber.name} ${barber.surname}, ${barber.role}`}
            onError={() => setFailed(true)}
          />
        )}
      </div>

      <div className={styles.aboutContent}>
        <p className={styles.aboutEyebrow}>{hero.about.eyebrow}</p>
        <h2 className={styles.aboutName}>
          {barber.name} {barber.surname}
        </h2>
        <p className={styles.aboutRole}>
          {barber.role} · {hero.about.experience}
        </p>
        <p className={styles.aboutBio}>{hero.about.bio}</p>

        <a
          className={styles.aboutLocation}
          href={site.contact.mapsUrl}
          target="_blank"
          rel="noreferrer noopener"
        >
          <Icon name="pin" size={16} />
          {addressLine}
        </a>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="inicio" className={styles.root} aria-labelledby="hero-title">
      <HeroMedia />
    </section>
  );
}
