import { getPhraseCollectionSummaries } from '@/functions/phraseCollections';
import { getMyPhraseCategorySummaries } from '@/functions/myPhrases';
import { CardImage } from '@/components/CardImage/CardImage';
import { CardImageList } from '@/components/CardImageList/CardImageList';
import { Stack } from '@/components/Stack/Stack';
import { Typography } from '@/components/Typography/Typography';
import { paths } from '@/constants/paths';
import { Inner } from '@/components/Inner/Inner';

export default async function HomePage() {
	const [phraseCollections, myPhraseCategories] = await Promise.all([
		getPhraseCollectionSummaries(),
		getMyPhraseCategorySummaries()
	]);

	return (
		<Inner>
			<Stack size={3} variant="div">
				{myPhraseCategories !== null && (
					<Stack size={2} variant="section">
						<Typography size={4} variant="h2" color="secondary" weight="bold" align="center">
							My Phrases
						</Typography>
						{myPhraseCategories.length > 0 && (
							<CardImageList>
								{myPhraseCategories.map((item) => (
									<CardImage
										key={item.id}
										id={item.id}
										href={paths.myPhrase(item.id)}
										title={item.title}
									/>
								))}
							</CardImageList>
						)}
					</Stack>
				)}
				<Stack size={2} variant="section">
					<Typography size={4} variant="h2" color="secondary" weight="bold" align="center">
						Phrases
					</Typography>
					{phraseCollections.length > 0 && (
						<CardImageList>
							{phraseCollections.map((item) => (
								<CardImage
									key={item.id}
									id={item.id}
									href={paths.phrase(item.id)}
									title={item.title}
								/>
							))}
						</CardImageList>
					)}
				</Stack>
			</Stack>
		</Inner>
	);
}
