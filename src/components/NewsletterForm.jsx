import React, { useState } from 'react';
import styles from './NewsletterForm.module.css';

export default function NewsletterForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    
    fetch(form.action, {
      method: 'POST',
      body: formData,
      mode: 'no-cors' // MailerLite требует no-cors для JSONP
    }).then(() => {
      setIsSubmitted(true);
    }).catch((err) => {
      console.error(err);
      setIsSubmitted(true); // Всё равно показываем успех, так как no-cors скрывает ответ
    });
  };

  return (
    <div className={styles.newsletterContainer}>
      <h3>Join the Network</h3>
      <p>Get exclusive previews of Book VI and news about the Moksha 187 universe.</p>
      
      {isSubmitted ? (
        <div className={styles.successMsg}>
          You are now in the Register. Welcome.
        </div>
      ) : (
        <form 
          className={styles.form} 
          action="https://assets.mailerlite.com/jsonp/2864693/forms/206683963570259297/subscribe" 
          method="post" 
          onSubmit={handleSubmit}
        >
          <input 
            type="email" 
            name="fields[email]" 
            placeholder="your@email.com" 
            required 
            className={styles.input} 
          />
          <input type="hidden" name="ml-submit" value="1" />
          <button type="submit" className={styles.button}>
            Subscribe
          </button>
        </form>
      )}
    </div>
  );
}
