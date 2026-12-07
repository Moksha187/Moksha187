import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import useWeb3Forms from '@web3forms/react';
import styles from './ContactForm.module.css';

export default function ContactForm() {
  const { register, reset, handleSubmit } = useForm();
  const [isSuccess, setIsSuccess] = useState(false);
  const [result, setResult] = useState(null);

  const { submit: onSubmit } = useWeb3Forms({
    access_key: "e110c312-0823-4ca1-9a60-5bf566df6157", // Твой ключ
    settings: {
      from_name: "Moksha 187 Website",
      subject: "New Contact Message from Website",
    },
    onSuccess: (msg) => {
      setIsSuccess(true);
      setResult(msg);
      reset();
    },
    onError: (msg) => {
      setIsSuccess(false);
      setResult(msg);
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
      <div className={styles.field}>
        <label htmlFor="name">Name</label>
        <input id="name" type="text" placeholder="Your name" {...register("name", { required: true })} />
      </div>
      <div className={styles.field}>
        <label htmlFor="email">Email</label>
        <input id="email" type="email" placeholder="your@email.com" {...register("email", { required: true })} />
      </div>
      <div className={styles.field}>
        <label htmlFor="message">Message</label>
        <textarea id="message" rows="5" placeholder="Your message..." {...register("message", { required: true })}></textarea>
      </div>
      <input type="checkbox" id="botcheck" className={styles.hidden} {...register("botcheck")}></input>

      <button type="submit" className={styles.submitBtn}>Send Message</button>

      {result && (
        <div className={`${styles.result} ${isSuccess ? styles.success : styles.error}`}>
          {isSuccess ? "Message sent successfully!" : result}
        </div>
      )}
    </form>
  );
}
