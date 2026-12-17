import { useCallback, useEffect, useRef, useState, type MutableRefObject } from 'react';
import { resolveSpeechLang } from '@/constants/speechLangs';
import type { Phrase } from '@/types/database';

type QueueItem = {
	phraseIndex: number;
	text: string;
	lang: string;
	pauseMs: number;
};

type Params = {
	phrases: Phrase[];
	speechLang?: string;
	showThai?: boolean;
	showEnglish?: boolean;
};

function toQueueItems(
	phrase: Phrase,
	phraseIndex: number,
	voiceLang: string,
	showThai: boolean,
	showEnglish: boolean
): QueueItem[] {
	const thText = showThai ? phrase.phrase?.trim() : undefined;
	const enText = showEnglish ? phrase.english?.trim() : undefined;
	const items: QueueItem[] = [];

	if (thText) {
		items.push({ phraseIndex, text: thText, lang: voiceLang, pauseMs: enText ? 300 : 600 });
	}
	if (enText) {
		items.push({ phraseIndex, text: enText, lang: 'en-US', pauseMs: 600 });
	}
	return items;
}

function scheduleNextStep(
	queue: QueueItem[],
	stepIndex: number,
	isPlayingRef: MutableRefObject<boolean>,
	timerRef: MutableRefObject<ReturnType<typeof setTimeout> | null>,
	onPlayIndex: (index: number) => void,
	onStop: () => void
) {
	const item = queue[stepIndex];
	if (!isPlayingRef.current || !item) {
		onStop();
		return;
	}

	onPlayIndex(item.phraseIndex);
	const utterance = new SpeechSynthesisUtterance(item.text);
	utterance.lang = item.lang;
	utterance.onend = () => {
		if (!isPlayingRef.current) return;
		timerRef.current = setTimeout(() => {
			scheduleNextStep(queue, stepIndex + 1, isPlayingRef, timerRef, onPlayIndex, onStop);
		}, item.pauseMs);
	};
	utterance.onerror = onStop;
	speechSynthesis.speak(utterance);
}

export function useAutoPlayPhrases({
	phrases,
	speechLang,
	showThai = true,
	showEnglish = true
}: Params) {
	const [playingIndex, setPlayingIndex] = useState<number | null>(null);
	const isPlayingRef = useRef(false);
	const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
	const voiceLang = resolveSpeechLang(speechLang);

	const stopAutoPlay = useCallback(() => {
		isPlayingRef.current = false;
		if (timerRef.current !== null) {
			clearTimeout(timerRef.current);
			timerRef.current = null;
		}
		if (typeof speechSynthesis !== 'undefined') {
			speechSynthesis.cancel();
		}
		setPlayingIndex(null);
	}, []);

	function toggleAutoPlay() {
		if (isPlayingRef.current) {
			stopAutoPlay();
			return;
		}
		if (typeof speechSynthesis === 'undefined') return;
		const queue = phrases.flatMap((phrase, index) =>
			toQueueItems(phrase, index, voiceLang, showThai, showEnglish)
		);
		if (queue.length === 0) return;

		speechSynthesis.cancel();
		isPlayingRef.current = true;
		scheduleNextStep(queue, 0, isPlayingRef, timerRef, setPlayingIndex, stopAutoPlay);
	}

	useEffect(() => () => stopAutoPlay(), [stopAutoPlay]);

	return {
		isAutoPlaying: playingIndex !== null,
		playingIndex,
		toggleAutoPlay
	};
}
