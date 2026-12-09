import React from 'react';
import Layout from '@theme/Layout';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import styles from './books.module.css';
import NeonButton from '../components/NeonButton';

const booksData = [
  {
    id: 1,
    title: "THE SAFEHOUSE",
    subtitle: "Moksha 187: Book I",
    desc: "He can do anything. That is the problem. Forty-two years old, an engineer on the Ob, a well-cut coat and a face nobody remembers. In the documents he is Tikhon Goncharov. He knows what he is, and he has spent twenty years making sure nobody else does. Because the moment he uses what he has, he lights up.",
    image: "/img/book-cover.png",
    link: "https://written.app/book/57972d30-6484-43a6-adbc-239c32bc6641"
  },
  {
    id: 2,
    title: "THE SHAR",
    subtitle: "Moksha 187: Book II",
    desc: "The hunt for Line 187 moves beyond the cold rivers of Siberia. The Lantern Rule has been broken, the ledger has been opened, and the silence of the Big One is about to end. Tikhon Goncharov is no longer hiding. He has stepped through the door. The second circle is closing.",
    image: "/img/book-cover-2.png",
    link: "https://written.app/book/08311793-161a-4e64-8e8d-a86154230082"
  }
];

export default function Books() {
  const { i18n } = useDocusaurusContext();
  
  // Простой перевод заголовка кнопки для разных языков
  const btnText = i18n.currentLocale === 'es' ? 'Comprar en Written.app' :
                  i18n.currentLocale === 'fr' ? 'Acheter sur Written.app' :
                  i18n.currentLocale === 'de' ? 'Auf Written.app kaufen' :
                  i18n.currentLocale === 'pl' ? 'Kup na Written.app' :
                  i18n.currentLocale === 'it' ? 'Acquista su Written.app' : 'Buy on Written.app';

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
                    {btnText}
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
