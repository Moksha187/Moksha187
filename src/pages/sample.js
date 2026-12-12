import React from 'react';
import Layout from '@theme/Layout';
import styles from './sample.module.css';
import NeonButton from '../components/NeonButton';

export default function Sample() {
  return (
    <Layout title="Read Chapter 1" description="Read the first chapter of The Safehouse for free.">
      <main className={styles.pageContainer}>
        <div className={styles.contentWrapper}>
          <h1>Chapter 1: Forty-Two</h1>
          <p className={styles.author}>Moksha 187: Book I — The Safehouse</p>
          
          <div className={styles.textBody}>
            <p>At 6:17 on the morning of 5 February, Tikhon Goncharov discovered that a machine with no power was still trying to tell him something.</p>
            <p>He had switched off the bench supply eleven minutes earlier. The board was disconnected, the capacitors discharged, and the oscilloscope probe rested against a test point that should have been electrically dead. Yet a narrow pulse kept returning to the screen at regular intervals.</p>
            <p>Not noise. Noise wandered. This repeated.</p>
            <p>Tikhon leaned closer.</p>
            <p>Outside the workshop window, the Siberian morning had not quite arrived. The sky over the industrial district was a flat, colourless sheet, and the snow on the sill had hardened into a thin ridge. Somewhere beyond the buildings, a transformer enclosure hummed with the steady irritation of an old machine. Its sound travelled through the frozen ground and into the room.</p>
            <p>He checked the probe connection, then replaced it. The pulse remained.</p>
            <p>"Again," he said quietly.</p>
            <p>He had not meant to speak aloud. The workshop was empty, and there was no one to hear him.</p>
            <p>He reached for a notebook. The one he used for measurements was dark blue, its corners softened by years of handling. He wrote down the time, the instrument settings, the ambient temperature and the last known state of the circuit. His handwriting was compact and almost painfully even.</p>
            <p>Then he disconnected the probe.</p>
            <p>The pulse vanished.</p>
            <p>He waited ten seconds and connected it again.</p>
            <p>Nothing.</p>
            <p>Tikhon looked at the board. A small green indicator, unlit a moment before, gave a brief flicker. It was not connected to a power source. He knew because he had checked twice.</p>
            <p>He turned the board over and examined the solder joints under a magnifying lamp. There was no obvious damage, no conductive residue, no hairline bridge between tracks. He checked the battery compartment, although it had been empty when he began the previous evening.</p>
            <p>Empty still.</p>
            <p>He set the board aside.</p>
            <p>A person could lose a morning to an intermittent fault. A person could lose a week. Tikhon had learned not to confuse persistence with importance. Some faults were difficult because they were rare; others were difficult because the person investigating them had already decided what they wanted to find.</p>
            <p>He preferred to leave a problem alone until it had earned his attention.</p>
          </div>

          <div className={styles.ctaBox}>
            <h3>Want to keep reading?</h3>
            <p>The full book is available for free on Written.app.</p>
            <NeonButton onClick={() => window.open('https://written.app/book/658f0653-445f-4c95-ae9a-e16fe05dcc3f', '_blank')}>
              Read the Full Book for Free
            </NeonButton>
          </div>
        </div>
      </main>
    </Layout>
  );
}
