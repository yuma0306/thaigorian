import { CardImage } from '@/components/CardImage/CardImage';
import { CardImageList } from '@/components/CardImageList/CardImageList';
import { paths } from '@/constants/paths';
import type { MyCategoryListItem } from '@/types/database';

type Props = {
	categories: MyCategoryListItem[];
};

export function MemberCategoryList({ categories }: Props) {
	return (
		<CardImageList>
			{categories.map((category) => (
				<CardImage
					key={category.id}
					id={category.id}
					href={paths.memberPhrasesDetail(category.id)}
					title={category.title ?? 'Untitled'}
				/>
			))}
		</CardImageList>
	);
}
