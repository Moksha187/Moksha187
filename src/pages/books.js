import React from 'react';
import Layout from '@theme/Layout';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import styles from './books.module.css';
import NeonButton from '../components/NeonButton';

const booksData = [
  {
    id: 0, // Free Edition
    title: "THE SAFEHOUSE",
    subtitle: "Moksha 187: Book I (Free Edition)",
    desc: "START THE MOKSHA 187 CYCLE FOR FREE. He can do anything. That is the problem. Forty-two years old, an engineer on the Ob, a well-cut coat and a face nobody remembers. In the documents he is Tikhon Goncharov. He knows what he is, and he has spent twenty years making sure nobody else does. Because the moment he uses what he has, he lights up.",
    image: "/img/book-cover.png",
    link: "https://written.app/book/658f0653-445f-4c95-ae9a-e16fe05dcc3f",
    isFree: true
  },
  {
    id: 1, // Paid Edition
    title: "THE SAFEHOUSE",
    subtitle: "Moksha 187: Book I",
    desc: "He can do anything. That is the problem. Forty-two years old, an engineer on the Ob, a well-cut coat and a face nobody remembers. In the documents he is Tikhon Goncharov. He knows what he is, and he has spent twenty years making sure nobody else does. Because the moment he uses what he has, he lights up.",
    image: "/img/book-cover.png",
    link: "https://written.app/book/57972d30-6484-43a6-adbc-239c32bc6641",
    isFree: false
  },
  {
    id: 2, // Book II
    title: "THE SHAR",
    subtitle: "Moksha 187: Book II",
    desc: "The hunt for Line 187 moves beyond the cold rivers of Siberia. The Lantern Rule has been broken, the ledger has been opened, and the silence of the Big One is about to end. Tikhon Goncharov is no longer hiding. He has stepped through the door. The second circle is closing.",
    image: "/img/book-cover-2.png",
    link: "https://written.app/book/08311793-161a-4e64-8e8d-a86154230082",
    isFree: false
  },
  {
    id: 3, // Book III
    title: "THIRTEEN BREEDS",
    subtitle: "Moksha 187: Book III",
    desc: "The hunt for Line 187 moves beneath the skin. Ariy and Vera have uncovered the cosmic scale of the debt, but the true horror lies within human biology. In the underground markets, human faces are sold as registered inventory. In the laboratories, fear is measured as a harvestable resource. And in Vera's bloodline, a fifty-two generation old contract is about to activate. Humanity is not simply a creation. It is a product. The third circle is closing.",
    image: "/img/book-cover-3.png",
    link: "https://written.app/book/abf7943e-5bbe-4c6d-b781-ccc2e01937cc",
    isFree: false
  },
  {
    id: 4, // Book IV
    title: "THE REGISTER",
    subtitle: "Moksha 187: Book IV",
    desc: "Death is not an escape. It is an administrative procedure. Ariy thought he knew the system. But when a legally flawless assassination puts him on the other side of the ledger, he discovers that the afterlife is a processing facility. To return to his body, he must descend through the Seven Floors, resist the false teachers of light, and confront the two signatures on the original contract—one made in the present, and one made eleven thousand years ago. The scales are waiting.",
    image: "/img/book-cover-4.png",
    link: "https://written.app/book/edaa5c80-b116-4dd4-93cf-0e8908b1e52f",
    isFree: false
  },
  {
    id: 5, // Book V
    title: "THE BLACK CUBE",
    subtitle: "Moksha 187: Book V",
    desc: "The system has a heart. And it is blind. Ariy has survived the Register. He has walked through the Seven Floors. But now, he has found the source of the signal. Saturn is not just a planet—its hexagonal storm is a projection of the Black Cube. As Ariy and Vera trace the architecture of the domes, they confront Yaldabaoth: a blind, tragic creator who believes he is the only god. To win, Ariy must use something the system cannot consume: quiet, unaddressed joy. But the first victory will demand a terrible price.",
    image: "/img/book-cover-5.png",
    link: "https://written.app/book/fecb843e-90c4-464d-82c6-52c87179eb23",
    isFree: false
  }
];

export default function Books() {
  const { i18n } = useDocusaurusContext();
  
  const getBtnText = (isFree, locale) => {
    if (isFree) {
      if (locale === 'es') return 'Leer gratis';
      if (locale === 'fr') return 'Lire gratuitement';
      if (locale === 'de') return 'Kostenlos lesen';
      if (locale === 'pl') return 'Czytaj za darmo';
      if (locale === 'it') return 'Leggi gratuitamente';
      return 'Read for Free';
    } else {
      if (locale === 'es') return 'Comprar en Written.app';
      if (locale === 'fr') return 'Acheter sur Written.app';
      if (locale === 'de') return 'Auf Written.app kaufen';
      if (locale === 'pl') return 'Kup na Written.app';
      if (locale === 'it') return 'Acquista su Written.app';
      return 'Buy on Written.app';
    }
  };

  return (
    <Layout title="Books" description="The Moksha 187 Series">
      <main className={styles.pageContainer}>
        <div className={styles.booksGrid}>
          {booksData.map((book) => (
            <div key={book.id} className={styles.bookCard}>
              <div className={styles.imageContainer}>
                <img src={book.image} alt={book.title} className={styles.coverImage} />
              </div>
              <div className={styles.textContainer}>
                <h1 className={styles.title}>{book.title}</h1>
                <h2 className={styles.subtitle}>{book.subtitle}</h2>
                <p className={styles.blurb}>{book.desc}</p>
                <div className={styles.buttonGroup}>
                  <NeonButton onClick={() => window.open(book.link, '_blank')}>
                    {getBtnText(book.isFree, i18n.currentLocale)}
                  </NeonButton>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </Layout>
  );
}
