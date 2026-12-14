import React from 'react';
import Layout from '@theme/Layout';
import styles from './press.module.css';

export default function Press() {
  return (
    <Layout title="Press Kit" description="Media assets and information for Artem Komorowski">
      <main className={styles.pageContainer}>
        <div className={styles.contentWrapper}>
          <h1>Press Kit</h1>
          <p className={styles.subtitle}>For media inquiries, interviews, and rights acquisitions.</p>

          <section className={styles.section}>
            <h2>About the Author</h2>
            <p><strong>Artem Komorowski</strong> writes at a table facing north. He lives in Western Siberia, on the Ob River. He approaches storytelling with the precision of an engineer and the vision of a mythmaker. The Moksha 187 cycle is a ten-book series exploring the price of creation, the sterile bureaucracy of the afterlife, and the fine line between what is made and what is born.</p>
            <a href="/contact" className={styles.downloadBtn}>Contact for Interviews</a>
          </section>

          <section className={styles.section}>
            <h2>The Series: Moksha 187</h2>
            <ul className={styles.bookList}>
              <li><strong>Book I: The Safehouse</strong> — A hidden god on the Ob River must break his vow of non-interference to save a newborn.</li>
              <li><strong>Book II: The Shar</strong> — The hunt for Line 187 moves beyond the cold rivers of Siberia into the cosmos.</li>
              <li><strong>Book III: Thirteen Breeds</strong> — The investigation moves beneath the skin into genetic markets and the biology of fear.</li>
              <li><strong>Book IV: The Register</strong> — Death is not an escape. It is an administrative procedure.</li>
              <li><strong>Book V: The Black Cube</strong> — The system has a heart. And it is blind.</li>
              <li><strong>Book VI: Root Humanity</strong> — Every system has a root. Every root has a price.</li>
              <li><strong>Book VII: The False Ashtar</strong> — The voice of light has been speaking for seventy years. It is not his.</li>
            </ul>
          </section>

          <section className={styles.section}>
            <h2>Media Assets</h2>
            <p>High-resolution book covers and author portraits for editorial use.</p>
            <div className={styles.assetGrid}>
              <a href="/img/book-cover.png" download className={styles.downloadBtn}>Download Book I Cover</a>
              <a href="/img/book-cover-2.png" download className={styles.downloadBtn}>Download Book II Cover</a>
              <a href="/img/book-cover-3.png" download className={styles.downloadBtn}>Download Book III Cover</a>
              <a href="/img/book-cover-4.png" download className={styles.downloadBtn}>Download Book IV Cover</a>
              <a href="/img/book-cover-5.png" download className={styles.downloadBtn}>Download Book V Cover</a>
              <a href="/img/book-cover-6.png" download className={styles.downloadBtn}>Download Book VI Cover</a>
              <a href="/img/book-cover-7.png" download className={styles.downloadBtn}>Download Book VII Cover</a>
              <a href="/img/author.jpg" download className={styles.downloadBtn}>Download Author Portrait</a>
            </div>
          </section>
        </div>
      </main>
    </Layout>
  );
}
