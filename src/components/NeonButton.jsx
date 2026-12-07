import React from 'react';
import styles from './NeonButton.module.css';

export default function NeonButton({ children, onClick }) {
  return (
    <button className={styles.neonButton} onClick={onClick}>
      {children}
    </button>
  );
}
