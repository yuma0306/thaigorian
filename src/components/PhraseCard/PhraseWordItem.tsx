import type { Phrase } from '@/types/database';
import { FlexColumn } from '@/components/FlexColumn/FlexColumn';
import { ListItem } from '@/components/ListItem/ListItem';
import { MaskedThaiText } from '@/components/MaskedThaiText/MaskedThaiText';
import { Stack } from '@/components/Stack/Stack';
import { Typography } from '@/components/Typography/Typography';
import { ActiveVoiceButton } from '@/components/VoiceButton/ActiveVoiceButton';
import { CopyButton } from '@/components/CopyButton/CopyButton';

type Word = NonNullable<Phrase['words']>[number];

type Props = {
  word: Word;
  hideThai: boolean;
  hideEnglish: boolean;
  hideMeaning: boolean;
  showThai?: boolean;
  showEnglish?: boolean;
  voiceLang: string;
};

export function PhraseWordItem({
  word,
  hideThai,
  hideEnglish,
  hideMeaning,
  showThai = true,
  showEnglish = true,
  voiceLang
}: Props) {
  return (
    <ListItem symbol="none">
      <Stack size={1} variant="div">
        {showThai && word.word && (
          <FlexColumn gap={1} variant="div" alignItems="center" justifyContent="start">
            <MaskedThaiText hidden={hideThai}>
              <Typography size={2} variant="span" color="primary" weight="normal" align="left">
                {word.word}
              </Typography>
            </MaskedThaiText>
            <ActiveVoiceButton text={word.word} lang={voiceLang} />
            <CopyButton text={word.word} />
          </FlexColumn>
        )}
        {showEnglish && word.english && (
          <FlexColumn gap={1} variant="div" alignItems="center" justifyContent="start">
            <MaskedThaiText hidden={hideEnglish}>
              <Typography size={2} variant="span" color="primary" weight="normal" align="left">
                {word.english}
              </Typography>
            </MaskedThaiText>
            <ActiveVoiceButton text={word.english} lang="en-US" />
            <CopyButton text={word.english} />
          </FlexColumn>
        )}
        {word.meaning && (
          <FlexColumn gap={1} variant="div" alignItems="center" justifyContent="start">
            <MaskedThaiText hidden={hideMeaning}>
              <Typography size={2} variant="span" color="dark" weight="normal" align="left">
                {word.meaning}
              </Typography>
            </MaskedThaiText>
            <CopyButton text={word.meaning} />
          </FlexColumn>
        )}
      </Stack>
    </ListItem>
  );
}
