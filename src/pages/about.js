import React from 'react';
import Layout from '@theme/Layout';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import styles from './about.module.css';

const texts = {
  en: { 
    title: "Author of the Moksha 187 Cycle", 
    p1: "Artem Komorovsky writes at a table facing north.", 
    p2: "He approaches storytelling with the precision of an engineer and the vision of a mythmaker. The Moksha 187 cycle is a ten-book series exploring the price of creation, the sterile bureaucracy of the afterlife, and the fine line between what is made and what is born. Across the first four volumes—from the frozen Ob River to the genetic markets and the scales of the Register—his novels trace the cost of consent and the weight of hidden power.", 
    p3: "He does not seek the spotlight. Like the protagonist of his novels, he prefers the quiet work of building worlds from clay and memory. He believes that the most dangerous things in the universe are not monsters, but the signatures we leave behind." 
  },
  es: { title: "Autor del Ciclo Moksha 187", p1: "Artem Komorovsky escribe en una mesa orientada al norte.", p2: "Aborda la narración con la precisión de un ingeniero y la visión de un creador de mitos. El ciclo Moksha 187 es una serie de diez libros que explora el precio de la creación, la burocracia estéril del más allá y la fina línea entre lo que se hace y lo que nace. A lo largo de los primeros cuatro volúmenes, desde el helado río Obi hasta los mercados genéticos y las balanzas del Registro, sus novelas trazan el costo del consentimiento y el peso del poder oculto.", p3: "No busca el centro de atención. Como el protagonista de sus novelas, prefiere el trabajo silencioso de construir mundos a partir de arcilla y memoria. Cree que las cosas más peligrosas del universo no son los monstruos, sino las firmas que dejamos atrás." },
  fr: { title: "Auteur du Cycle Moksha 187", p1: "Artem Komorovsky écrit à une table orientée au nord.", p2: "Il aborde la narration avec la précision d'un ingénieur et la vision d'un créateur de mythes. Le cycle Moksha 187 est une série de dix livres explorant le prix de la création, la bureaucratie stérile de l'au-delà et la fine ligne entre ce qui est fabriqué et ce qui est né. À travers les quatre premiers volumes — de l'Ob gelé aux marchés génétiques et aux balances du Registre — ses romans tracent le coût du consentement et le poids du pouvoir caché.", p3: "Il ne cherche pas les projecteurs. Comme le protagoniste de ses romans, il préfère le travail tranquille de construction de mondes à partir d'argile et de mémoire. Il croit que les choses les plus dangereuses de l'univers ne sont pas les monstres, mais les signatures que nous laissons derrière nous." },
  de: { title: "Autor des Moksha 187 Zyklus", p1: "Artem Komorovsky schreibt an einem Tisch mit Blick nach Norden.", p2: "Er nähert sich dem Geschichtenerzählen mit der Präzision eines Ingenieurs und der Vision eines Mythenmachers. Der Moksha 187-Zyklus ist eine zehnbändige Reihe, die den Preis der Schöpfung, die sterile Bürokratie des Jenseits und die feine Linie zwischen dem, was gemacht, und dem, was geboren wird, erforscht. In den ersten vier Bänden – vom gefrorenen Ob bis zu den genetischen Märkten und den Waagen des Registers – zeichnen seine Romane die Kosten der Zustimmung und das Gewicht verborgener Macht nach.", p3: "Er sucht nicht das Rampenlicht. Wie die Hauptfigur seiner Romane bevorzugt er die stille Arbeit, Welten aus Ton und Erinnerung zu bauen. Er glaubt, dass die gefährlichsten Dinge im Universum keine Monster sind, sondern die Signaturen, die wir hinterlassen." },
  pl: { title: "Autor Cyklu Moksha 187", p1: "Artem Komorovsky pisze przy stole zwróconym na północ.", p2: "Podchodzi do opowiadania historii z precyzją inżyniera i wizją twórcy mitów. Cykl Moksha 187 to dziesięcioksiąg badający cenę stworzenia, sterylną biurokrację zaświatów i cienką granicę między tym, co stworzone, a tym, co narodzone. Poprzez pierwsze cztery tomy — od zamarzniętego Obu, przez rynki genetyczne, po szale Rejestru — jego powieści śledzą koszt zgody i ciężar ukrytej mocy.", p3: "Nie szuka reflektorów. Podobnie jak bohater jego powieści, woli cichą pracę budowania światów z gliny i pamięci. Wierzy, że najniebezpieczniejszymi rzeczami we wszechświecie nie są potwory, ale podpisy, które po sobie zostawiamy." },
  it: { title: "Autore del Ciclo Moksha 187", p1: "Artem Komorovsky scrive a un tavolo rivolto a nord.", p2: "Affronta la narrazione con la precisione di un ingegnere e la visione di un creatore di miti. Il ciclo Moksha 187 è una serie di dieci libri che esplora il prezzo della creazione, la sterile burocrazia dell'aldilà e la sottile linea tra ciò che è fatto e ciò che è nato. Attraverso i primi quattro volumi — dal gelido Ob ai mercati genetici e alle bilance del Registro — i suoi romanzi tracciano il costo del consenso e il peso del potere nascosto.", p3: "Non cerca i riflettori. Come il protagonista dei suoi romanzi, preferisce il lavoro tranquillo di costruire mondi con argilla e memoria. Crede che le cose più pericolose nell'universo non siano i mostri, ma le firme che lasciamo dietro." }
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
