'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/Card/Card';
import { Crumbs } from '@/components/Crumbs/Crumbs';
import { Inner } from '@/components/Inner/Inner';
import { PairPageLink } from '@/components/PairPageLink/PairPageLink';
import { PhraseCard } from '@/components/PhraseCard/PhraseCard';
import { PhraseDetailNoteButton } from '@/components/PhraseDetailNoteButton/PhraseDetailNoteButton';
import { PhraseDetailCardSelect } from '@/components/PhraseDetailCardSelect/PhraseDetailCardSelect';
import { PhraseDetailStickyBar } from '@/components/PhraseDetailStickyBar/PhraseDetailStickyBar';
import { PhraseDetailToolbar } from '@/components/PhraseDetailToolbar/PhraseDetailToolbar';
import { Stack } from '@/components/Stack/Stack';
import { Typography } from '@/components/Typography/Typography';
import { paths } from '@/constants/paths';
import type { MyPhraseCategoryView } from '@/types/myPhrases';
import {
	allLessonIndices,
	getLessonTargetText,
	pickRandomIndices,
	type LessonMode
} from '@/functions/lesson';
import { saveLessonIndices } from '@/functions/lessonSession';
import { useAutoPlayPhrases } from '@/hooks/useAutoPlayPhrases';
import { usePhraseSelection } from '@/hooks/usePhraseSelection';
import { useThaiVisibility } from '@/hooks/useThaiVisibility';
import { CardGrid } from '@/components/CardGrid/CardGrid';

type Props = {
	category: MyPhraseCategoryView;
};

export function MyPhraseDetail({ category }: Props) {
	const router = useRouter();
	const [showThai, setShowThai] = useState(true);
	const [showEnglish, setShowEnglish] = useState(true);
	const [lessonMode, setLessonMode] = useState<LessonMode>('th');
	const {
		hideThai,
		hideEnglish,
		hideMeaning,
		toggleHideThai,
		toggleHideEnglish,
		toggleHideMeaning
	} = useThaiVisibility();
	const { selectedIndices, allSelected, isSelected, togglePhrase, setAllPhrasesSelected } =
		usePhraseSelection(category.phrases.length);
	const { isAutoPlaying, playingIndex, toggleAutoPlay } = useAutoPlayPhrases({
		phrases: category.phrases,
		speechLang: category.speechLang,
		showThai,
		showEnglish
	});
	const hasEnglishPhrases = category.phrases.some((phrase) => Boolean(phrase.english?.trim()));
	const targetIndices = category.phrases.flatMap((phrase, index) =>
		getLessonTargetText(phrase, lessonMode).trim() ? [index] : []
	);
	const targetIndexSet = new Set(targetIndices);
	const selectedTargetIndices = selectedIndices.filter((index) => targetIndexSet.has(index));
	const canStartSelected = selectedTargetIndices.length > 0;
	const hasPhrases = targetIndices.length > 0;

	function startRandomLesson() {
		if (!hasPhrases) return;
		saveLessonIndices('my-phrase', category.id, pickRandomIndices(targetIndices));
		router.push(paths.myPhraseLesson(category.id, lessonMode));
	}

	function startAllLesson() {
		if (!canStartSelected) return;
		saveLessonIndices('my-phrase', category.id, allLessonIndices(selectedTargetIndices));
		router.push(paths.myPhraseLesson(category.id, lessonMode));
	}

	return (
		<Stack size={2} variant="div">
			<Crumbs items={[{ text: category.title, href: paths.myPhrase(category.id) }]} />
			<Inner>
				<Stack size={2} variant="section">
					<PairPageLink href={paths.memberPhrasesDetail(category.id)}>Edit</PairPageLink>
					<Typography size={5} variant="h1" color="secondary" weight="bold" align="center">
						{category.title}
					</Typography>
					<PhraseDetailToolbar
						allSelected={allSelected}
						onAllSelectedChange={setAllPhrasesSelected}
						showThai={showThai}
						onShowThaiChange={setShowThai}
						showEnglish={showEnglish}
						onShowEnglishChange={setShowEnglish}
					/>
					{category.phrases.length > 0 && (
						<CardGrid>
							{category.phrases.map((phrase, index) => (
								<Card
									key={`${phrase.fieldId}-${index}`}
									variant="li"
									borderColor={playingIndex === index ? 'primary' : 'gray'}
									hasBorderLeft={false}
									hasRelative
								>
									{phrase.note?.trim() ? (
										<PhraseDetailNoteButton note={phrase.note.trim()} />
									) : null}
									<PhraseDetailCardSelect
										checked={isSelected(index)}
										onCheckedChange={() => togglePhrase(index)}
									>
										<PhraseCard
											phrase={phrase}
											hideThai={hideThai}
											hideEnglish={hideEnglish}
											hideMeaning={hideMeaning}
											showThai={showThai}
											showEnglish={showEnglish}
											speechLang={category.speechLang}
										/>
									</PhraseDetailCardSelect>
								</Card>
							))}
						</CardGrid>
					)}
					<PhraseDetailStickyBar
						canStartSelected={canStartSelected}
						hasPhrases={hasPhrases}
						hasEnglishPhrases={hasEnglishPhrases}
						isAutoPlaying={isAutoPlaying}
						hideThai={hideThai}
						hideEnglish={hideEnglish}
						hideMeaning={hideMeaning}
						lessonMode={lessonMode}
						onLessonModeChange={setLessonMode}
						onToggleAutoPlay={toggleAutoPlay}
						onStartRandomLesson={startRandomLesson}
						onStartAllLesson={startAllLesson}
						onToggleHideThai={toggleHideThai}
						onToggleHideEnglish={toggleHideEnglish}
						onToggleHideMeaning={toggleHideMeaning}
					/>
				</Stack>
			</Inner>
		</Stack>
	);
}
