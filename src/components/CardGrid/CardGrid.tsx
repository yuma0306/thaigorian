import type { ReactNode } from 'react';
import styles from './CardGrid.module.css';

type Props = {
  children: ReactNode;
};

export function CardGrid({ children }: Props) {
  return <ul className={styles.root}>{children}</ul>;
}
