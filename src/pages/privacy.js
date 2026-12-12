import React from 'react';
import Layout from '@theme/Layout';
import styles from './legal.module.css';

export default function Privacy() {
  return (
    <Layout title="Privacy Policy" description="Privacy Policy for Moksha 187">
      <main className={styles.pageContainer}>
        <div className={styles.contentWrapper}>
          <h1>Privacy Policy</h1>
          <p><strong>Last updated: December 13, 2026</strong></p>

          <p>This Privacy Policy describes how Artem Komorowski ("we", "us", or "our") collects, uses, and shares information about you when you visit <a href="https://moksha187.vercel.app">https://moksha187.vercel.app</a> (the "Site").</p>

          <h2>1. Information We Collect</h2>
          <p>We only collect information that you voluntarily provide to us through the contact form on our Site. This includes:</p>
          <ul>
            <li><strong>Name:</strong> To address you in our response.</li>
            <li><strong>Email address:</strong> To reply to your inquiry.</li>
            <li><strong>Message content:</strong> The information you choose to share with us.</li>
          </ul>
          <p>We do not automatically collect any personal data (such as IP addresses, browser type, or cookies) for analytics, advertising, or tracking purposes.</p>

          <h2>2. How We Use Your Information</h2>
          <p>We use the information you provide solely to respond to your inquiries, questions, or requests. We do not sell, rent, or share your personal information with third parties for marketing purposes.</p>

          <h2>3. Legal Basis for Processing (GDPR)</h2>
          <p>If you are located in the European Economic Area (EEA), our legal basis for collecting and using your personal information is your <strong>consent</strong>, which you provide by submitting the contact form. You may withdraw your consent at any time by contacting us.</p>

          <h2>4. Data Retention</h2>
          <p>We retain your contact information only for as long as necessary to fulfill the purpose for which it was collected (i.e., to respond to your message). Once the inquiry is resolved, we will delete your information unless we are required by law to retain it.</p>

          <h2>5. Your Rights</h2>
          <p>Depending on your location, you may have the following rights regarding your personal data:</p>
          <ul>
            <li><strong>Right to access:</strong> Request a copy of the data we hold about you.</li>
            <li><strong>Right to rectification:</strong> Request correction of inaccurate data.</li>
            <li><strong>Right to erasure ("right to be forgotten"):</strong> Request deletion of your data.</li>
            <li><strong>Right to restrict processing:</strong> Request that we limit how we use your data.</li>
            <li><strong>Right to data portability:</strong> Request transfer of your data to another service.</li>
          </ul>
          <p>To exercise any of these rights, please contact us at <a href="mailto:Artem.Komorowski@proton.me">Artem.Komorowski@proton.me</a>.</p>

          <h2>6. Third-Party Services</h2>
          <p>Our contact form is powered by <strong>Web3Forms</strong>. When you submit the form, your data is transmitted to and processed by Web3Forms solely for the purpose of delivering your message to us. Web3Forms does not use your data for any other purpose. You can review their privacy policy on their website.</p>
          <p>Our Site is hosted on <strong>Vercel</strong>. Vercel may collect standard server logs (including IP addresses) for security and operational purposes. This data is not used to identify individual users.</p>

          <h2>7. International Data Transfers</h2>
          <p>Your information may be transferred to and processed in countries outside your country of residence, including the United States, where our service providers (Web3Forms, Vercel) operate. We take steps to ensure that your data receives an adequate level of protection.</p>

          <h2>8. Changes to This Policy</h2>
          <p>We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the "Last updated" date.</p>

          <h2>9. Contact Us</h2>
          <p>If you have any questions about this Privacy Policy, please contact us at: <a href="mailto:Artem.Komorowski@proton.me">Artem.Komorowski@proton.me</a></p>
        </div>
      </main>
    </Layout>
  );
}
