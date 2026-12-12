import React from 'react';
import styles from './NewsletterForm.module.css';

export default function NewsletterForm() {
  return (
    <div className={styles.newsletterContainer}>
      <h3>Join the Network</h3>
      <p>Get exclusive previews of Book VI and news about the Moksha 187 universe.</p>
      
      {/* Контейнер для формы MailerLite */}
      <div className={styles.mlFormWrapper}>
        <div className="ml-embedded" data-form="4nl2EI"></div>
      </div>
    </div>
  );
}
