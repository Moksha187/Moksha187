import React from 'react';
import Layout from '@theme/Layout';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import styles from './about.module.css';

const texts = {
  en: { title: "Author of the Moksha 187 Cycle", p1: "Artem Komorovsky writes at a table facing north.", p2: "He approaches storytelling with the precision of an engineer and the vision of a mythmaker. The Safehouse is the first of ten novels in the Moksha 187 cycle—a grand tapestry exploring the price of creation, the weight of hidden power, and the fine line between what is made and what is born.", p3: "He does not seek the spotlight. Like the protagonist of his novels, he prefers the quiet work of building worlds from clay and memory. He believes that the most dangerous things in the universe are not monsters, but the signatures we leave behind." },
  es: { title: "Autor del Ciclo Moksha 187", p1: "Artem Komorovsky escribe en una mesa orientada al norte.", p2: "Aborda la narración con la precisión de un ingeniero y la visión de un creador de mitos. The Safehouse es la primera de diez novelas del ciclo Moksha 187: un gran tapiz que explora el precio de la creación, el peso del poder oculto y la fina línea entre lo que se hace y lo que nace.", p3: "No busca el centro de atención. Como el protagonista de sus novelas, prefiere el trabajo silencioso de construir mundos a partir de arcilla y memoria. Cree que las cosas más peligrosas del universo no son los monstruos, sino las firmas que dejamos atrás." },
  fr: { title: "Auteur du Cycle Moksha 187", p1: "Artem Komorovsky écrit à une table orientée au nord.", p2: "Il aborde la narration avec la précision d'un ingénieur et la vision d'un créateur de mythes. The Safehouse est le premier de dix romans du cycle Moksha 187 — une grande tapisserie explorant le prix de la création, le poids du pouvoir caché et la fine ligne entre ce qui est fabriqué et ce qui est né.", p3: "Il ne cherche pas les projecteurs. Comme le protagoniste de ses romans, il préfère le travail tranquille de construction de mondes à partir d'argile et de mémoire. Il croit que les choses les plus dangereuses de l'univers ne sont pas les monstres, mais les signatures que nous laissons derrière nous." },
  de: { title: "Autor des Moksha 187 Zyklus", p1: "Artem Komorovsky schreibt an einem Tisch mit Blick nach Norden.", p2: "Er nähert sich dem Geschichtenerzählen mit der Präzision eines Ingenieurs und der Vision eines Mythenmachers. The Safehouse ist der erste von zehn Romanen im Moksha 187-Zyklus – ein großer Wandteppich, der den Preis der Schöpfung, das Gewicht verborgener Macht und die feine Linie zwischen dem, was gemacht, und dem, was geboren wird, erforscht.", p3: "Er sucht nicht das Rampenlicht. Wie die Hauptfigur seiner Romane bevorzugt er die stille Arbeit, Welten aus Ton und Erinnerung zu bauen. Er glaubt, dass die gefährlichsten Dinge im Universum keine Monster sind, sondern die Signaturen, die wir hinterlassen." },
  pl: { title: "Autor Cyklu Moksha 187", p1: "Artem Komorovsky pisze przy stole zwróconym na północ.", p2: "Podchodzi do opowiadania historii z precyzją inżyniera i wizją twórcy mitów. The Safehouse to pierwsza z dziesięciu powieści w cyklu Moksha 187 — wielka tkanina badająca cenę stworzenia, ciężar ukrytej mocy i cienką granicę między tym, co stworzone, a tym, co narodzone.", p3: "Nie szuka reflektorów. Podobnie jak bohater jego powieści, woli cichą pracę budowania światów z gliny i pamięci. Wierzy, że najniebezpieczniejszymi rzeczami we wszechświecie nie są potwory, ale podpisy, które po sobie zostawiamy." },
  it: { title: "Autore del Ciclo Moksha 187", p1: "Artem Komorovsky scrive a un tavolo rivolto a nord.", p2: "Affronta la narrazione con la precisione di un ingegnere e la visione di un creatore di miti. The Safehouse è il primo di dieci romanzi del ciclo Moksha 187: un grande arazzo che esplora il prezzo della creazione, il peso del potere nascosto e la sottile linea tra ciò che è fatto e ciò che è nato.", p3: "Non cerca i riflettori. Come il protagonista dei suoi romanzi, preferisce il lavoro tranquillo di costruire mondi con argilla e memoria. Crede che le cose più pericolose nell'universo non siano i mostri, ma le firme che lasciamo dietro." }
};

export default function About() {
  const { i18n } = useDocusaurusContext();
  const t = texts[i18n.currentLocale] || texts.en;

  return (
    <Layout title="About the Author" description="Artem Komorowski">
      <main className={styles.pageContainer}>
        <div className={styles.contentWrapper}>
          <div className={styles.portraitContainer}>
            <div className={styles.glowEffect}></div>
            <img src="/img/author.jpg" alt="Artem Komorowski" className={styles.portrait} />
          </div>
          <div className={styles.bioContainer}>
            <img src="/img/logo.png" alt="Komorowski Crest" className={styles.authorLogo} />
            <h1 className={styles.authorName}>ARTEM KOMOROWSKI</h1>
            <h2 className={styles.authorTitle}>{t.title}</h2>
            <div className={styles.bioText}>
              <p>{t.p1}</p>
              <p>{t.p2}</p>
              <p>{t.p3}</p>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
}
