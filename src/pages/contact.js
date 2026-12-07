import React from 'react';
import Layout from '@theme/Layout';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import styles from './contact.module.css';
import ContactForm from '../components/ContactForm';

const texts = {
  en: { role: "Author & Creator of Moksha 187", invite: "For rights inquiries, interviews, or just to say hello:", or: "OR USE THE FORM" },
  es: { role: "Autor y Creador de Moksha 187", invite: "Para consultas sobre derechos, entrevistas o simplemente para saludar:", or: "O USA EL FORMULARIO" },
  fr: { role: "Auteur et Créateur de Moksha 187", invite: "Pour les demandes de droits, les entretiens ou simplement pour dire bonjour:", or: "OU UTILISEZ LE FORMULAIRE" },
  de: { role: "Autor & Schöpfer von Moksha 187", invite: "Für Rechteanfragen, Interviews oder einfach nur, um Hallo zu sagen:", or: "ODER VERWENDEN SIE DAS FORMULAR" },
  pl: { role: "Autor i Twórca Moksha 187", invite: "W sprawie zapytań o prawa, wywiadów lub po prostu, aby się przywitać:", or: "LUB UŻYJ FORMULARZA" },
  it: { role: "Autore e Creatore di Moksha 187", invite: "Per richieste sui diritti, interviste o semplicemente per salutare:", or: "O USA IL MODULO" }
};

export default function Contact() {
  const { i18n } = useDocusaurusContext();
  const t = texts[i18n.currentLocale] || texts.en;

  return (
    <Layout title="Contact" description="Get in touch with Artem Komorowski">
      <main className={styles.pageContainer}>
        <div className={styles.contactCard}>
          <div className={styles.avatarContainer}>
            <img src="/img/avatar.jpg" alt="AK Avatar" className={styles.avatar} />
            <div className={styles.avatarGlow}></div>
          </div>
          <h1 className={styles.name}>Artem Komorowski</h1>
          <p className={styles.role}>{t.role}</p>
          <div className={styles.divider}></div>
          <p className={styles.invite}>{t.invite}</p>
          <a href="mailto:Artem.Komorowski@proton.me" className={styles.emailLink}>
            Artem.Komorowski@proton.me
          </a>
          <div className={styles.orDivider}>{t.or}</div>
          <ContactForm />
        </div>
      </main>
    </Layout>
  );
}
