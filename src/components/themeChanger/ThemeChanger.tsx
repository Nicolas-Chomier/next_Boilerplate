'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { startTransition, useEffect, useState } from 'react';
import { Switch } from 'react-aria-components';
import styles from './themeChanger.module.css';

export const ThemeChanger = () => {
	const { resolvedTheme, setTheme } = useTheme();
	const isDark = resolvedTheme === 'dark';
	const [mounted, setMounted] = useState(false);

	useEffect(() => {
		startTransition(() => setMounted(true));
	}, []);

	if (!mounted) return null;
	return (
		<Switch
			isSelected={isDark}
			onChange={(val) => setTheme(val ? 'dark' : 'light')}
			className={styles.switch}
		>
			<Sun size={16} className={styles.sun} />
			<div className={styles.track}>
				<div className={styles.thumb} />
			</div>
			<Moon size={16} className={styles.moon} />
		</Switch>
	);
};
