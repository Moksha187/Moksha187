import React from 'react';
import Layout from '@theme/Layout';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import styles from './index.module.css';
import NeonButton from '../components/NeonButton';
import NewsletterForm from '../components/NewsletterForm';

const texts = {
  en: { title: "THE SAFEHOUSE", sub: "A NOVEL BY ARTEM KOMOROWSKI", btn: "DISCOVER THE SERIES", dTitle: "JOIN THE NETWORK", dDesc: "Discuss the series, get early previews, and connect with other readers.", dBtn: "JOIN DISCORD" },
  es: { title: "LA CASA SEGURA", sub: "UNA NOVELA DE ARTEM KOMOROWSKI", btn: "DESCUBRE LA SERIE", dTitle: "ÚNETE A LA RED", dDesc: "Discute la serie, obtén avances y conecta con otros lectores.", dBtn: "UNIRSE A DISCORD" },
  fr: { title: "LA PLANCHE", sub: "UN ROMAN DE ARTEM KOMOROWSKI", btn: "DÉCOUVRIR LA SÉRIE", dTitle: "REJOIGNEZ LE RÉSEAU", dDesc: "Discutez de la série, obtenez des avant-premières et connectez-vous avec d'autres lecteurs.", dBtn: "REJOINDRE DISCORD" },
  de: { title: "DAS SICHERE HAUS", sub: "EIN ROMAN VON ARTEM KOMOROWSKI", btn: "DIE SERIE ENTDECKEN", dTitle: "TRITT DEM NETZWERK BEI", dDesc: "Diskutiere die Serie, erhalte exklusive Einblicke und tausche dich mit anderen Lesern aus.", dBtn: "DISCORD BEITRETEN" },
  pl: { title: "AZYL", sub: "POWIEŚĆ ARTEMA KOMOROWSKIEGO", btn: "ODKRYJ SERIĘ", dTitle: "DOŁĄCZ DO SIECI", dDesc: "Dyskutuj o serii, otrzymuj zapowiedzi i łącz się z innymi czytelnikami.", dBtn: "DOŁĄCZ DO DISCORD" },
  it: { title: "IL RIFUGIO", sub: "UN ROMANZO DI ARTEM KOMOROWSKI", btn: "SCOPRI LA SERIE", dTitle: "UNISCITI ALLA RETE", dDesc: "Discuti della serie, ottieni anteprime e connettiti con altri lettori.", dBtn: "UNISCITI A DISCORD" }
};

export default function Home() {
  const { i18n } = useDocusaurusContext();
  const t = texts[i18n.currentLocale] || texts.en;
  
  const discordInviteLink = "https://discord.gg/aNbWkzzNn"; 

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

        <div className={styles.discordSection}>
          <div className={styles.discordContainer}>
            <img src="/img/discord-banner.jpg" alt="Discord Banner" className={styles.discordBanner} />
            <div className={styles.discordContent}>
              <h2 className={styles.discordTitle}>{t.dTitle}</h2>
              <p className={styles.discordDesc}>{t.dDesc}</p>
              <NeonButton onClick={() => window.open(discordInviteLink, '_blank')}>
                {t.dBtn}
              </NeonButton>
            </div>
          </div>
        </div>

        <div className={styles.newsletterSection}>
          <NewsletterForm />
        </div>
      </main>
    </Layout>
  );
}
