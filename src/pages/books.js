import React from 'react';
import Layout from '@theme/Layout';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import styles from './books.module.css';
import NeonButton from '../components/NeonButton';

const texts = {
  en: { title: "THE SAFEHOUSE", sub: "Moksha 187: Book I", desc: "He can do anything. That is the problem. Forty-two years old, an engineer on the Ob, a well-cut coat and a face nobody remembers. In the documents he is Tikhon Goncharov. He knows what he is, and he has spent twenty years making sure nobody else does. Because the moment he uses what he has, he lights up.", btn: "Buy on Written.app" },
  es: { title: "LA CASA SEGURA", sub: "Moksha 187: Libro I", desc: "Puede hacer cualquier cosa. Ese es el problema. Cuarenta y dos años, ingeniero en el Obi, un abrigo bien cortado y un rostro que nadie recuerda. En los documentos es Tikhon Goncharov. Sabe lo que es, y ha pasado veinte años asegurándose de que nadie más lo sepa. Porque en el momento en que usa lo que tiene, se ilumina.", btn: "Comprar en Written.app" },
  fr: { title: "LA PLANCHE", sub: "Moksha 187 : Livre I", desc: "Il peut tout faire. C'est le problème. Quarante-deux ans, ingénieur sur l'Ob, un manteau bien coupé et un visage dont personne ne se souvient. Dans les documents, il est Tikhon Goncharov. Il sait ce qu'il est, et il a passé vingt ans à s'assurer que personne d'autre ne le sache. Parce que dès qu'il utilise ce qu'il a, il s'illumine.", btn: "Acheter sur Written.app" },
  de: { title: "DAS SICHERE HAUS", sub: "Moksha 187: Buch I", desc: "Er kann alles tun. Das ist das Problem. Zweiundvierzig Jahre alt, Ingenieur an der Ob, ein gut geschnittener Mantel und ein Gesicht, an das sich niemand erinnert. In den Dokumenten ist er Tikhon Goncharov. Er weiß, was er ist, und er hat zwanzig Jahre damit verbracht, sicherzustellen, dass niemand sonst es weiß. Denn in dem Moment, in dem er einsetzt, was er hat, leuchtet er auf.", btn: "Auf Written.app kaufen" },
  pl: { title: "AZYL", sub: "Moksha 187: Księga I", desc: "Może zrobić wszystko. To jest problem. Czterdzieści dwa lata, inżynier nad Obem, dobrze skrojony płaszcz i twarz, której nikt nie pamięta. W dokumentach to Tichon Gonczarow. Wie, kim jest, i przez dwadzieścia lat upewniał się, że nikt inny tego nie wie. Bo w momencie, gdy użyje tego, co ma, rozświetla się.", btn: "Kup na Written.app" },
  it: { title: "IL RIFUGIO", sub: "Moksha 187: Libro I", desc: "Può fare qualsiasi cosa. Questo è il problema. Quarantadue anni, ingegnere sull'Ob, un cappotto ben tagliato e un volto che nessuno ricorda. Nei documenti è Tikhon Goncharov. Sa cosa è, e ha passato vent'anni ad assicurarsi che nessun altro lo sappia. Perché nel momento in cui usa quello che ha, si accende.", btn: "Acquista su Written.app" }
};

export default function Books() {
  const { i18n } = useDocusaurusContext();
  const t = texts[i18n.currentLocale] || texts.en;

  return (
    <Layout title="Books" description="The Moksha 187 Series">
      <main className={styles.pageContainer}>
        <div className={styles.bookWrapper}>
          <div className={styles.imageContainer}>
            <img src="/img/book-cover.png" alt="The Safehouse Cover" className={styles.coverImage} />
          </div>
          <div className={styles.textContainer}>
            <h1 className={styles.title}>{t.title}</h1>
            <h2 className={styles.subtitle}>{t.sub}</h2>
            <p className={styles.blurb}>{t.desc}</p>
            <div className={styles.buttonGroup}>
              <NeonButton onClick={() => window.open('https://written.app/book/57972d30-6484-43a6-adbc-239c32bc6641/book/57972d30-6484-43a6-adbc-239c32bc6641', '_blank')}>
                {t.btn}
              </NeonButton>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
}
