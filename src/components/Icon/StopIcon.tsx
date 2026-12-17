import styles from './PlayIcon.module.css';

export function StopIcon() {
	return (
		<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" className={styles.icon}>
			<rect x="96" y="96" width="320" height="320" rx="32" />
		</svg>
	);
}
