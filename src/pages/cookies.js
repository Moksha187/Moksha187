import React from 'react';
import Layout from '@theme/Layout';
import styles from './legal.module.css';

export default function Cookies() {
  return (
    <Layout title="Cookie Policy" description="Cookie Policy for Moksha 187">
      <main className={styles.pageContainer}>
        <div className={styles.contentWrapper}>
          <h1>Cookie Policy</h1>
          <p><strong>Last updated: December 13, 2026</strong></p>

          <p>This Cookie Policy explains what cookies are and how we use them on <a href="https://moksha187.vercel.app">https://moksha187.vercel.app</a> (the "Site").</p>

          <h2>1. What Are Cookies?</h2>
          <p>Cookies are small text files that are stored on your device (computer, tablet, or mobile) when you visit a website. They are widely used to make websites work more efficiently and to provide information to the site owners.</p>

          <h2>2. How We Use Cookies</h2>
          <p><strong>We do not use any non-essential cookies.</strong></p>
          <p>Our Site is a static website built with Docusaurus and hosted on Vercel. We do not use analytics cookies (such as Google Analytics), advertising cookies, or any other tracking technologies.</p>
          <p>The only cookies that may be set are <strong>strictly necessary cookies</strong> required for the technical operation of the Site, such as remembering your language preference (if you switch languages) or your cookie consent choice. These cookies do not collect personal information and are essential for the Site to function.</p>

          <h2>3. Third-Party Cookies</h2>
          <p>We do not allow third-party services to set cookies on our Site. Our contact form is powered by Web3Forms, which does not use cookies for tracking.</p>

          <h2>4. Your Cookie Choices</h2>
          <p>When you first visit our Site, you will see a cookie consent banner. You can accept or reject non-essential cookies. Since we do not use non-essential cookies, your choice will simply be recorded to remember your preference.</p>
          <p>You can also control and delete cookies through your browser settings. Please note that disabling cookies may affect the functionality of some parts of the Site.</p>

          <h2>5. Changes to This Policy</h2>
          <p>We may update this Cookie Policy from time to time. Any changes will be posted on this page with an updated "Last updated" date.</p>

          <h2>6. Contact Us</h2>
          <p>If you have any questions about this Cookie Policy, please contact us at: <a href="mailto:Artem.Komorowski@proton.me">Artem.Komorowski@proton.me</a></p>
        </div>
      </main>
    </Layout>
  );
}
