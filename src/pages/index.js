import React from 'react';
import Layout from '@theme/Layout';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import styles from './index.module.css';
import NeonButton from '../components/NeonButton';

export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout title={`${siteConfig.title}`} description="The Safehouse - Book I">
      <main>
        <div className={styles.heroSection}>
          <h1 className={styles.heroTitle}>THE SAFEHOUSE</h1>
          <p className={styles.heroSubtitle}>A novel by Artem Komorowski</p>
          <NeonButton onClick={() => window.location.href = '/books'}>
            Discover the Series
          </NeonButton>
        </div>
      </main>
    </Layout>
  );
}
