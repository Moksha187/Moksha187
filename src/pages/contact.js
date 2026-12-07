import React from 'react';
import Layout from '@theme/Layout';
import styles from './contact.module.css';
import ContactForm from '../components/ContactForm';

export default function Contact() {
  return (
    <Layout title="Contact" description="Get in touch with Artem Komorowski">
      <main className={styles.pageContainer}>
        <div className={styles.contactCard}>
          <div className={styles.avatarContainer}>
            <img src="/img/avatar.jpg" alt="AK Avatar" className={styles.avatar} />
            <div className={styles.avatarGlow}></div>
          </div>
          
          <h1 className={styles.name}>Artem Komorowski</h1>
          <p className={styles.role}>Author & Creator of Moksha 187</p>
          
          <div className={styles.divider}></div>
          
          <p className={styles.invite}>For rights inquiries, interviews, or just to say hello:</p>
          
          {/* Добавляем прямую ссылку на почту */}
          <a href="mailto:Artem.Komorowski@proton.me" className={styles.emailLink}>
            Artem.Komorowski@proton.me
          </a>

          <div className={styles.orDivider}>OR USE THE FORM</div>
          
          <ContactForm />
        </div>
      </main>
    </Layout>
  );
}
