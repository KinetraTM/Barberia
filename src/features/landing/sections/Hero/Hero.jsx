import { useState } from "react";
import { m } from "motion/react";
import { site } from "@/content/site.config";
import { hero } from "@/content/hero";
import { bookingHref } from "@/content/booking";
import Button from "@/components/ui/Button/Button";
import Container from "@/components/ui/Container/Container";
import Icon from "@/components/ui/Icon/Icon";
import Reveal from "@/components/ui/Reveal/Reveal";
import {
  heroMedia,
  heroMeta,
  heroSequence,
  stampLine,
} from "@/utils/motion";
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
      <m.div
        className={styles.bannerMedia}
        variants={heroMedia}
        initial="hidden"
        animate="visible"
      >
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
      </m.div>

      <div className={styles.shade} aria-hidden="true" />

      <Container className={styles.bannerInner}>
        <m.div
          className={styles.bannerContent}
          variants={heroSequence}
          initial="hidden"
          animate="visible"
        >
          <m.p variants={stampLine} className={styles.eyebrow}>
            {hero.eyebrow}
          </m.p>

          <h1 id="hero-title" className={styles.title}>
            {hero.titleLines.map((line) => (
              <m.span key={line} className={styles.line} variants={stampLine}>
                {line}
              </m.span>
            ))}
          </h1>

          <m.p variants={stampLine} className={styles.bannerLead}>
            {hero.lead}
          </m.p>

          <m.div variants={stampLine} className={styles.actions}>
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
          </m.div>
        </m.div>

        <m.div
          className={styles.bannerMeta}
          variants={heroMeta}
          initial="hidden"
          animate="visible"
        >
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
        </m.div>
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
    <Reveal className={styles.about}>
      <div className={styles.aboutMedia}>
        {failed ? (
          <span className={styles.aboutMonogram} aria-hidden="true">
            {initials}
          </span>
        ) : (
          <img
            src={image.src}
            alt={`${barber.name} ${barber.surname}, ${barber.role}`}
            loading="lazy"
            decoding="async"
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
    </Reveal>
  );
}

export default function Hero() {
  return (
    <section id="inicio" className={styles.root} aria-labelledby="hero-title">
      <HeroMedia />
    </section>
  );
}
