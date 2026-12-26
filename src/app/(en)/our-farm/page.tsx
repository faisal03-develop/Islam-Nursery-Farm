import { getDict } from "@/i18n";
import { pageMeta } from "@/lib/seo";
import { OurFarmView } from "@/views/our-farm";

const { metaTitle, metaText } = getDict("en").farm;
export const metadata = pageMeta("en", "/our-farm", metaTitle, metaText);

export default function Page() {
  return <OurFarmView lang="en" />;
}
