import { paths } from '@/constants/paths';
import { requireMyPhraseCategory } from '@/functions/myPhrases';
import { MyPhraseLesson } from './MyPhraseLesson';
import { Inner } from '@/components/Inner/Inner';
import { Crumbs } from '@/components/Crumbs/Crumbs';

type Props = {
	params: Promise<{ id: string }>;
	searchParams: Promise<{ lang?: string }>;
};

export default async function MyPhraseLessonPage({ params, searchParams }: Props) {
	const [{ id }, { lang }] = await Promise.all([params, searchParams]);
	const lessonMode = lang === 'en' ? 'en' : 'th';
	const category = await requireMyPhraseCategory(id);

	return (
		<Inner>
			<Crumbs
				items={[
					{ text: category.title, href: paths.myPhrase(category.id) },
					{ text: 'Lesson', href: paths.myPhraseLesson(category.id, lessonMode) }
				]}
			/>
			<MyPhraseLesson category={category} lessonMode={lessonMode} />
		</Inner>
	);
}
