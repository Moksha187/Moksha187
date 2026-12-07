import React from 'react';
import Layout from '@theme/Layout';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import styles from './index.module.css';
import NeonButton from '../components/NeonButton';

const texts = {
  en: { title: "THE SAFEHOUSE", sub: "A NOVEL BY ARTEM KOMOROWSKI", btn: "DISCOVER THE SERIES" },
  es: { title: "LA CASA SEGURA", sub: "UNA NOVELA DE ARTEM KOMOROWSKI", btn: "DESCUBRE LA SERIE" },
  fr: { title: "LA PLANCHE", sub: "UN ROMAN DE ARTEM KOMOROWSKI", btn: "DÉCOUVRIR LA SÉRIE" },
  de: { title: "DAS SICHERE HAUS", sub: "EIN ROMAN VON ARTEM KOMOROWSKI", btn: "DIE SERIE ENTDECKEN" },
  pl: { title: "AZYL", sub: "POWIEŚĆ ARTEMA KOMOROWSKIEGO", btn: "ODKRYJ SERIĘ" },
  it: { title: "IL RIFUGIO", sub: "UN ROMANZO DI ARTEM KOMOROWSKI", btn: "SCOPRI LA SERIE" }
};

export default function Home() {
  const { i18n } = useDocusaurusContext();
  const t = texts[i18n.currentLocale] || texts.en;

  return (
    <Layout title="Moksha 187" description="The Safehouse">
      <main>
        <div className={styles.heroSection}>
          <h1 className={styles.heroTitle}>{t.title}</h1>
          <p className={styles.heroSubtitle}>{t.sub}</p>
          <NeonButton onClick={() => window.location.href = `/${i18n.currentLocale !== 'en' ? i18n.currentLocale + '/' : ''}books`}>
            {t.btn}
          </NeonButton>
        </div>
      </main>
    </Layout>
  );
}
