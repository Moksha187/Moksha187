import React from 'react';
import Layout from '@theme/Layout';
import styles from './books.module.css';
import NeonButton from '../components/NeonButton';

export default function Books() {
  return (
    <Layout title="Books" description="The Moksha 187 Series">
      <main className={styles.pageContainer}>
        <div className={styles.bookWrapper}>
          <div className={styles.imageContainer}>
            <img src="/img/book-cover.png" alt="The Safehouse Cover" className={styles.coverImage} />
          </div>
          <div className={styles.textContainer}>
            <h1 className={styles.title}>THE SAFEHOUSE</h1>
            <h2 className={styles.subtitle}>Moksha 187: Book I</h2>
            <p className={styles.blurb}>
              He can do anything. That is the problem. Forty-two years old, an engineer on the Ob, a well-cut coat and a face nobody remembers. In the documents he is Tikhon Goncharov. 
              <br /><br />
              He knows what he is, and he has spent twenty years making sure nobody else does. Because the moment he uses what he has, he lights up.
            </p>
            <div className={styles.buttonGroup}>
              <NeonButton onClick={() => window.open('https://written.app', '_blank')}>
                Buy on Written.app
              </NeonButton>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
}
