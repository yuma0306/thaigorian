import { PhraseLessonCheckbox } from '@/components/PhraseLessonCheckbox/PhraseLessonCheckbox';
import { Typography } from '@/components/Typography/Typography';
import styles from './PhraseDetailToolbar.module.css';

type ToolbarProps = {
	allSelected: boolean;
	onAllSelectedChange: (checked: boolean) => void;
	showThai?: boolean;
	onShowThaiChange?: (checked: boolean) => void;
	showEnglish?: boolean;
	onShowEnglishChange?: (checked: boolean) => void;
};

export function PhraseDetailToolbar({
	allSelected,
	onAllSelectedChange,
	showThai = true,
	onShowThaiChange,
	showEnglish = true,
	onShowEnglishChange
}: ToolbarProps) {
	const hasLanguageToggles = Boolean(onShowThaiChange || onShowEnglishChange);

	return (
		<div className={styles.toolbar}>
			<PhraseLessonCheckbox
				checked={allSelected}
				onChange={(event) => onAllSelectedChange(event.target.checked)}
			>
				<Typography size={2} variant="span" color="primary" weight="bold" align="left">
					Select all
				</Typography>
			</PhraseLessonCheckbox>
			{hasLanguageToggles && (
				<div className={styles.languageToggles}>
					{onShowThaiChange && (
						<PhraseLessonCheckbox
							checked={showThai}
							onChange={(event) => onShowThaiChange(event.target.checked)}
						>
							<Typography size={2} variant="span" color="primary" weight="bold" align="left">
								TH
							</Typography>
						</PhraseLessonCheckbox>
					)}
					{onShowEnglishChange && (
						<PhraseLessonCheckbox
							checked={showEnglish}
							onChange={(event) => onShowEnglishChange(event.target.checked)}
						>
							<Typography size={2} variant="span" color="primary" weight="bold" align="left">
								EN
							</Typography>
						</PhraseLessonCheckbox>
					)}
				</div>
			)}
		</div>
	);
}
