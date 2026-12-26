import { getDict } from "@/i18n";
import { pageMeta } from "@/lib/seo";
import { OurFarmView } from "@/views/our-farm";

const { metaTitle, metaText } = getDict("ur").farm;
export const metadata = pageMeta("ur", "/our-farm", metaTitle, metaText);

export default function Page() {
  return <OurFarmView lang="ur" />;
}
