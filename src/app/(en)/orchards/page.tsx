import { getDict } from "@/i18n";
import { pageMeta } from "@/lib/seo";
import { OrchardsView } from "@/views/orchards";

const { metaTitle, metaText } = getDict("en").orchards;
export const metadata = pageMeta("en", "/orchards", metaTitle, metaText);

export default function Page() {
  return <OrchardsView lang="en" />;
}
