import React from 'react';
import Layout from '@theme/Layout';
import styles from './about.module.css';

export default function About() {
  return (
    <Layout title="About the Author" description="Artem Komorowski">
      <main className={styles.pageContainer}>
        <div className={styles.contentWrapper}>
          <div className={styles.portraitContainer}>
            <div className={styles.glowEffect}></div>
            <img src="/img/author.jpg" alt="Artem Komorowski" className={styles.portrait} />
          </div>
          <div className={styles.bioContainer}>
            <img src="/img/logo.png" alt="Komorowski Crest" className={styles.authorLogo} />
            <h1 className={styles.authorName}>ARTEM KOMOROWSKI</h1>
            <h2 className={styles.authorTitle}>Author of the Moksha 187 Cycle</h2>
            <div className={styles.bioText}>
              <p>Artem Komorovsky writes at a table facing north.</p>
              <p>He approaches storytelling with the precision of an engineer and the vision of a mythmaker. <em>The Safehouse</em> is the first of ten novels in the Moksha 187 cycle—a grand tapestry exploring the price of creation, the weight of hidden power, and the fine line between what is made and what is born.</p>
              <p>He does not seek the spotlight. Like the protagonist of his novels, he prefers the quiet work of building worlds from clay and memory. He believes that the most dangerous things in the universe are not monsters, but the signatures we leave behind.</p>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
}
