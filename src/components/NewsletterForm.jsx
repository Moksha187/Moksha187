import React, { useState } from 'react';
import styles from './NewsletterForm.module.css';

export default function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle, loading, success, error

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;
    setStatus('loading');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: 'e110c312-0823-4ca1-9a60-5bf566df6157',
          subject: 'New Newsletter Subscriber!',
          from_name: 'Moksha 187 Website',
          email: email,
          message: 'A user has subscribed to the newsletter.'
        })
      });
      const result = await response.json();
      if (result.success) {
        setStatus('success');
        setEmail('');
      } else {
        setStatus('error');
      }
    } catch (error) {
      setStatus('error');
    }
  };

  return (
    <div className={styles.newsletterContainer}>
      <h3>Join the Network</h3>
      <p>Get exclusive previews of Book VI and news about the Moksha 187 universe.</p>
      
      {status === 'success' ? (
        <div className={styles.successMsg}>You are now in the Register. Welcome.</div>
      ) : (
        <form onSubmit={handleSubmit} className={styles.form}>
          <input 
            type="email" 
            placeholder="your@email.com" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            required 
            className={styles.input}
          />
          <button type="submit" disabled={status === 'loading'} className={styles.button}>
            {status === 'loading' ? 'Subscribing...' : 'Subscribe'}
          </button>
        </form>
      )}
      {status === 'error' && <div className={styles.errorMsg}>Something went wrong. Try again.</div>}
    </div>
  );
}
