import { articles } from "@/data/articles";
import View, { metadata } from "@/views/article";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => articles.map(({ slug }) => ({ slug }));
export const generateMetadata = async ({ params }: Props) => metadata("en", (await params).slug);

export default async function Page({ params }: Props) {
  return <View lang="en" slug={(await params).slug} />;
}
