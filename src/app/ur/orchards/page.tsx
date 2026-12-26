import { getDict } from "@/i18n";
import { pageMeta } from "@/lib/seo";
import { OrchardsView } from "@/views/orchards";

const { metaTitle, metaText } = getDict("ur").orchards;
export const metadata = pageMeta("ur", "/orchards", metaTitle, metaText);

export default function Page() {
  return <OrchardsView lang="ur" />;
}
