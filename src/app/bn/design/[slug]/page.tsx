import { designs } from "@/data/designs";
import View, { metadata } from "@/views/design";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => designs.map(({ slug }) => ({ slug }));
export const generateMetadata = async ({ params }: Props) => metadata("bn", (await params).slug);

export default async function Page({ params }: Props) {
  return <View lang="bn" slug={(await params).slug} />;
}
