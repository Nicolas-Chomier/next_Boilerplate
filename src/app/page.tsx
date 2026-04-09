'use client';

import styles from '@/styles/home.module.css';
import { Button } from 'react-aria-components';
import { ThemeChanger } from '../components/themeChanger/ThemeChanger';

export default function Home() {
	return (
		<main className={styles.page}>
			<h1>Hello World</h1>
			<Button
				onPress={() => console.log('Button pressed')}
				className={styles.button}
			>
				Press me
			</Button>
			<ThemeChanger />
		</main>
	);
}

