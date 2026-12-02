import { useState } from "react";
import { featuredCuts } from "@/content/haircuts";
import Carousel from "@/components/ui/Carousel/Carousel";
import Container from "@/components/ui/Container/Container";
import Reveal from "@/components/ui/Reveal/Reveal";
import Section from "@/components/ui/Section/Section";
import SectionHeading from "@/components/ui/SectionHeading/SectionHeading";
import styles from "./FeaturedCuts.module.css";

function WorkSlide({ work }) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className={styles.slide}>
      <div className={styles.photo} style={{ "--tone": work.tone }}>
        {failed ? null : (
          <img
            className={styles.image}
            src={work.image}
            alt={work.alt}
            width={1000}
            height={1250}
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
          />
        )}
      </div>
      <figcaption className={styles.caption}>
        <span className={styles.name}>{work.name}</span>
        <span className={styles.detail}>{work.detail}</span>
      </figcaption>
    </figure>
  );
}

export default function FeaturedCuts() {
  return (
    <Section id="cortes">
      <Container>
        <Reveal className={styles.intro}>
          <SectionHeading
            title={featuredCuts.title}
            subtitle={featuredCuts.subtitle}
          />
        </Reveal>

        <Reveal variant="fade" delay={0.08}>
          <Carousel
            items={featuredCuts.items}
            renderItem={(work) => <WorkSlide work={work} />}
            ariaLabel="Trabajos realizados en Franco Barbería"
          />
        </Reveal>
      </Container>
    </Section>
  );
}
