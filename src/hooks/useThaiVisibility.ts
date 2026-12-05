import { useState } from 'react';

type HiddenTarget = 'thai' | 'english' | 'meaning' | null;

export function useThaiVisibility() {
	const [hiddenTarget, setHiddenTarget] = useState<HiddenTarget>(null);

	function toggleHideThai() {
		setHiddenTarget((current) => (current === 'thai' ? null : 'thai'));
	}

	function toggleHideEnglish() {
		setHiddenTarget((current) => (current === 'english' ? null : 'english'));
	}

	function toggleHideMeaning() {
		setHiddenTarget((current) => (current === 'meaning' ? null : 'meaning'));
	}

	return {
		hideThai: hiddenTarget === 'thai',
		hideEnglish: hiddenTarget === 'english',
		hideMeaning: hiddenTarget === 'meaning',
		toggleHideThai,
		toggleHideEnglish,
		toggleHideMeaning
	};
}
