import { Button } from '@/components/Button/Button';
import { PlayIcon } from '@/components/Icon/PlayIcon';
import { StopIcon } from '@/components/Icon/StopIcon';
import { ScrollToEdgeButton } from '@/components/ScrollToEdgeButton/ScrollToEdgeButton';
import { ToggleRevealButton } from '@/components/ToggleRevealButton/ToggleRevealButton';
import { maxLessonItems, type LessonMode } from '@/functions/lesson';
import styles from './PhraseDetailStickyBar.module.css';

type Props = {
	canStartSelected: boolean;
	hasPhrases: boolean;
	hasEnglishPhrases?: boolean;
	isAutoPlaying?: boolean;
	hideThai: boolean;
	hideEnglish?: boolean;
	hideMeaning?: boolean;
	lessonMode?: LessonMode;
	onLessonModeChange?: (mode: LessonMode) => void;
	onToggleAutoPlay?: () => void;
	onStartRandomLesson: () => void;
	onStartAllLesson: () => void;
	onToggleHideThai: () => void;
	onToggleHideEnglish?: () => void;
	onToggleHideMeaning?: () => void;
};

export function PhraseDetailStickyBar({
	canStartSelected,
	hasPhrases,
	hasEnglishPhrases = true,
	isAutoPlaying = false,
	hideThai,
	hideEnglish = false,
	hideMeaning = false,
	lessonMode = 'th',
	onLessonModeChange,
	onToggleAutoPlay,
	onStartRandomLesson,
	onStartAllLesson,
	onToggleHideThai,
	onToggleHideEnglish,
	onToggleHideMeaning
}: Props) {
	return (
		<div className={styles.stickyBar}>
			<div className={styles.toggles}>
				{onToggleAutoPlay && (
					<button
						type="button"
						className={styles.autoPlayButton}
						data-active={isAutoPlaying}
						aria-pressed={isAutoPlaying}
						aria-label={isAutoPlaying ? 'Stop listening' : 'Listen all'}
						title={isAutoPlaying ? 'Stop listening' : 'Listen all'}
						disabled={!hasPhrases}
						onClick={onToggleAutoPlay}
					>
						{isAutoPlaying ? <StopIcon /> : <PlayIcon />}
					</button>
				)}
				<ScrollToEdgeButton direction="top" />
				<ScrollToEdgeButton direction="bottom" />
				<ToggleRevealButton label="TH" expanded={!hideThai} onClick={onToggleHideThai} />
				{onToggleHideEnglish && (
					<ToggleRevealButton
						expanded={!hideEnglish}
						label="EN"
						onClick={onToggleHideEnglish}
					/>
				)}
				{onToggleHideMeaning && (
					<ToggleRevealButton
						expanded={!hideMeaning}
						label="JP"
						onClick={onToggleHideMeaning}
					/>
				)}
			</div>
			<div className={styles.actions}>
				{onLessonModeChange && (
					<div className={styles.modeGroup} role="group" aria-label="Quiz language">
						<button
							type="button"
							className={styles.modeButton}
							data-active={lessonMode === 'th'}
							aria-pressed={lessonMode === 'th'}
							onClick={() => onLessonModeChange('th')}
						>
							TH
						</button>
						<button
							type="button"
							className={styles.modeButton}
							data-active={lessonMode === 'en'}
							aria-pressed={lessonMode === 'en'}
							disabled={!hasEnglishPhrases}
							onClick={() => onLessonModeChange('en')}
						>
							EN
						</button>
					</div>
				)}
				<Button
					color="secondary"
					variant="button"
					isFloating
					marginInline={false}
					onClick={onStartRandomLesson}
					disabled={!hasPhrases}
				>
					{`Random ${maxLessonItems}`}
				</Button>
				<Button
					color="secondary"
					variant="button"
					isFloating
					marginInline={false}
					onClick={onStartAllLesson}
					disabled={!canStartSelected}
				>
					Selected
				</Button>
			</div>
		</div>
	);
}
