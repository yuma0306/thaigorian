import { Fragment, type MouseEvent } from 'react';
import type { Control, FieldArrayWithId } from 'react-hook-form';
import styles from './PhraseRepeaterSection.module.css';
import { PhraseFieldCard } from '@/components/PhraseFieldCard/PhraseFieldCard';
import { maxPhrasesPerCategory } from '@/constants/myCategoryLimits';
import type { CategoryRegisterFormValues } from '@/schemas/myCategory';
import type { MenuState } from '@/types/myCategoryRegister';
import { Typography } from '@/components/Typography/Typography';
import { Stack } from '../Stack/Stack';
import { PhraseAddButton } from '@/components/PhraseAddButton/PhraseAddButton';
import { PhraseAddButtonWrapper } from '../PhraseAddButtonWrapper/PhraseAddButtonWrapper';

type Props = {
  control: Control<CategoryRegisterFormValues>;
  phraseFields: FieldArrayWithId<CategoryRegisterFormValues, 'phrases', 'fieldKey'>[];
  openMenu: MenuState;
  onAddPhrase: () => void;
  onToggleMenu: (event: MouseEvent<HTMLButtonElement>, menu: Exclude<MenuState, null>) => void;
  onInsertPhrase: (index: number) => void;
  onMovePhrase: (fromIndex: number, toIndex: number) => void;
  onRemovePhrase: (index: number) => void;
  onCloseMenu: () => void;
};

export function PhraseRepeaterSection({
  control,
  phraseFields,
  openMenu,
  onAddPhrase,
  onToggleMenu,
  onInsertPhrase,
  onMovePhrase,
  onRemovePhrase,
  onCloseMenu
}: Props) {
  const canAddPhrase = phraseFields.length < maxPhrasesPerCategory;

  return (
    <Stack variant="div" size={1}>
      {phraseFields.length === 0 ? (
        <>
          <Typography size={2} variant="span" color="primary" weight="bold" align="left">
            Phrases
          </Typography>
          <button
            className={styles.timelineAddButton}
            type="button"
            onClick={onAddPhrase}
            aria-label="Add field"
          >
            <span aria-hidden="true">＋</span>
          </button>
        </>
      ) : (
        <div className={styles.repeaterList}>
          {phraseFields.map((phrase, phraseIndex) => (
            <Fragment key={phrase.fieldKey}>
              <PhraseFieldCard
                control={control}
                phraseIndex={phraseIndex}
                phraseId={phrase.id}
                phraseCount={phraseFields.length}
                openMenu={openMenu}
                onToggleMenu={onToggleMenu}
                onInsertPhrase={onInsertPhrase}
                onMovePhrase={onMovePhrase}
                onRemovePhrase={onRemovePhrase}
                onCloseMenu={onCloseMenu}
              />
              {canAddPhrase ? (
                <PhraseAddButtonWrapper layer="first">
                  <PhraseAddButton
                    onClick={() => onInsertPhrase(phraseIndex + 1)}
                    position="center"
                    layer="first"
                    isAbsolute
                  />
                </PhraseAddButtonWrapper>
              ) : null}
            </Fragment>
          ))}
        </div>
      )}
      {canAddPhrase ? null : (
        <Typography size={2} variant="p" color="gray" weight="normal" align="left">
          Maximum {maxPhrasesPerCategory} phrases
        </Typography>
      )}
    </Stack>
  );
}
