import React from 'react';
import Layout from '@theme/Layout';
import styles from './legal.module.css';

export default function Terms() {
  return (
    <Layout title="Terms of Service" description="Terms of Service for Moksha 187">
      <main className={styles.pageContainer}>
        <div className={styles.contentWrapper}>
          <h1>Terms of Service</h1>
          <p><strong>Last updated: December 13, 2026</strong></p>

          <p>Welcome to <a href="https://moksha187.vercel.app">https://moksha187.vercel.app</a> (the "Site"). By accessing or using the Site, you agree to be bound by these Terms of Service (the "Terms"). If you do not agree to these Terms, please do not use the Site.</p>

          <h2>1. Use of the Site</h2>
          <p>The Site is intended for personal, non-commercial use. You may browse the Site and use the contact form to communicate with us. You agree not to use the Site for any unlawful or prohibited purpose.</p>

          <h2>2. Intellectual Property</h2>
          <p>All content on this Site, including text, book covers, logos, and images, is the property of Artem Komorowski and is protected by copyright laws. You may not reproduce, distribute, or create derivative works from any content without our express written permission.</p>

          <h2>3. User Submissions</h2>
          <p>If you submit information through the contact form, you grant us the right to use that information to respond to your inquiry. You are responsible for ensuring that the information you provide is accurate and does not violate any third-party rights.</p>

          <h2>4. Links to Third-Party Sites</h2>
          <p>Our Site may contain links to third-party websites (such as Written.app). We are not responsible for the content or privacy practices of those sites. We encourage you to review the terms and privacy policies of any third-party sites you visit.</p>

          <h2>5. Disclaimer of Warranties</h2>
          <p>The Site is provided "as is" and "as available" without any warranties of any kind, either express or implied, including but not limited to warranties of merchantability, fitness for a particular purpose, or non-infringement.</p>

          <h2>6. Limitation of Liability</h2>
          <p>To the fullest extent permitted by law, Artem Komorowski shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of or related to your use of the Site.</p>

          <h2>7. Governing Law</h2>
          <p>These Terms shall be governed by and construed in accordance with the laws of the Russian Federation, without regard to its conflict of law provisions.</p>

          <h2>8. Changes to These Terms</h2>
          <p>We reserve the right to modify these Terms at any time. Any changes will be effective immediately upon posting on this page. Your continued use of the Site after any changes constitutes your acceptance of the new Terms.</p>

          <h2>9. Contact Us</h2>
          <p>If you have any questions about these Terms, please contact us at: <a href="mailto:Artem.Komorowski@proton.me">Artem.Komorowski@proton.me</a></p>
        </div>
      </main>
    </Layout>
  );
}
