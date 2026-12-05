'use client';

import { LessonQuizSection } from '@/components/LessonQuizSection/LessonQuizSection';
import { LessonResultSection } from '@/components/LessonResultSection/LessonResultSection';
import { paths } from '@/constants/paths';
import type { LessonMode } from '@/functions/lesson';
import type { MyPhraseCategoryView } from '@/types/myPhrases';
import { usePhraseLesson } from '@/hooks/usePhraseLesson';

type Props = {
	category: MyPhraseCategoryView;
	lessonMode?: LessonMode;
};

export function MyPhraseLesson({ category, lessonMode = 'th' }: Props) {
	const lesson = usePhraseLesson('my-phrase', category.id, category.phrases, lessonMode);
	if (!lesson.ready) return;
	const currentPhrase = lesson.currentPhrase;
	const showQuiz = Boolean(currentPhrase && !lesson.isFinished);
	const showResults = !showQuiz && lesson.phrases.length > 0;

	return (
		<>
			{showQuiz && currentPhrase && (
				<LessonQuizSection
					currentIndex={lesson.currentIndex}
					total={lesson.total}
					phrase={currentPhrase}
					showAnswer={lesson.showAnswer}
					showDiff={lesson.showDiff}
					speechLang={category.speechLang}
					lessonMode={lessonMode}
					onShowAnswerChange={lesson.handleShowAnswerChange}
					onShowDiffChange={lesson.handleShowDiffChange}
					isCorrect={lesson.isCorrect}
					userInput={lesson.userInput}
					onUserInputChange={lesson.handleUserInputChange}
					onAdvance={lesson.handleAdvance}
					onBack={lesson.handleGoBack}
					onSkip={lesson.handleSkipPhrase}
				/>
			)}
			{showResults && (
				<LessonResultSection
					correctCount={lesson.correctCount}
					total={lesson.total}
					results={lesson.results}
					speechLang={category.speechLang}
					backHref={paths.myPhrase(category.id)}
				/>
			)}
		</>
	);
}
