import { useEffect, useMemo, useState } from 'react';
import type { LessonResult, Phrase } from '@/types/database';
import {
	getLessonTargetText,
	isLessonInputMatch,
	orderItemsByIndices,
	pickRandomItems,
	splitLessonTarget,
	type LessonMode
} from '@/functions/lesson';
import { loadLessonIndices, type LessonScope } from '@/functions/lessonSession';

function replaceResultAt(prev: LessonResult[], index: number, result: LessonResult) {
	const next = [...prev];
	next[index] = result;
	return next;
}

function previousAnswer(
	phrase: Phrase | undefined,
	result: LessonResult | undefined,
	mode: LessonMode
) {
	const core = splitLessonTarget(phrase, mode).core;
	return {
		isCorrect: result?.correct ?? false,
		userInput: result?.correct ? core : ''
	};
}

function loadLessonPhrases(
	scope: LessonScope,
	lessonId: string,
	allPhrases: Phrase[],
	mode: LessonMode
) {
	const indices = loadLessonIndices(scope, lessonId);
	const hasTarget = (phrase: Phrase) => Boolean(getLessonTargetText(phrase, mode).trim());

	if (indices && indices.length > 0) {
		return orderItemsByIndices(allPhrases, indices).filter(hasTarget);
	}
	return pickRandomItems(allPhrases.filter(hasTarget));
}

export function usePhraseLesson(
	scope: LessonScope,
	lessonId: string,
	allPhrases: Phrase[],
	mode: LessonMode = 'th'
) {
	const [phrases, setPhrases] = useState<Phrase[]>([]);
	const [currentIndex, setCurrentIndex] = useState(0);
	const [userInput, setUserInput] = useState('');
	const [results, setResults] = useState<LessonResult[]>([]);
	const [isCorrect, setIsCorrect] = useState(false);
	const [showAnswer, setShowAnswer] = useState(false);
	const [showDiff, setShowDiff] = useState(false);
	const [ready, setReady] = useState(false);

	useEffect(() => {
		// eslint-disable-next-line react-hooks/set-state-in-effect -- sessionStorage is available only after hydration
		setPhrases(loadLessonPhrases(scope, lessonId, allPhrases, mode));
		setReady(true);
		// eslint-disable-next-line react-hooks/exhaustive-deps -- phrases are loaded once per lesson
	}, [lessonId, scope, mode]);

	const total = phrases.length;
	const currentPhrase = phrases[currentIndex];
	const isFinished = currentIndex >= total;
	const correctCount = useMemo(() => results.filter((r) => r.correct).length, [results]);

	function handleUserInputChange(value: string) {
		setUserInput(value);
		const targetText = getLessonTargetText(currentPhrase, mode);
		if (!currentPhrase || !targetText) {
			return;
		}
		const { core } = splitLessonTarget(currentPhrase, mode);
		if (isLessonInputMatch(value, core, mode)) {
			setResults((prev) => replaceResultAt(prev, currentIndex, { phrase: currentPhrase, correct: true }));
			setIsCorrect(true);
		}
	}

	function handleGoBack() {
		if (currentIndex === 0) return;
		const previousIndex = currentIndex - 1;
		const previous = previousAnswer(phrases[previousIndex], results[previousIndex], mode);
		setCurrentIndex(previousIndex);
		setIsCorrect(previous.isCorrect);
		setUserInput(previous.userInput);
		setShowAnswer(false);
		setShowDiff(false);
	}

	function handleSkipPhrase() {
		if (!currentPhrase) return;
		setResults((prev) => replaceResultAt(prev, currentIndex, { phrase: currentPhrase, correct: false }));
		handleAdvance();
	}

	function handleAdvance() {
		setCurrentIndex((i) => i + 1);
		setUserInput('');
		setIsCorrect(false);
		setShowAnswer(false);
		setShowDiff(false);
	}

	return {
		ready,
		phrases,
		total,
		currentIndex,
		currentPhrase,
		isFinished,
		correctCount,
		userInput,
		isCorrect,
		showAnswer,
		showDiff,
		handleShowAnswerChange: setShowAnswer,
		handleShowDiffChange: setShowDiff,
		results,
		handleUserInputChange,
		handleSkipPhrase,
		handleGoBack,
		handleAdvance
	};
}
