import { useState } from 'react';

export function useThaiVisibility() {
	const [hideThai, setHideThai] = useState(false);
	const [hideEnglish, setHideEnglish] = useState(false);
	const [hideMeaning, setHideMeaning] = useState(false);

	function toggleHideThai() {
		setHideThai((current) => !current);
	}

	function toggleHideEnglish() {
		setHideEnglish((current) => !current);
	}

	function toggleHideMeaning() {
		setHideMeaning((current) => !current);
	}

	return {
		hideThai,
		hideEnglish,
		hideMeaning,
		toggleHideThai,
		toggleHideEnglish,
		toggleHideMeaning
	};
}
